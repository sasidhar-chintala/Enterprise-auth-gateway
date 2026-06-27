// Audit Logging Middleware for Compliance and Security Monitoring
const auditLog = (req, res, next) => {
    const startTime = Date.now();
    
    // Log when response finishes
    res.on('finish', () => {
        const duration = Date.now() - startTime;
        // In production, this would write to a secure, immutable audit database
        console.log(`[AUDIT LOG] ${new Date().toISOString()} | IP: ${req.ip} | Method: ${req.method} | Path: ${req.path} | Status: ${res.statusCode} | Duration: ${duration}ms`);
        
        if (res.statusCode >= 400) {
            console.warn(`[SECURITY ALERT] Failed access attempt detected from ${req.ip}`);
        }
    });
    
    next();
};

module.exports = auditLog;