const express = require('express');
const router = express.Router();
const courseController = require('../controllers/course.controller');

router.get('/preview', courseController.getAllCourses);
router.get('/:id', courseController.getCourseById);

module.exports = router;
