// Imagem quebrada vira o placeholder. O evento "error" não sobe pela árvore,
// por isso o listener usa a fase de captura (terceiro argumento true).
// Para trocar o placeholder de uma imagem, use data-placeholder="/caminho.svg".
document.addEventListener('error', (e) => {
  const img = e.target;
  if (img.tagName === 'IMG' && !img.dataset.falhou) {
    img.dataset.falhou = '1';
    img.src = img.dataset.placeholder || '/images/animais/placeholder-animal.svg';
  }
}, true);

// Pede confirmação em formulários com data-confirmar="mensagem"
document.addEventListener('submit', (e) => {
  const msg = e.target.dataset.confirmar;
  if (msg && !window.confirm(msg)) e.preventDefault();
});

// Seletor de posição no mapa (formulário de locais do painel admin).
// Clicar no mapa preenche X e Y (em %) e mostra um pino de prévia.
(function () {
  const mapa = document.querySelector('[data-seletor]');
  if (!mapa) return;

  const campoX = document.getElementById('mapa_x');
  const campoY = document.getElementById('mapa_y');
  const previa = document.getElementById('pino-previa');
  const tipo = document.getElementById('tipo');

  function atualizarPrevia() {
    const x = parseFloat(campoX.value);
    const y = parseFloat(campoY.value);
    if (Number.isNaN(x) || Number.isNaN(y)) {
      previa.hidden = true;
      return;
    }
    previa.style.left = x + '%';
    previa.style.top = y + '%';
    previa.hidden = false;
  }

  mapa.addEventListener('click', (e) => {
    const r = mapa.getBoundingClientRect();
    const limitar = (n) => Math.min(100, Math.max(0, n));
    campoX.value = limitar(((e.clientX - r.left) / r.width) * 100).toFixed(1);
    campoY.value = limitar(((e.clientY - r.top) / r.height) * 100).toFixed(1);
    atualizarPrevia();
  });

  campoX.addEventListener('input', atualizarPrevia);
  campoY.addEventListener('input', atualizarPrevia);

  document.getElementById('limpar-posicao').addEventListener('click', () => {
    campoX.value = '';
    campoY.value = '';
    atualizarPrevia();
  });

  // O ícone da prévia acompanha o tipo escolhido.
  const icones = { lanchonete: '🍔', bebedouro: '💧', banheiro: '🚻', loja: '🛍️', entrada: '🚪', outro: '📍' };
  tipo.addEventListener('change', () => { previa.textContent = icones[tipo.value] || '📍'; });

  atualizarPrevia();
})();
