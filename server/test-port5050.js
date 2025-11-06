const http = require('http');
const server = http.createServer((req, res) => {
  try {
    console.log('Request received on', req.url);
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({status: 'OK', port: 5050}));
  } catch(e) {
    console.error('Request error:', e);
  }
});

server.on('error', (err) => {
  console.error('Server error:', err.code, err.message);
  process.exit(1);
});

try {
  server.listen(5050, '127.0.0.1', () => {
    console.log('Server listening on http://127.0.0.1:5050');
  });
} catch(e) {
  console.error('Startup error:', e);
  process.exit(1);
}

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
  process.exit(1);
});
