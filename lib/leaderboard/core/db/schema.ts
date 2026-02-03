import { pgSchema, uuid, integer } from "drizzle-orm/pg-core";

// Define the physical schema in Postgres
export const leaderboardSchema = pgSchema("leaderboard");

export const rankings = leaderboardSchema.table("rankings", {
  userId: uuid("user_id").primaryKey(),
  score: integer("score").notNull().default(0),
});
