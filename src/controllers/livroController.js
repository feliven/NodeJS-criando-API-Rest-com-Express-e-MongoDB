import { autor } from "../models/Autor.js";
import livro from "../models/Livro.js";

class LivroController {
  static async listarLivros(req, res) {
    try {
      const listaLivros = await livro.find({});
      res.status(200).json(listaLivros);
    } catch (erro) {
      console.error("listarLivros:", erro);
      res.status(500).json({ message: `${erro.message} - falha ao listar livros` });
    }
  }

  static async listarLivroPorId(req, res) {
    try {
      const id = req.params.id;
      const livroEncontrado = await livro.findById(id);
      res.status(200).json(livroEncontrado);
    } catch (erro) {
      console.error("listarLivroPorId:", erro);
      res.status(500).json({ message: `${erro.message} - falha ao listar livro` });
    }
  }

  static async cadastrarLivro(req, res) {
    const novoLivro = req.body;

    try {
      const autorEncontrado = await autor.findById(novoLivro.autor);
      const livroCompleto = { ...novoLivro, autor: { ...autorEncontrado._doc } };
      const livroCriado = await livro.create(livroCompleto);
      res.status(201).json({ message: "livro cadastrado com sucesso", livro: livroCriado });
    } catch (erro) {
      console.error("cadastrarLivro:", erro);
      res.status(500).json({ message: `${erro.message} - falha ao cadastrar livro` });
    }
  }

  static async atualizarLivro(req, res) {
    try {
      const id = req.params.id;
      await livro.findByIdAndUpdate(id, req.body);
      const livroAtualizado = await livro.findById(id);
      res.status(200).json({ message: "livro atualizado com sucesso", livro: livroAtualizado });
    } catch (erro) {
      console.error("atualizarLivro:", erro);
      res.status(500).json({ message: `${erro.message} - falha ao atualizar livro` });
    }
  }

  static async removerLivro(req, res) {
    try {
      const id = req.params.id;
      await livro.findByIdAndDelete(id);
      res.status(200).send("livro removido com sucesso");
    } catch (erro) {
      console.error("removerLivro:", erro);
      res.status(500).json({ message: `${erro.message} - falha ao remover livro` });
    }
  }

  static async listarLivrosPorEditora(req, res) {
    const editora = req.query.editora;
    try {
      const livrosPorEditora = await livro.find({ editora: editora });
      res.status(200).json(livrosPorEditora);
    } catch (erro) {
      console.error("listarLivrosPorEditora:", erro);
      res.status(500).json({ message: `${erro.message} - falha ao listar livros por editora` });
    }
  }
}

export default LivroController;
