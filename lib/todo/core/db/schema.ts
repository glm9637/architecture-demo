import type { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { uuid, text, boolean, pgSchema } from "drizzle-orm/pg-core";

export const todoSchema = pgSchema("todo");

export const todos = todoSchema.table("todos", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  completed: boolean("completed").default(false).notNull(),
  userId: text("user_id").notNull(),
});

export type ToDo = InferSelectModel<typeof todos>;

export type NewToDo = InferInsertModel<typeof todos>;
export type UpdateToDo = Omit<Partial<ToDo>, "id">;
