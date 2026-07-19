const Course = require('../models/course.model');
const ApiError = require('../utils/ApiError');

async function createCourse(adminId, data) {
    return Course.create({ ...data, creatorId: adminId });
}

async function updateCourse(adminId, courseId, data) {
    const course = await Course.findOne({ _id: courseId, creatorId: adminId });
    if (!course) {
        throw new ApiError(404, 'Course not found or you do not own it');
    }
    Object.assign(course, data);
    await course.save();
    return course;
}

async function deleteCourse(adminId, courseId) {
    const result = await Course.deleteOne({ _id: courseId, creatorId: adminId });
    if (result.deletedCount === 0) {
        throw new ApiError(404, 'Course not found or you do not own it');
    }
}

async function getCoursesByAdmin(adminId) {
    return Course.find({ creatorId: adminId }).sort({ createdAt: -1 });
}

async function getAllCourses() {
    return Course.find({}).select('-lectures').sort({ createdAt: -1 });
}

async function getCourseById(courseId) {
    const course = await Course.findById(courseId);
    if (!course) {
        throw new ApiError(404, 'Course not found');
    }
    return course;
}

module.exports = {
    createCourse,
    updateCourse,
    deleteCourse,
    getCoursesByAdmin,
    getAllCourses,
    getCourseById,
};
