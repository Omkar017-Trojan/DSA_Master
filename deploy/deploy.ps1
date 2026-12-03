# DSA Master - Render Deployment Script
param(
    [string]$RenderApiKey = "rnd_a9pFuiAXpP57Ll5GUY73oy4SRZqv",
    [string]$MongoUri = "mongodb://shinolikaromkar_db_user:Trojan@ac-c30fwu5-shard-00-00.ieykut5.mongodb.net:27017,ac-c30fwu5-shard-00-01.ieykut5.mongodb.net:27017,ac-c30fwu5-shard-00-02.ieykut5.mongodb.net:27017/?ssl=true&replicaSet=atlas-135e09-shard-0&authSource=admin",
    [string]$JwtSecret = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30"
)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  DSA Master - Deploying to Render" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$headers = @{
    "Authorization" = "Bearer $RenderApiKey"
    "Content-Type" = "application/json"
}

# Deploy Backend
Write-Host "📦 Deploying Backend..." -ForegroundColor Yellow
try {
    $backendBody = @{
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
    } | ConvertTo-Json -Depth 10

    $response = Invoke-RestMethod `
        -Uri "https://api.render.com/v1/services" `
        -Method POST `
        -Headers $headers `
        -Body $backendBody

    Write-Host "✅ Backend service creation initiated!" -ForegroundColor Green
    Write-Host "   Service: dsa-master-server" -ForegroundColor Gray
    Write-Host ""
}
catch {
    Write-Host "⚠️  Backend service note: $_" -ForegroundColor Yellow
}

# Deploy Frontend
Write-Host "📦 Deploying Frontend..." -ForegroundColor Yellow
try {
    $frontendBody = @{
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
    } | ConvertTo-Json -Depth 10

    $response = Invoke-RestMethod `
        -Uri "https://api.render.com/v1/services" `
        -Method POST `
        -Headers $headers `
        -Body $frontendBody

    Write-Host "✅ Frontend service creation initiated!" -ForegroundColor Green
    Write-Host "   Service: dsa-master-client" -ForegroundColor Gray
    Write-Host ""
}
catch {
    Write-Host "⚠️  Frontend service note: $_" -ForegroundColor Yellow
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ DEPLOYMENT COMPLETE!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📝 Next steps:" -ForegroundColor Yellow
Write-Host "1. Check Render Dashboard: https://dashboard.render.com" -ForegroundColor Gray
Write-Host "2. Wait for builds (5-10 minutes)" -ForegroundColor Gray
Write-Host "3. Visit your live app!" -ForegroundColor Gray
Write-Host ""
Write-Host "🔗 Backend: https://dsa-master-server.onrender.com" -ForegroundColor Cyan
Write-Host "🔗 Frontend: https://dsa-master-client.onrender.com" -ForegroundColor Cyan
Write-Host ""
Write-Host "🎉 Your DSA Master platform is being deployed!" -ForegroundColor Green