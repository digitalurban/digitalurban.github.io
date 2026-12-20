// Draws an MQTT Frame frame on a canvas, the way the app does: corners as they are,
// the middle of each side repeated a whole number of times.
export const FRAMES = [
 {
  "id": "gallery_black",
  "name": "Gallery Black",
  "width": 0.42
 },
 {
  "id": "gallery_white",
  "name": "Gallery White",
  "width": 0.42
 },
 {
  "id": "natural_oak",
  "name": "Natural Oak",
  "width": 0.5
 },
 {
  "id": "walnut",
  "name": "Walnut",
  "width": 0.62
 },
 {
  "id": "mahogany",
  "name": "Mahogany and Gilt",
  "width": 0.85
 },
 {
  "id": "ebony_gilt",
  "name": "Ebony and Gilt",
  "width": 0.8
 },
 {
  "id": "museum_gold",
  "name": "Museum Gold",
  "width": 0.85
 },
 {
  "id": "fluted_gold",
  "name": "Fluted Gold",
  "width": 0.95
 },
 {
  "id": "baroque",
  "name": "Baroque",
  "width": 1.15
 },
 {
  "id": "salon",
  "name": "Salon",
  "width": 1.05
 },
 {
  "id": "egg_and_dart",
  "name": "Egg and Dart",
  "width": 1.0
 },
 {
  "id": "rope_gilt",
  "name": "Rope Gilt",
  "width": 0.8
 },
 {
  "id": "silver_leaf",
  "name": "Silver Leaf",
  "width": 0.85
 },
 {
  "id": "champagne",
  "name": "Champagne Reeded",
  "width": 0.65
 },
 {
  "id": "aluminium",
  "name": "Brushed Aluminium",
  "width": 0.34
 },
 {
  "id": "brass",
  "name": "Brass",
  "width": 0.38
 },
 {
  "id": "racing_green",
  "name": "Racing Green",
  "width": 0.8
 },
 {
  "id": "oxblood",
  "name": "Oxblood",
  "width": 0.75
 },
 {
  "id": "midnight",
  "name": "Midnight Blue",
  "width": 0.8
 },
 {
  "id": "coastal",
  "name": "Coastal",
  "width": 0.8
 },
 {
  "id": "driftwood",
  "name": "Driftwood",
  "width": 0.8
 },
 {
  "id": "barnwood",
  "name": "Fenland Barn",
  "width": 0.7
 }
];
const ART = 1024, RAIL = 150, CORNER = 256, MID = ART - 2 * CORNER;
const cache = new Map();
export const byId = id => FRAMES.find(f => f.id === id) || FRAMES[0];
export function art(id) {
  if (!cache.has(id)) cache.set(id, new Promise((ok, no) => {
    const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `media/frames/${id}.jpg`;
  }));
  return cache.get(id);
}
/** x, y, w, h and rail in canvas pixels. */
export function drawFrame(g, img, x, y, w, h, rail) {
  const k = rail / RAIL, c = Math.round(Math.min(CORNER * k, w / 2, h / 2)), r = Math.round(rail);
  g.imageSmoothingQuality = 'high';
  g.save(); g.translate(x, y);
  const run = (a, b, put) => {
    const n = Math.max(1, Math.round((b - a) / (MID * k)));
    for (let i = 0; i < n; i++) { const p = Math.round(a + (b - a) * i / n), q = Math.round(a + (b - a) * (i + 1) / n); put(p, q - p); }
  };
  run(c, w - c, (p, s) => { g.drawImage(img, CORNER, 0, MID, RAIL, p, 0, s, r); g.drawImage(img, CORNER, ART - RAIL, MID, RAIL, p, h - r, s, r); });
  run(c, h - c, (p, s) => { g.drawImage(img, 0, CORNER, RAIL, MID, 0, p, r, s); g.drawImage(img, ART - RAIL, CORNER, RAIL, MID, w - r, p, r, s); });
  g.beginPath(); g.rect(0, 0, w, h); g.rect(r, r, w - 2 * r, h - 2 * r); g.clip('evenodd');
  const far = ART - CORNER;
  g.drawImage(img, 0, 0, CORNER, CORNER, 0, 0, c, c); g.drawImage(img, far, 0, CORNER, CORNER, w - c, 0, c, c);
  g.drawImage(img, 0, far, CORNER, CORNER, 0, h - c, c, c); g.drawImage(img, far, far, CORNER, CORNER, w - c, h - c, c, c);
  g.restore();
}
/** Frames any .framed element around its content. */
export function hang(el) {
  const f = byId(el.dataset.frame), cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true'); el.prepend(cv);
  let job = 0;
  const draw = async () => {
    const w = el.clientWidth; if (!w) return;
    const rail = Math.max(14, Math.round(w * 0.1 * f.width * (+el.dataset.scale || 1)));
    el.style.setProperty('--rail', rail + 'px');
    if (el.dataset.mat) { el.style.setProperty('--matw', Math.round(w * 0.045) + 'px'); el.style.setProperty('--mat', el.dataset.mat); }
    const mine = ++job, img = await art(f.id); if (mine !== job) return;
    const d = Math.min(devicePixelRatio || 1, 2), W = Math.round(el.clientWidth * d), H = Math.round(el.clientHeight * d);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } else cv.getContext('2d').clearRect(0, 0, W, H);
    drawFrame(cv.getContext('2d'), img, 0, 0, W, H, rail * d);
  };
  new ResizeObserver(draw).observe(el); draw();
}
