# 📦 DSA Master - Deployment Guide

## Quick Deploy to Render

### 1. Create Backend Service

**Service Settings:**
- Name: `dsa-master-server`
- Repository: `Omkar017-Trojan/DSA_Master`
- Branch: `main`
- Root Directory: `server`
- Build Command: `cd server && npm install && npm run seed`
- Start Command: `cd server && npm start`

**Environment Variables:**
```
NODE_ENV = production
PORT = 10000
MONGODB_URI = mongodb://shinolikar_db_user:Trojan@ac-c30fwu5-shard-00-00.ieykut5.mongodb.net:27017,ac-c30fwu5-shard-00-01.ieykut5.mongodb.net:27017,ac-c30fwu5-shard-00-02.ieykut5.mongodb.net:27017/?ssl=true&replicaSet=atlas-135e09-shard-0&authSource=admin
JWT_SECRET = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30
JWT_LIFETIME = 7d
```

### 2. Create Frontend Service

**Service Settings:**
- Name: `dsa-master-client`
- Repository: `Omkar017-Trojan/DSA_Master`
- Branch: `main`
- Root Directory: `client`
- Build Command: `cd client && npm install && npm run build`
- Start Command: `npx serve -s dist -l 10001`

**Environment Variables:**
```
VITE_API_URL = https://dsa-master-server.onrender.com
```

### 3. Live Deployment

After deployment completes (5-10 minutes):

**Frontend**: `https://dsa-master-client.onrender.com`
**Backend**: `https://dsa-master-server.onrender.com`
**Test User**: `test@example.com` / `password123`

---

## Local Development

**Backend:**
```bash
cd server
npm install
npm run dev
```

**Frontend:**
```bash
cd client
npm install
npm run dev
```

Visit: http://localhost:5173