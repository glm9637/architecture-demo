import { db } from "../../../shared/db";
import { todos, type NewToDo, type ToDo } from "../../core/db/schema";

export async function insertToDo(todo: NewToDo): Promise<ToDo | undefined> {
  const [newEntry] = await db.insert(todos).values(todo).returning();
  return newEntry;
}
