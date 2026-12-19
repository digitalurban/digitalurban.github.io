import { FRAMES, byId, art, drawFrame, hang } from './frames.js';

document.querySelectorAll('.framed').forEach(hang);

const $ = s => document.querySelector(s);
const MATS = [['Ivory', '#f1ece0'], ['White', '#f6f6f3'], ['Sage', '#99a896'], ['Sea', '#8fadb5'], ['Ochre', '#cc9942'], ['Claret', '#571721'], ['Slate', '#29333b']];
const WALLS = [['Plaster', '#dfd9d1'], ['Clay', '#ba8f7a'], ['Olive', '#5c614a'], ['Teal', '#214a4f'], ['Slate', '#29333b']];
const SHAPES = { Landscape: [4, 3], Portrait: [3, 4], Phone: [9, 19.5] };
const s = { frame: 'baroque', size: 1, mat: 5, wall: 0, matC: 0, wallC: 0, shape: 'Landscape', show: 'Website' };
const pics = {};
const load = (k, src) => new Promise(ok => { const i = new Image(); i.onload = () => { pics[k] = i; ok(); }; i.src = src; });

const stage = $('#stage'), cv = $('#stage canvas'), g = cv.getContext('2d');
const cover = (i, x, y, w, h, top) => {
  const k = Math.max(w / i.naturalWidth, h / i.naturalHeight), sw = w / k, sh = h / k;
  g.drawImage(i, top ? 0 : (i.naturalWidth - sw) / 2, top ? 0 : (i.naturalHeight - sh) / 2, sw, sh, x, y, w, h);
};
function clock(x, y, w, h) {
  const now = new Date(), r = Math.min(w, h) * .44, cx = x + w / 2, cy = y + h / 2;
  g.fillStyle = '#f6f1e6'; g.fillRect(x, y, w, h);
  const at = (t, d) => [cx + Math.sin(t * 2 * Math.PI) * r * d, cy - Math.cos(t * 2 * Math.PI) * r * d];
  const line = (t, a, b, lw, c, cap = 'butt') => { g.strokeStyle = c; g.lineWidth = r * lw; g.lineCap = cap; g.beginPath(); g.moveTo(...at(t, a)); g.lineTo(...at(t, b)); g.stroke(); };
  g.strokeStyle = '#212126'; g.lineWidth = r * .012; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
  for (let i = 0; i < 60; i++) line(i / 60, i % 5 ? .94 : .9, .97, i % 5 ? .006 : .018, '#212126');
  g.fillStyle = '#212126'; g.font = `500 ${r * .15}px Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((n, i) => g.fillText(n, ...at(i / 12, .76)));
  const S = now.getSeconds(), M = now.getMinutes() + S / 60, H = now.getHours() % 12 + M / 60;
  line(H / 12, -.1, .5, .046, '#212126', 'round'); line(M / 60, -.12, .8, .03, '#212126', 'round'); line(S / 60, -.18, .86, .01, '#b23321', 'round');
  g.fillStyle = '#b23321'; g.beginPath(); g.arc(cx, cy, r * .035, 0, 7); g.fill();
}
let job = 0;
async function draw() {
  const mine = ++job, img = await art(s.frame); if (mine !== job) return;
  const box = $('.easel'), [a, b] = SHAPES[s.shape], k = Math.min(box.clientWidth / a, box.clientHeight / b) * (1 - s.wall * .025);
  const w = Math.round(a * k), h = Math.round(b * k), d = Math.min(devicePixelRatio || 1, 2), W = w * d, H = h * d, side = Math.min(W, H);
  stage.style.width = w + 'px'; stage.style.height = h + 'px';
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const r = Math.round(side * .155 * byId(s.frame).width * s.size), m = Math.round(side * s.mat / 100), e = r + m;
  g.fillStyle = MATS[s.matC][1]; g.fillRect(0, 0, W, H);
  if (m) { g.fillStyle = '#fff'; g.fillRect(e - 2 * d, e - 2 * d, W - 2 * e + 4 * d, H - 2 * e + 4 * d); }
  const pw = W - 2 * e, ph = H - 2 * e;
  if (s.show === 'Clock') clock(e, e, pw, ph);
  else { const web = s.show === 'Website', i = pics[web ? (s.shape === 'Phone' ? 'WebPhone' : 'Website') : 'Photo']; if (i) {
    if (web && s.shape === 'Phone') g.drawImage(i, 100, 115, 400, Math.min(400 * ph / pw, 1075), e, e, pw, ph); else cover(i, e, e, pw, ph, web); } }
  const depth = Math.max(6 * d, r * .22);
  let q = g.createLinearGradient(0, r, 0, r + depth); q.addColorStop(0, 'rgba(0,0,0,.42)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(r, r, W - 2 * r, depth);
  q = g.createLinearGradient(r, 0, r + depth, 0); q.addColorStop(0, 'rgba(0,0,0,.32)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(r, r, depth, H - 2 * r);
  drawFrame(g, img, 0, 0, W, H, r);
  cv.setAttribute('aria-label', `${s.show} in a ${byId(s.frame).name} frame`);
}
const press = (box, i) => [...box.children].forEach((b, j) => b.tagName === 'BUTTON' && b.setAttribute('aria-pressed', j === i));
function group(sel, names, key, start = names.indexOf(s[key])) {
  const box = $(sel), first = box.firstElementChild;
  names.forEach((n, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.onclick = () => { s[key] = n; press(box, i); draw(); }; box.insertBefore(b, first); });
  press(box, start);
}
function dots(sel, list, key, after) {
  const box = $(sel);
  list.forEach(([n, c], i) => { const b = document.createElement('button'); b.type = 'button'; b.title = n; b.setAttribute('aria-label', n); b.style.setProperty('--c', c); b.onclick = () => { s[key] = i; press(box, i); after?.(); draw(); }; box.append(b); });
  press(box, s[key]);
}
const paint = () => { const t = $('#try'); t.style.setProperty('--show-wall', WALLS[s.wallC][1]); t.classList.toggle('dark', s.wallC > 1); };
group('#show', ['Website', 'Photo', 'Clock'], 'show'); group('#shape', Object.keys(SHAPES), 'shape');
dots('#mats', MATS, 'matC'); dots('#walls', WALLS, 'wallC', paint);
const slide = (id, key, f) => { const i = $(id), o = i.previousElementSibling.querySelector('output'); const go = () => { s[key] = +i.value; o.textContent = f(+i.value); draw(); }; i.oninput = go; go(); };
slide('#size', 'size', v => Math.round(v * 100) + '%'); slide('#mat', 'mat', v => v ? v : 'None'); slide('#wall', 'wall', v => v ? v : 'Edge to edge');
const rack = $('#rack');
FRAMES.forEach((f, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<img src="media/frames/${f.id}_empty.webp" alt="" loading="lazy" width="100" height="75">${f.name}`; b.onclick = () => { s.frame = f.id; press(rack, i); draw(); }; rack.append(b); });
press(rack, FRAMES.findIndex(f => f.id === s.frame));
$('#own').onchange = async e => { const f = e.target.files[0]; if (!f) return; const url = URL.createObjectURL(f); await load('Photo', url); URL.revokeObjectURL(url); s.show = 'Photo'; press($('#show'), 1); draw(); };
Promise.all([load('Website', 'media/website.jpg'), load('Photo', 'media/photo.jpg'), load('WebPhone', 'media/iphone-website.jpg')]).then(draw);
new ResizeObserver(draw).observe($('.easel'));
let seen = false; new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(stage);
setInterval(() => { if (seen && s.show === 'Clock') draw(); }, 1000);
