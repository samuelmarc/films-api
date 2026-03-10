const express = require("express");
const filmesRouter = require("./routes/filmes");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/filmes", filmesRouter);

app.get("/", (req, res) => {
  res.json({
    mensagem: "🎬 Bem-vindo à API de Filmes!",
    versao: "1.0.0",
    endpoints: {
      "GET    /filmes":        "Lista todos os filmes",
      "GET    /filmes/:id":    "Busca filme por ID",
      "POST   /filmes":        "Cadastra novo filme",
      "PUT    /filmes/:id":    "Atualiza filme existente",
      "DELETE /filmes/:id":    "Remove um filme",
    },
  });
});

app.use((req, res) => {
  res.status(404).json({ erro: `Rota '${req.originalUrl}' não encontrada.` });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
