import type { AIModel } from "@/lib/api/groq";

export type ModelCategory = "chat" | "search";

export type AppModel = {
  id: AIModel;
  displayName: string;
  description: string;
  provider: "gemini" | "groq" | "openrouter" | "faq";
  category: ModelCategory[];
};

export const ALL_MODELS: AppModel[] = [
  {
    id: "gemini-2.0-flash",
    displayName: "Gemini 2.0 Flash",
    description: "Google AI — best for Hindi farming advice with live data",
    provider: "gemini",
    category: ["chat", "search"],
  },
  {
    id: "gemini-1.5-flash",
    displayName: "Gemini 1.5 Flash",
    description: "Stable Google AI model — reliable fallback",
    provider: "gemini",
    category: ["chat"],
  },
  {
    id: "gemini-2.0-flash-lite",
    displayName: "Gemini 2.0 Flash Lite",
    description: "Fastest Google AI — good on slow mobile networks",
    provider: "gemini",
    category: ["chat"],
  },
  {
    id: "llama-3.3-70b-versatile",
    displayName: "Groq Llama 3.3 70B",
    description: "Fast general-purpose reasoning for farming help",
    provider: "groq",
    category: ["chat"],
  },
  {
    id: "mixtral-8x7b-32768",
    displayName: "Groq Mixtral 8x7B",
    description: "Lightweight Groq model for faster responses",
    provider: "groq",
    category: ["chat"],
  },
  {
    id: "meta-llama/llama-4-scout",
    displayName: "OpenRouter Llama 4 Scout",
    description: "Balanced quality model via OpenRouter",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "google/gemma-3-27b-it",
    displayName: "Gemma 3 27B (OpenRouter)",
    description: "Google Gemma 3 — excellent for conversational AI",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "google/gemma-3-4b-it",
    displayName: "Gemma 3 4B (OpenRouter)",
    description: "Fast Gemma 3 — good for quick responses",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "perplexity/sonar-online",
    displayName: "Perplexity Sonar Online",
    description: "Live web-search style answers",
    provider: "openrouter",
    category: ["chat", "search"],
  },
  {
    id: "faq-mode",
    displayName: "Offline FAQ",
    description: "Fallback mode without external API keys",
    provider: "faq",
    category: ["chat"],
  },
];
