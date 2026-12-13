const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        company: {
            type: String,
            required: true,
            trim: true
        },
        location: {
            type: String,
            default: "Remote"
        },
        description: {
            type: String,
            required: true
        },
        skills: {
            type: [String],
            default: []
        },
        salary: {
            type: String,
            default: "Not specified"
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);