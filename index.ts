import { ZodTypeAny } from 'zod';
import { TRegisterSchema, TLoginSchema } from './src/auth.js';

export { registerSchema, loginSchema } from './src/auth.js';
export type { ZodTypeAny };
export type { TRegisterSchema, TLoginSchema }
