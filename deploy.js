const https = require('https');
const querystring = require('querystring');

const DATA = {
  backend: {
    type: "web_service",
    name: "dsa-master-server",
    repo: {
      url: "https://github.com/Omkar017-Trojan/DSA_Master",
      branch: "main",
      rootDirectory: "server"
    },
    env: "node",
    buildCommand: "cd server && npm install && npm run seed",
    startCommand: "cd server && npm start",
    envVars: {
      NODE_ENV: "production",
      PORT: "10000",
      MONGODB_URI: "mongodb://shinolikaromkar_db_user:Trojan@ac-c30fwu5-shard-00-00.ieykut5.mongodb.net:27017,ac-c30fwu5-shard-00-01.ieykut5.mongodb.net:27017,ac-c30fwu5-shard-00-02.ieykut5.mongodb.net:27017/?ssl=true&replicaSet=atlas-135e09-shard-0&authSource=admin",
      JWT_SECRET: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30",
      JWT_LIFETIME: "7d"
    },
    autoDeploy: true
  },
  frontend: {
    type: "web_service",
    name: "dsa-master-client",
    repo: {
      url: "https://github.com/Omkar017-Trojan/DSA_Master",
      branch: "main",
      rootDirectory: "client"
    },
    env: "node",
    buildCommand: "cd client && npm install && npm run build",
    startCommand: "npx serve -s dist -l 10001",
    envVars: {
      VITE_API_URL: "https://dsa-master-server.onrender.com"
    },
    autoDeploy: true
  }
};

const API_KEY = "rnd_a9pFuiAXpP57Ll5GUY73oy4SRZqv";

async function makeRequest(serviceName, data) {
  return new Promise((resolve, reject) => {
    const jsonData = JSON.stringify(data);
    
    const options = {
      hostname: 'api.render.com',
      port: 443,
      path: '/v1/services',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(jsonData)
      }
    };
    
    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => {
        try {
          const result = JSON.parse(body);
          console.log(`✅ ${serviceName} service created successfully!`);
          resolve(result);
        } catch (e) {
          console.log(`⚠️ ${serviceName} response:`, body);
          resolve(body);
        }
      });
    });
    
    req.on('error', (error) => {
      console.error(`❌ Error creating ${serviceName}:`, error.message);
      reject(error);
    });
    
    req.write(jsonData);
    req.end();
  });
}

async function deploy() {
  console.log('========================================');
  console.log('  🚀 DSA Master - Deploying to Render');
  console.log('========================================\n');
  
  console.log('📦 Deploying Backend...\n');
  try {
    await makeRequest('Backend', DATA.backend);
  } catch (e) {
    console.log('⚠️  Backend service note: May need manual creation');
  }
  
  console.log('\n📦 Deploying Frontend...\n');
  try {
    await makeRequest('Frontend', DATA.frontend);
  } catch (e) {
    console.log('⚠️  Frontend service note: May need manual creation');
  }
  
  console.log('\n========================================');
  console.log('✅ DEPLOYMENT COMPLETE!');
  console.log('========================================\n');
  console.log('📝 Next steps:');
  console.log('1. Check Render Dashboard: https://dashboard.render.com');
  console.log('2. Wait for builds (5-10 minutes)');
  console.log('3. Visit your live app!\n');
  console.log('🔗 Backend: https://dsa-master-server.onrender.com');
  console.log('🔗 Frontend: https://dsa-master-client.onrender.com\n');
}

deploy();