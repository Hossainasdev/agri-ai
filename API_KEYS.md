# API Keys and Environment Variables

This file lists all frontend environment variables used by the Cropwis app.
Do not commit real secret values to GitHub. Use placeholders in this file and set actual values in Cloudflare Pages or a local `.env` file.

## Required / Common Frontend API Keys

- `VITE_GROQ_API_KEY` — Groq AI API key
- `VITE_GEMINI_API_KEY` — Google Gemini API key
- `VITE_OPENROUTER_API_KEY` — OpenRouter API key
- `VITE_GEMMA_API_KEY` — OpenRouter Gemma API key
- `VITE_OPENWEATHER_API_KEY` — OpenWeather API key
- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Supabase anonymous key
- `VITE_GOOGLE_API_KEY` — Google API key

## Additional API Keys and Service Variables

- `VITE_OPENROUTE_KEY` — OpenRouter alias key
- `VITE_OPENROUTER_KEY` — OpenRouter alias key
- `VITE_GROQ_KEY` — Groq alias key
- `VITE_GEMINI_KEY` — Gemini alias key
- `VITE_PERPLEXITY_API_KEY` — Perplexity API key
- `VITE_PERPLEXITY_KEY` — Perplexity alias key
- `VITE_BHASHINI_API_KEY` — Bhashini translation API key
- `VITE_BHASHINI_KEY` — Bhashini alias key
- `VITE_AZURE_TRANSLATOR_KEY` — Azure Translator API key
- `VITE_GOOGLE_TRANSLATE_API_KEY` — Google Translate API key
- `VITE_GOOGLE_CSE_ID` — Google Custom Search Engine ID

## Agricultural and External Data Keys

- `VITE_APIMARKET_API_KEY` — AgriMarket API key
- `VITE_NEWSAPI_KEY` — NewsAPI key
- `VITE_NEWSDATA_API_KEY` — News Data API key
- `VITE_GNEWS_KEY` — Google News API key
- `VITE_AGMARKNET_KEY` — Agmarknet key
- `VITE_ALPHA_VANTAGE_KEY` — Alpha Vantage key
- `VITE_APEDA_KEY` — APEDA API key
- `VITE_CROP_HEALTH_API_KEY` — Crop health API key
- `VITE_CROPHEALTH_KEY` — Crop health alias key
- `VITE_PLANTNET_KEY` — PlantNet API key
- `VITE_FARMING_APIS_URL` — Optional farming API URL
- `VITE_DATA_GOV_KEY` — Data.gov API key
- `VITE_EDEN_AI_KEY` — Eden AI key
- `VITE_ENAM_KEY` — ENAM key
- `VITE_FARMONAUT_KEY` — Farmonaut key
- `VITE_CABI_KEY` — CABI API key
- `VITE_GEOAPIFY_KEY` — Geoapify API key
- `VITE_IMD_KEY` — IMD weather key
- `VITE_INDICTRANS2_KEY` — IndicTrans API key
- `VITE_ISRO_BHUVAN_KEY` — ISRO Bhuvan API key
- `VITE_KINDWISE_KEY` — Kindwise API key
- `VITE_KISAN_SUVIDHA_KEY` — Kisan Suvidha API key
- `VITE_NASA_EARTHDATA_KEY` — NASA Earth Data API key
- `VITE_SENTINEL_HUB_CLIENT_ID` — Sentinel Hub client ID
- `VITE_SENTINEL_HUB_CLIENT_SECRET` — Sentinel Hub client secret
- `VITE_SENTINEL_HUB_KEY` — Sentinel Hub key
- `VITE_PLANT_ID_KEY` — Plant ID API key

## Weather / Mapping Keys

- `VITE_OPEN_METEO_URL` — Optional Open-Meteo URL endpoint
- `VITE_WEATHERBIT_KEY` — Weatherbit API key
- `VITE_TOMORROWIO_KEY` — Tomorrow.io API key
- `VITE_TOMORROW_IO_KEY` — Tomorrow.io alias key
- `VITE_VISUAL_CROSSING_KEY` — Visual Crossing API key
- `VITE_OPENWEATHER_KEY` — OpenWeather alias key
- `VITE_OPENWEATHERMAP_KEY` — OpenWeather alias key

## Firebase and App Config

- `VITE_FIREBASE_API_KEY` — Firebase API key
- `VITE_FIREBASE_AUTH_DOMAIN` — Firebase auth domain
- `VITE_FIREBASE_PROJECT_ID` — Firebase project ID
- `VITE_FIREBASE_STORAGE_BUCKET` — Firebase storage bucket
- `VITE_FIREBASE_MESSAGING_SENDER_ID` — Firebase messaging sender ID
- `VITE_FIREBASE_APP_ID` — Firebase app ID
- `VITE_FIREBASE_FACEBOOK_APP_ID` — Firebase Facebook app ID
- `VITE_FIREBASE_TWITTER_API_KEY` — Firebase Twitter API key
- `VITE_FIREBASE_GITHUB_CLIENT_ID` — Firebase GitHub OAuth client ID
- `VITE_FIREBASE_MICROSOFT_TENANT_ID` — Firebase Microsoft tenant ID
- `VITE_FIREBASE_YAHOO_CLIENT_ID` — Firebase Yahoo OAuth client ID

## Optional service URLs

- `VITE_AGRIMARKET_URL` — AgriMarket website URL
- `VITE_WORLDMONITOR_URL` — WorldMonitor dataset URL
- `VITE_ZOOM_EARTH_URL` — Zoom Earth URL
- `VITE_NASA_EARTHDATA_URL` — NASA EarthData URL
- `VITE_YOUTUBE_SATELLITE_INDIA_URL` — YouTube satellite video URL
- `VITE_SHUTTERSTOCK_SATELLITE_INDIA_URL` — Shutterstock satellite image URL

## How to use this file

Copy the variable names you need into a local `.env` file or into Cloudflare Pages environment variables.

Example `.env` entries:

```env
VITE_OPENROUTER_API_KEY=sk-your-openrouter-key
VITE_GEMMA_API_KEY=sk-your-gemma-key
VITE_GROQ_API_KEY=your-groq-key
VITE_OPENWEATHER_API_KEY=your-openweather-key
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_GOOGLE_API_KEY=your-google-api-key
```

> Important: never store real API keys in public source control. Use Cloudflare Pages secrets or your local `.env` file instead.
