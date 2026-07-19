const User = require('../models/user.model');
const Purchase = require('../models/purchase.model');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { userSignupSchema, userSigninSchema } = require('../validators/user.validator');
const { hashPassword, comparePassword, signUserToken } = require('../services/auth.service');

const signup = asyncHandler(async (req, res) => {
    const parsed = userSignupSchema.safeParse(req.body);
    if (!parsed.success) {
        throw new ApiError(400, parsed.error.issues[0]?.message || 'Invalid input');
    }
    const { email, password, name } = parsed.data;

    const existing = await User.findOne({ email });
    if (existing) {
        throw new ApiError(409, 'A user with this email already exists');
    }

    const hashedPassword = await hashPassword(password);
    const user = await User.create({ email, password: hashedPassword, name });

    return res.status(201).json(new ApiResponse(201, { id: user._id }, 'Signed up successfully'));
});

const signin = asyncHandler(async (req, res) => {
    const parsed = userSigninSchema.safeParse(req.body);
    if (!parsed.success) {
        throw new ApiError(400, parsed.error.issues[0]?.message || 'Invalid input');
    }
    const { email, password } = parsed.data;

    const user = await User.findOne({ email });
    if (!user) {
        throw new ApiError(403, 'Invalid email or password');
    }
    const passwordMatch = await comparePassword(password, user.password);
    if (!passwordMatch) {
        throw new ApiError(403, 'Invalid email or password');
    }

    const token = signUserToken(user._id.toString());
    return res.json(new ApiResponse(200, { token, name: user.name }, 'Signed in successfully'));
});

const getPurchasedCourses = asyncHandler(async (req, res) => {
    const purchases = await Purchase.find({ userId: req.userId, paymentStatus: 'completed' }).populate('courseId');
    const courses = purchases.map((p) => p.courseId);
    return res.json(new ApiResponse(200, courses));
});

const getProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.userId).select('-password');
    return res.json(new ApiResponse(200, user));
});

module.exports = { signup, signin, getPurchasedCourses, getProfile };
