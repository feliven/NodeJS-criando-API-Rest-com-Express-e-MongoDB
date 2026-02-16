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

export default app;
