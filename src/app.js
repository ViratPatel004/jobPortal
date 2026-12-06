
const express = require("express");
const helmet = require("helmet");

const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const connectDatabase = require("./middleware/dbMiddleware");

const {
    notFound,
    errorHandler
} = require("./middleware/errorMiddleware");

const app = express();

if (process.env.VERCEL) {
    app.set("trust proxy", 1);
}

app.use(helmet());
app.use(express.json({ limit: "100kb" }));

if (process.env.VERCEL) {
    app.use(connectDatabase);
}

app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/resumes", resumeRoutes);
app.use("/api/applications", applicationRoutes);

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Job Application Portal API is running"
    });
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is healthy"
    });
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;
