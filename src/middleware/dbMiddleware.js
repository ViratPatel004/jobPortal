
const connectDB = require("../config/db");
const User = require("../models/User");
const Application = require("../models/Application");

let connectionPromise;

const connectDatabase = async (req, res, next) => {
    try {
        if (!connectionPromise) {
            connectionPromise = (async () => {
                await connectDB();
                await User.init();
                await Application.init();
            })();
        }

        await connectionPromise;

        next();

    } catch (error) {
        connectionPromise = null;

        console.error("Database error:", error.message);

        return res.status(503).json({
            success: false,
            message: "Database connection failed"
        });
    }
};

module.exports = connectDatabase;
