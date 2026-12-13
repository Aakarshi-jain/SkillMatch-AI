const express = require("express");
const router = express.Router();

const {
    createJob,
    getAllJobs
} = require("../controllers/jobController");

const { matchJob } = require("../controllers/matchController");

// Create Job
router.post("/create", createJob);

// Get All Jobs
router.get("/", getAllJobs);

// Match Resume Skills With Job
router.post("/:jobId/match", matchJob);

module.exports = router;