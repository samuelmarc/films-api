const ANO_MINIMO = 1888;
const ANO_MAXIMO = new Date().getFullYear() + 5;

/**
 * @param {object} dados
 * @returns {string[]}
 */
function validarCriacao(dados) {
  const erros = [];

  if (!dados.titulo || typeof dados.titulo !== "string" || dados.titulo.trim() === "") {
    erros.push("'titulo' é obrigatório e deve ser uma string não vazia.");
  }

  if (!dados.diretor || typeof dados.diretor !== "string" || dados.diretor.trim() === "") {
    erros.push("'diretor' é obrigatório e deve ser uma string não vazia.");
  }

  if (dados.ano === undefined || dados.ano === null) {
    erros.push("'ano' é obrigatório.");
  } else if (!Number.isInteger(dados.ano) || dados.ano < ANO_MINIMO || dados.ano > ANO_MAXIMO) {
    erros.push(`'ano' deve ser um inteiro entre ${ANO_MINIMO} e ${ANO_MAXIMO}.`);
  }

  if (!dados.genero || typeof dados.genero !== "string" || dados.genero.trim() === "") {
    erros.push("'genero' é obrigatório e deve ser uma string não vazia.");
  }

  if (dados.nota !== undefined && dados.nota !== null) {
    if (typeof dados.nota !== "number" || dados.nota < 0 || dados.nota > 10) {
      erros.push("'nota' deve ser um número entre 0 e 10 (campo opcional).");
    }
  }

  return erros;
}

/**
 * @param {object} dados
 * @returns {string[]}
 */
function validarAtualizacao(dados) {
  const erros = [];
  const camposPermitidos = ["titulo", "diretor", "ano", "genero", "nota"];

  const camposEnviados = Object.keys(dados).filter((k) => camposPermitidos.includes(k));

  if (camposEnviados.length === 0) {
    erros.push(`Informe ao menos um campo para atualizar: ${camposPermitidos.join(", ")}.`);
    return erros;
  }

  if (dados.titulo !== undefined &&
      (typeof dados.titulo !== "string" || dados.titulo.trim() === "")) {
    erros.push("'titulo' deve ser uma string não vazia.");
  }

  if (dados.diretor !== undefined &&
      (typeof dados.diretor !== "string" || dados.diretor.trim() === "")) {
    erros.push("'diretor' deve ser uma string não vazia.");
  }

  if (dados.ano !== undefined) {
    if (!Number.isInteger(dados.ano) || dados.ano < ANO_MINIMO || dados.ano > ANO_MAXIMO) {
      erros.push(`'ano' deve ser um inteiro entre ${ANO_MINIMO} e ${ANO_MAXIMO}.`);
    }
  }

  if (dados.genero !== undefined &&
      (typeof dados.genero !== "string" || dados.genero.trim() === "")) {
    erros.push("'genero' deve ser uma string não vazia.");
  }

  if (dados.nota !== undefined &&
      (typeof dados.nota !== "number" || dados.nota < 0 || dados.nota > 10)) {
    erros.push("'nota' deve ser um número entre 0 e 10.");
  }

  return erros;
}

module.exports = { validarCriacao, validarAtualizacao };
