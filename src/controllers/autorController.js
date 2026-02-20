import { autor } from "../models/Autor.js";

class AutorController {
  static async listarAutores(req, res) {
    try {
      const listaAutores = await autor.find({});
      res.status(200).json(listaAutores);
    } catch (erro) {
      console.error("listarAutores:", erro);
      res.status(500).json({ message: `${erro.message} - falha ao listar autores` });
    }
  }

  static async listarAutorPorId(req, res) {
    try {
      const id = req.params.id;
      const autorEncontrado = await autor.findById(id);
      res.status(200).json(autorEncontrado);
    } catch (erro) {
      console.error("listarAutorPorId:", erro);
      res.status(500).json({ message: `${erro.message} - falha ao listar autor` });
    }
  }

  static async cadastrarAutor(req, res) {
    try {
      const novoAutor = await autor.create(req.body);
      res.status(201).json({ message: "autor cadastrado com sucesso", autor: novoAutor });
    } catch (erro) {
      console.error("cadastrarAutor:", erro);
      res.status(500).json({ message: `${erro.message} - falha ao cadastrar autor` });
    }
  }

  static async atualizarAutor(req, res) {
    try {
      const id = req.params.id;
      await autor.findByIdAndUpdate(id, req.body);
      const autorAtualizado = await autor.findById(id);
      res.status(200).json({ message: "autor atualizado com sucesso", autor: autorAtualizado });
    } catch (erro) {
      console.error("atualizarAutor:", erro);
      res.status(500).json({ message: `${erro.message} - falha ao atualizar autor` });
    }
  }

  static async removerAutor(req, res) {
    try {
      const id = req.params.id;
      await autor.findByIdAndDelete(id);
      res.status(200).send("autor removido com sucesso");
    } catch (erro) {
      console.error("removerAutor:", erro);
      res.status(500).json({ message: `${erro.message} - falha ao remover autor` });
    }
  }
}

export default AutorController;
