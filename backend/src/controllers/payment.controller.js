const Course = require('../models/course.model');
const Purchase = require('../models/purchase.model');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const paymentService = require('../services/payment.service');

// Step 1: student initiates a purchase -> create a (mock) payment order
const initiatePurchase = asyncHandler(async (req, res) => {
    const { courseId } = req.body;
    const course = await Course.findById(courseId);
    if (!course) {
        throw new ApiError(404, 'Course not found');
    }

    const existing = await Purchase.findOne({ userId: req.userId, courseId, paymentStatus: 'completed' });
    if (existing) {
        throw new ApiError(409, 'You already own this course');
    }

    const order = await paymentService.createOrder(course.price);

    await Purchase.findOneAndUpdate(
        { userId: req.userId, courseId },
        {
            userId: req.userId,
            courseId,
            amountPaid: course.price,
            paymentStatus: 'pending',
            paymentRef: order.orderId,
        },
        { upsert: true, new: true }
    );

    return res.json(new ApiResponse(200, order, 'Order created'));
});

// Step 2: after the (mock) gateway confirms, mark the purchase completed
const confirmPurchase = asyncHandler(async (req, res) => {
    const { courseId, orderId } = req.body;
    const verification = await paymentService.verifyPayment(orderId);

    if (!verification.verified) {
        throw new ApiError(402, 'Payment verification failed');
    }

    const purchase = await Purchase.findOneAndUpdate(
        { userId: req.userId, courseId },
        { paymentStatus: 'completed', paymentRef: verification.paymentRef },
        { new: true }
    );

    if (!purchase) {
        throw new ApiError(404, 'No pending order found for this course');
    }

    return res.json(new ApiResponse(200, purchase, 'Purchase completed successfully'));
});

module.exports = { initiatePurchase, confirmPurchase };
