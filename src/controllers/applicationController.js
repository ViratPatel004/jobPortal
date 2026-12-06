
const mongoose = require("mongoose");
const Application = require("../models/Application");
const Job = require("../models/Job");
const Resume = require("../models/Resume");

const applyForJob = async (req, res) => {
    try {
        const { jobId, resumeId } = req.body || {};
        const userId = req.user._id;

        if (!jobId || !resumeId) {
            return res.status(400).json({
                success: false,
                message: "Job ID and resume ID are required"
            });
        }

        if (
            !mongoose.isObjectIdOrHexString(jobId) ||
            !mongoose.isObjectIdOrHexString(resumeId)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID or resume ID"
            });
        }

        const job = await Job.findOne({
            _id: jobId,
            isActive: true
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found or no longer active"
            });
        }

        const resume = await Resume.findOne({
            _id: resumeId,
            userId
        });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        const existingApplication = await Application.findOne({
            userId,
            jobId
        });

        if (existingApplication) {
            return res.status(409).json({
                success: false,
                message: "You have already applied for this job"
            });
        }

        const application = await Application.create({
            userId,
            jobId,
            resumeId
        });

        return res.status(201).json({
            success: true,
            message: "Application submitted successfully",
            data: {
                applicationId: application._id,
                jobId: application.jobId,
                resumeId: application.resumeId,
                status: application.status,
                appliedAt: application.appliedAt
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "You have already applied for this job"
            });
        }

        console.error("Application error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

const getMyApplications = async (req, res) => {
    try {
        const userId = req.user._id;

        const applications = await Application.find({ userId })
            .populate("jobId", "title company location jobType salary")
            .populate("resumeId", "originalName uploadedAt")
            .sort({ appliedAt: -1 });

        return res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });

    } catch (error) {
        console.error("Error fetching applications:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

module.exports = { applyForJob,getMyApplications };
