import http from "http";

const PORT = 3000;

const rotas = {
  "/": "servidor rodando!",
  "/livros": "livros!",
  "/autores": "autores!",
};

const server = http.createServer(function (request, response) {
  response.writeHead(200, { "Content-Type": "text/plain" });
  response.end(rotas[request.url]);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:` + PORT);
});
