import http from "http";

const PORT = 3000;

const server = http.createServer(function (request, response) {
  response.writeHead(200, { "Content-Type": "text/plain" });
  response.end("servidor rodando");
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:` + PORT);
});
