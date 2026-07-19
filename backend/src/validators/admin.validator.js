const { z } = require('zod');

const adminSignupSchema = z.object({
    email: z.string().email(),
    password: z
        .string()
        .min(6)
        .max(30)
        .regex(/[a-z]/, 'Password must contain a lowercase letter')
        .regex(/[A-Z]/, 'Password must contain an uppercase letter')
        .regex(/[!@#$%^&*]/, 'Password must contain a special character'),
    name: z.string().min(2).max(50),
});

const adminSigninSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
});

module.exports = { adminSignupSchema, adminSigninSchema };
