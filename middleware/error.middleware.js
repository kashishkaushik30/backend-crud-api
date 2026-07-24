export const errorHandler = ( err, req, res, next) => {
    console.error("Error:", err.message);

    const statusCode = err.statusCode || 500;

    return res.status( statusCcode).json({
        success: false,
        message: err.message || "Internal Server Error",

    });
};