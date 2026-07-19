const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const adminMiddleware = require('../middlewares/admin.middleware');

router.post('/signup', adminController.signup);
router.post('/signin', adminController.signin);

router.post('/course', adminMiddleware, adminController.createCourse);
router.put('/course', adminMiddleware, adminController.updateCourse);
router.delete('/course', adminMiddleware, adminController.deleteCourse);
router.get('/courses', adminMiddleware, adminController.getMyCourses);
router.get('/dashboard', adminMiddleware, adminController.getDashboardStats);

module.exports = router;
