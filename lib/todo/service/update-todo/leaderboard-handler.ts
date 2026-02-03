import type { ToDo } from "../../core/db/schema";
import { updateLeaderboardIntegration } from "../../integration/leaderboard/update-leaderboard";
import type { ToDoCompleted } from "./model";

export async function handleLeaderboard(
  existing: ToDoCompleted,
  result: ToDo,
  userId: string
) {
  if (existing.completed == result.completed) {
    return true;
  }
  if (result.completed) {
    return await updateLeaderboardIntegration({
      userId: userId,
      increase: true,
    });
  } else {
    return await updateLeaderboardIntegration({
      userId: userId,
      decrease: true,
    });
  }
}
