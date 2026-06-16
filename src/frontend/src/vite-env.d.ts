/// <reference types="vite/client" />

interface ImportMetaEnv {
  // ICP/Canister
  readonly VITE_CANISTER_ID_BACKEND?: string;
  readonly VITE_ICP_IDENTITY_PROVIDER?: string;

  // AI/LLM APIs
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

  // Weather APIs
  readonly VITE_OPENWEATHER_API_KEY?: string;
  readonly VITE_OPENWEATHER_KEY?: string;
  readonly VITE_OPENWEATHERMAP_KEY?: string;
  readonly VITE_WEATHERBIT_KEY?: string;
  readonly VITE_TOMORROW_IO_KEY?: string;
  readonly VITE_TOMORROWIO_KEY?: string;
  readonly VITE_VISUAL_CROSSING_KEY?: string;
  readonly VITE_OPEN_METEO_URL?: string;

  // Supabase
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;

  // Google Services
  readonly VITE_GOOGLE_TRANSLATE_API_KEY?: string;

  // Firebase
  readonly VITE_FIREBASE_API_KEY?: string;
  readonly VITE_FIREBASE_AUTH_DOMAIN?: string;
  readonly VITE_FIREBASE_PROJECT_ID?: string;
  readonly VITE_FIREBASE_STORAGE_BUCKET?: string;
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID?: string;
  readonly VITE_FIREBASE_APP_ID?: string;

  // News APIs
  readonly VITE_NEWSAPI_KEY?: string;
  readonly VITE_NEWSDATA_API_KEY?: string;
  readonly VITE_GNEWS_KEY?: string;

  // Agriculture APIs
  readonly VITE_AGMARKNET_KEY?: string;
  readonly VITE_AGRIMARKET_URL?: string;
  readonly VITE_AGROMONITORING_KEY?: string;
  readonly VITE_ALPHA_VANTAGE_KEY?: string;
  readonly VITE_APEDA_KEY?: string;
  readonly VITE_APIMARKET_API_KEY?: string;
  readonly VITE_CABI_KEY?: string;
  readonly VITE_CROP_HEALTH_API_KEY?: string;
  readonly VITE_CROPHEALTH_KEY?: string;
  readonly VITE_DATA_GOV_KEY?: string;
  readonly VITE_FARMONAUT_KEY?: string;
  readonly VITE_FARMING_APIS_URL?: string;
  readonly VITE_ENAM_KEY?: string;
  readonly VITE_KISAN_SUVIDHA_KEY?: string;
  readonly VITE_INDICTRANS2_KEY?: string;
  readonly VITE_IMD_KEY?: string;
  readonly VITE_ISRO_BHUVAN_KEY?: string;
  readonly VITE_KINDWISE_KEY?: string;
  readonly VITE_PLANT_ID_KEY?: string;
  readonly VITE_PLANTNET_KEY?: string;
  readonly VITE_QUANDL_KEY?: string;
  readonly VITE_AZURE_TRANSLATOR_KEY?: string;
  readonly VITE_BHASHINI_API_KEY?: string;
  readonly VITE_BHASHINI_KEY?: string;
  readonly VITE_GEOAPIFY_KEY?: string;

  // Satellite/Earth Imagery
  readonly VITE_SENTINEL_HUB_KEY?: string;
  readonly VITE_SENTINEL_HUB_CLIENT_ID?: string;
  readonly VITE_SENTINEL_HUB_CLIENT_SECRET?: string;
  readonly VITE_NASA_EARTHDATA_KEY?: string;
  readonly VITE_NASA_EARTHDATA_URL?: string;
  readonly VITE_SHUTTERSTOCK_SATELLITE_INDIA_URL?: string;
  readonly VITE_YOUTUBE_SATELLITE_INDIA_URL?: string;
  readonly VITE_ZOOM_EARTH_URL?: string;
  readonly VITE_WORLDMONITOR_URL?: string;

  // Eden AI
  readonly VITE_EDEN_AI_KEY?: string;

  // DFX/Canister (from environment plugin)
  readonly CANISTER_ID_BACKEND?: string;
  readonly DFX_NETWORK?: string;
  readonly II_URL?: string;
  readonly STORAGE_GATEWAY_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
