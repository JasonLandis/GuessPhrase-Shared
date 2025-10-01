import { ZodTypeAny } from 'zod';
import { TRegisterSchema, TLoginSchema } from './src/auth.js';
import { TPhraseSchema } from './src/phrase.js';

export { registerSchema, loginSchema } from './src/auth.js';
export type { ZodTypeAny };
export type { TRegisterSchema, TLoginSchema }
export type { TPhraseSchema }
