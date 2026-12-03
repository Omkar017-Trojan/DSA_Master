# Render Deployment Guide for DSA Master

## Prerequisites
1. MongoDB Atlas database (free tier available)
2. Cloudinary account (for image uploads)
3. Render account

## Step 1: Create MongoDB Atlas Database

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Create a database user
4. Get the connection string: `mongodb+srv://<username>:<password>@cluster-xxxx.mongodb.net/dsa_master`

## Step 2: Create Cloudinary Account (Optional)
1. Go to [Cloudinary](https://cloudinary.com/)
2. Create an account
3. Get your cloud name, API key, and API secret from Dashboard

## Step 3: Deploy to Render

### Option A: Using Render Dashboard (Recommended)

1. Go to [render.com](https://render.com) and log in
2. Click "New" → "Web Service"
3. Connect your GitHub repository: `Omkar017-Trojan/dsa-master`
4. Select the `server` directory

**Configure Backend Service:**
- Name: `dsa-master-server`
- Environment: Node
- Build Command: `cd server && npm install && npm run seed`
- Start Command: `cd server && npm start`
- Port: 10000

**Add Environment Variables:**
- `NODE_ENV`: production
- `PORT`: 10000
- `MONGODB_URI`: your MongoDB Atlas connection string
- `JWT_SECRET`: random secret (e.g., `my-super-secret-key-12345`)
- `JWT_LIFETIME`: 7d
- `CLOUDINARY_CLOUD_NAME`: your cloudinary cloud name
- `CLOUDINARY_API_KEY`: your cloudinary api key
- `CLOUDINARY_API_SECRET`: your cloudinary api secret

5. Click "Create Web Service"

### Option B: Using render.yaml

Run:
```bash
# Install render CLI (if available) or manually create services
```

## Step 4: Deploy Frontend

1. Click "New" → "Web Service"
2. Select the same repository
3. Select the `client` directory

**Configure Frontend Service:**
- Name: `dsa-master-client`
- Environment: Node
- Build Command: `cd client && npm install && npm run build`
- Start Command: `npx serve -s dist -l 10001`
- Port: 10001

**Add Environment Variable:**
- `VITE_API_URL`: `https://dsa-master-server.onrender.com`

## Step 5: Update Client Proxy (if needed)

The client is configured to proxy API requests to the server. Make sure the proxy is set to your Render backend URL in production.

If you encounter API issues, update the vite.config.js to use `VITE_API_URL` for proxy target.

## Step 6: Test Deployment

1. Visit your Render backend URL
2. Visit your Render frontend URL
3. Test registration and login
4. Verify database connections

## Environment Variables Summary

### Backend (Server)
| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for JWT tokens |
| `JWT_LIFETIME` | JWT expiration time (default: 7d) |
| `CLOUDINARY_*` | Image upload credentials |

### Frontend (Client)
| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API base URL |

## Common Issues

1. **Database Connection Failed**: Check MONGODB_URI format
2. **CORS Errors**: Backend has cors enabled for all origins
3. **API Not Found**: Ensure VITE_API_URL matches backend URL
4. **Seed Data Not Loading**: Run seed manually after initial deployment

## Custom Domain (Optional)

1. Purchase a domain
2. In Render dashboard → "Custom Domains"
3. Add your domain and configure DNS records
4. Enable automatic HTTPS

## Monitoring

- Render provides logs and metrics
- Set up health checks using `/api/health` endpoint
- Monitor MongoDB Atlas for connection issues

## Updating the App

1. Push changes to GitHub
2. Render automatically detects changes and redeploys
3. No manual intervention needed

## Rollback

Render keeps previous versions - you can rollback from the dashboard anytime.