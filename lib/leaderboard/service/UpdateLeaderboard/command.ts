import type {
  UpdateLeaderboardRequest,
  UpdateLeaderboardResponse,
} from "./model";
import { decrementScore, incrementScore } from "./query";

export async function updateLeaderboardCommand(
  params: UpdateLeaderboardRequest
): Promise<UpdateLeaderboardResponse> {
  if (params.increase) {
    await incrementScore(params.userId);
  }
  if (params.decrease) {
    await decrementScore(params.userId);
  }
  return { success: true };
}
