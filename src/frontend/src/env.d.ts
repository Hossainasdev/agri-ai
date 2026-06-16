declare interface ImportMetaEnv {
  readonly VITE_GOOGLE_API_KEY?: string;
  readonly VITE_GOOGLE_CSE_ID?: string;
  readonly VITE_GROQ_API_KEY?: string;
  readonly VITE_GROQ_KEY?: string;
  readonly VITE_OPENROUTER_API_KEY?: string;
  readonly VITE_OPENROUTER_KEY?: string;
  readonly VITE_GEMMA_API_KEY?: string;
  readonly VITE_GEMINI_API_KEY?: string;
  readonly VITE_GEMINI_KEY?: string;
  readonly VITE_PERPLEXITY_API_KEY?: string;
  readonly VITE_PERPLEXITY_KEY?: string;
  readonly VITE_OPENWEATHER_API_KEY?: string;
  readonly VITE_OPENWEATHER_KEY?: string;
  readonly VITE_OPENWEATHERMAP_KEY?: string;
  readonly VITE_WEATHERBIT_KEY?: string;
  readonly VITE_TOMORROW_IO_KEY?: string;
  readonly VITE_TOMORROWIO_KEY?: string;
  readonly VITE_VISUAL_CROSSING_KEY?: string;
  readonly VITE_OPEN_METEO_URL?: string;
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  readonly VITE_FIREBASE_API_KEY?: string;
  readonly VITE_FIREBASE_AUTH_DOMAIN?: string;
  readonly VITE_FIREBASE_PROJECT_ID?: string;
  readonly VITE_FIREBASE_STORAGE_BUCKET?: string;
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID?: string;
  readonly VITE_FIREBASE_APP_ID?: string;
  readonly VITE_NEWSAPI_KEY?: string;
  readonly VITE_NEWSDATA_API_KEY?: string;
  readonly VITE_GNEWS_KEY?: string;
  readonly VITE_AGMARKNET_KEY?: string;
  readonly VITE_AGRIMARKET_URL?: string;
  readonly VITE_AGROMONITORING_KEY?: string;
  readonly VITE_CANISTER_ID_BACKEND?: string;
  readonly VITE_ICP_IDENTITY_PROVIDER?: string;
  readonly [key: string]: any;
}

declare interface ImportMeta {
  readonly env: ImportMetaEnv;
}

