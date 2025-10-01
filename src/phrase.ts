import { z } from 'zod';

export const phraseSchema = z.object({
  phrase_id: z.number(),
  phrase: z.string().min(1, 'Phrase is required').max(255, 'Phrase cannot be more than 255 characters'),
  hint: z.string().max(255, 'Hint cannot be more than 255 characters').nullable(),
  date: z.string().regex(/^([1-9]|1[0-2])-([1-9]|[12]\d|3[01])-\d{4}$/, {
    message: "Date must be in format m-d-yyyy",
  }),
  from_user: z.string().nullable(),
  to_user: z.string().nullable(),
});

export type TPhraseObject = z.infer<typeof phraseSchema>;
