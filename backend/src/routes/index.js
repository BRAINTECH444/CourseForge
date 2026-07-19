const express = require('express');
const router = express.Router();

router.use('/admin', require('./admin.routes'));
router.use('/user', require('./user.routes'));
router.use('/course', require('./course.routes'));
router.use('/payment', require('./payment.routes'));

module.exports = router;
