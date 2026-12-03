import icons from './icons.gen.js';
import { createScenes } from './scenes.js';
import { createPresenter } from './presenter.js';

const params = new URLSearchParams(location.search);
const exportMode = params.has('export');
const presenter = params.has('presenter');
document.body.classList.toggle('export', exportMode);
document.body.classList.toggle('presenter', presenter);

const stage = document.getElementById('stage');
const slides = [...stage.querySelectorAll('.slide')];
const hud = document.querySelector('.hud');
stage.appendChild(hud);
const notesPanel = document.querySelector('.notes-panel');
const helpPanel = document.querySelector('.help');
const blackout = document.querySelector('.blackout');
const SVG = 'http://www.w3.org/2000/svg';
const sections = { 1: 'Konteks', 2: 'Validation testing', 3: 'Defect utama', 4: 'Usability testing', 5: 'Hasil usability', 6: 'Sintesis' };

let cur = -1;
let scale = 1;
let scenes = null;

document.querySelectorAll('i[data-icon]').forEach((el) => { el.innerHTML = icons[el.dataset.icon] || ''; });

// height is fixed at 1080, width follows the screen so a wide window is filled instead of letterboxed
function fit() {
  let W = 1920;
  if (exportMode) {
    scale = Math.min(innerWidth / 1920, innerHeight / 1080);
  } else {
    scale = innerHeight / 1080;
    W = innerWidth / scale;
    if (W < 1920) { scale = innerWidth / 1920; W = 1920; }
    W = Math.min(W, 2560);
  }
  stage.style.width = `${W}px`;
  stage.style.setProperty('--s', scale);
  scenes?.resize(scale);
}

function setupLenses() {
  document.querySelectorAll('.lens').forEach((l) => {
    const [rx, ry, rw, rh] = l.dataset.r.trim().split(/\s+/).map(Number);
    const z = parseFloat(l.dataset.z || '1.6');
    const dx = parseFloat(l.dataset.dx || '0'), dy = parseFloat(l.dataset.dy || '0');
    const src = l.closest('.shot').querySelector('img').getAttribute('src');
    const w = rw * z, h = rh * z;
    Object.assign(l.style, {
      left: `${(rx + rw / 2 - w / 2 + dx) * 100}%`, top: `${(ry + rh / 2 - h / 2 + dy) * 100}%`,
      width: `${w * 100}%`, height: `${h * 100}%`,
      backgroundImage: `url("${src}")`,
      backgroundSize: `${100 / rw}% ${100 / rh}%`,
      backgroundPosition: `${rw < 1 ? (rx / (1 - rw)) * 100 : 0}% ${rh < 1 ? (ry / (1 - rh)) * 100 : 0}%`,
    });
    l.style.setProperty('--z', z);
  });
}

/* wires, leader lines from a label to a pin that may move every frame */
function buildWires(slide) {
  const svg = document.createElementNS(SVG, 'svg');
  svg.classList.add('wires');
  slide.appendChild(svg);
  slide._wires = [...slide.querySelectorAll('[data-to]')].map((el, k) => {
    const target = document.getElementById(el.dataset.to);
    const color = getComputedStyle(el).getPropertyValue('--wire').trim() || '#d6f36a';
    target?.style.setProperty('--wire', color);
    const path = document.createElementNS(SVG, 'path');
    path.setAttribute('pathLength', '1');
    path.setAttribute('stroke', color);
    const i = parseFloat(el.style.getPropertyValue('--i')) || k;
    path.style.setProperty('--d', `${i * 85 + 650}ms`);
    svg.appendChild(path);
    return { el, target, path };
  });
}

function boxOf(el, origin) {
  const r = el.getBoundingClientRect();
  return { x: (r.left - origin.left) / scale, y: (r.top - origin.top) / scale, w: r.width / scale, h: r.height / scale };
}

function updateWires(slide) {
  if (!slide._wires?.length) return;
  const o = slide.getBoundingClientRect();
  for (const w of slide._wires) {
    if (!w.target) continue;
    const a = boxOf(w.el, o), b = boxOf(w.target, o);
    const tx = b.x + b.w / 2, ty = b.y + b.h / 2;
    const circle = w.target.classList.contains('pin');
    const cx = a.x + a.w / 2, cy = a.y + a.h / 2;
    const dx = tx - cx, dy = ty - cy;
    let sx, sy, ex, ey;
    if (Math.abs(dx) / (a.w / 2) >= Math.abs(dy) / (a.h / 2)) {
      sx = dx > 0 ? a.x + a.w : a.x;
      sy = Math.min(a.y + a.h - 18, Math.max(a.y + 18, ty));
      ex = sx + Math.sign(dx) * Math.min(36, Math.abs(tx - sx) / 2); ey = sy;
    } else {
      sy = dy > 0 ? a.y + a.h : a.y;
      sx = Math.min(a.x + a.w - 18, Math.max(a.x + 18, tx));
      ey = sy + Math.sign(dy) * Math.min(36, Math.abs(ty - sy) / 2); ex = sx;
    }
    // stop at the edge of the clear area, never at its centre
    let vx = ex - tx, vy = ey - ty, fx, fy;
    const len = Math.hypot(vx, vy) || 1;
    if (circle) {
      const r = parseFloat(w.target.dataset.rpx || '0') + 6;
      fx = tx + (vx / len) * r; fy = ty + (vy / len) * r;
    } else {
      const k = Math.min((b.w / 2 + 6) / (Math.abs(vx) || 1e-6), (b.h / 2 + 6) / (Math.abs(vy) || 1e-6));
      fx = tx + vx * k; fy = ty + vy * k;
    }
    w.path.setAttribute('d', `M${sx.toFixed(1)} ${sy.toFixed(1)} L${ex.toFixed(1)} ${ey.toFixed(1)} L${fx.toFixed(1)} ${fy.toFixed(1)}`);
  }
}

function countUp(slide) {
  slide.querySelectorAll('[data-count]').forEach((el) => {
    const end = +el.dataset.count;
    if (exportMode) { el.textContent = end; return; }
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 1300);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    setTimeout(() => requestAnimationFrame(step), 350);
  });
}

/* navigation, kept in sync between the deck and the presenter window */
const channel = 'BroadcastChannel' in window ? new BroadcastChannel('skillhub-deck') : null;
let presenterWin = null;
let pv = null;

function send(msg) {
  const m = { deck: 'skillhub', ...msg };
  channel?.postMessage(m);
  // file:// pages get no BroadcastChannel between windows, so also talk through the window handles
  try { presenterWin && !presenterWin.closed && presenterWin.postMessage(m, '*'); } catch (e) { /* closed */ }
  try { window.opener && !window.opener.closed && window.opener.postMessage(m, '*'); } catch (e) { /* closed */ }
}

function receive(m) {
  if (!m || m.deck !== 'skillhub') return;
  if (typeof m.slide === 'number') go(m.slide, { silent: true });
  else if (m.hello && !presenter && cur >= 0) send({ slide: cur });
}

function openPresenter() {
  presenterWin = window.open(`${location.pathname}?presenter#${cur + 1}`, 'skillhub-presenter', 'width=1500,height=900');
}

function go(n, { silent = false } = {}) {
  n = Math.max(0, Math.min(slides.length - 1, n));
  if (n === cur) return;
  if (presenter) {
    cur = n;
    pv.show(n);
    history.replaceState(null, '', `#${n + 1}`);
    if (!silent) send({ slide: n });
    return;
  }
  const dir = n > cur ? 1 : -1;
  const prev = slides[cur];
  if (prev) {
    prev.classList.remove('active', 'enter-l', 'enter-r');
    prev.classList.add(dir > 0 ? 'leave-l' : 'leave-r');
    setTimeout(() => prev.classList.remove('leave-l', 'leave-r'), 750);
  }
  const s = slides[n];
  s.classList.remove('leave-l', 'leave-r');
  if (!exportMode && prev) {
    s.classList.add(dir > 0 ? 'enter-r' : 'enter-l');
    void s.offsetWidth;
  }
  s.classList.add('active');
  requestAnimationFrame(() => s.classList.remove('enter-l', 'enter-r'));
  cur = n;
  scenes?.activate(s);
  countUp(s);
  updateHud();
  if (!exportMode) history.replaceState(null, '', `#${n + 1}`);
  if (!silent) send({ slide: n });
}

function updateHud() {
  const s = slides[cur];
  hud.querySelector('.bar').style.width = `${((cur + 1) / slides.length) * 100}%`;
  hud.querySelector('.hud-sec').textContent = `${s.dataset.section}  ${sections[s.dataset.section]}`;
  hud.querySelector('.hud-speaker').textContent = s.dataset.speaker;
  hud.querySelector('.hud-num').textContent = `${String(cur + 1).padStart(2, '0')} / ${slides.length}`;
  notesPanel.querySelector('.np-title').textContent = `${cur + 1}. ${s.dataset.title}`;
  notesPanel.querySelector('.np-meta').textContent = `${s.dataset.speaker}, target ${s.dataset.time}`;
  notesPanel.querySelector('.np-body').textContent = s.querySelector('.notes')?.textContent.trim() || '';
  const nx = slides[cur + 1];
  notesPanel.querySelector('.np-next').textContent = nx ? `Berikutnya ${cur + 2}. ${nx.dataset.title}, ${nx.dataset.speaker}` : 'Slide terakhir';
}

let timerStart = null;
setInterval(() => {
  if (timerStart === null) return;
  const sec = Math.floor((Date.now() - timerStart) / 1000);
  notesPanel.querySelector('.np-timer').textContent = `${String(Math.floor(sec / 60)).padStart(2, '0')}.${String(sec % 60).padStart(2, '0')}`;
}, 500);

function toggleNotes(force) {
  notesPanel.hidden = force !== undefined ? !force : !notesPanel.hidden;
  if (!notesPanel.hidden && timerStart === null) timerStart = Date.now();
}

addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (['ArrowRight', 'PageDown', ' ', 'Enter', 'ArrowDown'].includes(k)) { e.preventDefault(); go(cur + 1); }
  else if (['ArrowLeft', 'PageUp', 'Backspace', 'ArrowUp'].includes(k)) { e.preventDefault(); go(cur - 1); }
  else if (k === 'Home') go(0);
  else if (k === 'End') go(slides.length - 1);
  else if (k === 'n' || k === 'N') toggleNotes();
  else if (k === 't' || k === 'T') timerStart = Date.now();
  else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
  else if (k === 'b' || k === 'B' || k === '.') blackout.hidden = !blackout.hidden;
  else if (k === '?' || k === 'h' || k === 'H') helpPanel.hidden = !helpPanel.hidden;
  else if (k === 'p' || k === 'P') openPresenter();
  else if (k === 'Escape') { helpPanel.hidden = true; blackout.hidden = true; }
});

let touchX = null;
addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
addEventListener('touchend', (e) => {
  if (touchX === null) return;
  const d = e.changedTouches[0].clientX - touchX;
  if (Math.abs(d) > 50) go(cur + (d < 0 ? 1 : -1));
  touchX = null;
});

channel && (channel.onmessage = (e) => receive(e.data));
addEventListener('message', (e) => receive(e.data));
addEventListener('hashchange', () => { const n = parseInt(location.hash.slice(1), 10); if (n) go(n - 1); });
addEventListener('resize', fit);

function loop(now) {
  scenes?.frame(now);
  if (cur >= 0) updateWires(slides[cur]);
  requestAnimationFrame(loop);
}

function autoHide(el) {
  let t = null;
  const wake = () => { el.classList.add('on'); clearTimeout(t); t = setTimeout(() => el.classList.remove('on'), 2500); };
  addEventListener('mousemove', wake);
  wake();
}

async function boot() {
  await document.fonts.ready;
  if (presenter) {
    pv = createPresenter({ slides, sections, onGo: (n) => go(n) });
    const start = parseInt(location.hash.slice(1), 10);
    go(Number.isFinite(start) && start > 0 ? start - 1 : 0, { silent: true });
    send({ hello: true });
    return;
  }
  const btn = document.querySelector('.pv-open');
  btn.addEventListener('click', openPresenter);
  autoHide(btn);
  setupLenses();
  slides.forEach(buildWires);
  try { scenes = createScenes({ exportMode }); } catch (err) { console.warn('webgl unavailable', err); }
  fit();
  const start = parseInt(location.hash.slice(1), 10);
  go(Number.isFinite(start) && start > 0 ? start - 1 : 0, { silent: true });
  requestAnimationFrame(loop);
  window.deck = {
    count: slides.length,
    go: (n) => go(n, { silent: true }),
    ready: true,
    links: () => [...slides[cur].querySelectorAll('a[href]')].map((a) => {
      const r = a.getBoundingClientRect(), o = stage.getBoundingClientRect();
      // export renders at 1920 x 1080, so stage width equals 1920 here
      return { href: a.href, x: (r.left - o.left) / scale, y: (r.top - o.top) / scale, w: r.width / scale, h: r.height / scale };
    }),
  };
}
boot();
