
const mongoose = require("mongoose");
const Resume = require("../models/Resume");

const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a resume"
            });
        }

        const file = req.file;

        // Check the PDF file signature
        if (file.buffer.subarray(0, 5).toString() !== "%PDF-") {
            return res.status(415).json({
                success: false,
                message: "Invalid PDF file"
            });
        }

        const resume = await Resume.create({
            userId: req.user._id,
            originalName: file.originalname,
            fileData: file.buffer,
            mimeType: file.mimetype,
            size: file.size
        });

        return res.status(201).json({
            success: true,
            message: "Resume uploaded successfully",
            data: {
                resumeId: resume._id,
                originalName: resume.originalName,
                size: resume.size,
                uploadedAt: resume.uploadedAt
            }
        });

    } catch (error) {
        console.error("Resume upload error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

const downloadResume = async (req, res) => {
    try {
        const resumeId = req.params.id;

        if (!mongoose.isObjectIdOrHexString(resumeId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid resume ID"
            });
        }

        const resume = await Resume.findOne({
            _id: resumeId,
            userId: req.user._id
        }).select("+fileData");

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        res.attachment(resume.originalName);
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("X-Content-Type-Options", "nosniff");
        res.setHeader("Cache-Control", "no-store");

        return res.send(resume.fileData);

    } catch (error) {
        console.error("Resume download error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

module.exports = { uploadResume, downloadResume };
