const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  uploadJobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UploadJob"
  },
  uploadedRecordId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UploadedRecord"
  },
  status: {
    type: String,
    enum: ["Matched", "Partial", "Duplicate", "Unmatched"]
  },
  variance: Number
});

module.exports = mongoose.model("ReconciliationResult", schema);
