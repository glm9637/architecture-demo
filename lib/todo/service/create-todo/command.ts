import type {
  CreateToDoRequest,
  CreateToDoResponse,
} from "../../../shared/sdk/todo/v1/todo_handler_pb";
import { dbToResponse, requestToDb } from "./mapper";
import { insertToDo } from "./query";

export async function createToDoCommand(
  params: CreateToDoRequest,
  userId: string
): Promise<CreateToDoResponse> {
  const data = requestToDb(params, userId);
  const result = await insertToDo(data);
  return dbToResponse(result!);
}
