import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import express from "express";

// Mock helper functions (User should provide the real ones or we can define them here)
// For now, I'll define placeholders that the user can replace with their actual CyberSource logic
async function payerValidate(data: any) {
  console.log("Mocking payerValidate with:", data);
  return { status: "SUCCESS" };
}

async function takeAction(data: any) {
  console.log("Mocking takeAction with:", data);
  return { status: "ACCEPTED" };
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // 3DS Callback Endpoint
  app.post(api.callbacks.receive3ds.path, async (req, res) => {
    console.log("📩 3DS CALLBACK RECIBIDO");
    console.log("Body:", req.body);

    const { MD, TransactionId } = req.body;

    console.log("🧩 MD (payment):", MD);
    console.log("🔐 3DS TransactionId:", TransactionId);

    try {
      // 1️⃣ VALIDATE (3DS)
      const validateResp = await payerValidate({
        clientReferenceInformation: {
          code: MD,
        },
        consumerAuthenticationInformation: {
          authenticationTransactionId: TransactionId,
        },
      });

      console.log("✅ VALIDATE OK", validateResp.status);

      // 2️⃣ CAPTURE
      const captureResp = await takeAction({
        idtransaction: MD,
        decision: "ACCEPT",
      });

      console.log("💰 CAPTURE OK");

      // Persist to DB for the dashboard
      await storage.createCallback({
        body: {
          ...req.body,
          validationStatus: validateResp.status,
          captureStatus: "SUCCESS"
        }
      });

      res.send("OK");
    } catch (err) {
      console.error("❌ Error 3DS", err);
      
      // Save error state to DB too
      try {
        await storage.createCallback({
          body: {
            ...req.body,
            error: err instanceof Error ? err.message : String(err)
          }
        });
      } catch (e) {
        console.error("Failed to save error callback:", e);
      }

      res.status(500).send("3DS FAILED");
    }
  });

  // API to list callbacks for frontend
  app.get(api.callbacks.list.path, async (req, res) => {
    const items = await storage.getCallbacks();
    res.json(items);
  });

  return httpServer;
}
