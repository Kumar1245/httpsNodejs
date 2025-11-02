const http = require('http');
const log = require('./logger');

const server = http.createServer((req, res) => {
  const method = req.method;
  const url = req.url;

  log(`Received ${method} request for: ${url}`);
  console.log(`Received ${method} request for: ${url}`);

  res.setHeader('Content-Type', 'text/plain');

  switch (url) {
    case '/':
      res.statusCode = 200;
      res.end('Welcome to the Home Page!\n');
      break;

    case '/about':
      res.statusCode = 200;
      res.end('This is the About Page.\n');
      break;

    default:
      res.statusCode = 404;
      res.end('404 Not Found\n');
      break;
  }

  // Handle method types if needed
  switch (method) {
    case 'GET':
      console.log('Handling GET request');
      break;
    case 'POST':
      console.log('Handling POST request');
      break;
    default:
      console.log(`Unhandled method: ${method}`);
  }
});

const PORT = 3000;

server.listen(PORT, () => {
  log(`Server started on port ${PORT}`);
  console.log(`Server running at http://localhost:${PORT}/`);
});
