import type {
  CreateToDoRequest,
  DeleteToDoRequest,
  GetToDosRequest,
  ToDoService,
  UpdateToDoRequest,
} from "../../shared/sdk/todo/v1/todo_handler_pb";
import type { ServiceImpl, HandlerContext } from "@connectrpc/connect";
import { getUserId } from "../../shared/auth";
import { updateToDoCommand } from "./update-todo";
import { createToDoCommand } from "./create-todo";

export const todoService: ServiceImpl<typeof ToDoService> = {
  async createToDo(req: CreateToDoRequest, context: HandlerContext) {
    return await createToDoCommand(req, getUserId(context));
  },

  async getToDos(req: GetToDosRequest, context: HandlerContext) {
    throw new Error("err");
  },

  async updateToDo(req: UpdateToDoRequest, context: HandlerContext) {
    return await updateToDoCommand(req, getUserId(context));
  },

  async deleteToDo(req: DeleteToDoRequest, context: HandlerContext) {
    throw new Error("err");
  },
};
