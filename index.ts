export { ZodError } from 'zod';
export type { ZodTypeAny } from 'zod';

export { usernameSchema, registerSchema, loginSchema, tokenSchema, emailSchema, resetPasswordSchema } from './src/auth.js';
export type { TUsernameSchema, TRegisterSchema, TLoginSchema, TTokenSchema, TEmailSchema, TResetPasswordSchema } from './src/auth.js';

export {
    dateSchema,
    dateUserSchema,
    phraseIdSchema,
    submitPhraseAttemptSchema,
    createPhraseSchema,
    updatePhraseSchema,
    wordsSchema
} from './src/phrase.js';
export type {
    TDateSchema,
    TDateUserSchema,
    TPhraseIdSchema,
    TSubmitPhraseAttemptSchema,
    TCreatePhraseSchema,
    TUpdatePhraseSchema,
    TWordsSchema,
    TPhraseSchema,
} from './src/phrase.js';

export type { TUserStatsCollectionSchema, TUserStatsDateDataSchema, TUserPhraseManagementCollectionSchema, TUserPhraseManagementDateDataSchema } from './src/user.js';
