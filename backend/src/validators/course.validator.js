const { z } = require('zod');

const lectureSchema = z.object({
    title: z.string().min(1),
    videoUrl: z.string().url(),
    order: z.number().optional(),
});

const createCourseSchema = z.object({
    title: z.string().min(3).max(100),
    description: z.string().min(10),
    price: z.number().nonnegative(),
    imageUrl: z.string().url().optional(),
    lectures: z.array(lectureSchema).optional(),
});

const updateCourseSchema = createCourseSchema.partial().extend({
    courseId: z.string().min(1),
});

module.exports = { createCourseSchema, updateCourseSchema };
