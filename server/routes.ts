import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertGestureHistorySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/gestures/recent", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const gestures = await storage.getRecentGestures(limit);
      res.json(gestures);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch gestures" });
    }
  });

  app.post("/api/gestures", async (req, res) => {
    try {
      const validatedData = insertGestureHistorySchema.parse(req.body);
      const gesture = await storage.saveGesture(validatedData);
      res.json(gesture);
    } catch (error) {
      res.status(400).json({ error: "Invalid gesture data" });
    }
  });

  app.delete("/api/gestures", async (req, res) => {
    try {
      await storage.clearHistory();
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to clear history" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
