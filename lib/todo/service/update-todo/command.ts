import type {
  UpdateToDoRequest,
  UpdateToDoResponse,
} from "../../../shared/sdk/todo/v1/todo_handler_pb";
import { handleLeaderboard } from "./leaderboard-handler";
import { dbToResponse, requestToDb } from "./mapper";
import { getToDo, updateToDo } from "./query";

export async function updateToDoCommand(
  params: UpdateToDoRequest,
  userId: string
): Promise<UpdateToDoResponse> {
  const data = requestToDb(params, userId);
  const existing = await getToDo(params.id, userId);
  if (existing == null) {
    throw new Error("item does not exist");
  }
  const result = await updateToDo(data, params.id, userId);
  if (result == null) {
    throw new Error("error while updating to do");
  }
  const success = await handleLeaderboard(existing, result, userId);
  if (!success) {
    throw new Error("error while updating the leaderboard");
  }
  return dbToResponse(result);
}
