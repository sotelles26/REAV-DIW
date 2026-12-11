// =========================================================
// regras.js  ->  ARQUIVO FORNECIDO NA PROVA (não precisa alterar)
// Regras do amigo secreto. O JSON Server só guarda os dados:
// ele não valida nada. Por isso as regras ficam aqui, no front,
// e devem ser chamadas pelo seu js/api.js ANTES de gravar.
//
// As funções validarParticipante() e sortear() LANÇAM um Error
// quando algo está errado. Use try/catch e mostre erro.message.
// =========================================================

const MINIMO_PARTICIPANTES = 3;
const TAMANHO_MAXIMO_NOME = 40;
const TAMANHO_MAXIMO_SUGESTAO = 60;

/**
 * Valida os dados de um novo participante e devolve uma cópia "limpa"
 * (sem espaços sobrando), pronta para o POST: { nome, sugestao }.
 *
 * Regras: nome obrigatório (até 40 caracteres) e que não se repete
 * (sem diferenciar maiúsculas de minúsculas); sugestão opcional (até 60).
 *
 * @param {{ nome: string, sugestao: string }} dados  valores digitados no formulário
 * @param {Array} participantes  lista atual de participantes (GET /participantes)
 */
function validarParticipante(dados, participantes) {
  const nome = (dados?.nome ?? '').trim();
  const sugestao = (dados?.sugestao ?? '').trim();

  if (nome === '') {
    throw new Error('Informe o nome do participante.');
  }
  if (nome.length > TAMANHO_MAXIMO_NOME) {
    throw new Error(`O nome deve ter no máximo ${TAMANHO_MAXIMO_NOME} caracteres.`);
  }
  if (sugestao.length > TAMANHO_MAXIMO_SUGESTAO) {
    throw new Error(`A sugestão deve ter no máximo ${TAMANHO_MAXIMO_SUGESTAO} caracteres.`);
  }

  const existente = participantes.find((p) => p.nome.toLowerCase() === nome.toLowerCase());
  if (existente) {
    throw new Error(`Já existe um participante chamado ${existente.nome}.`);
  }

  return { nome, sugestao };
}

/**
 * Faz o sorteio e devolve a lista de pares, pronta para gravar em /sorteio:
 * [{ participanteId: 3, amigoId: 5, dataHora: '2026-12-01T19:30:00.000Z' }, ...]
 *
 * Embaralha a lista e cada pessoa tira a próxima da fila (a última tira a
 * primeira). Assim ninguém tira a si mesmo e todos recebem presente.
 * Lança um Error se houver menos de 3 participantes.
 */
function sortear(participantes) {
  if (participantes.length < MINIMO_PARTICIPANTES) {
    throw new Error(`São necessários pelo menos ${MINIMO_PARTICIPANTES} participantes `
      + `para sortear (hoje há ${participantes.length}).`);
  }

  // Embaralhamento de Fisher-Yates em uma cópia (a lista original não muda)
  const embaralhados = [...participantes];
  for (let i = embaralhados.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [embaralhados[i], embaralhados[j]] = [embaralhados[j], embaralhados[i]];
  }

  const dataHora = new Date().toISOString();
  return embaralhados.map((quemDa, i) => ({
    participanteId: quemDa.id,
    amigoId: embaralhados[(i + 1) % embaralhados.length].id,
    dataHora,
  }));
}

/** Converte a data ISO gravada no sorteio para o formato dd/mm/aaaa hh:mm. */
function formatarDataHora(iso) {
  const data = new Date(iso);
  const dia = data.toLocaleDateString('pt-BR');
  const hora = data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  return `${dia} ${hora}`;
}

/**
 * Troca os caracteres especiais do HTML (< > & " ') por entidades.
 * Use ao colocar no innerHTML um texto digitado pelo usuário (nome, sugestão),
 * para que um nome como "<b>Ana</b>" apareça como texto e não vire HTML.
 */
function escaparHtml(texto) {
  return String(texto ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
