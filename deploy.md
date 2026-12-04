# 🚀 DSA Master - Render Deployment Guide

## 🎯 **Unified Deployment Strategy**

Deploy as **SINGLE Node.js Web Service** combining both backend API and React frontend.

---

## 🔧 **Service Configuration**

### **Create ONE Web Service:**

1. **Go to**: https://dashboard.render.com/dashboard
2. **Click**: "New" → "Web Service"
3. **Connect**: Your GitHub repository `Omkar017-Trojan/DSA_Master`
4. **Select Branch**: `main`

### **Service Settings:**

```
Name: dsa-master
Environment: Node
Build Command: 
  cd server && (cd ../client && npm ci && npm run build) && npm ci && npm run seed

Start Command: 
  cd server && npm start

Plan: Free
Auto Deploy: ✓ Yes
Branch: main
Root Directory: (leave blank)
```

### **Environment Variables:**

```
NODE_ENV = production
PORT = 10000
MONGODB_URI = mongodb://shinolikar_db_user:Trojan@ac-c30fwu5-shard-00-00.ieykut5.mongodb.net:27017,ac-c30fwu5-shard-00-01.ieykut5.mongodb.net:27017,ac-c30fwu5-shard-00-02.ieykut5.mongodb.net:27017/?ssl=true&replicaSet=atlas-135e09-shard-0&authSource=admin
JWT_SECRET = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30
JWT_LIFETIME = 7d
```

---

## ✅ **What This Does:**

1. **Builds React app** → `client/dist/`
2. **Starts Express server** on port 10000
3. **Serves API routes** at `/api/*`
4. **Serves React frontend** at `/`
5. **Handles React Router** for client-side navigation

---

## 🌐 **Access Your App:**

After deployment completes (5-10 minutes):

**Main URL**: `https://dsa-master.onrender.com`

**API Endpoints:**
- Health: `https://dsa-master.onrender.com/api/health`
- Login: `https://dsa-master.onrender.com/api/auth/login`
- Register: `https://dsa-master.onrender.com/api/auth/register`

**Test User:**
- Email: `test@example.com`
- Password: `password123`

---

## 🧪 **Test Everything:**

1. Visit: `https://dsa-master.onrender.com`
2. Should load React app (no 404)
3. Navigate to `/login` 
4. Login with test credentials
5. Try other routes: `/dashboard`, `/learn`, `/problems`

---

## ❌ **Delete Old Services**

Before creating new unified service:

1. Go to Render Dashboard
2. Delete old services:
   - `dsa-master-server`
   - `dsa-master-client`
   - Any other `gadamalak` or `birthday-app` services

---

## 📝 **What Happens on Each Request:**

- `GET /api/auth/login` → Express handles → JSON response
- `GET /dashboard` → Express serves `dist/index.html` → React Router handles client-side
- `GET /` → Express serves `dist/index.html` → React app loads

---

## 🎉 **That's it!** One URL, everything works together!