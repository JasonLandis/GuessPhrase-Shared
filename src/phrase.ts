import { z } from 'zod';
import { username } from './auth.js';

const phrase_id = z.coerce.number();
const phrase = z
	.string()
	.min(1, 'Phrase is required')
	.max(255, 'Phrase cannot be more than 255 characters')
	.transform((val) => val.toLowerCase());
const hint = z.string().max(255, 'Hint cannot be more than 255 characters').nullable();
const date = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, {
	message: 'Date must be in format YYYY-MM-DD'
});
const words = z
	.array(z.string().min(1, 'Word cannot be empty').max(31, 'Word cannot be more than 31 characters'))
	.min(1, 'At least one word is required');

// ----------------------------------------------------------------------

export const dateSchema = z.object({
	date: date
});

export type TDateSchema = z.infer<typeof dateSchema>;

// ----------------------------------------------------------------------

export const dateUserSchema = z.object({
	date: date,
	username: username
});

export type TDateUserSchema = z.infer<typeof dateUserSchema>;

// ----------------------------------------------------------------------

export const phraseIdSchema = z.object({
	phrase_id: phrase_id
});

export type TPhraseIdSchema = z.infer<typeof phraseIdSchema>;

// ----------------------------------------------------------------------

export const submitPhraseAttemptSchema = z.object({
	phrase_id: phrase_id,
	phrase: phrase
});

export type TSubmitPhraseAttemptSchema = z.infer<typeof submitPhraseAttemptSchema>;

// ----------------------------------------------------------------------

export const createPhraseSchema = z.object({
	phrase: phrase,
	hint: hint,
	date: date,
	to_user: username
});

export type TCreatePhraseSchema = z.infer<typeof createPhraseSchema>;

// ----------------------------------------------------------------------

export const updatePhraseSchema = z.object({
	phrase_id: phrase_id,
	phrase: phrase,
	hint: hint
});

export type TUpdatePhraseSchema = z.infer<typeof updatePhraseSchema>;

// ----------------------------------------------------------------------

export const globalPhraseSchema = z.object({
	phrase_id: phrase_id,
	phrase: phrase,
	hint: hint,
	date: date
});

export type TGlobalPhraseSchema = z.infer<typeof globalPhraseSchema>;

// ----------------------------------------------------------------------

export const userPhraseSchema = z.object({
	phrase_id: phrase_id,
	phrase: phrase,
	hint: hint,
	date: date,
	from_user: username,
	to_user: username
});

export type TUserPhraseSchema = z.infer<typeof userPhraseSchema>;

// ----------------------------------------------------------------------

export const wordsSchema = z.object({
	words: words
});

export type TWordsSchema = z.infer<typeof wordsSchema>;
