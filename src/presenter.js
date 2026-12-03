// presenter window: large script, previous, current and next slide, timers
const pad = (n) => String(n).padStart(2, '0');
const clock = (sec) => `${pad(Math.floor(sec / 60))}.${pad(sec % 60)}`;
const toSeconds = (t) => { const [m, s] = String(t).split('.').map(Number); return (m || 0) * 60 + (s || 0); };
// group sentences into short paragraphs so the script reads as speech, not as a list
function paragraphs(text) {
  const out = []; let buf = [];
  for (const sentence of text.split(/(?<=\.)\s+/).filter(Boolean)) {
    buf.push(sentence);
    if (buf.join(' ').split(' ').length >= 30) { out.push(buf.join(' ')); buf = []; }
  }
  if (buf.length) out.push(buf.join(' '));
  return out;
}
const thumb = (i) => `assets/thumbs/slide-${pad(i + 1)}.jpg`;

export function createPresenter({ slides, sections, onGo }) {
  const root = document.querySelector('.pv');
  root.hidden = false;
  const $ = (sel) => root.querySelector(sel);
  const data = slides.map((s) => ({
    title: s.dataset.title,
    speaker: s.dataset.speaker,
    target: toSeconds(s.dataset.time),
    section: sections[s.dataset.section],
    heading: (s.querySelector('.title, .cover-title')?.textContent || '').replace(/\s+/g, ' ').trim(),
    notes: paragraphs((s.querySelector('.notes')?.textContent || '').trim()),
  }));

  let cur = 0;
  let startAll = null;
  let startSlide = Date.now();
  const DEFAULT_SIZE = 32;
  let size = parseFloat(localStorage.getItem('pv-size') || DEFAULT_SIZE);

  function setThumb(fig, i) {
    const img = fig.querySelector('img');
    const cap = fig.querySelector('figcaption');
    if (i < 0 || i >= data.length) {
      fig.classList.add('empty'); img.removeAttribute('src');
      cap.textContent = i < 0 ? 'Awal presentasi' : 'Akhir presentasi';
      return;
    }
    fig.classList.remove('empty');
    img.src = thumb(i);
    img.onerror = () => fig.classList.add('empty');
    const role = fig.dataset.role;
    const handover = role === 'next' && data[i].speaker !== data[cur].speaker ? `, serah ke ${data[i].speaker}` : '';
    cap.textContent = `${role === 'prev' ? 'Sebelumnya' : 'Berikutnya'}  ${i + 1}. ${data[i].title}${handover}`;
  }

  function show(n) {
    cur = n;
    startSlide = Date.now();
    if (startAll === null) startAll = Date.now();
    const d = data[n];
    $('.pv-num').textContent = pad(n + 1);
    $('.pv-of').textContent = `/ ${data.length}`;
    $('.pv-sec').textContent = d.section;
    $('.pv-speaker').textContent = d.speaker;
    $('.pv-kicker').textContent = `Naskah slide ${n + 1}, ${d.title}`;
    $('.pv-heading').textContent = d.heading;
    const notes = $('.pv-notes');
    notes.replaceChildren(...d.notes.map((t) => { const p = document.createElement('p'); p.textContent = t; return p; }));
    notes.scrollTop = 0;
    setThumb($('.pv-prev'), n - 1);
    setThumb($('.pv-next'), n + 1);
    $('.pv-bar i').style.width = `${((n + 1) / data.length) * 100}%`;
    document.title = `Presenter ${n + 1} / ${data.length}`;
    tick();
  }

  function tick() {
    const now = Date.now();
    $('.pv-total').textContent = clock(Math.floor((now - (startAll ?? now)) / 1000));
    const s = Math.floor((now - startSlide) / 1000);
    const target = data[cur].target;
    const el = $('.pv-slide');
    el.textContent = `${clock(s)} dari ${clock(target)}`;
    el.classList.toggle('over', target > 0 && s > target);
  }
  setInterval(tick, 500);

  const setSize = (v) => {
    size = Math.max(20, Math.min(64, v));
    root.style.setProperty('--pvfs', `${size}px`);
    $('.pv-size-val').textContent = size;
    localStorage.setItem('pv-size', size);
  };
  const zoom = (dz) => setSize(size + dz);
  setSize(size);
  $('[data-act=prev]').onclick = () => onGo(cur - 1);
  $('[data-act=next]').onclick = () => onGo(cur + 1);
  $('[data-act=reset]').onclick = () => { startAll = Date.now(); startSlide = Date.now(); tick(); };
  $('[data-act=smaller]').onclick = () => zoom(-2);
  $('[data-act=bigger]').onclick = () => zoom(2);
  $('.pv-prev').onclick = () => onGo(cur - 1);

  // draggable split between script and previews, dragging far right gives the script the whole window
  const main = $('.pv-main');
  let split = parseFloat(localStorage.getItem('pv-split') || '62');
  let full = localStorage.getItem('pv-full') === '1';
  const apply = () => {
    main.style.setProperty('--split', `${split}%`);
    root.classList.toggle('full', full);
    localStorage.setItem('pv-split', split);
    localStorage.setItem('pv-full', full ? '1' : '0');
  };
  apply();
  $('[data-act=focus]').onclick = () => { full = !full; if (!full && split > 80) split = 62; apply(); };
  $('.pv-split').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const bar = e.currentTarget; bar.setPointerCapture(e.pointerId);
    document.body.classList.add('dragging');
    const box = main.getBoundingClientRect();
    const move = (ev) => {
      const pct = ((ev.clientX - box.left) / box.width) * 100;
      full = pct > 88;
      split = Math.max(30, Math.min(80, pct));
      apply();
    };
    const up = () => { document.body.classList.remove('dragging'); bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); };
    bar.addEventListener('pointermove', move); bar.addEventListener('pointerup', up);
  });
  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 's' || e.key === 'S') $('[data-act=focus]').click();
    else if (e.key === '+' || e.key === '=') zoom(2);
    else if (e.key === '-' || e.key === '_') zoom(-2);
    else if (e.key === '0') setSize(DEFAULT_SIZE);
  });
  $('.pv-next').onclick = () => onGo(cur + 1);

  return { show };
}
