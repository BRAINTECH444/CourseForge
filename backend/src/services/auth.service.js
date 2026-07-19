const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { JWT_ADMIN_SECRET, JWT_USER_SECRET } = require('../config/env.config');

const SALT_ROUNDS = 10;

async function hashPassword(plainPassword) {
    return bcrypt.hash(plainPassword, SALT_ROUNDS);
}

async function comparePassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword);
}

function signAdminToken(adminId) {
    return jwt.sign({ id: adminId }, JWT_ADMIN_SECRET, { expiresIn: '7d' });
}

function signUserToken(userId) {
    return jwt.sign({ id: userId }, JWT_USER_SECRET, { expiresIn: '7d' });
}

function verifyAdminToken(token) {
    return jwt.verify(token, JWT_ADMIN_SECRET);
}

function verifyUserToken(token) {
    return jwt.verify(token, JWT_USER_SECRET);
}

module.exports = {
    hashPassword,
    comparePassword,
    signAdminToken,
    signUserToken,
    verifyAdminToken,
    verifyUserToken,
};
