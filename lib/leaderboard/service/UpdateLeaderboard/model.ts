export type UpdateLeaderboardRequest = {
  userId: string;
} & (
  | { increase: boolean; decrease?: never }
  | { decrease: boolean; increase?: never }
);

export interface UpdateLeaderboardResponse {
  success: boolean;
}
