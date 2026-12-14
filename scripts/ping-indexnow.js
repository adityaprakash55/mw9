const https = require('https');

const payload = JSON.stringify({
  host: 'mathongodiscount.vercel.app',
  key: 'mg27wfx9c71063e0c9a4b5fbe473d40',
  keyLocation: 'https://mathongodiscount.vercel.app/mg27wfx9c71063e0c9a4b5fbe473d40.txt',
  urlList: ['https://mathongodiscount.vercel.app/'],
});

const req = https.request(
  'https://api.indexnow.org/indexnow',
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(payload),
    },
  },
  (res) => {
    console.log('IndexNow status:', res.statusCode);
  }
);

req.on('error', (err) => {
  console.error('IndexNow error:', err.message);
  process.exitCode = 1;
});

req.write(payload);
req.end();
