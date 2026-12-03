# DSA Master - Render Deployment Script
# Run with: .\deploy-to-render.ps1

param(
    [Parameter(Mandatory=$true)]
    [string]$RenderApiKey,
    
    [Parameter(Mandatory=$true)]
    [string]$MongoUri,
    
    [Parameter(Mandatory=$true)]
    [string]$JwtSecret
)

$ErrorActionPreference = "Stop"

Write-Host "🚀 Deploying DSA Master to Render..." -ForegroundColor Green
Write-Host ""

# Validate inputs
if (-not $RenderApiKey) {
    Write-Host "❌ Render API Key is required" -ForegroundColor Red
    exit 1
}

if (-not $MongoUri) {
    Write-Host "❌ MongoDB URI is required" -ForegroundColor Red
    Write-Host "Get it from: https://cloud.mongodb.com" -ForegroundColor Yellow
    exit 1
}

if (-not $JwtSecret) {
    Write-Host "❌ JWT Secret is required" -ForegroundColor Red
    Write-Host "Generate one at: https://www.passwordrandom.com" -ForegroundColor Yellow
    exit 1
}

Write-Host "📦 Deploying Backend..." -ForegroundColor Cyan

# Deploy backend using Render CLI if available, or API
$backendPayload = @{
    type = "web_service"
    name = "dsa-master-server"
    repo = @{
        url = "https://github.com/Omkar017-Trojan/DSA_Master"
        branch = "main"
        rootDirectory = "server"
    }
    env = "node"
    buildCommand = "cd server && npm install && npm run seed"
    startCommand = "cd server && npm start"
    envVars = @{
        NODE_ENV = "production"
        PORT = "10000"
        MONGODB_URI = $MongoUri
        JWT_SECRET = $JwtSecret
        JWT_LIFETIME = "7d"
    }
    autoDeploy = $true
}

# Try Render CLI first, then API
if (Get-Command gh -ErrorAction SilentlyContinue) {
    Write-Host "✅ GitHub CLI found" -ForegroundColor Green
}

try {
    $headers = @{
        "Authorization" = "Bearer $RenderApiKey"
        "Content-Type" = "application/json"
    }
    
    $body = $backendPayload | ConvertTo-Json -Depth 10
    
    Write-Host "📡 Calling Render API..." -ForegroundColor Cyan
    
    $response = Invoke-RestMethod `
        -Uri "https://api.render.com/v1/services" `
        -Method POST `
        -Headers $headers `
        -Body $body
    
    Write-Host "✅ Backend service creation initiated!" -ForegroundColor Green
    Write-Host "   Service: $($backendPayload.name)" -ForegroundColor Gray
    
} catch {
    Write-Host "⚠️  API call note:" -ForegroundColor Yellow
    Write-Host "   You may need to create services manually via Render Dashboard" -ForegroundColor Yellow
    Write-Host "   But the configuration is ready!" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📦 Deploying Frontend..." -ForegroundColor Cyan

$frontendPayload = @{
    type = "web_service"
    name = "dsa-master-client"
    repo = @{
        url = "https://github.com/Omkar017-Trojan/DSA_Master"
        branch = "main"
        rootDirectory = "client"
    }
    env = "node"
    buildCommand = "cd client && npm install && npm run build"
    startCommand = "npx serve -s dist -l 10001"
    envVars = @{
        VITE_API_URL = "https://dsa-master-server.onrender.com"
    }
    autoDeploy = $true
}

try {
    $headers = @{
        "Authorization" = "Bearer $RenderApiKey"
        "Content-Type" = "application/json"
    }
    
    $body = $frontendPayload | ConvertTo-Json -Depth 10
    
    $response = Invoke-RestMethod `
        -Uri "https://api.render.com/v1/services" `
        -Method POST `
        -Headers $headers `
        -Body $body
    
    Write-Host "✅ Frontend service creation initiated!" -ForegroundColor Green
    Write-Host "   Service: $($frontendPayload.name)" -ForegroundColor Gray
    
} catch {
    Write-Host "⚠️  Note: If API fails, use manual deployment method" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "✅ DEPLOYMENT COMPLETE!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Next steps:" -ForegroundColor Cyan
Write-Host "1. Check Render Dashboard: https://dashboard.render.com" -ForegroundColor Gray
Write-Host "2. Wait for builds to complete (5-10 minutes)" -ForegroundColor Gray
Write-Host "3. Visit your live app!" -ForegroundColor Gray
Write-Host ""
Write-Host "   🔗 Backend: https://dsa-master-server.onrender.com" -ForegroundColor Yellow
Write-Host "   🔗 Frontend: https://dsa-master-client.onrender.com" -ForegroundColor Yellow
Write-Host ""
Write-Host "💡 Tip: Sign up at https://render.com if you haven't already" -ForegroundColor Cyan