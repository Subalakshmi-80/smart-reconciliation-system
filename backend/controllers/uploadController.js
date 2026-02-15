const { parseFile } = require("../utils/parseFile");
const UploadJob = require("../models/UploadJob");
const UploadedRecord = require("../models/UploadRecord");
const reconcileController = require("../controllers/reconcileController");

const fs = require("fs");

// Preview first 20 rows
exports.previewFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const data = await parseFile(req.file.path);

    try { fs.unlinkSync(req.file.path); } catch (err) { console.warn(err); }

    res.json(data.slice(0, 20)); // Return first 20 rows
  } catch (err) {
    console.error("Preview error:", err);
    res.status(500).json({ message: err.message });
  }
};

// Save file records
exports.saveFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    // Parse mapping from frontend
    let mapping;
    try {
      mapping = JSON.parse(req.body.mapping);
    } catch {
      return res.status(400).json({ error: "Invalid mapping format" });
    }

    if (!mapping || Object.keys(mapping).length === 0) {
      return res.status(400).json({ error: "Mapping not provided" });
    }

    const data = await parseFile(req.file.path);

    try { fs.unlinkSync(req.file.path); } catch (err) { console.warn(err); }

    // Create upload job
    const job = await UploadJob.create({
       userId: req.user.id,
      fileName: req.file.originalname,
      uploadedBy: req.user.id,
      totalRecords: data.length,
      status: "Processing",
    });

    // Format data according to mapping
    const formatted = data.map(row => ({
      uploadJobId: job._id,
      transactionId: row[mapping.transactionId] ?? null,
      amount: Number(row[mapping.amount] ?? 0),
      referenceNumber: row[mapping.referenceNumber] ?? null,
      date: row[mapping.date] ? new Date(row[mapping.date]) : null,
    }));

    await UploadedRecord.insertMany(formatted);

    job.status = "Completed";
    await job.save();

    await reconcileController.runReconciliation(job._id);
    res.json({ message: "File saved successfully", jobId: job._id });
    

  } catch (err) {
    
    console.error("Save file error:", err);
    res.status(500).json({ error: err.message });
  }
};



exports.getUserFiles= async (req, res) => {
  try {

    let query = {};
    const jobs = await UploadJob.find(query)
      .sort({ createdAt: -1 });

    res.json(jobs);

  } catch (err) {
    res.status(500).json({ message: "Error fetching uploads" });
  }
};