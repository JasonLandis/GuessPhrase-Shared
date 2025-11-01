export type { ZodTypeAny } from 'zod';

export { registerSchema, loginSchema, emailSchema, resetPasswordSchema } from './src/auth.js';
export type { TRegisterSchema, TLoginSchema, TEmailSchema, TResetPasswordSchema } from './src/auth.js';

export type { TDateData } from './src/date.js';

export { phraseSchema } from './src/phrase.js';
export type { TPhraseSchema } from './src/phrase.js';
