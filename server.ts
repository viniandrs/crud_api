import http from 'http';

const PORT = 3000;

// Create the HTTP server
const server = http.createServer((req, res) => {
  // Check if the user is hitting the homepage
  if (req.url === '/' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('OK');
    return;
  }

  // Handle anything else with a 404 Not Found
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
});

// Start listening for network requests
server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}/`);
});