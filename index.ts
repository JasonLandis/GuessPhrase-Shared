export type { ZodTypeAny } from 'zod';

export { usernameSchema, registerSchema, loginSchema, tokenSchema, emailSchema, resetPasswordSchema } from './src/auth.js';
export type { TUsernameSchema, TRegisterSchema, TLoginSchema, TTokenSchema, TEmailSchema, TResetPasswordSchema } from './src/auth.js';

export type { TDateData } from './src/date.js';

export {
    dateSchema,
    dateUserSchema,
    phraseIdSchema,
    submitPhraseAttemptSchema,
    createPhraseSchema,
    updatePhraseSchema,
    globalPhraseSchema,
    userPhraseSchema,
    wordsSchema
} from './src/phrase.js';
export type {
    TDateSchema,
    TDateUserSchema,
    TPhraseIdSchema,
    TSubmitPhraseAttemptSchema,
    TCreatePhraseSchema,
    TUpdatePhraseSchema,
    TGlobalPhraseSchema,
    TUserPhraseSchema,
    TWordsSchema
} from './src/phrase.js';
