// ── DADOS ─────────────────────────────────────────────
const missoes = JSON.parse(localStorage.getItem('missoes_rpg') || '[]');

const difConfig = {
  facil:   { label: '🟢 Fácil',   cls: 'dif-facil' },
  medio:   { label: '🟡 Médio',   cls: 'dif-medio' },
  dificil: { label: '🔴 Difícil', cls: 'dif-dificil' },
  epico:   { label: '🔵 Épico',   cls: 'dif-epico' },
};

// ── HELPERS ───────────────────────────────────────────
const salvar = () =>
  localStorage.setItem('missoes_rpg', JSON.stringify(missoes));

const esc = str =>
  str.replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  }[c]));

// ── RENDER ────────────────────────────────────────────
const renderizar = () => {
  const tbody = document.getElementById('corpoTabela');

  tbody.innerHTML = missoes.length
    ? missoes.map((m, i) => {
        const cfg = difConfig[m.dif] || difConfig.medio;

        return `
          <tr class="${m.concluida ? 'concluida' : ''}">
            <td>
              <div class="mission-name">
                <span>${esc(m.nome)}</span>
              </div>
            </td>
            <td>
              <span class="dif-badge ${cfg.cls}">${cfg.label}</span>
            </td>
            <td>
              <button onclick="concluir(${i})">
                ${m.concluida ? '↩ Reabrir' : '✔ Concluir'}
              </button>
              <button onclick="remover(${i})">🗑</button>
            </td>
          </tr>`;
      }).join('')
    : `
      <tr>
        <td colspan="3">
          Nenhuma missão ainda...
        </td>
      </tr>`;

  atualizarStats();
};

// ── STATS ─────────────────────────────────────────────
const atualizarStats = () => {
  const total = missoes.length;
  const concluidas = missoes.filter(m => m.concluida).length;

  statTotal.textContent = total;
  statConcluidas.textContent = concluidas;
  statPendentes.textContent = total - concluidas;
};

// ── AÇÕES ─────────────────────────────────────────────
const adicionarMissao = () => {
  const input = inputMissao;
  const nome = input.value.trim();
  const dif = selectDif.value;

  if (!nome) return erro.textContent = 'Digite uma missão!';

  erro.textContent = '';
  missoes.push({ nome, dif, concluida: false });

  salvar();
  renderizar();

  input.value = '';
  input.focus();
};

const concluir = i => {
  missoes[i].concluida = !missoes[i].concluida;
  salvar();
  renderizar();
};

const remover = i => {
  missoes.splice(i, 1);
  salvar();
  renderizar();
};

// ── EVENTO ENTER ──────────────────────────────────────
inputMissao.addEventListener('keydown', e => {
  if (e.key === 'Enter') adicionarMissao();
});

// ── START ─────────────────────────────────────────────
renderizar();