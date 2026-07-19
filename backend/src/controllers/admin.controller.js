const Admin = require('../models/admin.model');
const Course = require('../models/course.model');
const Purchase = require('../models/purchase.model');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { adminSignupSchema, adminSigninSchema } = require('../validators/admin.validator');
const { hashPassword, comparePassword, signAdminToken } = require('../services/auth.service');
const courseService = require('../services/course.service');

const signup = asyncHandler(async (req, res) => {
    const parsed = adminSignupSchema.safeParse(req.body);
    if (!parsed.success) {
        throw new ApiError(400, parsed.error.issues[0]?.message || 'Invalid input');
    }
    const { email, password, name } = parsed.data;

    const existing = await Admin.findOne({ email });
    if (existing) {
        throw new ApiError(409, 'An admin with this email already exists');
    }

    const hashedPassword = await hashPassword(password);
    const admin = await Admin.create({ email, password: hashedPassword, name });

    return res.status(201).json(new ApiResponse(201, { id: admin._id }, 'Admin signed up successfully'));
});

const signin = asyncHandler(async (req, res) => {
    const parsed = adminSigninSchema.safeParse(req.body);
    if (!parsed.success) {
        throw new ApiError(400, parsed.error.issues[0]?.message || 'Invalid input');
    }
    const { email, password } = parsed.data;

    const admin = await Admin.findOne({ email });
    if (!admin) {
        throw new ApiError(403, 'Invalid email or password');
    }
    const passwordMatch = await comparePassword(password, admin.password);
    if (!passwordMatch) {
        throw new ApiError(403, 'Invalid email or password');
    }

    const token = signAdminToken(admin._id.toString());
    return res.json(new ApiResponse(200, { token, name: admin.name }, 'Signed in successfully'));
});

const createCourse = asyncHandler(async (req, res) => {
    const course = await courseService.createCourse(req.adminId, req.body);
    return res.status(201).json(new ApiResponse(201, course, 'Course created successfully'));
});

const updateCourse = asyncHandler(async (req, res) => {
    const { courseId, ...data } = req.body;
    const course = await courseService.updateCourse(req.adminId, courseId, data);
    return res.json(new ApiResponse(200, course, 'Course updated successfully'));
});

const deleteCourse = asyncHandler(async (req, res) => {
    const { courseId } = req.body;
    await courseService.deleteCourse(req.adminId, courseId);
    return res.json(new ApiResponse(200, null, 'Course deleted successfully'));
});

const getMyCourses = asyncHandler(async (req, res) => {
    const courses = await courseService.getCoursesByAdmin(req.adminId);
    return res.json(new ApiResponse(200, courses));
});

const getDashboardStats = asyncHandler(async (req, res) => {
    const courses = await Course.find({ creatorId: req.adminId }).select('_id price');
    const courseIds = courses.map((c) => c._id);
    const purchases = await Purchase.find({ courseId: { $in: courseIds }, paymentStatus: 'completed' });

    const totalRevenue = purchases.reduce((sum, p) => sum + p.amountPaid, 0);

    return res.json(
        new ApiResponse(200, {
            totalCourses: courses.length,
            totalEnrollments: purchases.length,
            totalRevenue,
        })
    );
});

module.exports = {
    signup,
    signin,
    createCourse,
    updateCourse,
    deleteCourse,
    getMyCourses,
    getDashboardStats,
};
