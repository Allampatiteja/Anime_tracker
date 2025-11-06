const express = require('express');
const http = require('http');

// Create minimal test server
const app = express();
const server = http.createServer(app);

// Minimal middleware
app.use(express.json());

// Health endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start
const PORT = 5001;
server.listen(PORT, () => {
  console.log(`✅ Minimal test server on port ${PORT}`);
  console.log('Try: http://localhost:5001/api/health');
});
