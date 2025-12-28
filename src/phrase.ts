import { z } from 'zod';
import { username } from './auth.js';

const phrase_id = z.coerce.number();
const phrase = z.preprocess(
	(v) => (typeof v === 'string' ? v.toLowerCase().trim() : v),
	z
		.string()
		.min(1, 'Phrase is required')
		.max(150, 'Phrase cannot be more than 150 characters')
		.regex(/^[A-Za-z]+( [A-Za-z]+)*$/, 'Only letters and single spaces are allowed')
		.refine((v) => v.split(' ').every((word) => word.length <= 15), { message: 'Each word must be 15 characters or less' })
);
const hint = z.string().max(200, 'Hint cannot be more than 200 characters').nullable();
const date = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, {
	message: 'Date must be in format YYYY-MM-DD'
});
const words = z.array(z.string().min(1, 'Word cannot be empty')).min(1, 'At least one word is required');

// VALIDATION SCHEMAS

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

export const wordsSchema = z.object({
	words: words
});

export type TWordsSchema = z.infer<typeof wordsSchema>;

// NON-VALIDATION SCHEMAS

export type TPhraseSchema = {
	phrase_id: number;
	phrase: string;
	hint: string;
	date: string;
};
