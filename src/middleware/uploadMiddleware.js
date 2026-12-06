
const multer = require("multer");

const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 2 * 1024 * 1024,
        files: 1,
        fields: 0
    },

    fileFilter: (req, file, cb) => {
        if (file.mimetype === "application/pdf") {
            cb(null, true);
        } else {
            cb(new Error("Only PDF files are allowed"));
        }
    }
});

const uploadResumeFile = (req, res, next) => {
    upload.single("resume")(req, res, (error) => {
        if (error) {
            if (error.code === "LIMIT_FILE_SIZE") {
                return res.status(413).json({
                    success: false,
                    message: "Resume size must not exceed 2 MB"
                });
            }

            return res.status(
                error.message === "Only PDF files are allowed" ? 415 : 400
            ).json({
                success: false,
                message: error.message
            });
        }

        next();
    });
};

module.exports = uploadResumeFile;
