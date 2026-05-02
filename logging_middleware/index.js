// Logging Middleware for Campus Notification System
// Logs incoming requests with method, URL, timestamp, and response time

function loggingMiddleware(req, res, next) {
    const start = Date.now();
    const timestamp = new Date().toISOString();

    // Log the incoming request
    console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);

    // Capture response finish to log duration
    res.on("finish", () => {
        const duration = Date.now() - start;
        const statusCode = res.statusCode;
        const statusColor =
            statusCode >= 500
                ? "\x1b[31m" // Red
                : statusCode >= 400
                ? "\x1b[33m" // Yellow
                : statusCode >= 300
                ? "\x1b[36m" // Cyan
                : "\x1b[32m"; // Green

        console.log(
            `[${timestamp}] ${req.method} ${req.originalUrl} → ${statusColor}${statusCode}\x1b[0m (${duration}ms)`
        );
    });

    next();
}

module.exports = loggingMiddleware;
