/* =============================================
   GERAR PLANETAS
   ============================================= */
const container = document.getElementById('container-planetas');
container.style.cssText = 'display:flex;flex-direction:column;align-items:center;width:100%;';

CONFIG_PLANETAS.forEach(cfg => {
  const alturaFileira = Math.max(cfg.tamanho + 48, 80);

  const fileira = document.createElement('div');
  fileira.className = 'fileira';
  fileira.style.height = alturaFileira + 'px';

  // linha orbital
  const linhaOrbital = document.createElement('div');
  linhaOrbital.className = 'linha-orbital';
  linhaOrbital.style.left  = `calc(50% - ${cfg.orbitRange}px)`;
  linhaOrbital.style.width = `${cfg.orbitRange * 2}px`;
  fileira.appendChild(linhaOrbital);

  // distância
  const tick = document.createElement('div');
  tick.className = 'dist-tick';
  tick.textContent = DISTANCIAS[cfg.chave];
  fileira.appendChild(tick);

  // keyframes de órbita
  const estilo = document.createElement('style');
  estilo.textContent = `
    @keyframes orbita-${cfg.chave} {
      0%   { left: calc(50% + ${cfg.orbitRange}px); }
      25%  { left: 50%; }
      50%  { left: calc(50% - ${cfg.orbitRange}px); }
      75%  { left: 50%; }
      100% { left: calc(50% + ${cfg.orbitRange}px); }
    }
  `;
  document.head.appendChild(estilo);

  // wrapper do planeta (anima a posição)
  const wrap = document.createElement('div');
  wrap.className = 'planeta-wrap';
  wrap.id = `planeta-${cfg.chave}`;
  wrap.dataset.planeta = cfg.chave;
  wrap.style.cssText = `
    width: ${cfg.tamanho}px;
    height: ${cfg.tamanho}px;
    animation: orbita-${cfg.chave} ${cfg.orbitDur}s ease-in-out infinite;
  `;

  // dot — container com imagem
  const dot = document.createElement('div');
  dot.className = 'planeta-dot';
  dot.style.cssText = `
    width: ${cfg.tamanho}px;
    height: ${cfg.tamanho}px;
  `;

  // imagem do planeta
  const imgEl = document.createElement('img');
  imgEl.src = PLANETAS[cfg.chave].img;
  imgEl.alt = PLANETAS[cfg.chave].nome;
  imgEl.draggable = false;
  imgEl.style.cssText = `
    width: 100%;
    height: 100%;
    display: block;
    pointer-events: none;
    user-select: none;
  `;

  // fallback: se a imagem falhar, exibe gradiente CSS
  imgEl.onerror = function () {
    dot.removeChild(this);
    dot.style.background = `radial-gradient(circle at 36% 30%,
      ${cfg.cor[0]} 0%, ${cfg.cor[1]} 35%,
      ${cfg.cor[2]} 65%, ${cfg.cor[3]} 100%)`;
  };

  dot.appendChild(imgEl);
  wrap.appendChild(dot);

  // label
  const label = document.createElement('div');
  label.className = 'planeta-label';
  label.style.left = `calc(50% + ${cfg.orbitRange + 14}px)`;
  label.textContent = PLANETAS[cfg.chave].nome;
  fileira.appendChild(label);

  fileira.appendChild(wrap);
  container.appendChild(fileira);
});

// altura da linha central
requestAnimationFrame(() => {
  const ss = document.getElementById('sistema-solar');
  document.getElementById('linha-central').style.height = (ss.offsetHeight - 60) + 'px';
});

/* =============================================
   CAMPO ESTELAR
   ============================================= */
(function () {
  const canvas = document.getElementById('estrelas');
  const ctx = canvas.getContext('2d');
  let estrelas = [];

  function redimensionar() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    estrelas = [];
    const qtd = Math.floor((canvas.width * canvas.height) / 4000);
    for (let i = 0; i < qtd; i++) {
      estrelas.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.2,
        a: Math.random(),
        velocidade: Math.random() * 0.004 + 0.001,
        fase: Math.random() * Math.PI * 2
      });
    }
  }

  let frame = 0;
  function desenhar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame += 0.012;
    estrelas.forEach(s => {
      const alpha = s.a * (0.5 + 0.5 * Math.sin(frame * s.velocidade * 80 + s.fase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200,220,255,${alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(desenhar);
  }

  redimensionar();
  desenhar();
  window.addEventListener('resize', redimensionar);
})();

/* =============================================
   ESTADO
   ============================================= */
let tocando      = true;
let planetaAtual = null;
let timerTW      = null;
let pulando      = false;

/* =============================================
   PLAY / PAUSA
   ============================================= */
const sistemaSolar = document.getElementById('sistema-solar');
const iconePausa   = document.getElementById('icone-pausa');
const iconePlay    = document.getElementById('icone-play');

document.getElementById('btn-pausa').addEventListener('click', () => {
  tocando = !tocando;
  sistemaSolar.classList.toggle('pausado', !tocando);
  iconePausa.style.display = tocando ? 'block' : 'none';
  iconePlay.style.display  = tocando ? 'none'  : 'block';
});

/* =============================================
   VELOCIDADE
   ============================================= */
const DUR_BASE  = { mercurio:18, venus:32, terra:50, marte:80, jupiter:130, saturno:200 };
const sliderVel = document.getElementById('velocidade');
const labelVel  = document.getElementById('label-velocidade');

sliderVel.addEventListener('input', () => {
  const val  = parseInt(sliderVel.value);
  const mult = val / 3;
  labelVel.textContent = (Math.round(mult * 10) / 10) + '×';
  const pct = ((val - 1) / 9) * 100;
  sliderVel.style.background =
    `linear-gradient(to right,#4fc3f7 ${pct}%,rgba(79,195,247,0.2) ${pct}%)`;
  Object.keys(DUR_BASE).forEach(chave => {
    const el = document.getElementById(`planeta-${chave}`);
    if (el) el.style.animationDuration = (DUR_BASE[chave] / mult) + 's';
  });
});
sliderVel.dispatchEvent(new Event('input'));

/* =============================================
   DROPDOWN
   ============================================= */
document.getElementById('selecionar-planeta').addEventListener('change', function () {
  if (this.value) { abrirPlaneta(this.value); this.value = ''; }
});

/* =============================================
   CLIQUES
   ============================================= */
document.addEventListener('click', e => {
  const alvo = e.target.closest('[data-planeta]');
  if (alvo) abrirPlaneta(alvo.dataset.planeta);
});

/* =============================================
   FECHAR
   ============================================= */
document.getElementById('btn-fechar').addEventListener('click', fecharPainel);

function fecharPainel() {
  cancelarTW();
  document.getElementById('painel').classList.remove('ativo');
  document.querySelectorAll('.planeta-wrap.ativo, #sol-wrap.ativo')
    .forEach(el => el.classList.remove('ativo'));
  planetaAtual = null;
}

/* =============================================
   PULAR ANIMAÇÃO
   ============================================= */
document.getElementById('btn-pular').addEventListener('click', () => { pulando = true; });

/* =============================================
   MÁQUINA DE ESCREVER
   ============================================= */
function cancelarTW() {
  if (timerTW) { clearInterval(timerTW); timerTW = null; }
  pulando = false;
  document.getElementById('descricao-planeta').innerHTML   = '';
  document.getElementById('curiosidades-planeta').innerHTML = '';
  document.getElementById('btn-pular').disabled = true;
}

function escrever(el, texto, aoTerminar) {
  let i = 0;
  el.innerHTML = '';
  const cursor = document.createElement('span');
  cursor.className = 'cursor-escrita';
  el.appendChild(cursor);
  document.getElementById('btn-pular').disabled = false;
  pulando = false;

  timerTW = setInterval(() => {
    if (pulando) {
      clearInterval(timerTW); timerTW = null;
      el.innerHTML = texto.replace(/\n/g, '<br>');
      document.getElementById('btn-pular').disabled = true;
      if (aoTerminar) aoTerminar();
      return;
    }
    if (i < texto.length) {
      const ch = texto[i++];
      if (ch === '\n') cursor.insertAdjacentHTML('beforebegin', '<br>');
      else cursor.insertAdjacentText('beforebegin', ch);
    } else {
      clearInterval(timerTW); timerTW = null;
      cursor.remove();
      document.getElementById('btn-pular').disabled = true;
      if (aoTerminar) aoTerminar();
    }
  }, 18);
}

/* =============================================
   ÍCONE CANVAS — usa imagem do planeta
   ============================================= */
function desenharIcone(dados) {
  const canvas = document.getElementById('icone-planeta');
  const ctx    = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2, r = W / 2 - 3;

  ctx.clearRect(0, 0, W, H);

  function desenharComGradiente() {
    const g = ctx.createRadialGradient(cx - r * .35, cy - r * .35, r * .04, cx, cy, r);
    dados.gradiente.forEach((c, i) => g.addColorStop(i / (dados.gradiente.length - 1), c));
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();
  }

  if (dados.img) {
    const image = new Image();
    image.onload = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(image, cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
    };
    image.onerror = desenharComGradiente;
    image.src = dados.img;
  } else {
    desenharComGradiente();
  }

  document.getElementById('icone-halo').style.background =
    `radial-gradient(circle, ${dados.cor}55 0%, transparent 70%)`;
}

/* =============================================
   ABRIR PLANETA
   ============================================= */
function abrirPlaneta(chave) {
  const dados = PLANETAS[chave];
  if (!dados) return;

  cancelarTW();
  planetaAtual = chave;

  document.querySelectorAll('.planeta-wrap.ativo, #sol-wrap.ativo')
    .forEach(el => el.classList.remove('ativo'));

  const el = document.getElementById(`planeta-${chave}`) || document.getElementById('sol-wrap');
  if (el) el.classList.add('ativo');

  document.getElementById('nome-planeta').textContent      = dados.nome;
  document.getElementById('subtitulo-planeta').textContent = dados.subtitulo;
  desenharIcone(dados);

  document.getElementById('stat-dist').textContent    = dados.stats.dist;
  document.getElementById('stat-diam').textContent    = dados.stats.diam;
  document.getElementById('stat-periodo').textContent = dados.stats.periodo;
  document.getElementById('stat-temp').textContent    = dados.stats.temp;

  const grade = document.getElementById('grade-stats');
  grade.classList.remove('visivel');
  requestAnimationFrame(() => requestAnimationFrame(() => grade.classList.add('visivel')));

  document.getElementById('painel').classList.add('ativo');

  escrever(
    document.getElementById('descricao-planeta'),
    dados.descricao,
    () => escrever(document.getElementById('curiosidades-planeta'), dados.curiosidades, null)
  );
}