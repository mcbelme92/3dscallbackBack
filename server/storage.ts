import { db } from "./db";
import { callbacks, type InsertCallback, type Callback } from "@shared/schema";
import { desc, eq } from "drizzle-orm";

export interface IStorage {
  getCallbacks(): Promise<Callback[]>;
  getCallbackByMd(md: string): Promise<Callback | undefined>;
  createCallback(callback: InsertCallback): Promise<Callback>;
}

export class DatabaseStorage implements IStorage {
  async getCallbacks(): Promise<Callback[]> {
    return await db.select().from(callbacks).orderBy(desc(callbacks.createdAt));
  }

  async getCallbackByMd(md: string): Promise<Callback | undefined> {
    const [callback] = await db
      .select()
      .from(callbacks)
      .where(eq(callbacks.md, md))
      .orderBy(desc(callbacks.createdAt))
      .limit(1);
    return callback;
  }

  async createCallback(insertCallback: InsertCallback): Promise<Callback> {
    const [callback] = await db
      .insert(callbacks)
      .values(insertCallback)
      .returning();
    return callback;
  }
}

export const storage = new DatabaseStorage();
