import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "Aotearoa Botanical Chemistry Codex" });
  });

  // Gemini AI Botanical & Rongoā Chemical Query Endpoint
  app.post("/api/gemini/analyze", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({ error: "GEMINI_API_KEY is not configured on server." });
        return;
      }

      const { prompt, plantContext, mode } = req.body;

      if (!prompt) {
        res.status(400).json({ error: "Prompt is required." });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const systemInstruction = `You are the Lead Pharmacognosist and Rongoā Māori Botanical Chemist for the Aotearoa Botanical Medicine Codex.
You provide respectful, highly accurate, scientific, and cultural analysis of native New Zealand flora, their active organic compounds (terpenes, alkaloids, lignans, phenols, triketones), chemical mechanisms of action, and traditional Rongoā Māori preparation protocols (tikanga, karakia, sustainable harvesting).
Maintain an empowering, educational, obsidian-cyber lab tone. Always include both scientific precision and honor traditional rongoā wisdom.`;

      let fullPrompt = prompt;
      if (plantContext) {
        fullPrompt = `[Context Specimen: ${plantContext.nativeName} (${plantContext.botanicalName}), Primary Compound: ${plantContext.primaryActiveCompound}, Class: ${plantContext.chemicalClass}]\nUser Query: ${prompt}`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: fullPrompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      res.status(500).json({ error: err.message || "Failed to analyze botanical chemistry request." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🌿 Aotearoa Codex Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
