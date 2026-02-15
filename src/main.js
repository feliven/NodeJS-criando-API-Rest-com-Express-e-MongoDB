import express from "express";
import conectaComDB from "./config/dbConnect.js";
import routes from "./routes/index.js";

const conexao = await conectaComDB();

conexao.on("error", (erro) => {
  console.error(erro);
});

conexao.once("open", () => {
  console.log("conexao bem-sucedida");
});

const port = 3000;
const app = express();
routes(app);

app.listen(port, () => console.log(`main.js - Example app listening on port ${port}!`));

app.get("/", (req, res) => {
  res.status(200).send("body");
});

// app.get("/livros", async (req, res) => {
//   const listaLivros = await livros.find({});
//   res.status(200).json(listaLivros);
// });

//

app.get("/livros/:id", (req, res) => {
  //
  res.status(200).json(listaLivros[index]);
});

app.put("/livros/:id", (req, res) => {
  //
  listaLivros[index].titulo = req.body.titulo;
  res.status(200).json(listaLivros);
});

app.delete("/livros/:id", (req, res) => {
  //
  listaLivros.splice(index, 1);
  res.status(200).send("livro deletado");
});

app.post("/livros", (req, res) => {
  listaLivros.push(req.body);
  res.status(201).send("livro cadastrado com sucesso");
});

export default app;
