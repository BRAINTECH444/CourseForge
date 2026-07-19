const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/payment.controller');
const userMiddleware = require('../middlewares/user.middleware');

router.post('/initiate', userMiddleware, paymentController.initiatePurchase);
router.post('/confirm', userMiddleware, paymentController.confirmPurchase);

module.exports = router;
