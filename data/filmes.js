let proximoId = 4;

const filmes = [
  {
    id: 1,
    titulo: "O Poderoso Chefão",
    diretor: "Francis Ford Coppola",
    ano: 1972,
    genero: "Crime / Drama",
    nota: 9.2,
  },
  {
    id: 2,
    titulo: "Interestelar",
    diretor: "Christopher Nolan",
    ano: 2014,
    genero: "Ficção Científica",
    nota: 8.6,
  },
  {
    id: 3,
    titulo: "Parasita",
    diretor: "Bong Joon-ho",
    ano: 2019,
    genero: "Thriller / Drama",
    nota: 8.5,
  },
];

function gerarId() {
  return proximoId++;
}

module.exports = { filmes, gerarId };
