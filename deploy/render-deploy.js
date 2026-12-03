#!/usr/bin/env node

/**
 * Render API Deployment Script
 * Usage: node deploy/render-deploy.js
 * 
 * Required environment variables:
 * - RENDER_API_KEY: Your Render API key
 * - MONGODB_URI: Your MongoDB Atlas connection string
 * - JWT_SECRET: Your JWT secret
 */

const fetch = require('node-fetch');

const RENDER_API_BASE = 'https://api.render.com/v1';
const API_KEY = process.env.RENDER_API_KEY;
const MONGODB_URI = process.env.MONGODB_URI;
const JWT_SECRET = process.env.JWT_SECRET;

if (!API_KEY) {
  console.error('❌ RENDER_API_KEY environment variable is required');
  process.exit(1);
}

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  'Content-Type': 'application/json'
};

async function createService(service) {
  try {
    const response = await fetch(`${RENDER_API_BASE}/services`, {
      method: 'POST',
      headers,
      body: JSON.stringify(service)
    });
    
    const data = await response.json();
    console.log(`✅ Created service: ${service.name}`);
    return data;
  } catch (error) {
    console.error(`❌ Failed to create ${service.name}:`, error.message);
  }
}

async function deployBackend() {
  const service = {
    type: 'web_service',
    name: 'dsa-master-server',
    repo: {
      url: 'https://github.com/Omkar017-Trojan/DSA_Master',
      branch: 'main',
      rootDirectory: 'server'
    },
    env: 'node',
    buildCommand: 'cd server && npm install && npm run seed',
    startCommand: 'cd server && npm start',
    envVars: {
      NODE_ENV: 'production',
      PORT: '10000',
      MONGODB_URI,
      JWT_SECRET,
      JWT_LIFETIME: '7d'
    },
    autoDeploy: true
  };
  
  return createService(service);
}

async function deployFrontend() {
  const service = {
    type: 'web_service',
    name: 'dsa-master-client',
    repo: {
      url: 'https://github.com/Omkar017-Trojan/DSA_Master',
      branch: 'main',
      rootDirectory: 'client'
    },
    env: 'node',
    buildCommand: 'cd client && npm install && npm run build',
    startCommand: 'npx serve -s dist -l 10001',
    envVars: {
      VITE_API_URL: 'https://dsa-master-server.onrender.com'
    },
    autoDeploy: true
  };
  
  return createService(service);
}

async function main() {
  console.log('🚀 Starting DSA Master deployment to Render...\n');
  
  if (!MONGODB_URI || !JWT_SECRET) {
    console.error('❌ Missing required environment variables:');
    console.error('   - MONGODB_URI');
    console.error('   - JWT_SECRET');
    process.exit(1);
  }
  
  console.log('📦 Deploying Backend...');
  await deployBackend();
  
  console.log('\n📦 Deploying Frontend...');
  await deployFrontend();
  
  console.log('\n✅ Deployment initiated!');
  console.log('📝 Check https://dashboard.render.com for deployment status');
}

main();