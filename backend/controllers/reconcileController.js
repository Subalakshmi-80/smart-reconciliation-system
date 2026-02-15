const UploadedRecord = require("../models/UploadRecord");
const SystemRecord = require("../models/SystemRecord");
const ReconciliationResult = require("../models/ReconciliationResult");
const AuditLog = require("../models/AuditLog");
exports.runReconciliation = async (jobId) => {

  await ReconciliationResult.deleteMany({ uploadJobId: jobId });
  const uploaded = await UploadedRecord.find({ uploadJobId: jobId });

  if (!uploaded.length) return;

  for (let record of uploaded) {

    const exact = await SystemRecord.findOne({
      transactionId: record.transactionId,
      amount: record.amount
    });

    if (exact) {
      await ReconciliationResult.create({
        uploadJobId: jobId,
        uploadedRecordId: record._id,
        status: "Matched",
        variance: 0
      });
      continue;
    }

    const partial = await SystemRecord.findOne({
      referenceNumber: record.referenceNumber
    });

    if (partial) {
      const variance =
        Math.abs(record.amount - partial.amount) / partial.amount * 100;

      if (variance <= 2) {
        await ReconciliationResult.create({
          uploadJobId: jobId,
          uploadedRecordId: record._id,
          status: "Partial",
          variance
        });
        continue;
      }
    }

    const duplicate = await UploadedRecord.countDocuments({
      transactionId: record.transactionId
    });

    if (duplicate > 1) {
      await ReconciliationResult.create({
        uploadJobId: jobId,
        uploadedRecordId: record._id,
        status: "Duplicate",
        variance: 0
      });
      continue;
    }

    await ReconciliationResult.create({
      uploadJobId: jobId,
      uploadedRecordId: record._id,
      status: "Unmatched",
      variance: 0
    });
  }
};

exports.runReconciliationAPI = async (req, res) => {
  await exports.runReconciliation(req.params.jobId);
  res.json({ message: "Reconciliation completed" });
};

exports.getResults = async (req, res) => {
  try {
    const { jobId } = req.params;

    const results = await ReconciliationResult
      .find({ uploadJobId: jobId })
      .populate("uploadedRecordId");

    res.json(results);

  } catch (err) {
    console.error("GetResults error:", err);
    res.status(500).json({ message: err.message });
  }
};




exports.editRecord = async (req, res) => {
  try {
    const recordId = req.params.recordId;
    const updates = req.body;

    const record = await UploadedRecord.findById(recordId);

    if (!record)
      return res.status(404).json({ message: "Record not found" });

    for (let key in updates) {
      if (record[key] != updates[key]) {
        await AuditLog.create({
          recordId: record._id,
          field: key,
          oldValue: record[key],
          newValue: updates[key],
          changedBy: req.user.id
        });

        record[key] = updates[key];

        
      }
    }

    await record.save();

    res.json({ message: "Record updated" });

  } catch (err) {
    res.status(500).json({ message: "Error updating record" });
  }
};