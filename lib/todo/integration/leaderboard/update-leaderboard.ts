import {
  updateLeaderboardCommand,
  type UpdateLeaderboardRequest,
} from "../../../leaderboard";

export async function updateLeaderboardIntegration(
  params: UpdateLeaderboardRequest
) {
  return await updateLeaderboardCommand(params);
}
