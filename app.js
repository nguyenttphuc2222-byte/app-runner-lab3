const http = require('http');
const port = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Chuc mung! Da deploy thanh cong tu GitHub len AWS App Runner (Task 4)!\n');
});
server.listen(port, () => {
  console.log(`Server running at port ${port}`);
});
