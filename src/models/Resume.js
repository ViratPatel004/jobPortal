
const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    originalName: {
        type: String,
        required: true
    },
    fileData: {
        type: Buffer,
        required: true,
        select: false
    },
    mimeType: {
        type: String,
        enum: ["application/pdf"],
        required: true
    },
    size: {
        type: Number,
        required: true
    },
    uploadedAt: {
        type: Date,
        default: Date.now
    }
});

const Resume = mongoose.model("Resume", resumeSchema);

module.exports = Resume;

