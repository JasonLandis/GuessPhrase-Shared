import { z } from 'zod';

export const registerSchema = z
	.object({
		username: z.string().min(1, 'Username is required').max(30, 'Username cannot be more than 30 characters'),
		email: z
			.string()
			.email('Email is invalid')
			.max(320, 'Email cannot be more than 320 characters')
			.transform((val) => val.toLowerCase()),
		password: z
			.string()
			.min(6, 'Password must be at least 6 characters')
			.regex(/(?=.*\d)/, 'Password must contain a number')
			.regex(/(?=.*[!@#$%^&*(),.?":{}|<>])/, 'Password must contain a special character')
			.max(128, 'Password cannot be more than 128 characters'),
		confirmPassword: z.string()
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Passwords must match',
		path: ['confirmPassword']
	});

export type TRegisterSchema = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
	username: z.string().min(1, 'Username is required').max(30, 'Username cannot be more than 30 characters'),
	password: z.string().min(1, 'Password is required').max(128, 'Password cannot be more than 128 characters')
});

export type TLoginSchema = z.infer<typeof loginSchema>;

export const emailSchema = z.object({
	email: z
		.string()
		.email('Email is invalid')
		.max(320, 'Email cannot be more than 320 characters')
		.transform((val) => val.toLowerCase())
});

export type TEmailSchema = z.infer<typeof emailSchema>;

export const resetPasswordSchema = z
	.object({
		token: z.string().min(1, 'Token is required'),
		password: z
			.string()
			.min(6, 'Password must be at least 6 characters')
			.regex(/(?=.*\d)/, 'Password must contain a number')
			.regex(/(?=.*[!@#$%^&*(),.?":{}|<>])/, 'Password must contain a special character')
			.max(128, 'Password cannot be more than 128 characters'),
		confirmPassword: z.string()
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Passwords must match',
		path: ['confirmPassword']
	});

export type TResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
