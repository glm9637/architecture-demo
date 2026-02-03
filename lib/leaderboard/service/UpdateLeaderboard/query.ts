import { sql } from "drizzle-orm";
import { db } from "../../../shared/db";
import { rankings } from "../../core/db/schema";

export async function incrementScore(userId: string) {
  await db
    .insert(rankings)
    .values({
      userId: userId,
      score: 1,
    })
    .onConflictDoUpdate({
      target: rankings.userId,
      set: {
        score: sql`${rankings.score} + 1`,
      },
    });
}

export async function decrementScore(userId: string) {
  await db
    .insert(rankings)
    .values({
      userId: userId,
      score: 1,
    })
    .onConflictDoUpdate({
      target: rankings.userId,
      set: {
        score: sql`${rankings.score} - 1`,
      },
    });
}
