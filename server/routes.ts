import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import express from "express";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // 3DS Callback Endpoint
  app.post(api.callbacks.receive3ds.path, async (req, res) => {
    console.log("📩 3DS CALLBACK RECIBIDO");
    console.log("Body:", req.body);

    // Persist to DB
    try {
      await storage.createCallback({
        body: req.body
      });
    } catch (e) {
      console.error("Failed to save callback:", e);
      // We still return OK to the webhook provider
    }

    res.send("OK");
  });

  // API to list callbacks for frontend
  app.get(api.callbacks.list.path, async (req, res) => {
    const items = await storage.getCallbacks();
    res.json(items);
  });

  return httpServer;
}
