import express from "express";
import conectaComDB from "./config/dbConnect.js";

const conexao = await conectaComDB();

conexao.on("error", (erro) => {
  console.error(erro);
});

conexao.once("open", () => {
  console.log("conexao bem-sucedida");
});

const port = 3000;
const app = express();
app.use(express.json());

const livros = [
  {
    id: 1,
    titulo: "FDS",
  },
  {
    id: 2,
    titulo: "vdd",
  },
];

function buscarLivro(id) {
  return livros.findIndex((livro) => {
    return livro.id === Number(id);
  });
}

app.get("/", (req, res) => {
  res.status(200).send("body");
});
app.listen(port, () => console.log(`main.js - Example app listening on port ${port}!`));

app.get("/livros", (req, res) => {
  res.status(200).json(livros);
});

app.get("/livros/:id", (req, res) => {
  const index = buscarLivro(req.params.id);
  res.status(200).json(livros[index]);
});

app.put("/livros/:id", (req, res) => {
  const index = buscarLivro(req.params.id);
  livros[index].titulo = req.body.titulo;
  res.status(200).json(livros);
});

app.delete("/livros/:id", (req, res) => {
  const index = buscarLivro(req.params.id);
  livros.splice(index, 1);
  res.status(200).send("livro deletado");
});

app.post("/livros", (req, res) => {
  livros.push(req.body);
  res.status(201).send("livro cadastrado com sucesso");
});

export default app;
