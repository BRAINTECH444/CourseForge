require('dotenv').config();

const required = ['MONGO_URI', 'JWT_ADMIN_SECRET', 'JWT_USER_SECRET'];

for (const key of required) {
    if (!process.env[key]) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
}

module.exports = {
    PORT: process.env.PORT || 3000,
    MONGO_URI: process.env.MONGO_URI,
    JWT_ADMIN_SECRET: process.env.JWT_ADMIN_SECRET,
    JWT_USER_SECRET: process.env.JWT_USER_SECRET,
    CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
};
