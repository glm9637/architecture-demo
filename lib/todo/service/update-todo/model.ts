import type { ToDo } from "../../core/db/schema";

export type ToDoCompleted = Pick<ToDo, "completed">;
