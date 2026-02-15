const router = require("express").Router();
const auth = require("../middleware/authmiddleware");
const dashboardController = require("../controllers/dashboardController");

router.get("/:jobId", auth, dashboardController.getStats);

module.exports = router;
