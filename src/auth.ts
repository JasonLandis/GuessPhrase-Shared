import { z } from 'zod';

export const username = z.string().min(1, 'Username is required').max(30, 'Username cannot be more than 30 characters');
const email = z
	.string()
	.email('Email is invalid')
	.max(254, 'Email cannot be more than 254 characters')
	.transform((val) => val.toLowerCase());
const password = z
	.string()
	.min(6, 'Password must be at least 6 characters')
	.regex(/(?=.*\d)/, 'Password must contain a number')
	.regex(/(?=.*[!@#$%^&*(),.?":{}|<>])/, 'Password must contain a special character')
	.max(128, 'Password cannot be more than 128 characters');
const confirmPassword = z.string();
const token = z.string().min(1, 'Token is required');

// ----------------------------------------------------------------------

export const usernameSchema = z.object({
	username: username
});

export type TUsernameSchema = z.infer<typeof usernameSchema>;

// ----------------------------------------------------------------------

export const registerSchema = z
	.object({
		username: username,
		email: email,
		password: password,
		confirmPassword: confirmPassword
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Passwords must match',
		path: ['confirmPassword']
	});

export type TRegisterSchema = z.infer<typeof registerSchema>;

// ----------------------------------------------------------------------

export const loginSchema = z.object({
	username: username,
	password: password
});

export type TLoginSchema = z.infer<typeof loginSchema>;

// ----------------------------------------------------------------------

export const tokenSchema = z.object({
	token: token
});

export type TTokenSchema = z.infer<typeof tokenSchema>;

// ----------------------------------------------------------------------

export const emailSchema = z.object({
	email: email
});

export type TEmailSchema = z.infer<typeof emailSchema>;

// ----------------------------------------------------------------------

export const resetPasswordSchema = z
	.object({
		token: token,
		password: password,
		confirmPassword: confirmPassword
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Passwords must match',
		path: ['confirmPassword']
	});

export type TResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
