// NON-VALIDATION SCHEMAS

export type TUserStatsCollectionSchema = {
	phrases: Record<string, number>; // number of phrases
	attempts: Record<string, number>; // number of attempts
	solved_phrases: Record<string, number>; // number of solved phrases
	percentage_phrases_solved: Record<string, number>;
	average_attempts_for_solve: Record<string, number>;
	date_data: Record<string, Record<string, { complete: boolean; data: TUserStatsDateDataSchema[] }>>;
};

export type TUserStatsDateDataSchema = {
	date: string;
	phrase: string;
	creator: string | null;
	attempts: number;
	solved: boolean;
};

export type TUserPhraseManagementCollectionSchema = {
	date_data: Record<string, Record<string, TUserPhraseManagementDateDataSchema>>;
};

export type TUserPhraseManagementDateDataSchema = {
	phrase_id: number;
	phrase: string;
	hint: string | null;
};
