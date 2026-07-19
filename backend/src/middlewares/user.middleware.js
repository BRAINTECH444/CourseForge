const ApiError = require('../utils/ApiError');
const { verifyUserToken } = require('../services/auth.service');

function userMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return next(new ApiError(401, 'User token missing'));
    }
    try {
        const decoded = verifyUserToken(authHeader);
        req.userId = decoded.id;
        next();
    } catch (error) {
        next(new ApiError(403, 'Invalid or expired user token'));
    }
}

module.exports = userMiddleware;
