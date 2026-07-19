// Gateway-agnostic payment interface.
// Swap the internals of createOrder/verifyPayment with a real Razorpay/Stripe
// SDK call later -- nothing outside this file needs to change.

const crypto = require('crypto');

async function createOrder(amount, currency = 'INR') {
    // MOCK: a real integration would call Razorpay/Stripe's "create order" API here
    return {
        orderId: `mock_order_${crypto.randomBytes(8).toString('hex')}`,
        amount,
        currency,
        status: 'created',
    };
}

async function verifyPayment(orderId, paymentRef) {
    // MOCK: a real integration would verify a signature from the gateway's webhook/response here
    return {
        verified: true,
        orderId,
        paymentRef: paymentRef || `mock_pay_${crypto.randomBytes(8).toString('hex')}`,
    };
}

module.exports = { createOrder, verifyPayment };
