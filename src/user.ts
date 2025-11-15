// NON-VALIDATION SCHEMAS

export type TUserStatsCollectionSchema = {
	phrases: Record<number | string, number>;
	attempts: Record<number | string, number>;
	solved_phrases: Record<number | string, number>;
	percentage_phrases_solved: Record<number | string, number>;
	average_attempts_for_solve: Record<number | string, number>;
	date_data: Record<number | string, Record<string, TUserStatsDateDataSchema>>;
};

export type TUserStatsDateDataSchema = {
	date: string;
	phrase: string;
	creator: string | null;
	attempts: number;
	solved: 'X' | '';
};
