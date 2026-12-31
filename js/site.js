// Page behaviour: turns the scroll position into chapter progress and hands it to the 3D scene.
import { initMotion } from './motion.js';

const root = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const mobileLayout = matchMedia('(max-width: 999px), (pointer: coarse)').matches;
if (mobileLayout) root.classList.add('mobile-layout');
const desktopIntro = $('#desktop-intro');
if (desktopIntro && matchMedia('(min-width:1000px) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
  const skipIntro = $('#intro-skip');
  let introTimer;
  const finishIntro = () => {
    if (desktopIntro.classList.contains('is-exiting')) return;
    clearTimeout(introTimer);
    root.classList.add('intro-complete');
    desktopIntro.classList.add('is-exiting');
    desktopIntro.setAttribute('aria-hidden', 'true');
    skipIntro?.blur();
    setTimeout(() => { desktopIntro.remove(); }, 3600);
  };
  skipIntro?.addEventListener('click', finishIntro);
  requestAnimationFrame(() => {
    desktopIntro.classList.add('is-active');
    if (skipIntro) skipIntro.tabIndex = 0;
    introTimer = setTimeout(finishIntro, 12000);
  });
} else {
  desktopIntro?.remove();
}
root.classList.add('ready');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (v, a, b) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

const stage = $('.stage'), canvas = $('#stage'), header = $('.header'), svg = $('.leaders');
const chapters = $$('[data-ch]').map(el => ({ el, i: +el.dataset.ch, pinned: el.classList.contains('flight'), top: 0, h: 0 }));
const steps = $$('[data-step]').map(el => {
  const [a, b] = el.dataset.step.split(',').map(Number);
  return { el, a, b, ch: +el.closest('[data-ch]').dataset.ch, o: -1, side: el.classList.contains('step') && !el.classList.contains('step-callouts') };
});
let lastScrim = -1;
// Where each chapter is fully readable, for links and keyboard users.
const LAND = { launch: 0, promise: .13, projects: .3, 'hsa-700': .1, 'drone-guard-ai': .14, 'drone-system': .12, milestone: .62 };

let vh = 1, scene = null, T = 0;
function measure() {
  vh = $('.pin').offsetHeight || innerHeight;
  chapters.forEach(c => { const r = c.el.getBoundingClientRect(); c.top = r.top + scrollY; c.h = r.height; });
}
function readScroll() {
  const y = scrollY + .5; let c = chapters[0];
  for (const k of chapters) if (y >= k.top) c = k;
  const d = y - c.top;
  if (c.pinned) { const len = Math.max(1, c.h - vh); return c.i + (d <= len ? .8 * d / len : .8 + .2 * clamp((d - len) / vh)); }
  return c.i + clamp(d / Math.max(1, c === chapters[chapters.length - 1] ? c.h - innerHeight : c.h), 0, .99999);
}

// Words that belong to a pinned chapter ------------------------------------------------------
function drawSteps() {
  if (mobileLayout) {
    for (const s of steps) { s.el.style.opacity = 1; s.el.style.transform = 'none'; s.el.classList.remove('off'); s.el.inert = false; }
    return;
  }
  for (const s of steps) {
    const p = T < s.ch ? -1 : T >= s.ch + 1 ? 2 : (T - s.ch) / .8;
    const inn = s.a < 0 ? 1 : smooth(p, s.a, s.a + .055), fadeSpan = s.el.closest('.pin-hero') ? .42 : .05, out = smooth(p, s.b, s.b + fadeSpan), o = inn * (1 - out);
    if (o === s.o) continue;
    s.o = o;
    s.el.style.opacity = o; s.el.style.transform = reduced.matches ? 'none' : `translate3d(0,${((1 - inn) * 44 - out * 44).toFixed(2)}px,0)`;
    s.el.classList.toggle('off', o < .01); s.el.inert = o < .2;
  }
  const sc = Math.max(0, ...steps.filter(s => s.side).map(s => s.o)); if (sc !== lastScrim) { lastScrim = sc; stage.style.setProperty('--scrim', sc.toFixed(3)); }
}

// Labels joined to points on the 3D models -----------------------------------------------------
const SLOTS = { 'hsa:nose': [.79, .66], 'hsa:wing': [.24, .76], 'hsa:fins': [.62, .15], 'hsa:core': [.53, .78], 'hsa:edf': [.79, .41], 'drone:rotor': [.8, .2], 'drone:board': [.8, .38], 'drone:battery': [.8, .56], 'drone:cam': [.8, .74] };
const NS = 'http://www.w3.org/2000/svg';
const labels = $$('[data-anchor]').map(el => {
  const g = document.createElementNS(NS, 'g'), line = document.createElementNS(NS, 'line'), dot = document.createElementNS(NS, 'circle');
  dot.setAttribute('r', 3); g.append(line, dot); svg.append(g);
  return { el, g, line, dot, id: el.dataset.anchor, at: +el.dataset.at, ch: +el.closest('[data-ch]').dataset.ch, end: +el.closest('[data-step]').dataset.step.split(',')[1], pt: {} };
});
const tag = $('[data-tag]'), tagPt = {};
function drawLabels() {
  if (!scene) return;
  const wide = innerWidth >= 1000, [W, H] = scene.size;
  for (const l of labels) {
    const p = (T - l.ch) / .8, o = T < l.ch || T >= l.ch + 1 ? 0 : smooth(p, l.at, l.at + .04) * (1 - smooth(p, l.end, l.end + .04));
    l.el.style.setProperty('--o', o.toFixed(3)); l.g.style.opacity = o; l.g.style.display = o < .01 ? 'none' : '';
    if (o < .01) continue;
    scene.anchor(l.id, l.pt);
    l.dot.setAttribute('cx', l.pt.x); l.dot.setAttribute('cy', l.pt.y);
    if (wide) {
      const [sx, sy] = SLOTS[l.id], x = Math.min(sx * W, W - 260), y = Math.min(sy * H, vh - 130);
      l.el.style.setProperty('--x', x - l.el.closest('.pin').getBoundingClientRect().left + 'px'); l.el.style.setProperty('--y', y + 'px');
      const ex = l.pt.x > x + 232 ? x + 232 : l.pt.x < x ? x : l.pt.x, k = smooth(p, l.at, l.at + .05);
      l.line.setAttribute('x1', l.pt.x); l.line.setAttribute('y1', l.pt.y);
      l.line.setAttribute('x2', l.pt.x + (ex - l.pt.x) * k); l.line.setAttribute('y2', l.pt.y + (y - l.pt.y) * k); l.line.style.display = '';
    } else l.line.style.display = 'none';
  }
  const p = (T - 6) / .8, o = T > 6 && T < 7 ? smooth(p, .6, .66) * (1 - smooth(p, 1.02, 1.08)) * (1 - scene.st.settle) : 0;
  tag.style.opacity = o;
  if (o > .01) { scene.anchor('flag', tagPt); tag.style.transform = `translate3d(${tagPt.x - tag.parentElement.getBoundingClientRect().left}px,${tagPt.y}px,0)`; }
}

// Header, menu, active link ---------------------------------------------------------------------------
const navLinks = $$('.nav a'), menu = $('.menu-button'), nav = $('#site-nav');
const owner = { 2: '#projects', 3: '#hsa-700', 4: '#hsa-700', 5: '#drone-guard-ai', 6: '#drone-guard-ai', 7: '#drone-guard-ai', 8: '#milestone', 9: '#socials', 10: '#contact' };
let lastOwner;
function drawHeader() {
  header.classList.toggle('is-scrolled', scrollY > 80);
  header.style.setProperty('--p', clamp(scrollY / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4));
  const o = owner[Math.floor(readScroll() + .02)];
  if (o !== lastOwner) { lastOwner = o; navLinks.forEach(a => (a.getAttribute('href') === o ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))); }
}
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
document.addEventListener('click', e => { if (nav.classList.contains('open') && !header.contains(e.target)) setMenu(false); });

// Links between chapters. Long jumps cut like film instead of racing through every scene. -----------------
function yFor(id) {
  measure();
  const c = chapters.find(k => k.el.id === id); if (!c) return null;
  return Math.round(c.top + (mobileLayout ? -header.offsetHeight - 12 : c.pinned ? (LAND[id] || 0) * (c.h - vh) : 0));
}
function travel(y, instant) {
  const far = Math.abs(y - scrollY) > vh * 1.2;
  if (instant || reduced.matches || !scene || !far) {
    scrollTo({ top: y, behavior: 'instant' });
    if (scene) scene.st.T = readScroll();
    return;
  }
  stage.classList.add('cut');
  setTimeout(() => { scrollTo({ top: y, behavior: 'instant' }); scene.st.T = scene.st.want = readScroll(); requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.remove('cut'))); }, 230);
}

// Desktop scrolling uses the browser's native wheel behaviour; no custom glide or travel scaling.
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const id = a.getAttribute('href').slice(1); if (id === 'main') return;
  const y = yFor(id); if (y === null) return;
  e.preventDefault(); touched = true; setMenu(false); history.pushState(null, '', '#' + id); travel(y);
  const h = $('h1,h2', document.getElementById(id)); h.tabIndex = -1; h.style.outline = 'none'; setTimeout(() => h.focus({ preventScroll: true }), 420);
});
const toHash = () => { const y = yFor(location.hash.slice(1) || 'launch'); if (y !== null) travel(y, true); };
addEventListener('popstate', () => requestAnimationFrame(() => requestAnimationFrame(toHash))); // after the browser's own jump

// The visitor makes the call, not the software ------------------------------------------------------------------
const said = $('.decision'), words = {
  routine: 'Marked as routine. It rejoins the others, and your reason would be kept on record.',
  review: 'Sent for review. Others hold around it until someone has looked.',
};
$$('[data-decide]').forEach((b, _, list) => b.addEventListener('click', () => {
  const v = b.dataset.decide, on = b.getAttribute('aria-pressed') !== 'true';
  list.forEach(x => x.setAttribute('aria-pressed', x === b && on)); said.textContent = on ? words[v] : '';
  if (scene) scene.st.decision = on ? v : null;
}));


 // HSA-700 conceptual control-surface demonstration
 const aircraftControlState = { aileronL:0, aileronR:0, elevatorL:0, elevatorR:0, rudder:0, flaps:0 };
 const controlInputs = $$('[data-aircraft-control]');
 const applyAircraftControls = () => {
   if (scene) scene.setControlSurfaces(aircraftControlState);
   controlInputs.forEach(input => {
     const output = document.querySelector('[data-control-value="' + input.dataset.aircraftControl + '"]');
     if (output) output.textContent = (input.value > 0 ? '+' : '') + input.value + '%';
   });
 };
 controlInputs.forEach(input => input.addEventListener('input', () => {
   aircraftControlState[input.dataset.aircraftControl] = Number(input.value)/100;
   applyAircraftControls();
 }));
 $('[data-control-reset]')?.addEventListener('click', () => {
   controlInputs.forEach(input => { input.value='0'; aircraftControlState[input.dataset.aircraftControl]=0; });
   applyAircraftControls();
 });

// Countdown -------------------------------------------------------------------------------------------------------
const goal = Date.parse('2029-01-01T00:00:00Z'), cells = Object.fromEntries($$('[data-time]').map(e => [e.dataset.time, e]));
function tick() {
  let s = Math.max(0, Math.floor((goal - Date.now()) / 1000)); const put = (k, v) => { if (cells[k].textContent !== v) cells[k].textContent = v; };
  put('days', String(Math.floor(s / 86400))); s %= 86400; put('hours', String(Math.floor(s / 3600)).padStart(2, '0')); s %= 3600;
  put('minutes', String(Math.floor(s / 60)).padStart(2, '0')); put('seconds', String(s % 60).padStart(2, '0'));
}
tick(); setInterval(tick, 1000);

// Drag to turn the aircraft or the drone ------------------------------------------------------------------------------
let hold = null;
canvas.addEventListener('pointerdown', e => { if (scene && e.isPrimary && e.button === 0) { hold = { x: e.clientX, d: scene.st.drag, t: e.timeStamp, lx: e.clientX }; scene.st.holding = true; scene.st.dragV = 0; canvas.style.cursor = 'grabbing'; } });
addEventListener('pointermove', e => {
  if (!scene) return;
  scene.st.hover = e.pointerType === 'mouse'; if (scene.st.hover) { scene.st.mx = e.clientX / innerWidth * 2 - 1; scene.st.my = e.clientY / innerHeight * 2 - 1; }
  if (hold) { const k = 10.5 / innerWidth, dt = Math.max(1, e.timeStamp - hold.t) / 1000; scene.st.drag = hold.d + (e.clientX - hold.x) * k; scene.st.dragV = clamp((e.clientX - hold.lx) * k / dt, -5.5, 5.5); hold.t = e.timeStamp; hold.lx = e.clientX; }
});
const drop = () => { if (hold) { hold = null; scene.st.holding = false; canvas.style.cursor = ''; } };
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);

// Start ------------------------------------------------------------------------------------------------------------------
function loop(now) {
  if (scene) { scene.st.want = readScroll(); scene.frame(now); T = scene.st.T; } else T = readScroll();
  drawSteps(); drawLabels();
  requestAnimationFrame(loop);
}
measure(); drawHeader(); T = readScroll(); drawSteps();
addEventListener('scroll', drawHeader, { passive: true });
let rz; const relayout = () => { clearTimeout(rz); rz = setTimeout(() => { measure(); drawHeader(); scene && scene.resize(); }, 60); };
addEventListener('resize', relayout); new ResizeObserver(relayout).observe($('main'));
// Apply an incoming deep link at most once. Never re-apply it after the visitor starts navigating.
let touched = false, initialHashApplied = !location.hash;
['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(n => addEventListener(n, () => { touched = true; }, { once: true, passive: true }));
const settleInitialHash = () => requestAnimationFrame(() => requestAnimationFrame(() => {
  if (touched || initialHashApplied) return;
  const id = location.hash.slice(1), y = id ? yFor(id) : null;
  if (y !== null) { travel(y, true); initialHashApplied = true; }
}));
document.fonts.ready.then(settleInitialHash);
addEventListener('load', settleInitialHash);
if ('scrollRestoration' in history && location.hash) history.scrollRestoration = 'manual';
requestAnimationFrame(loop);
initMotion();

(async () => {
  if (mobileLayout) { root.classList.add('no-3d'); return; }
  try {
    const probe = document.createElement('canvas').getContext('webgl2'); if (!probe) throw new Error('no webgl2');
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    const { createScene } = await import('./scene.js');
    const lite = matchMedia('(max-width: 999px), (pointer: coarse)').matches || (navigator.hardwareConcurrency || 8) <= 4;
    const s = await createScene({ canvas, lite, reduced: reduced.matches });
    s.st.want = s.st.T = readScroll(); scene = s; s.setControlSurfaces(aircraftControlState); window.__flight = s;
    requestAnimationFrame(() => stage.classList.add('live'));
    canvas.addEventListener('webglcontextlost', () => { scene = null; root.classList.add('no-3d'); });
  } catch (err) { console.warn('3D view unavailable:', err.message); root.classList.add('no-3d'); }
})();
