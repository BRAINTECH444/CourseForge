const courseService = require('../services/course.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getAllCourses = asyncHandler(async (req, res) => {
    const courses = await courseService.getAllCourses();
    return res.json(new ApiResponse(200, courses));
});

const getCourseById = asyncHandler(async (req, res) => {
    const course = await courseService.getCourseById(req.params.id);
    return res.json(new ApiResponse(200, course));
});

module.exports = { getAllCourses, getCourseById };
