const express = require("express");
const multer = require("multer");
const fs = require("fs");
const { previewFile, saveFile ,getUserFiles } = require("../controllers/uploadcontroller");
const authMiddleware = require("../middleware/authmiddleware");
const roleMiddleware = require("../middleware/rolemiddleware");

const router = express.Router();

const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = Date.now() + ext;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });
router.post(
  "/preview",
  authMiddleware,      // Must be logged in
  upload.single("file"),
  previewFile
);


router.post(
  "/",
  authMiddleware,               // Must be logged in
  roleMiddleware("Admin", "Analyst"), // Only admin or analyst
  upload.single("file"),
  saveFile
);


router.get("/my-files", getUserFiles);
module.exports = router;
