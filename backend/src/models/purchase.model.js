const mongoose = require('mongoose');
const { Schema } = mongoose;

const purchaseSchema = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
        amountPaid: { type: Number, required: true },
        paymentStatus: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
        paymentRef: { type: String },
    },
    { timestamps: true }
);

// A user can only hold one purchase record per course (re-purchase attempts update it instead)
purchaseSchema.index({ userId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model('Purchase', purchaseSchema);
