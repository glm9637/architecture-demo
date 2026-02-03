import { and, eq } from "drizzle-orm";
import { db } from "../../../shared/db";
import { todos, type ToDo, type UpdateToDo } from "../../core/db/schema";
import type { ToDoCompleted } from "./model";

export async function updateToDo(
  todo: UpdateToDo,
  id: string,
  userId: string
): Promise<ToDo | undefined> {
  const [updatedItem] = await db
    .update(todos)
    .set(todo)
    .where(and(eq(todos.id, id), eq(todos.userId, userId)))
    .returning();

  return updatedItem;
}

export async function getToDo(
  id: string,
  userId: string
): Promise<ToDoCompleted | undefined> {
  const [result] = await db
    .select({ completed: todos.completed })
    .from(todos)
    .where(and(eq(todos.id, id), eq(todos.userId, userId)));
  return result;
}
