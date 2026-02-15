// import http from "http";
import app from "./src/main.js";

const PORT = 3000;

// const rotas = {
//   "/": "servidor rodando!",
//   "/livros": "livros!",
//   "/autores": "autores!",
// };

app.listen(PORT, () => {
  console.log(`server.js - Server running at http://localhost:` + PORT);
});

// const server = http.createServer(function (request, response) {
//   response.writeHead(200, { "Content-Type": "text/plain" });
//   response.end(rotas[request.url]);
// });

// server.listen(PORT, () => {
//   console.log(`Server running at http://localhost:` + PORT);
// });
