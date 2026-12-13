const Resume = require("../models/Resume");

const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a PDF resume"
            });
        }

        const resume = await Resume.create({
            user: req.user.id,
            fileName: req.file.originalname,
            filePath: req.file.path,
            fileType: req.file.mimetype
        });

        res.status(201).json({
            message: "Resume uploaded successfully",
            resume
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
// Get My Resumes
const getMyResumes = async (req, res) => {
    try {
        const resumes = await Resume.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Resumes fetched successfully",
            resumes
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { uploadResume, getMyResumes };