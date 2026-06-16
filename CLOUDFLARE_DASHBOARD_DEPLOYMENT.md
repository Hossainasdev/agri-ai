# 🚀 Cloudflare Pages Deployment Guide - cropwis.ai

**Dashboard URL:** https://dash.cloudflare.com/28ef3e981c662542c1b6202cccd5e311/pages/view/cropwis/deployments/new

---

## 📋 PRE-DEPLOYMENT CHECKLIST

Before deploying to Cloudflare Pages, ensure:

- [ ] **Project is built locally** - Run `pnpm build` to verify build succeeds
- [ ] **Backend bindings generated** - Run `pnpm bindgen` 
- [ ] **All dependencies installed** - Run `pnpm install --prefer-offline`
- [ ] **TypeScript checks pass** - Run `pnpm typecheck`
- [ ] **Linting passes** - Run `pnpm fix`
- [ ] **dist folder exists** - Check `src/frontend/dist/` folder is created

---

## 🎯 DEPLOYMENT VIA CLOUDFLARE DASHBOARD

### Step 1: Navigate to Cloudflare Pages
1. Go to: https://dash.cloudflare.com/28ef3e981c662542c1b6202cccd5e311/pages/view/cropwis/deployments/new
2. You should see the "Create a project" page

### Step 2: Choose Deployment Method

#### Option A: Upload Assets (Quickest for testing)
1. Click **"Upload assets"** tab
2. Build the project locally:
   ```bash
   cd "d:\holiday creation\ARGI-AI-COMPLETE\new"
   pnpm install --prefer-offline
   pnpm bindgen
   pnpm build
   ```
3. Drag and drop the `src/frontend/dist/` folder to the upload area
4. Click **"Deploy site"**
5. Wait for deployment to complete

#### Option B: Connect to Git (Recommended for production)
1. Click **"Connect to Git"** tab
2. Select your Git provider (GitHub, GitLab, or Bitbucket)
3. Authorize Cloudflare to access your repository
4. Select the `ARGI-AI-COMPLETE` repository
5. Configure build settings (see below)

### Step 3: Configure Build Settings (Git Integration Only)

If using Git integration, configure these settings:

**Build Settings:**
- **Framework preset:** None
- **Build command:** `pnpm install --prefer-offline && pnpm bindgen && pnpm build`
- **Build output directory:** `src/frontend/dist`
- **Root directory:** `.` (leave empty or use `.`)
- **Branch:** `main` (or your production branch)

**Environment Variables:**
Add the following environment variables in **Settings → Environment variables**:

| Variable Name | Description | Required |
|--------------|-------------|----------|
| `VITE_GROQ_API_KEY` | Groq API key for LLM services | Yes |
| `VITE_GEMINI_API_KEY` | Google Gemini API key for AI services | Yes |
| `VITE_OPENWEATHER_API_KEY` | OpenWeather API key for weather data | Yes |
| `VITE_SUPABASE_URL` | Supabase project URL | Yes |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `VITE_GOOGLE_API_KEY` | Google API key for various services | Yes |
| `VITE_OPENROUTER_API_KEY` | OpenRouter API key for AI model access | Optional |
| `VITE_GEMMA_API_KEY` | Gemma API key (OpenAI-compatible) | Optional |

**To add environment variables:**
1. Go to **Settings** → **Environment variables**
2. Click **"Add variable"**
3. Enter variable name and value
4. Select environment (Production, Preview, or All)
5. Click **"Save"**
6. Repeat for all variables

### Step 4: Deploy

**For Upload Assets:**
- Click **"Deploy site"** and wait for completion

**For Git Integration:**
- Click **"Save and Deploy"**
- Cloudflare will clone your repo, build, and deploy

### Step 5: Verify Deployment

1. Check the **Deployments** tab
2. Latest deployment should show **Status: Active**
3. Click the deployment URL to test
4. Verify:
   - Homepage loads correctly
   - Navigation works (try `/chatbot`, `/dashboard`)
   - No console errors (F12 → Console)
   - API calls work (test chatbot)

---

## 🔑 API KEYS CONFIGURATION

### OpenRouter API Keys (Configure in Cloudflare)
Set these values in Cloudflare Pages environment variables/secrets. Do not commit real keys.
- **OpenRouter Key:** `sk-or-v1-REPLACE_WITH_YOUR_OPENROUTER_KEY`
- **Gemma Key:** `sk-or-v1-REPLACE_WITH_YOUR_GEMMA_KEY`

These should be added as environment variables in Cloudflare for security and flexibility.

### Adding API Keys to Cloudflare

**Option 1: Via Dashboard**
1. Go to your Pages project → **Settings** → **Environment variables**
2. Add each key with its value
3. Select **Production** environment
4. Click **Save**
5. **Important:** Redeploy after adding variables

**Option 2: Via Wrangler CLI**
```bash
# Login first
wrangler login

# Add secrets for your Pages project
wrangler pages secret put VITE_OPENROUTER_API_KEY
wrangler pages secret put VITE_GEMMA_API_KEY
wrangler pages secret put VITE_GROQ_API_KEY
wrangler pages secret put VITE_GEMINI_API_KEY
wrangler pages secret put VITE_OPENWEATHER_API_KEY
wrangler pages secret put VITE_SUPABASE_URL
wrangler pages secret put VITE_SUPABASE_ANON_KEY
wrangler pages secret put VITE_GOOGLE_API_KEY
```

---

## 🌐 CUSTOM DOMAIN SETUP (Optional)

### Step 1: Add Custom Domain
1. Go to **Custom domains** tab
2. Click **"Set up a custom domain"**
3. Enter your domain (e.g., `cropwis.ai`)
4. Click **"Continue"**

### Step 2: Configure DNS
Cloudflare will show you DNS records to add:
- **CNAME record** pointing to your Pages project
- Add this record in your DNS provider

### Step 3: Activate
1. Wait for DNS propagation (usually 5-15 minutes)
2. Click **"Activate domain"** in Cloudflare
3. Enable **Automatic HTTPS**

---

## 🔄 UPDATING DEPLOYMENT

### Method 1: Git Integration (Recommended)
1. Make changes locally
2. Commit and push to Git:
   ```bash
   git add .
   git commit -m "Update application"
   git push origin main
   ```
3. Cloudflare automatically rebuilds and deploys

### Method 2: Manual Upload
1. Build locally: `pnpm build`
2. Go to Cloudflare Pages dashboard
3. Click **"Create deployment"** → **"Upload assets"**
4. Upload `src/frontend/dist/` folder
5. Deploy

### Method 3: Wrangler CLI
```bash
# Build
pnpm build

# Deploy
wrangler pages deploy src/frontend/dist/ --project-name=cropwis
```

---

## 🐛 TROUBLESHOOTING

### Build Fails
**Error:** "Cannot find module" or "Build failed"
**Solution:**
```bash
# Clean and rebuild
rm -rf src/frontend/dist
rm -rf src/frontend/node_modules
pnpm install --prefer-offline
pnpm bindgen
pnpm build
```

### Environment Variables Not Working
**Error:** API calls failing, missing keys
**Solution:**
1. Verify all environment variables are set in Cloudflare Dashboard
2. **Must redeploy** after adding variables
3. Check variable names match exactly (case-sensitive)
4. Try Wrangler CLI method for secrets

### SPA Routing Not Working
**Error:** 404 on page refresh or direct URL access
**Solution:**
1. Ensure `_redirects` file exists in `src/frontend/`
2. Content should be: `/* /index.html 200`
3. Redeploy after adding file

### Blank Page After Deployment
**Error:** Page loads but shows blank
**Solution:**
1. Open browser console (F12)
2. Check for JavaScript errors
3. Verify all environment variables are set
4. Check network tab for failed requests
5. Ensure build output directory is correct: `src/frontend/dist`

### ICP Backend Not Connecting
**Error:** Backend canister not reachable
**Solution:**
1. ICP backend runs on Internet Computer, not Cloudflare
2. Frontend connects via proxy or direct canister URL
3. Ensure canister is deployed on ICP
4. Update canister IDs in environment if needed

---

## 📊 MONITORING

### View Deployment Logs
1. Go to **Deployments** tab
2. Click on a deployment
3. View build logs and any errors

### Analytics
1. Go to **Analytics** tab
2. View:
   - Page views
   - Bandwidth usage
   - Request counts
   - Geographic distribution

### Functions Logs (if using edge functions)
1. Go to **Functions** tab
2. View real-time logs
3. Monitor function execution

---

## 🔒 SECURITY BEST PRACTICES

1. **Never commit API keys** to Git
2. **Use environment variables** for all secrets
3. **Rotate API keys** regularly
4. **Enable HTTPS** (automatic on Cloudflare)
5. **Set up access rules** if needed
6. **Monitor usage** for unusual activity
7. **Keep dependencies updated**

---

## 📈 PERFORMANCE OPTIMIZATION

Cloudflare Pages automatically:
- **Caches static assets** globally
- **Minifies CSS/JS** (if configured)
- **Optimizes images** (if using Image Resizing)
- **Enables HTTP/2** and **HTTP/3**
- **Provides CDN** worldwide

Additional optimizations:
- Enable **Brotli compression**
- Use **Cloudflare Image Resizing** for images
- Implement **service worker** for offline support (already included)

---

## 🎉 DEPLOYMENT COMPLETE

Your cropwis.ai application is now live on Cloudflare Pages!

**Next Steps:**
1. Test all features thoroughly
2. Set up monitoring and alerts
3. Configure custom domain (optional)
4. Set up CI/CD pipeline (optional)
5. Document any custom configurations

---

## 📞 SUPPORT

- **Cloudflare Pages Docs:** https://developers.cloudflare.com/pages/
- **Wrangler CLI Docs:** https://developers.cloudflare.com/workers/cli-wrangler/
- **Cloudflare Community:** https://community.cloudflare.com/
- **Project Dashboard:** https://dash.cloudflare.com/28ef3e981c662542c1b6202cccd5e311/pages/view/cropwis

---

**Last Updated:** June 12, 2026
**Project:** cropwis.ai - Smart Data Farming Platform

