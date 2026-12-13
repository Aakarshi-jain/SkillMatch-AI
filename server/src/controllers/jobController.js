const Job = require("../models/job");

// Create Job
const createJob = async (req, res) => {
    try {
        const { title, company, location, description, skills, salary } = req.body;

        const job = await Job.create({
            title,
            company,
            location,
            description,
            skills,
            salary
        });

        res.status(201).json({
            message: "Job created successfully",
            job
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get All Jobs
const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });

        res.status(200).json({
            message: "Jobs fetched successfully",
            jobs
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { createJob, getAllJobs };