// =========================================================
// status.js  ->  ARQUIVO FORNECIDO NA PROVA (não precisa alterar)
// Atualiza o selo "API online / API offline" da navbar.
// Consulta GET /status do JSON Server a cada 5 segundos.
// A página precisa ter um elemento com id="status-api" e carregar
// o js/config.js antes deste arquivo.
// =========================================================

(function () {
  const selo = document.getElementById('status-api');
  if (!selo) return;

  async function verificarStatus() {
    let online = false;
    try {
      const resposta = await fetch(`${API_URL}/status`, { cache: 'no-store' });
      const corpo = resposta.ok ? await resposta.json() : null;
      online = corpo?.api === 'online';
    } catch {
      online = false;
    }

    selo.classList.toggle('status-online', online);
    selo.classList.toggle('status-offline', !online);
    selo.lastChild.textContent = online ? ' API online' : ' API offline';
  }

  verificarStatus();
  setInterval(verificarStatus, 5000);
})();
