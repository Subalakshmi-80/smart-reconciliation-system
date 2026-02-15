const AuditLog = require("../models/AuditLog");

exports.getAuditLogs = async (req, res) => {
  try {

    
    const { recordId } = req.params;

    const logs = await AuditLog.find({ recordId })
      .populate("changedBy", "name email role")
      .sort({ createdAt: -1 });

    res.json(logs);
  } catch (err) {
    console.error("Audit error:", err);
    res.status(500).json({ message: "Error fetching audit logs" });
  }
};