require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const jsonrepair = require("jsonrepair");
const crypto = require("crypto");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));

function deepParseJson(json) {
  let depth = 0;
  const maxDepth = 5;

  while (typeof json === "string" && depth < maxDepth) {
    try {
      json = JSON.parse(json);
      depth++;
    } catch {
      break;
    }
  }

  return json;
}

/**
 * Helper to call LLM chat completion with fallback.
 * Tries OpenRouter (free/paid) first, then falls back to Fireworks.
 */
const callChatCompletionWithFallback = async ({ messages, maxTokens = 2048, temperature = 0.3 }) => {
  const providers = [];

  // 1. OpenRouter (Primary)
  const openrouterAPIKey = process.env.OPENROUTER_API_KEY;
  if (openrouterAPIKey && openrouterAPIKey !== "null") {
    // Free model first
    providers.push({
      name: "openrouter-free",
      url: "https://openrouter.ai/api/v1/chat/completions",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openrouterAPIKey}`,
        "HTTP-Referer": "https://anosys.ai",
        "X-OpenRouter-Title": "AnoSys Toolkit Translation",
      },
      data: {
        model: "google/gemma-4-26b-a4b-it:free",
        max_tokens: maxTokens,
        temperature,
        messages,
      },
    });

    // Paid fallback model
    providers.push({
      name: "openrouter-paid",
      url: "https://openrouter.ai/api/v1/chat/completions",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openrouterAPIKey}`,
        "HTTP-Referer": "https://anosys.ai",
        "X-OpenRouter-Title": "AnoSys Toolkit Translation",
      },
      data: {
        model: "openai/gpt-oss-120b",
        max_tokens: maxTokens,
        temperature,
        messages,
      },
    });
  }

  // 2. Fireworks (Fallback)
  const fireworksToken = process.env.FIREWORKS_TOKEN;
  if (fireworksToken && fireworksToken !== "null") {
    providers.push({
      name: "fireworks",
      url: "https://api.fireworks.ai/inference/v1/chat/completions",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${fireworksToken}`,
      },
      data: {
        model: "accounts/fireworks/models/gpt-oss-120b",
        max_tokens: maxTokens,
        temperature,
        messages,
      },
    });
  }

  if (providers.length === 0) {
    throw new Error("No LLM providers configured");
  }

  let lastError = null;
  for (const provider of providers) {
    try {
      console.log(`[Translation] Attempting request using ${provider.name} with model ${provider.data.model}`);
      const response = await axios({
        method: "post",
        url: provider.url,
        headers: provider.headers,
        data: provider.data,
        timeout: 45000,
      });

      if (!response.data || !response.data.choices || response.data.choices.length === 0) {
        throw new Error(`No choices returned from ${provider.name}`);
      }

      const content = response.data.choices[0].message.content;
      if (!content) {
        throw new Error(`Empty content returned from ${provider.name}`);
      }

      return {
        content: content.trim(),
        model: response.data.model || provider.data.model,
        provider: provider.name,
        usage: response.data.usage || null,
      };
    } catch (err) {
      let errorMsg = err.message || String(err);
      if (err.response && err.response.data) {
        const details = typeof err.response.data === "object" ? JSON.stringify(err.response.data) : err.response.data;
        errorMsg += ` (Response: ${details})`;
      }
      console.warn(`[Translation] ⚠️ Request failed with ${provider.name}: ${errorMsg}`);
      lastError = err;
    }
  }

  throw lastError || new Error("All fallback providers failed");
};

app.post("/api/format", (req, res) => {
  const { input } = req.body;

  try {
    const repaired = jsonrepair(input);
    let parsed = JSON.parse(repaired);
    parsed = deepParseJson(parsed);
    const pretty = JSON.stringify(parsed, null, 2);
    res.json({ success: true, output: pretty });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: `Failed to parse JSON: ${err.message}`,
    });
  }
});

app.post("/api/md5", (req, res) => {
  const { input } = req.body;
  if (!input) return res.status(400).json({ error: "No input provided" });
  const hash = crypto.createHash("md5").update(input, "utf8").digest("hex");
  res.json({ output: hash });
});

app.post("/api/greeklish-to-greek", async (req, res) => {
  const { input } = req.body;
  if (!input) {
    return res.status(400).json({ error: "No input provided" });
  }

  const messages = [
    {
      role: "system",
      content: "You are an expert AI assistant specializing in Greek language. Your task is to translate the input text written in Greeklish (Greek written using Latin characters) to proper Greek text, with correct accents (τόνους) and orthography.\n\nKey guidelines:\n1. Greeklish is phonetic—it is based on how words sound when spoken in Greek, not direct letter-by-letter translation.\n2. Under no circumstances should you split single Greeklish words into separate Greek words (for example, \"episinapto\" is the single word \"επισυνάπτω\", do not translate it as two words like \"επίσης απαντώ\").\n3. Ensure proper grammar, syntax, declensions, and case agreements (for example, \"apo tin Peiraios\" should be \"από την Πειραιώς\", not \"από την Πειραιάς\").\n4. Correct any spelling, typing, or grammar mistakes from the input, but preserve the exact meaning.\n5. Provide only the final translated Greek text, without any additional explanations, notes, or chat chatter. Double check the output for correctness and natural Greek flow."
    },
    {
      role: "user",
      content: input
    }
  ];

  try {
    const result = await callChatCompletionWithFallback({ messages });
    res.json({
      output: result.content,
      provider: result.provider,
      model: result.model,
      usage: result.usage
    });
  } catch (err) {
    console.error("Translation error:", err);
    res.status(500).json({ error: `Translation failed: ${err.message}` });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
