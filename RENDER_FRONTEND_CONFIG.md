# Render Frontend Deployment Fix

## Problem
Render seems to be running `npm build` instead of `npm run build`

## Solution
Update the build command in Render Dashboard to:

```
npm run build
```

Or use an explicit path:
```
./node_modules/.bin/vite build
```

## Alternative Build Commands (try in order)
1. `npm run build`
2. `./node_modules/.bin/vite build`
3. `npx vite build`

## Environment Setup
Make sure to set these Environment Variables:
- `VITE_API_URL = https://dsa-master-server.onrender.com`

## Build Output
The build output goes to `dist/` folder which needs to be served statically.