import { create } from "@bufbuild/protobuf";
import {
  ToDoItemSchema,
  UpdateToDoResponseSchema,
  type UpdateToDoRequest,
  type UpdateToDoResponse,
} from "../../../shared/sdk/todo/v1/todo_handler_pb";
import type { UpdateToDo, ToDo } from "../../core/db/schema";

export function requestToDb(
  request: UpdateToDoRequest,
  userId: string
): UpdateToDo {
  return {
    userId: userId,
    title: request.title,
    completed: request.isCompleted,
  };
}

export function dbToResponse(entry: ToDo): UpdateToDoResponse {
  return create(UpdateToDoResponseSchema, {
    item: create(ToDoItemSchema, {
      id: entry.id,
      title: entry.title,
      isCompleted: entry.completed,
    }),
  });
}
