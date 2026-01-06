import { db } from "./db";
import { callbacks, type InsertCallback, type Callback } from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  getCallbacks(): Promise<Callback[]>;
  createCallback(callback: InsertCallback): Promise<Callback>;
}

export class DatabaseStorage implements IStorage {
  async getCallbacks(): Promise<Callback[]> {
    return await db.select().from(callbacks).orderBy(desc(callbacks.createdAt));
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
