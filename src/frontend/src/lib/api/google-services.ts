// Google Cloud APIs for Indian farmers — Gemini, Vision, Places, Custom Search, YouTube
// Enable in Google Cloud Console: Generative Language, Maps JavaScript, Places,
// Cloud Vision, Custom Search, YouTube Data API v3

import { withLoicProtection } from "@/lib/lowcProtection";
import type { GroqMessage } from "@/lib/api/groq";

const STORAGE_KEY = "GEMINI_API_KEY";
const TIMEOUT_MS = 30_000;

export type GoogleGeminiModel =
  | "gemini-2.0-flash"
  | "gemini-1.5-flash"
  | "gemini-2.0-flash-lite";

export const GEMINI_MODELS: {
  id: GoogleGeminiModel;
  displayName: string;
  description: string;
}[] = [
  {
    id: "gemini-2.0-flash",
    displayName: "Gemini 2.0 Flash",
    description: "Best for farming advice — fast and accurate",
  },
  {
    id: "gemini-1.5-flash",
    displayName: "Gemini 1.5 Flash",
    description: "Stable fallback model",
  },
  {
    id: "gemini-2.0-flash-lite",
    displayName: "Gemini 2.0 Flash Lite",
    description: "Fastest — good on slow networks",
  },
];

/** Resolve Google API key from env or localStorage */
export function getGoogleApiKey(): string | null {
  try {
    return (
      (import.meta.env.VITE_GOOGLE_API_KEY as string | undefined)?.trim() ||
      (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim() ||
      localStorage.getItem(STORAGE_KEY)?.trim() ||
      null
    );
  } catch {
    return (
      (import.meta.env.VITE_GOOGLE_API_KEY as string | undefined)?.trim() ||
      (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim() ||
      null
    );
  }
}

export function isGoogleApiConfigured(): boolean {
  return !!getGoogleApiKey();
}

// ─── Gemini Chat ─────────────────────────────────────────────────────────────

export async function callGeminiChat(
  messages: GroqMessage[],
  model: GoogleGeminiModel = "gemini-2.0-flash",
  extraContext?: string,
): Promise<string> {
  const apiKey = getGoogleApiKey();
  if (!apiKey) throw new Error("Google API key not configured.");

  const systemMsg = messages.find((m) => m.role === "system");
  const chatMsgs = messages.filter((m) => m.role !== "system");

  let systemText = systemMsg?.content ?? "";
  if (extraContext) {
    systemText += `\n\n--- Live data from Google APIs ---\n${extraContext}`;
  }

  const contents = chatMsgs.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const body: Record<string, unknown> = {
    contents,
    generationConfig: {
      temperature: 0.5,
      maxOutputTokens: 1024,
      topP: 0.9,
    },
  };

  if (systemText) {
    body.systemInstruction = { parts: [{ text: systemText }] };
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const res = await withLoicProtection("gemini-chat", () =>
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    }),
  );

  if (!res) throw new Error("Request blocked by rate limiter.");
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const msg =
      (err as { error?: { message?: string } }).error?.message ??
      `Gemini API error ${res.status}`;
    throw new Error(msg);
  }

  const json = await res.json();
  return (
    json?.candidates?.[0]?.content?.parts?.[0]?.text ??
    "माफ करें, जवाब नहीं मिला। फिर कोशिश करें।"
  );
}

// ─── Places API — mandis, agri shops, KVK centres ────────────────────────────

export interface PlaceResult {
  name: string;
  address: string;
  rating?: number;
  mapsUrl?: string;
}

export async function searchPlaces(
  query: string,
  location?: { lat: number; lng: number },
): Promise<PlaceResult[]> {
  const apiKey = getGoogleApiKey();
  if (!apiKey) return [];

  const params = new URLSearchParams({
    query: `${query} India agriculture mandi`,
    key: apiKey,
  });
  if (location) {
    params.set("location", `${location.lat},${location.lng}`);
    params.set("radius", "50000");
  }

  try {
    const res = await fetch(
      `https://maps.googleapis.com/maps/api/place/textsearch/json?${params}`,
      { signal: AbortSignal.timeout(10_000) },
    );
    if (!res.ok) return [];
    const json = await res.json();
    return (json.results ?? []).slice(0, 5).map(
      (p: {
        name: string;
        formatted_address: string;
        rating?: number;
        place_id: string;
      }) => ({
        name: p.name,
        address: p.formatted_address,
        rating: p.rating,
        mapsUrl: `https://www.google.com/maps/place/?q=place_id:${p.place_id}`,
      }),
    );
  } catch {
    return [];
  }
}

// ─── YouTube Data API — farming tutorials ────────────────────────────────────

export interface YouTubeResult {
  title: string;
  channel: string;
  url: string;
}

export async function searchYouTube(query: string): Promise<YouTubeResult[]> {
  const apiKey = getGoogleApiKey();
  if (!apiKey) return [];

  const params = new URLSearchParams({
    part: "snippet",
    q: `${query} kheti farming hindi`,
    type: "video",
    maxResults: "3",
    relevanceLanguage: "hi",
    key: apiKey,
  });

  try {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/search?${params}`,
      { signal: AbortSignal.timeout(10_000) },
    );
    if (!res.ok) return [];
    const json = await res.json();
    return (json.items ?? []).map(
      (item: {
        id: { videoId: string };
        snippet: { title: string; channelTitle: string };
      }) => ({
        title: item.snippet.title,
        channel: item.snippet.channelTitle,
        url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
      }),
    );
  } catch {
    return [];
  }
}

// ─── Custom Search API — live mandi/news ─────────────────────────────────────

export interface CustomSearchResult {
  title: string;
  snippet: string;
  link: string;
}

export async function customSearch(
  query: string,
): Promise<CustomSearchResult[]> {
  const apiKey = getGoogleApiKey();
  const cx = (import.meta.env.VITE_GOOGLE_CSE_ID as string | undefined)?.trim();
  if (!apiKey || !cx) return [];

  const params = new URLSearchParams({
    key: apiKey,
    cx,
    q: query,
    num: "5",
    lr: "lang_hi|lang_en",
  });

  try {
    const res = await fetch(
      `https://www.googleapis.com/customsearch/v1?${params}`,
      { signal: AbortSignal.timeout(10_000) },
    );
    if (!res.ok) return [];
    const json = await res.json();
    return (json.items ?? []).map(
      (item: { title: string; snippet: string; link: string }) => ({
        title: item.title,
        snippet: item.snippet,
        link: item.link,
      }),
    );
  } catch {
    return [];
  }
}

// ─── Cloud Vision API — crop/pest image analysis ───────────────────────────

export async function analyzeImageWithVision(
  imageBase64: string,
): Promise<string> {
  const apiKey = getGoogleApiKey();
  if (!apiKey) throw new Error("Google API key not configured.");

  const body = {
    requests: [
      {
        image: { content: imageBase64 },
        features: [
          { type: "LABEL_DETECTION", maxResults: 10 },
          { type: "WEB_DETECTION", maxResults: 5 },
        ],
      },
    ],
  };

  const res = await withLoicProtection("google-vision", () =>
    fetch(
      `https://vision.googleapis.com/v1/images:annotate?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(20_000),
      },
    ),
  );

  if (!res?.ok) throw new Error("Vision API request failed.");
  const json = await res.json();
  const labels =
    json.responses?.[0]?.labelAnnotations
      ?.map((l: { description: string; score: number }) =>
        `${l.description} (${Math.round(l.score * 100)}%)`,
      )
      .join(", ") ?? "";
  const webEntities =
    json.responses?.[0]?.webDetection?.bestGuessLabels
      ?.map((l: { label: string }) => l.label)
      .join(", ") ?? "";

  return `Detected: ${labels || webEntities || "Unable to identify"}`;
}

// ─── Context enrichment for farmer queries ───────────────────────────────────

function detectQueryType(text: string): {
  needsPlaces: boolean;
  needsYouTube: boolean;
  needsSearch: boolean;
  searchQuery: string;
} {
  const lower = text.toLowerCase();
  const needsPlaces =
    /mandi|market|shop|store|dealer|kvk|krishi|center|centre|near|पास|मंडी|दुकान|केंद्र|बाजार/.test(
      lower,
    );
  const needsYouTube =
    /video|youtube|tutorial|how to|kaise|कैसे|वीडियो|सीख|learn|demo/.test(
      lower,
    );
  const needsSearch =
    /price|bhav|rate|news|today|aaj|आज|भाव|दाम|खबर|msp|live|current|latest|ताजा/.test(
      lower,
    );

  let searchQuery = text;
  if (needsSearch) {
    searchQuery = `${text} agriculture India mandi price 2025`;
  }

  return { needsPlaces, needsYouTube, needsSearch, searchQuery };
}

export async function enrichFarmerContext(
  userMessage: string,
): Promise<string> {
  if (!isGoogleApiConfigured()) return "";

  const { needsPlaces, needsYouTube, needsSearch, searchQuery } =
    detectQueryType(userMessage);

  const parts: string[] = [];

  const tasks: Promise<void>[] = [];

  if (needsPlaces) {
    tasks.push(
      searchPlaces(userMessage).then((places) => {
        if (places.length) {
          parts.push(
            "Nearby places:\n" +
              places
                .map(
                  (p, i) =>
                    `${i + 1}. ${p.name} — ${p.address}${p.rating ? ` (★${p.rating})` : ""}`,
                )
                .join("\n"),
          );
        }
      }),
    );
  }

  if (needsYouTube) {
    tasks.push(
      searchYouTube(userMessage).then((videos) => {
        if (videos.length) {
          parts.push(
            "Farming videos:\n" +
              videos
                .map((v, i) => `${i + 1}. ${v.title} (${v.channel}) — ${v.url}`)
                .join("\n"),
          );
        }
      }),
    );
  }

  if (needsSearch) {
    tasks.push(
      customSearch(searchQuery).then((results) => {
        if (results.length) {
          parts.push(
            "Latest search results:\n" +
              results
                .map((r, i) => `${i + 1}. ${r.title}: ${r.snippet.slice(0, 120)}`)
                .join("\n"),
          );
        }
      }),
    );
  }

  await Promise.allSettled(tasks);
  return parts.join("\n\n");
}
