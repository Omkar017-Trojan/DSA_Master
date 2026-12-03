# 🚀 One-Click Deploy to Render

## Quick Setup (2-3 minutes)

### 1. Get Your Credentials Ready

**MongoDB Atlas (Free):**
- Go to: https://www.mongodb.com/atlas
- Create account → Create cluster → Database Access → Network Access
- Connection string format: `mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/dsa_master`

**Render Account (Free):**
- Go to: https://render.com
- Sign up with GitHub (you're already authenticated!)

### 2. One-Click Deployment via Render Dashboard

Since you're already authenticated with GitHub, simply:

1. **Visit:** https://dashboard.render.com
2. **Click:** "New" → "Web Service"
3. **Connect:** GitHub → Choose `Omkar017-Trojan/DSA_Master`
4. **Deploy Backend:**
   - Select `server` directory
   - Name: `dsa-master-server`
   - Environment: Node
   - Build Command: `cd server && npm install && npm run seed`
   - Start Command: `cd server && npm start`
   - Port: 10000

5. **Add Environment Variables (Backend):**
   ```
   NODE_ENV = production
   PORT = 10000
   MONGODB_URI = mongodb+srv://username:password@cluster.mongodb.net/dsa_master
   JWT_SECRET = pick-a-secure-random-string-here
   JWT_LIFETIME = 7d
   CLOUDINARY_CLOUD_NAME = (optional, can be blank)
   CLOUDINARY_API_KEY = (optional, can be blank)
   CLOUDINARY_API_SECRET = (optional, can be blank)
   ```

6. **Click:** "Create Web Service"

7. **Deploy Frontend:**
   - Click "New" → "Web Service" again
   - Select same repo
   - Select `client` directory
   - Name: `dsa-master-client`
   - Environment: Node
   - Build Command: `cd client && npm install && npm run build`
   - Start Command: `npx serve -s dist -l 10001`
   - Port: 10001

8. **Add Environment Variable (Frontend):**
   ```
   VITE_API_URL = https://dsa-master-server.onrender.com
   ```

9. **Click:** "Create Web Service"

### 3. Test Your Deployment

- Backend: https://dsa-master-server.onrender.com/api/health
- Frontend: https://dsa-master-client.onrender.com

---

## Alternative: Automated Script

If you prefer automated deployment with Render API, run this after setting up the environment variables:

```bash
# Install render CLI (if available) or use API
# The manual method above is faster and more reliable
```

---

## 🎯 You're Done!

Both services will auto-build and deploy. You'll get:
- ✅ Live backend at `https://dsa-master-server.onrender.com`
- ✅ Live frontend at `https://dsa-master-client.onrender.com`
- ✅ Database connected with seed data
- ✅ Full DSA learning platform live!