import livro from "../models/Livro.js";

class LivroController {
  static async listarLivros(req, res) {
    const listaLivros = await livro.find({});
    res.status(200).json(listaLivros);
  }

  static async cadastrarLivro(req, res) {
    try {
      const novoLivro = await livro.create(req.body);
      res.status(201).json({ message: "livro cadastrado com sucesso", livro: novoLivro });
    } catch (erro) {
      console.error("cadastrarLivro:", erro);
      res.status(500).json({ message: `${erro.message} - falha ao cadastrar livro` });
    }
  }
}

export default LivroController;
