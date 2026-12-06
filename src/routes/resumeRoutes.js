
const express = require("express");

const {
    uploadResume,
    downloadResume
} = require("../controllers/resumeController");

const protect = require("../middleware/authMiddleware");
const uploadResumeFile = require("../middleware/uploadMiddleware");

const router = express.Router();

router.post("/", protect, uploadResumeFile, uploadResume);

router.get("/:id/download", protect, downloadResume);

module.exports = router;
