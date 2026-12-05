/* app.js – Bildrutan. Komposition och bildspråk, bild åk 7–9 (Lgr22 BL.7-9.2.1).
   Allt ritas i kod, ingen bildfil och ingen talsyntes – bara förinspelade mp3 via window.__rost. */
(function () {
'use strict';
const D = window.BD;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, stjarnor: [0, 0, 0], miss: 0, klar: false, ljud: true,
  rutnat: true, kx: 0.5, hy: 0.5, foton: [], last: 0
};

const SNAP_KX = [0.15, 1 / 3, 0.5, 2 / 3, 0.85];
const SNAP_HY = [0.25, 1 / 3, 0.5, 2 / 3, 0.75];
const TOL = 0.045;

function tala(text, efter) {
  if (!S.ljud || !text) return;
  const f = efter ? window.__rostEfter : window.__rost;
  if (f && f(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}
function nuvarande() { return D.nivaer[S.niva].uppgifter[S.i]; }
function snap(v, pts, tol) {
  tol = tol || 0.035;
  let b = v, bd = tol;
  for (const p of pts) { const d = Math.abs(p - v); if (d < bd) { bd = d; b = p; } }
  return b;
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen, W = 0, H = 0;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  W = r.width; H = r.height;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(W * dpr);
  duk.height = Math.round(H * dpr);
  duk.style.width = W + 'px';
  duk.style.height = H + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita();
}

function ritaKotten(x, y, hgt) {
  // y = fötternas linje, x = mitten. Kroppen ritas i kod.
  const s = hgt / 100;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // skugga
  ctx.fillStyle = 'rgba(60,45,25,.18)';
  ctx.beginPath(); ctx.ellipse(0, 2, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
  // kropp
  ctx.fillStyle = '#8A5A33';
  ctx.beginPath(); ctx.ellipse(0, -26, 22, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#A97245';
  ctx.beginPath(); ctx.ellipse(0, -26, 17, 21, 0, 0, Math.PI * 2); ctx.fill();
  // huvud
  ctx.fillStyle = '#8A5A33';
  ctx.beginPath(); ctx.arc(0, -68, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#A97245';
  ctx.beginPath(); ctx.arc(0, -68, 17, 0, Math.PI * 2); ctx.fill();
  // öron
  ctx.fillStyle = '#8A5A33';
  ctx.beginPath(); ctx.ellipse(-16, -86, 6, 8, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(16, -86, 6, 8, 0.5, 0, Math.PI * 2); ctx.fill();
  // ögon
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(-7, -70, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(7, -70, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2C2A26';
  ctx.beginPath(); ctx.arc(-5, -70, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(9, -70, 3, 0, Math.PI * 2); ctx.fill();
  // mun
  ctx.strokeStyle = '#5C3A20'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(1, -60, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
}

function rita(markering) {
  if (!ctx || !W || !H) return;
  const hy = S.hy * H, kx = S.kx * W;
  ctx.clearRect(0, 0, W, H);
  // himmel
  const g = ctx.createLinearGradient(0, 0, 0, hy);
  g.addColorStop(0, '#B9D7E6'); g.addColorStop(1, '#E8F1F3');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(1, hy));
  // sol
  ctx.fillStyle = '#F6D77A';
  ctx.beginPath(); ctx.arc(W * 0.8, Math.max(H * 0.1, hy * 0.28), Math.min(W, H) * 0.045, 0, Math.PI * 2); ctx.fill();
  // mark
  ctx.fillStyle = '#D8C79C'; ctx.fillRect(0, hy, W, H - hy);
  ctx.fillStyle = '#CBB787'; ctx.fillRect(0, hy, W, Math.max(2, H * 0.012));
  // träd (bara nivå 3, en fast referens till vänster)
  if (S.niva === 2) {
    const tx = W * 0.18, th = Math.min(H * 0.42, 210);
    ctx.fillStyle = '#7A5A38';
    ctx.fillRect(tx - th * 0.035, hy - th * 0.55, th * 0.07, th * 0.55);
    ctx.fillStyle = '#6E8B57';
    ctx.beginPath(); ctx.arc(tx, hy - th * 0.66, th * 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(tx - th * 0.13, hy - th * 0.55, th * 0.13, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(tx + th * 0.13, hy - th * 0.55, th * 0.13, 0, Math.PI * 2); ctx.fill();
  }
  // Kotten
  ritaKotten(kx, hy, Math.max(70, Math.min(H * 0.42, 230)));
  // rutnät
  if (S.rutnat) {
    ctx.save();
    ctx.strokeStyle = 'rgba(31,94,107,.45)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([7, 7]);
    for (const t of [1 / 3, 2 / 3]) {
      ctx.beginPath(); ctx.moveTo(W * t, 0); ctx.lineTo(W * t, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, H * t); ctx.lineTo(W, H * t); ctx.stroke();
    }
    ctx.restore();
  }
  // målmarkering efter två fel
  if (markering) {
    const u = nuvarande().mal;
    ctx.save();
    ctx.strokeStyle = '#C9453D';
    ctx.lineWidth = 3;
    ctx.setLineDash([9, 7]);
    if (u.kx) for (const t of u.kx) { ctx.beginPath(); ctx.moveTo(W * t, H * 0.08); ctx.lineTo(W * t, H * 0.92); ctx.stroke(); }
    if (u.hy) for (const t of u.hy) { ctx.beginPath(); ctx.moveTo(W * 0.04, H * t); ctx.lineTo(W * 0.96, H * t); ctx.stroke(); }
    ctx.restore();
  }
}

/* ---------- touch och pekare ---------- */
let drag = null;
function pos(ev) {
  const r = duk.getBoundingClientRect();
  return { x: (ev.clientX - r.left) / r.width, y: (ev.clientY - r.top) / r.height };
}
function ner(ev) {
  if (S.tagen) return; /* bilden är tagen: den står kvar att titta på */
  if (S.klar) return;
  ev.preventDefault();
  const p = pos(ev);
  if (S.niva === 1) drag = 'hy';
  else if (S.niva === 2 && Math.abs(p.y - S.hy) < 0.07 && Math.abs(p.x - S.kx) > 0.08) drag = 'hy';
  else drag = 'kx';
  ror(ev);
  try { duk.setPointerCapture(ev.pointerId); } catch (e) {}
}
function ror(ev) {
  if (S.tagen) return;
  if (!drag || S.klar) return;
  ev.preventDefault();
  const p = pos(ev);
  if (drag === 'kx' && S.niva !== 1) S.kx = snap(Math.max(0.06, Math.min(0.94, p.x)), SNAP_KX);
  if (drag === 'hy' && S.niva !== 0) S.hy = snap(Math.max(0.12, Math.min(0.88, p.y)), SNAP_HY);
  rita(S.miss >= 2);
}
function upp() { drag = null; }

/* ---------- spel ---------- */
function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  for (let k = 0; k < 5; k++) {
    const i = document.createElement('i');
    if (k < S.i) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  }
}

function startaNiva(n) {
  S.niva = n; S.i = 0; S.miss = 0; S.klar = false;
  S.stjarnor[n] = 0;
  S.kx = 0.5; S.hy = 0.5;
  $('#nivaText').textContent = 'Nivå ' + (n + 1) + ': ' + D.nivaer[n].namn;
  $('#stjarnText').textContent = '0';
  visaFrag();
  skicka('round_start');
  skicka('level', n + 1);
  tala(D.nivaer[n].intro, true);
}

function visaFrag() {
  const u = nuvarande();
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#taBild').disabled = false;
  $('#taBild').textContent = 'Ta bild';
  S.tagen = false;
  S.miss = 0;
  visaPrickar();
  rita(false);
  setTimeout(() => tala(u.q, true), 350);
}

function taBild() {
  if (S.klar) return;
  if (S.tagen) { if (window.__rostStopp) window.__rostStopp(); nasta(); return; }
  const u = nuvarande();
  const ok = (arr, v) => !arr || arr.some((t) => Math.abs(t - v) <= TOL);
  const ratt = ok(u.mal.kx, S.kx) && ok(u.mal.hy, S.hy);
  if (ratt) {
    if (S.miss === 0) S.stjarnor[S.niva]++;
    $('#stjarnText').textContent = String(S.stjarnor[S.niva]);
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    S.tagen = true;
    $('#taBild').textContent = 'Nästa bild →';
    tala(u.bra);
    // spara bilden utan rutnät
    const rutan = S.rutnat;
    S.rutnat = false; rita(false);
    try { S.foton.push(duk.toDataURL('image/jpeg', 0.62)); } catch (e) { S.foton.push(''); }
    S.rutnat = rutan; rita(false);
    /* Ingen automatisk fortsättning: bilden och kommentaren står kvar tills eleven trycker Nästa. */
  } else {
    S.miss++;
    $('#svarText').textContent = S.miss >= 2 ? u.fel2 : u.fel1;
    $('#svarText').className = 'fel';
    tala(S.miss >= 2 ? u.fel2 : u.fel1);
    if (S.miss >= 2) { skicka('hint'); rita(true); }
  }
}

function nasta() {
  S.i++;
  if (S.i >= 5) {
    skicka('round_done', Math.round((S.stjarnor[S.niva] / 5) * 100));
    if (S.niva < 2) { startaNiva(S.niva + 1); return; }
    slut(); return;
  }
  visaFrag();
}

function slut() {
  S.klar = true;
  const sum = S.stjarnor.reduce((a, b) => a + b, 0);
  $('#rutaText').textContent = sum === 15 ? D.FRASER.slut : D.FRASER.slutNara;
  $('#rutaSiffra').textContent = sum + ' av 15 stjärnor · ' + S.foton.length + ' bilder i serien';
  $('#rutaKotte').innerHTML = kotten(sum >= 10 ? 'firar' : 'hejar');
  const serie = $('#serie');
  serie.innerHTML = '';
  S.foton.forEach((src) => {
    if (!src) return;
    const im = document.createElement('img');
    im.src = src; im.alt = 'En bild ur din serie';
    serie.appendChild(im);
  });
  $('#ruta').hidden = false;
  tala(sum === 15 ? D.FRASER.slut : D.FRASER.slutNara, true);
}

/* ---------- start ---------- */
function spela() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  S.foton = []; S.stjarnor = [0, 0, 0]; S.klar = false;
  layout();
  startaNiva(0);
}

function bind() {
  $('#spela').addEventListener('click', spela);
  $('#taBild').addEventListener('click', taBild);
  $('#rutnat').addEventListener('click', () => {
    S.rutnat = !S.rutnat;
    $('#rutnat').setAttribute('aria-pressed', String(S.rutnat));
    rita(S.miss >= 2);
  });
  $('#ljud').addEventListener('click', () => {
    S.ljud = !S.ljud;
    $('#ljud').textContent = S.ljud ? '🔊' : '🔇';
    $('#ljud').setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    $('#ljud').setAttribute('aria-pressed', String(S.ljud));
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
    else tala(nuvarande().q);
  });
  $('#rutaKnapp').addEventListener('click', () => {
    $('#ruta').hidden = true;
    spela();
  });
  duk.addEventListener('pointerdown', ner);
  duk.addEventListener('pointermove', ror);
  duk.addEventListener('pointerup', upp);
  duk.addEventListener('pointercancel', upp);
  window.addEventListener('keydown', (e) => {
    if ($('#spel').hidden) return;
    const st = 0.02;
    if (S.tagen && e.key.startsWith('Arrow')) return;
    if (e.key === 'ArrowLeft' && S.niva !== 1) { S.kx = snap(Math.max(0.06, S.kx - st), SNAP_KX); rita(S.miss >= 2); e.preventDefault(); }
    if (e.key === 'ArrowRight' && S.niva !== 1) { S.kx = snap(Math.min(0.94, S.kx + st), SNAP_KX); rita(S.miss >= 2); e.preventDefault(); }
    if (e.key === 'ArrowUp' && S.niva !== 0) { S.hy = snap(Math.max(0.12, S.hy - st), SNAP_HY); rita(S.miss >= 2); e.preventDefault(); }
    if (e.key === 'ArrowDown' && S.niva !== 0) { S.hy = snap(Math.min(0.88, S.hy + st), SNAP_HY); rita(S.miss >= 2); e.preventDefault(); }
    if (e.key === 'Enter' || e.key === ' ') { if (!$('#taBild').disabled) { taBild(); e.preventDefault(); } }
  });
  window.addEventListener('resize', layout);
  window.addEventListener('orientationchange', () => setTimeout(layout, 250));
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  bind();
  window.__game = { S, startaNiva, taBild, nasta, rita, layout };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
