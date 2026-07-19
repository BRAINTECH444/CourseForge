const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const userMiddleware = require('../middlewares/user.middleware');

router.post('/signup', userController.signup);
router.post('/signin', userController.signin);

router.get('/profile', userMiddleware, userController.getProfile);
router.get('/purchased-courses', userMiddleware, userController.getPurchasedCourses);

module.exports = router;
