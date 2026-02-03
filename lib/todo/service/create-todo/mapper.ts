import { create } from "@bufbuild/protobuf";
import {
  CreateToDoResponseSchema,
  ToDoItemSchema,
  type CreateToDoRequest,
  type CreateToDoResponse,
} from "../../../shared/sdk/todo/v1/todo_handler_pb";
import type { NewToDo, ToDo } from "../../core/db/schema";

export function requestToDb(
  request: CreateToDoRequest,
  userId: string
): NewToDo {
  return {
    userId: userId,
    title: request.title,
  };
}

export function dbToResponse(entry: ToDo): CreateToDoResponse {
  return create(CreateToDoResponseSchema, {
    item: create(ToDoItemSchema, {
      id: entry.id,
      title: entry.title,
      isCompleted: entry.completed,
    }),
  });
}
