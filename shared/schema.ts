import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const gestureHistory = pgTable("gesture_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  gesture: text("gesture").notNull(),
  confidence: integer("confidence").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertGestureHistorySchema = createInsertSchema(gestureHistory).pick({
  gesture: true,
  confidence: true,
});

export type InsertGestureHistory = z.infer<typeof insertGestureHistorySchema>;
export type GestureHistory = typeof gestureHistory.$inferSelect;

export interface DetectedGesture {
  gesture: string;
  confidence: number;
  timestamp: Date;
}

export interface CameraState {
  isActive: boolean;
  isDetecting: boolean;
  error: string | null;
  deviceId?: string;
}
