const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  uploadJobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UploadJob",
    index: true
  },
  transactionId: { type: String, index: true },
  amount: Number,
  referenceNumber: { type: String, index: true },
  date: Date
});

module.exports = mongoose.model("UploadedRecord", schema);
