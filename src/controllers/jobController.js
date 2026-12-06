
const mongoose = require("mongoose");
const Job = require("../models/Job");

const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ isActive: true })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });

    } catch (error) {
        console.error("Error fetching jobs:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;

        if (!mongoose.isObjectIdOrHexString(jobId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });
        }

        const job = await Job.findOne({
            _id: jobId,
            isActive: true
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: job
        });

    } catch (error) {
        console.error("Error fetching job:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

module.exports = { getJobs, getJobById };
