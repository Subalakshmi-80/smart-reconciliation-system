const express = require("express");
const router = express.Router();

const auth = require("../middleware/authmiddleware");
const role = require("../middleware/rolemiddleware");
const auditController = require("../controllers/auditController");

router.get(
  "/:recordId",
  auth,
  role("Admin", "Analyst", "Viewer"),
  auditController.getAuditLogs
);

module.exports = router;