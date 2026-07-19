const ApiError = require('../utils/ApiError');
const { verifyAdminToken } = require('../services/auth.service');

function adminMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return next(new ApiError(401, 'Admin token missing'));
    }
    try {
        const decoded = verifyAdminToken(authHeader);
        req.adminId = decoded.id;
        next();
    } catch (error) {
        next(new ApiError(403, 'Invalid or expired admin token'));
    }
}

module.exports = adminMiddleware;
