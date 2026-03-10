const express = require("express");
const router = express.Router();

const { filmes, gerarId }              = require("../data/filmes");
const { validarCriacao, validarAtualizacao } = require("../validators/filmes");
const logger                           = require("../middlewares/logger");

router.use(logger);

router.get("/", (req, res) => {
  let resultado = [...filmes];

  if (req.query.genero) {
    const genero = req.query.genero.toLowerCase();
    resultado = resultado.filter((f) =>
      f.genero.toLowerCase().includes(genero)
    );
  }

  if (req.query.ano) {
    const ano = parseInt(req.query.ano, 10);
    if (!isNaN(ano)) {
      resultado = resultado.filter((f) => f.ano === ano);
    }
  }

  res.status(200).json({
    total: resultado.length,
    filmes: resultado,
  });
});

router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ erro: "O parâmetro 'id' deve ser um número inteiro." });
  }

  const filme = filmes.find((f) => f.id === id);

  if (!filme) {
    return res.status(404).json({ erro: `Filme com id ${id} não encontrado.` });
  }

  res.status(200).json(filme);
});

router.post("/", (req, res) => {
  const dados = req.body;

  const erros = validarCriacao(dados);
  if (erros.length > 0) {
    return res.status(400).json({ erro: "Dados inválidos.", detalhes: erros });
  }

  const jaExiste = filmes.some(
    (f) => f.titulo.toLowerCase() === dados.titulo.trim().toLowerCase()
  );
  if (jaExiste) {
    return res.status(409).json({ erro: `Já existe um filme com o título '${dados.titulo}'.` });
  }
  const novoFilme = {
    id:      gerarId(),
    titulo:  dados.titulo.trim(),
    diretor: dados.diretor.trim(),
    ano:     dados.ano,
    genero:  dados.genero.trim(),
    nota:    dados.nota ?? null,
  };

  filmes.push(novoFilme);

  res.status(201).json({
    mensagem: "Filme cadastrado com sucesso!",
    filme: novoFilme,
  });
});

router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ erro: "O parâmetro 'id' deve ser um número inteiro." });
  }

  const indice = filmes.findIndex((f) => f.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: `Filme com id ${id} não encontrado.` });
  }

  const dados = req.body;

  const erros = validarAtualizacao(dados);
  if (erros.length > 0) {
    return res.status(400).json({ erro: "Dados inválidos.", detalhes: erros });
  }

  const filmeAtual = filmes[indice];
  const filmeAtualizado = {
    ...filmeAtual,
    titulo:  dados.titulo  !== undefined ? dados.titulo.trim()  : filmeAtual.titulo,
    diretor: dados.diretor !== undefined ? dados.diretor.trim() : filmeAtual.diretor,
    ano:     dados.ano     !== undefined ? dados.ano            : filmeAtual.ano,
    genero:  dados.genero  !== undefined ? dados.genero.trim()  : filmeAtual.genero,
    nota:    dados.nota    !== undefined ? dados.nota           : filmeAtual.nota,
  };

  filmes[indice] = filmeAtualizado;

  res.status(200).json({
    mensagem: "Filme atualizado com sucesso!",
    filme: filmeAtualizado,
  });
});

router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ erro: "O parâmetro 'id' deve ser um número inteiro." });
  }

  const indice = filmes.findIndex((f) => f.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: `Filme com id ${id} não encontrado.` });
  }

  const filmeRemovido = filmes.splice(indice, 1)[0];

  res.status(200).json({
    mensagem: "Filme removido com sucesso!",
    filme: filmeRemovido,
  });
});

module.exports = router;
