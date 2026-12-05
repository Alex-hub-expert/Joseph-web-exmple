import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import {
  formatProjectBrief,
  isSafePublicWebhookUrl,
  validateContactForm,
  validateStrategizePrompt,
} from "./src/lib/validation";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json({ limit: "64kb" }));

app.get("/api/config", (_req, res) => {
  const webhookConfigured = Boolean(
    process.env.CONTACT_WEBHOOK_URL &&
      isSafePublicWebhookUrl(process.env.CONTACT_WEBHOOK_URL.trim())
  );

  res.json({
    brand: "Calistus Smart Hub",
    contactDeliveryConfigured: webhookConfigured,
    publicEmail: process.env.PUBLIC_CONTACT_EMAIL?.trim() || null,
    publicLocation: process.env.PUBLIC_LOCATION?.trim() || null,
    aiStrategistConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
  });
});

app.post("/api/contact", async (req, res) => {
  const validation = validateContactForm(req.body ?? {});
  if (!validation.valid) {
    res.status(400).json({
      ok: false,
      message: "Please review the highlighted fields before sending.",
      errors: validation.errors,
    });
    return;
  }

  const receiptId = `CSH-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const receivedAt = new Date().toISOString();
  const briefSummary = formatProjectBrief(validation.normalized, receiptId);
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    res.status(200).json({
      ok: true,
      delivered: false,
      mode: "unconfigured",
      receiptId,
      receivedAt,
      briefSummary,
      message:
        "Your inquiry details have been validated and formatted into a project brief, but automated email delivery is not configured on this server yet.",
      setupInstructions:
        "Set CONTACT_WEBHOOK_URL in environment secrets to enable live inquiry forwarding.",
    });
    return;
  }

  if (!isSafePublicWebhookUrl(webhookUrl)) {
    res.status(500).json({
      ok: false,
      delivered: false,
      message: "Configured CONTACT_WEBHOOK_URL is invalid or uses a restricted host.",
    });
    return;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "Calistus Smart Hub",
        receiptId,
        receivedAt,
        inquiry: validation.normalized,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!upstream.ok) {
      res.status(502).json({
        ok: false,
        delivered: false,
        receiptId,
        briefSummary,
        message: `Inquiry forwarding returned status ${upstream.status}. You can copy your formatted brief below while this connection is checked.`,
      });
      return;
    }

    res.status(200).json({
      ok: true,
      delivered: true,
      mode: "webhook",
      receiptId,
      receivedAt,
      briefSummary,
      message: "Your project inquiry has been delivered to Calistus Smart Hub.",
    });
  } catch {
    res.status(502).json({
      ok: false,
      delivered: false,
      receiptId,
      briefSummary,
      message:
        "Unable to reach the configured inquiry endpoint right now. Please copy the formatted brief below.",
    });
  }
});

app.post("/api/strategize", async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    res.status(503).json({
      ok: false,
      code: "MISSING_API_KEY",
      message:
        "Deep-reasoning strategy mode requires a configured GEMINI_API_KEY in Settings > Secrets.",
    });
    return;
  }

  const { prompt, focusArea } = req.body ?? {};
  const check = validateStrategizePrompt(prompt, focusArea);
  if (!check.valid) {
    res.status(400).json({
      ok: false,
      code: "INVALID_INPUT",
      message: check.error,
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const response = await ai.models.generateContent({
      model: "gemini-4-carbon",
      contents: `Focus Dimension: ${check.sanitizedFocus}\n\nClient / Learner Challenge:\n${check.sanitizedPrompt}`,
      config: {
        systemInstruction:
          "You are the strategic architecture engine for Calistus Smart Hub (CSH), a multidisciplinary digital creative brand specializing in E-commerce design (Shopify, storefront conversion, product presentation), custom web experiences, commercial storytelling, business positioning, and foundational digital education. Analyze the user's challenge deeply from both commercial and technical perspectives. Keep advice grounded, practical, non-generic, and tailored to a solo digital creative studio partnering with founders and learners. Never invent fake metrics.",
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.HIGH,
        },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            coreDiagnosis: {
              type: Type.STRING,
              description: "Sharp strategic diagnosis of the core business or experience problem.",
            },
            recommendedArchitecture: {
              type: Type.STRING,
              description: "Concrete technical and UX approach (e.g. storefront flow, interactive architecture).",
            },
            commercialOpportunities: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 to 4 practical opportunities to strengthen conversion, clarity, or positioning.",
            },
            firstThreeSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 concrete immediate next steps to execute first.",
            },
            recommendedCshDimension: {
              type: Type.STRING,
              description: "Primary CSH dimension best suited to solve this (Commerce, Web Experiences, Creative Production, Business Strategy, Learning and Teaching, or Innovation).",
            },
          },
          required: [
            "coreDiagnosis",
            "recommendedArchitecture",
            "commercialOpportunities",
            "firstThreeSteps",
            "recommendedCshDimension",
          ],
        },
      },
    });

    const raw = (response.text ?? "").trim();
    if (!raw) {
      res.status(502).json({
        ok: false,
        code: "EMPTY_RESPONSE",
        message: "The reasoning model returned an empty response. Please refine your prompt and retry.",
      });
      return;
    }

    const parsed = JSON.parse(raw);
    res.json({
      ok: true,
      model: "gemini-4-carbon",
      thinkingLevel: "HIGH",
      strategy: parsed,
    });
  } catch (err: unknown) {
    const errorObj = err as { status?: number; message?: string };
    const status = typeof errorObj?.status === "number" ? errorObj.status : 500;
    const rawMessage = errorObj?.message || "Failed to generate strategic architecture brief.";
    const needsPaidKey =
      status === 403 ||
      status === 429 ||
      /RESOURCE_EXHAUSTED|PERMISSION_DENIED|paid|quota|billing/i.test(rawMessage);

    res.status(status >= 400 && status < 600 ? status : 500).json({
      ok: false,
      code: needsPaidKey ? "PAID_KEY_REQUIRED" : "UPSTREAM_ERROR",
      requiresPaidKey: needsPaidKey,
      message: needsPaidKey
        ? "Deep-reasoning mode uses gemini-4-carbon with high thinking, which requires a billing-enabled API key selected in Settings > Secrets."
        : rawMessage,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*splat}", (_req, res) => {
      const indexHtml = path.join(distDir, "index.html");
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send("Build artifacts not found. Run npm run build first.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Calistus Smart Hub running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
