export type { ZodTypeAny } from 'zod';

export { registerSchema, loginSchema, emailSchema, resetPasswordSchema } from './src/auth.js';
export type { TRegisterSchema, TLoginSchema, TEmailSchema, TResetPasswordSchema } from './src/auth.js';

export type { TDateData } from './src/date.js';

export { phraseSchema, dateSchema } from './src/phrase.js';
export type { TPhraseSchema, TDateSchema } from './src/phrase.js';
