import { FRAMES, byId, art, drawFrame, hang } from './frames.js';
import { PAPERS, MOST, step, drawReadings } from './readings.js';

document.querySelectorAll('.framed').forEach(hang);

const $ = s => document.querySelector(s);
const MATS = [['Ivory', '#f1ece0'], ['White', '#f6f6f3'], ['Sage', '#99a896'], ['Sea', '#8fadb5'], ['Ochre', '#cc9942'], ['Claret', '#571721'], ['Slate', '#29333b']];
const WALLS = [['Plaster', '#e9e4dc'], ['Clay', '#ba8f7a'], ['Olive', '#5c614a'], ['Teal', '#214a4f'], ['Slate', '#29333b']];
const SHAPES = { iPad: [1376, 1032], Upright: [1032, 1376], iPhone: [402, 874] };      // points
const s = { frame: 'museum_gold', size: 1, mat: 4, wall: 0, matC: 0, wallC: 0, paper: 0, shape: 'iPad', n: 6 };
if (matchMedia('(max-width:900px)').matches) s.shape = 'iPhone';

const stage = $('#stage'), cv = $('#stage canvas'), g = cv.getContext('2d');
let job = 0;
async function draw() {
  const mine = ++job, img = await art(s.frame); if (mine !== job) return;
  const box = $('.easel'), [a, b] = SHAPES[s.shape], k = Math.min(box.clientWidth / a, box.clientHeight / b) * (1 - s.wall * .025);
  const w = Math.round(a * k), h = Math.round(b * k), d = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * d), H = Math.round(h * d), side = Math.min(W, H);
  stage.style.width = w + 'px'; stage.style.height = h + 'px';
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const r = Math.round(side * .155 * byId(s.frame).width * s.size), m = Math.round(side * s.mat / 100), e = r + m;
  g.fillStyle = MATS[s.matC][1]; g.fillRect(0, 0, W, H);
  if (m) { g.fillStyle = '#fff'; g.fillRect(e - 2, e - 2, W - 2 * e + 4, H - 2 * e + 4); }
  drawReadings(g, s.n, PAPERS[s.paper], e, e, W - 2 * e, H - 2 * e, W / a);
  const depth = Math.max(6 * d, r * .22);
  let q = g.createLinearGradient(0, r, 0, r + depth); q.addColorStop(0, 'rgba(0,0,0,.42)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(r, r, W - 2 * r, depth);
  q = g.createLinearGradient(r, 0, r + depth, 0); q.addColorStop(0, 'rgba(0,0,0,.32)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(r, r, depth, H - 2 * r);
  drawFrame(g, img, 0, 0, W, H, r);
  cv.setAttribute('aria-label', `${s.n} sample ${s.n === 1 ? 'reading' : 'readings'} in a ${byId(s.frame).name} frame`);
}
const press = (box, i) => [...box.children].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
function group(sel, names, key) {
  const box = $(sel);
  names.forEach((n, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.onclick = () => { s[key] = n; press(box, i); draw(); }; box.append(b); });
  press(box, names.indexOf(s[key]));
}
function dots(sel, list, key, after) {
  const box = $(sel);
  list.forEach(([n, c], i) => { const b = document.createElement('button'); b.type = 'button'; b.title = n; b.setAttribute('aria-label', n); b.style.setProperty('--c', c); b.onclick = () => { s[key] = i; press(box, i); after?.(); draw(); }; box.append(b); });
  press(box, s[key]);
}
const paint = () => { const t = $('#try'); t.style.setProperty('--show-wall', WALLS[s.wallC][1]); t.classList.toggle('dark', s.wallC > 1); };
group('#shape', Object.keys(SHAPES), 'shape');
dots('#papers', PAPERS, 'paper'); dots('#mats', MATS, 'matC'); dots('#walls', WALLS, 'wallC', paint);
const slide = (id, key, f) => { const i = $(id), o = i.previousElementSibling.querySelector('output'); const go = () => { s[key] = +i.value; o.textContent = f(+i.value); draw(); }; i.oninput = go; go(); };
$('#count').max = MOST;
slide('#count', 'n', v => v); slide('#size', 'size', v => Math.round(v * 100) + '%'); slide('#mat', 'mat', v => v ? v : 'None'); slide('#wall', 'wall', v => v ? v : 'Edge to edge');
const rack = $('#rack');
FRAMES.forEach((f, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<img src="media/frames/${f.id}_empty.webp" alt="" loading="lazy" width="100" height="75">${f.name}`; b.onclick = () => { s.frame = f.id; press(rack, i); draw(); }; rack.append(b); });
press(rack, FRAMES.findIndex(f => f.id === s.frame));
new ResizeObserver(draw).observe($('.easel'));

// The numbers move only while they can be seen.
let seen = false;
new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(stage);
setInterval(() => { if (seen && !document.hidden) { step(); draw(); } }, 2400);
