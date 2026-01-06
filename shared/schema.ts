import { pgTable, text, serial, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const callbacks = pgTable("callbacks", {
  id: serial("id").primaryKey(),
  body: jsonb("body").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCallbackSchema = createInsertSchema(callbacks).omit({ id: true, createdAt: true });

export type Callback = typeof callbacks.$inferSelect;
export type InsertCallback = z.infer<typeof insertCallbackSchema>;
