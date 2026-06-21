import type { AIModel } from "@/lib/api/groq";

export type ModelCategory = "chat" | "search";

export type AppModel = {
  id: AIModel;
  displayName: string;
  description: string;
  provider: "gemini" | "groq" | "openrouter" | "perplexity" | "faq" | "local";
  category: ModelCategory[];
};

export const ALL_MODELS: AppModel[] = [
  // ─── Google Gemini Models ───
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
  // ─── OpenAI GPT Models ───
  {
    id: "openai/gpt-4o-mini",
    displayName: "GPT-4o Mini",
    description: "OpenAI's most efficient model — fast & smart",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "openai/gpt-3.5-turbo",
    displayName: "GPT-3.5 Turbo",
    description: "Reliable OpenAI model for general tasks",
    provider: "openrouter",
    category: ["chat"],
  },
  // ─── Anthropic Claude Models ───
  {
    id: "anthropic/claude-3.5-sonnet",
    displayName: "Claude 3.5 Sonnet",
    description: "Anthropic's most capable model — excellent reasoning",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "anthropic/claude-3-haiku",
    displayName: "Claude 3 Haiku",
    description: "Fast Claude model for quick responses",
    provider: "openrouter",
    category: ["chat"],
  },
  // ─── Groq Fast Models ───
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
  // ─── Meta Llama Models (OpenRouter) ───
  {
    id: "meta-llama/llama-4-scout",
    displayName: "Llama 4 Scout",
    description: "Latest Meta Llama 4 — cutting-edge performance",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "meta-llama/llama-3.3-70b-instruct",
    displayName: "Llama 3.3 70B",
    description: "High-quality Llama model for complex tasks",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "meta-llama/llama-3.1-405b-instruct",
    displayName: "Llama 3.1 405B",
    description: "Massive model — best for deep reasoning",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "meta-llama/llama-3.1-70b-instruct",
    displayName: "Llama 3.1 70B",
    description: "Balanced performance and speed",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "meta-llama/llama-3.1-8b-instruct",
    displayName: "Llama 3.1 8B",
    description: "Fast Llama model for quick responses",
    provider: "openrouter",
    category: ["chat"],
  },
  // ─── Google Gemma Models ───
  {
    id: "google/gemma-3-27b-it",
    displayName: "Gemma 3 27B",
    description: "Google Gemma 3 — excellent for conversational AI",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "google/gemma-3-4b-it",
    displayName: "Gemma 3 4B",
    description: "Fast Gemma 3 — good for quick responses",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "google/gemma-2-9b-it",
    displayName: "Gemma 2 9B",
    description: "Efficient Gemma 2 model",
    provider: "openrouter",
    category: ["chat"],
  },
  // ─── Mistral AI Models ───
  {
    id: "mistralai/mistral-nemo",
    displayName: "Mistral Nemo",
    description: "Advanced Mistral model with strong reasoning",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "mistralai/mistral-7b-instruct",
    displayName: "Mistral 7B",
    description: "Efficient open-source model",
    provider: "openrouter",
    category: ["chat"],
  },
  // ─── Qwen Models ───
  {
    id: "qwen/qwen-2.5-32b-instruct",
    displayName: "Qwen 2.5 32B",
    description: "Alibaba's powerful multilingual model",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "qwen/qwen-2.5-14b-instruct",
    displayName: "Qwen 2.5 14B",
    description: "Balanced Qwen model for various tasks",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "qwen/qwen-72b-chat",
    displayName: "Qwen 72B",
    description: "Large Qwen model for complex queries",
    provider: "openrouter",
    category: ["chat"],
  },
  // ─── Perplexity Search Models ───
  {
    id: "perplexity/sonar-online",
    displayName: "Perplexity Sonar Online",
    description: "Live web-search style answers",
    provider: "perplexity",
    category: ["chat", "search"],
  },
  {
    id: "perplexity/sonar-small-online",
    displayName: "Perplexity Sonar Small",
    description: "Fast live search with web access",
    provider: "perplexity",
    category: ["chat", "search"],
  },
  {
    id: "perplexity/pplx-7b-online",
    displayName: "Perplexity PPLX 7B",
    description: "Lightweight search-enabled model",
    provider: "perplexity",
    category: ["chat", "search"],
  },
  // ─── Cohere Models ───
  {
    id: "cohere/command-r-plus",
    displayName: "Command R Plus",
    description: "Cohere's flagship model — excellent for RAG",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "cohere/command-r",
    displayName: "Command R",
    description: "Efficient Cohere model for general tasks",
    provider: "openrouter",
    category: ["chat"],
  },
  // ─── Other Advanced Models ───
  {
    id: "01-ai/yi-large",
    displayName: "Yi Large",
    description: "01-AI's large model for complex reasoning",
    provider: "openrouter",
    category: ["chat"],
  },
  {
    id: "nousresearch/nous-hermes-2-mixtral-8x7b-dpo",
    displayName: "Hermes 2 Mixtral",
    description: "Fine-tuned model for instruction following",
    provider: "openrouter",
    category: ["chat"],
  },
  // ─── FAQ Fallback ───
  {
    id: "faq-mode",
    displayName: "Offline FAQ",
    description: "Fallback mode without external API keys",
    provider: "faq",
    category: ["chat"],
  },
  // ─── Local browser AI (Transformers.js, no API key) ───
  {
    id: "local/qwen2.5-0.5b",
    displayName: "Qwen 2.5 0.5B (Local)",
    description: "Fastest local model — ~350MB, runs entirely in-browser",
    provider: "local",
    category: ["chat"],
  },
  {
    id: "local/tinyllama-1.1b",
    displayName: "TinyLlama 1.1B (Local)",
    description: "Balanced local model — ~700MB, good for farming Q&A",
    provider: "local",
    category: ["chat"],
  },
  {
    id: "local/gemma-2-2b",
    displayName: "Gemma 2 2B (Local)",
    description: "Best quality local model — ~1.5GB, detailed agri advice",
    provider: "local",
    category: ["chat"],
  },
];
