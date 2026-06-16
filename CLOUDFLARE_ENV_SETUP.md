# Cloudflare Pages Environment Setup for Cropwis

This repository uses Vite environment variables for frontend secrets and API keys.
For Cloudflare Pages, set these values as environment variables/secrets instead of committing them.

## Required environment variables

Add the following as Cloudflare Pages environment variables or secrets:

- `VITE_OPENROUTER_API_KEY` — OpenRouter API key
- `VITE_GEMMA_API_KEY` — OpenRouter Gemma API key
- `VITE_GROQ_API_KEY` — Groq API key
- `VITE_OPENWEATHER_API_KEY` — OpenWeather API key
- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Supabase anonymous key
- `VITE_GOOGLE_API_KEY` — Google API key

Optional if used by your app:
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

## How Cloudflare Pages loads env values

The frontend uses `import.meta.env.VITE_*` variables in build time. Cloudflare Pages injects these during build when you configure them in the Cloudflare Pages dashboard.

## Add secrets in the Cloudflare Pages dashboard

1. Go to the Cloudflare dashboard and select your Pages project.
2. Click `Settings` → `Environment variables (advanced)`.
3. Under `Production`, click `Add variable`.
4. Enter the name and value.
5. Repeat for each required `VITE_...` variable.
6. Save changes.
7. Redeploy the site.

## Add secrets with Wrangler CLI

If you prefer the CLI, first log in:

```powershell
wrangler login
```

Then add each secret:

```powershell
wrangler pages secret put VITE_OPENROUTER_API_KEY
wrangler pages secret put VITE_GEMMA_API_KEY
wrangler pages secret put VITE_GROQ_API_KEY
wrangler pages secret put VITE_OPENWEATHER_API_KEY
wrangler pages secret put VITE_SUPABASE_URL
wrangler pages secret put VITE_SUPABASE_ANON_KEY
wrangler pages secret put VITE_GOOGLE_API_KEY
```

Enter the secret value when prompted.

## Build command for Cloudflare Pages

Use the following build command in Cloudflare Pages:

```bash
pnpm install --prefer-offline && pnpm bindgen && pnpm build
```

Build output directory:

```text
src/frontend/dist
```

## Notes

- Do not commit real API keys to GitHub.
- If you need runtime-only secrets (not exposed to the browser), use a backend or Cloudflare Worker API instead.
- The frontend only exposes `VITE_*` env variables at build time.
