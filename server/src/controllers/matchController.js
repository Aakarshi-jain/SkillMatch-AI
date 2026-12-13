const Job = require("../models/job");

// Match Resume Skills With Job
const matchJob = async (req, res) => {
    try {
        const { skills } = req.body;
        const { jobId } = req.params;

        if (!Array.isArray(skills) || skills.length === 0) {
            return res.status(400).json({
                message: "Please provide your skills"
            });
        }

        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        const userSkills = skills.map(skill =>
            String(skill).trim().toLowerCase()
        );

        const requiredSkills = job.skills.map(skill =>
            skill.trim().toLowerCase()
        );

        const matchedSkills = requiredSkills.filter(skill =>
            userSkills.includes(skill)
        );

        const missingSkills = requiredSkills.filter(skill =>
            !userSkills.includes(skill)
        );

        const matchScore = requiredSkills.length === 0
            ? 0
            : Math.round(
                (matchedSkills.length / requiredSkills.length) * 100
            );

        res.status(200).json({
            message: "Job match calculated successfully",
            jobTitle: job.title,
            company: job.company,
            matchScore,
            matchedSkills,
            missingSkills
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { matchJob };