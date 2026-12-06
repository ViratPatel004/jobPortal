
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Job = require("../models/Job");

const jobs = [
    {
        title: "Node.js Developer",
        company: "TechNova",
        description: "Develop REST APIs using Node.js and Express.",
        location: "Rajkot",
        jobType: "Internship",
        salary: "₹10,000/month",
        skills: ["Node.js", "Express.js", "MongoDB"]
    },
    {
        title: "React Developer",
        company: "CodeCraft",
        description: "Build responsive web applications using React.",
        location: "Ahmedabad",
        jobType: "Internship",
        salary: "₹12,000/month",
        skills: ["React", "JavaScript", "CSS"]
    },
    {
        title: "Backend Developer",
        company: "DevLabs",
        description: "Develop and maintain backend services.",
        location: "Surat",
        jobType: "Full-time",
        salary: "₹3-5 LPA",
        skills: ["Node.js", "MongoDB", "REST API"]
    },
    {
        title: "Full Stack Developer",
        company: "WebStack",
        description: "Build and maintain full stack web applications.",
        location: "Pune",
        jobType: "Full-time",
        salary: "₹4-6 LPA",
        skills: ["React", "Node.js", "MongoDB"]
    },
    {
        title: "Java Developer",
        company: "PixelTech",
        description: "Develop backend applications using Java.",
        location: "Bangalore",
        jobType: "Internship",
        salary: "₹15,000/month",
        skills: ["Java", "Spring Boot", "MySQL"]
    }
];

const seedJobs = async () => {
    try {
        await connectDB();

        for (const job of jobs) {
            const existingJob = await Job.findOne({
                title: job.title,
                company: job.company
            });

            if (!existingJob) {
                await Job.create(job);
            }
        }

        console.log("Sample jobs added successfully");

    } catch (error) {
        console.error("Seeding failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedJobs();
