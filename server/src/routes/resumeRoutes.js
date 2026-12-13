const express = require("express");
const router = express.Router();

const {
  uploadResume,
  getMyResumes
} = require("../controllers/resumeController");

const {
  analyzeResume
} = require("../controllers/aiController");

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.post("/upload", protect, upload.single("resume"), uploadResume);

router.get("/my-resumes", protect, getMyResumes);

router.post("/:resumeId/analyze", protect, analyzeResume);

module.exports = router;