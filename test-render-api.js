const https = require('https');

// Test API key validity first
const opts = {
  hostname: 'api.render.com',
  port: 443,
  path: '/v1/services',
  method: 'GET',
  headers: {
    'Authorization': 'Bearer rnd_a9pFuiAXpP57Ll5GUY73oy4SRZqv'
  }
};

const req = https.request(opts, (res) => {
  let body = '';
  res.on('data', (c) => body += c);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Response type:', res.headers['content-type']);
    if (res.statusCode === 200) {
      try {
        const data = JSON.parse(body);
        console.log('Total services:', data.length || (data.services ? data.services.length : 'unknown'));
        if (Array.isArray(data)) {
          data.forEach(s => {
            console.log(`- ${s.name || 'unnamed'} (${s.type}) at ${s.dashboardUrl || 'no URL'}`);
          });
        }
      } catch(e) {
        console.log('Raw response (first 500 chars):', body.substring(0, 500));
      }
    } else {
      console.log('Error:', body);
    }
  });
});

req.on('error', (e) => {
  console.error('Request error:', e.message);
});

req.end();