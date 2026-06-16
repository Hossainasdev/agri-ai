# 🌐 ICP Backend Deployment Guide

**Note:** The frontend is deployed on Cloudflare Pages, while the backend runs on the Internet Computer (ICP). This guide covers deploying the Motoko backend to ICP.

---

## 📋 OVERVIEW

The cropwis.ai application has a two-tier architecture:
- **Frontend:** React + TypeScript (deployed to Cloudflare Pages)
- **Backend:** Motoko (deployed to Internet Computer)

The frontend connects to the ICP backend via canister URLs.

---

## 🔧 PRE-REQUISITES

### Required Tools
1. **DFX SDK** - Internet Computer development toolkit
   ```bash
   # Install DFX
   sh -ci "$(curl -fsSL https://sdk.dfinity.org/install.sh)"
   ```

2. **Node.js** (v16+)
3. **pnpm** package manager
4. **ICP wallet** with ICP tokens for deployment

### Account Setup
1. Create an ICP account: https://identity.ic0.app/
2. Get ICP tokens for deployment (need ~3-5 ICP for canister creation)
3. Configure `dfx` with your identity:
   ```bash
   dfx identity new --network ic your-identity-name
   dfx identity use your-identity-name
   ```

---

## 🚀 DEPLOYMENT STEPS

### Step 1: Build the Backend

```bash
cd "d:\holiday creation\ARGI-AI-COMPLETE\new"

# Install dependencies
pnpm install --prefer-offline

# Generate backend bindings
pnpm bindgen

# Build the backend
cd src/backend
dfx build
```

### Step 2: Deploy to ICP

```bash
# Deploy to local network (for testing)
dfx deploy --network local

# Deploy to mainnet (production)
dfx deploy --network ic
```

### Step 3: Get Canister IDs

After deployment, get your canister IDs:

```bash
# View canister IDs
dfx canister id backend

# Or check the .dfx/local/canister_ids.json file
```

### Step 4: Configure Frontend to Connect to Backend

Update the frontend environment variables with the canister IDs:

**For local development:**
- Canister ID will be in `.dfx/local/canister_ids.json`
- Frontend automatically connects to local network

**For production:**
- Add canister ID to Cloudflare Pages environment variables:
  ```
  VITE_ICP_BACKEND_CANISTER_ID=your-canister-id
  VITE_ICP_NETWORK=ic
  ```

---

## 🔗 CONNECTING FRONTEND TO BACKEND

### Local Development
The frontend automatically connects to the local ICP replica when running:
```bash
cd src/frontend
pnpm dev
```

### Production
Update the frontend configuration to use the production canister:

**Option 1: Environment Variables**
Add to Cloudflare Pages:
```
VITE_ICP_BACKEND_CANISTER_ID=rrkah-fqaaa-aaaaa-aaaaq-cai
VITE_ICP_NETWORK=ic
```

**Option 2: Hardcoded Configuration**
Update `src/frontend/src/lib/icp.ts` with production canister IDs.

---

## 📊 CANISTER MANAGEMENT

### View Canister Status
```bash
dfx canister status backend
```

### View Canister Logs
```bash
dfx canister log backend
```

### Stop Canister
```bash
dfx canister stop backend
```

### Start Canister
```bash
dfx canister start backend
```

### Delete Canister (WARNING: Irreversible)
```bash
dfx canister delete backend
```

---

## 💰 COST MANAGEMENT

### ICP Deployment Costs
- **Canister creation:** ~0.5-1 ICP
- **Cycles for storage:** ~0.4 ICP per GB per year
- **Cycles for computation:** Based on usage
- **Monthly minimum:** ~0.001 ICP per canister

### Top Up Cycles
```bash
# Add cycles to canister
dfx ledger top-up --amount 1.0 backend
```

### Check Cycles Balance
```bash
dfx canister status backend
```

---

## 🔒 SECURITY CONSIDERATIONS

### Access Control
- Implement proper access control in Motoko code
- Use caller verification for sensitive operations
- Rate limit API calls

### Data Privacy
- User data stored on ICP is encrypted
- Canister data is private by default
- Implement proper data retention policies

### Key Management
- Never commit private keys to Git
- Use environment variables for secrets
- Rotate canister controllers periodically

---

## 🐛 TROUBLESHOOTING

### Deployment Fails
**Error:** "Insufficient cycles"
**Solution:** Top up cycles to your canister
```bash
dfx ledger top-up --amount 1.0 backend
```

**Error:** "Identity not found"
**Solution:** Create and select your identity
```bash
dfx identity new --network ic your-identity-name
dfx identity use your-identity-name
```

### Frontend Cannot Connect to Backend
**Error:** "Failed to connect to canister"
**Solution:**
1. Verify canister is running: `dfx canister status backend`
2. Check canister ID is correct
3. Verify network configuration (local vs ic)
4. Check CORS settings if applicable

### Canister Out of Cycles
**Error:** "Canister out of cycles"
**Solution:** Top up cycles
```bash
dfx ledger top-up --amount 1.0 backend
```

---

## 🔄 UPDATING BACKEND

### Make Changes to Motoko Code
1. Edit `src/backend/main.mo`
2. Build: `dfx build`
3. Deploy: `dfx deploy --network ic`

### Hot Reload (Local Development)
```bash
# Watch for changes and auto-rebuild
dfx deploy --network local --watch
```

---

## 📈 MONITORING

### Canister Metrics
- **Cycles balance:** Check regularly
- **Memory usage:** Monitor storage
- **Request rate:** Track API calls
- **Response time:** Monitor performance

### Tools
- **ICP Explorer:** https://dashboard.internetcomputer.org/
- **Cycles Monitor:** Built into `dfx canister status`
- **Third-party tools:** Cmc, ICP Analytics

---

## 🎯 BEST PRACTICES

1. **Test locally first** before deploying to mainnet
2. **Use separate canisters** for development and production
3. **Monitor cycles** regularly to avoid service interruption
4. **Implement proper error handling** in Motoko code
5. **Use stable upgrades** for canister updates
6. **Backup important data** regularly
7. **Document canister IDs** and configurations
8. **Use environment variables** for configuration

---

## 📚 ADDITIONAL RESOURCES

- **ICP Documentation:** https://internetcomputer.org/docs/
- **Motoko Guide:** https://internetcomputer.org/docs/current/motoko/main
- **DFX CLI:** https://internetcomputer.org/docs/current/developer-docs/setup/install/
- **ICP Dashboard:** https://dashboard.internetcomputer.org/

---

## 🎉 DEPLOYMENT COMPLETE

Your ICP backend is now deployed and ready to serve the frontend!

**Next Steps:**
1. Verify canister is running
2. Test frontend-backend connection
3. Set up monitoring alerts
4. Document canister IDs
5. Configure backup strategy

---

**Last Updated:** June 12, 2026
**Project:** cropwis.ai - Smart Data Farming Platform
