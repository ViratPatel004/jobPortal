
const notFound = (req, res) => {
    return res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
};

const errorHandler = (error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request body"
        });
    }

    if (error.type === "entity.too.large") {
        return res.status(413).json({
            success: false,
            message: "Request body is too large"
        });
    }

    console.error("Server error:", error.message);

    return res.status(500).json({
        success: false,
        message: "Something went wrong"
    });
};

module.exports = { notFound, errorHandler };
