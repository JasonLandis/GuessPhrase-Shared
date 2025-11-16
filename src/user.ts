// NON-VALIDATION SCHEMAS

export type TUserStatsCollectionSchema = {
	phrases: Record<string, number>;
	attempts: Record<string, number>;
	solved_phrases: Record<string, number>;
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
