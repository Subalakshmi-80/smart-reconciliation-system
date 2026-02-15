const ReconciliationResult = require("../models/ReconciliationResult");

exports.getStats = async (req, res) => {

  const { jobId } = req.params;

  const total = await ReconciliationResult.countDocuments({ uploadJobId: jobId });
  const matched = await ReconciliationResult.countDocuments({ uploadJobId: jobId, status: "Matched" });
  const partial = await ReconciliationResult.countDocuments({ uploadJobId: jobId, status: "Partial" });
  const duplicate = await ReconciliationResult.countDocuments({ uploadJobId: jobId, status: "Duplicate" });
  const unmatched = await ReconciliationResult.countDocuments({ uploadJobId: jobId, status: "Unmatched" });

  const accuracy = total ? ((matched / total) * 100).toFixed(2) : 0;

  
  res.json({ total, matched, partial, duplicate, unmatched, accuracy });


};

exports.getLastJob = async (req, res) => {
  const job = await UploadJob
    .findOne({ userId: req.user.id })
    .sort({ createdAt: -1 });

  res.json(job);
};