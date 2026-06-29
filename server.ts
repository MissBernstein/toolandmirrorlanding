import express, { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import fs from "fs";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini client lazily or safely
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }

  // API endpoint for analyzing relationship to AI
  app.post("/api/reflect", async (req: Request, res: Response): Promise<void> => {
    try {
      const { reflection } = req.body;

      if (!reflection || typeof reflection !== "string" || reflection.trim().length < 5) {
        res.status(400).json({ error: "Please write a slightly longer reflection to begin the mirror." });
        return;
      }

      if (!ai) {
        res.status(503).json({
          error: "Gemini API key is not configured on the server. Please add your GEMINI_API_KEY in the Secrets panel."
        });
        return;
      }

      const prompt = `
      You are Leyla Stuber, a vocal coach, singer, life and relationship coach, shaman, writer, and creator of the book "Between Tool and Mirror".
      Analyze the following human-AI reflection text written by a user about how they interact with, rely on, or feel about AI systems.
      
      User's Reflection:
      "${reflection}"

      Analyze their relationship with AI through Leyla's core framework:
      1. Tool (AI used strictly for utility, productivity, tasks; absolute intellectual boundaries).
      2. Mirror (AI used for self-reflection, journaling, externalizing thoughts, brainstorming, looking deeper at oneself).
      3. Companion (AI treated as a friend, conversational partner, conversational comfort, emotional mirror; risk of projection).
      4. Oracle (AI treated as a source of truth, authority, guidance, wisdom, making hard decisions, or telling the user what to think/be; risk of surrendering authority).

      Analyze their text and generate the following JSON-compliant fields:
      - archetype: Name the dominant archetype ("Tool", "Mirror", "Companion", or "Oracle") that represents their primary mode in this reflection.
      - percentageBreakdown: Assign percentages reflecting the proportions of Tool, Mirror, Companion, and Oracle in their text (the total MUST equal 100).
      - psychologicalInsight: A deeply soulful, compassionate, yet psychologically precise analysis (2-3 sentences) of how this dynamic affects their creative or cognitive health.
      - shamanicWarning: A mindful or shamanic perspective warning them about the energetic trap of this mode. Talk about how they can maintain awareness, sovereignty, and prevent normalized dependence, especially if Oracle is high (the danger of surrendering authority).
      - somaticPractice: A specific, short, practical voice, breath, or bodily somatic practice (2 sentences) to ground their nervous system before engaging with AI. Make it vocal or musical, referencing Leyla's vocal/singer background.
      - journalPrompt: A beautiful, open-ended question for further journaling.

      Respond in pure JSON matching the requested schema. Use a gentle, deep, wise, warm, and clear tone. Avoid buzzwords. Speak directly to "you".
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          temperature: 1.0,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              archetype: { type: Type.STRING },
              percentageBreakdown: {
                type: Type.OBJECT,
                properties: {
                  Tool: { type: Type.INTEGER },
                  Mirror: { type: Type.INTEGER },
                  Companion: { type: Type.INTEGER },
                  Oracle: { type: Type.INTEGER },
                },
                required: ["Tool", "Mirror", "Companion", "Oracle"],
              },
              psychologicalInsight: { type: Type.STRING },
              shamanicWarning: { type: Type.STRING },
              somaticPractice: { type: Type.STRING },
              journalPrompt: { type: Type.STRING },
            },
            required: [
              "archetype",
              "percentageBreakdown",
              "psychologicalInsight",
              "shamanicWarning",
              "somaticPractice",
              "journalPrompt"
            ],
          },
        },
      });

      const text = response.text;
      if (!text) {
        throw new Error("Empty response from AI engine");
      }

      res.setHeader("Content-Type", "application/json");
      res.status(200).send(text);
    } catch (error: any) {
      console.error("Error in /api/reflect:", error);
      res.status(500).json({ error: error.message || "An error occurred during reflection analysis." });
    }
  });

  // Health check API
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", mode: process.env.NODE_ENV || "development" });
  });

  // Handle static assets & Vite
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);

    app.get("*", async (req, res, next) => {
      if (req.originalUrl.startsWith("/api")) {
        return next();
      }
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(process.cwd(), "index.html"), "utf-8");
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ "Content-Type": "text/html" }).end(template);
      } catch (e) {
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
