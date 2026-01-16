import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { nationSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/radar", async (req, res) => {
    try {
      const month = typeof req.query.month === "string" ? req.query.month : undefined;
      const nationParam = typeof req.query.nation === "string" ? req.query.nation : "domestic";
      
      const nationResult = nationSchema.safeParse(nationParam);
      const nation = nationResult.success ? nationResult.data : "domestic";

      const data = await storage.getRadarData(month, nation);
      res.json(data);
    } catch (error) {
      console.error("Error fetching radar data:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/months", async (_req, res) => {
    try {
      const months = await storage.getAvailableMonths();
      res.json({ months });
    } catch (error) {
      console.error("Error fetching months:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  return httpServer;
}
