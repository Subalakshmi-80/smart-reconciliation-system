const router = require("express").Router();
const auth = require("../middleware/authmiddleware");
const role = require("../middleware/rolemiddleware");
const reconcileController = require("../controllers/reconcileController");

router.post(
  "/:jobId",
  auth,
  role("Admin", "Analyst"),
  reconcileController.runReconciliationAPI
);
router.put(
  "/edit/:recordId",
  auth,
  role("Admin", "Analyst"),
  
  reconcileController.editRecord
);

router.get(
  "/:jobId",
  auth,
  reconcileController.getResults
);

module.exports = router;
