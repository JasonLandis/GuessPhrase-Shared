import { z } from 'zod';

export const phraseSchema = z.object({
	phrase_id: z.number().nullable(),
	phrase: z.string().min(1, 'Phrase is required').max(255, 'Phrase cannot be more than 255 characters'),
	hint: z.string().max(255, 'Hint cannot be more than 255 characters').nullable(),
	date: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, {
		message: 'Date must be in format YYYY-MM-DD'
	}),
	from_user: z.string().nullable(),
	to_user: z.string().nullable()
});

export type TPhraseSchema = z.infer<typeof phraseSchema>;

export const dateSchema = z.object({
	date: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, {
		message: 'Date must be in format YYYY-MM-DD'
	})
});

export type TDateSchema = z.infer<typeof dateSchema>;
