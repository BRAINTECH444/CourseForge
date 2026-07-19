const mongoose = require('mongoose');
const { Schema } = mongoose;

const lectureSchema = new Schema(
    {
        title: { type: String, required: true },
        videoUrl: { type: String, required: true },
        order: { type: Number, default: 0 },
    },
    { _id: false }
);

const courseSchema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        price: { type: Number, required: true, min: 0 },
        imageUrl: { type: String, default: '' },
        lectures: { type: [lectureSchema], default: [] },
        creatorId: { type: Schema.Types.ObjectId, ref: 'Admin', required: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Course', courseSchema);
