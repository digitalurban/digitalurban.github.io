// The app's readings, drawn the same way: one grid, as large as the frame allows.
export const PAPERS = [
  ['Cartridge', '#fbf9f2', '#212126', '#1a6185'], ['White', '#ffffff', '#1a1a1c', '#0d6bb8'], ['Sage', '#dde4d9', '#1f2e24', '#216645'],
  ['Blueprint', '#16345c', '#edf5ff', '#99d4ff'], ['Slate', '#24282b', '#f0f0eb', '#f2bd5c'], ['Black', '#000000', '#ebebe6', '#73ccb3'],
];
const W = (title, unit, dec, step, lo, hi, past) => ({ title, unit, dec, step, lo, hi, past });
const WALKS = [
  W('Outside', '°C', 1, .1, 5, 18, x => 10.2 + 2.6 * Math.sin(x * 4.2 - 1.2) + .15 * Math.sin(x * 61)),
  W('Pressure', 'hPa', 0, .2, 1000, 1030, x => 1018 - 7 * x + .8 * Math.sin(x * 9)),
  W('Humidity', '%', 0, .5, 40, 98, x => 78 - 16 * Math.sin(x * 4.2 - 1.2) + 1.2 * Math.sin(x * 47)),
  W('Wind', 'mph', 0, 1.4, 4, 24, x => 12 + 4 * Math.sin(x * 5) + 2.6 * Math.sin(x * 71) * Math.sin(x * 23)),
  W('Solar power', 'W', 0, 8, 60, 430, x => Math.max(0, 400 * Math.sin(x * 2.7 + .05) * (.84 + .16 * Math.sin(x * 90) * Math.sin(x * 37)))),
  W('Living room', '°C', 1, .05, 17, 22, x => 19 + 1.1 * Math.sin(x * 7 + 1)),
  W('Air quality', 'µg/m³', 1, .2, 1, 14, x => 5 + 2.4 * Math.sin(x * 8) + .6 * Math.sin(x * 43)),
  W('Server', '%', 0, 4, 6, 92, x => 34 + 14 * Math.sin(x * 31) * Math.sin(x * 11)),
  W('Water butt', 'cm', 0, .2, 20, 90, x => 46 + 22 * Math.min(1, Math.max(0, x * 3 - 1.2))),
  W('Battery', '%', 0, .3, 10, 100, x => 38 + 52 * Math.min(1, Math.max(0, x * 1.7 - .25)) - 6 * Math.max(0, x - .8) * 5),
];
export const MOST = WALKS.length;
const data = WALKS.map(w => { const p = Array.from({ length: 72 }, (_, i) => w.past(i / 71)); return { ...w, p, v: p[71] }; });
export function step() {
  for (const d of data) { d.v = Math.min(d.hi, Math.max(d.lo, d.v + (Math.random() * 2 - 1) * d.step)); d.p[71] = d.v; }
}
export function plan(n, w, h, chosen = 1) {
  let best = -1, cols = 1, rows = 1;
  for (let c = 1; c <= Math.min(6, n); c++) { const r = Math.ceil(n / c), fit = Math.min(w / c / 150, h / r / 96); if (fit >= best - .001) { best = Math.max(best, fit); cols = c; rows = r; } }
  return { cols, rows, scale: Math.min(Math.min(2, Math.max(1, Math.pow(Math.sqrt(w * h) / 400, .7))) * chosen, best * 1.25) };
}
const SANS = '-apple-system,system-ui,"Schibsted Grotesk",sans-serif', SERIF = 'ui-serif,"New York",Georgia,"Times New Roman",serif';
/** x, y, w, h in canvas pixels; pt is how many of them make one point in the app. */
export function drawReadings(g, n, paper, x, y, w, h, pt, chosen = 1) {
  const [, back, ink, line] = paper;
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = back; g.fillRect(x, y, w, h);
  g.translate(x, y); g.scale(pt, pt); w /= pt; h /= pt;
  const m = Math.max(10, Math.min(w, h) * .055); g.translate(m, m); w -= 2 * m; h -= 2 * m;
  const { cols, rows, scale } = plan(n, w, h, chosen), gap = 16 * scale, gx = 30 * scale, cw = (w - gx * (cols - 1)) / cols, ch = (h - gap * (rows - 1)) / rows;
  g.textBaseline = 'alphabetic';
  for (let i = 0; i < n; i++) {
    const d = data[i], bh = ch - 19 * scale, beside = cw > bh * 2.7;
    g.save(); g.translate((i % cols) * (cw + gx), Math.floor(i / cols) * (ch + gap));
    g.fillStyle = ink; g.globalAlpha = .66; g.font = `500 ${14 * scale}px ${SANS}`; g.fillText(d.title, 0, 14 * scale);
    g.globalAlpha = 1;
    const size = beside ? Math.min(bh * .8, cw * .19, 110 * scale) : Math.min(bh * .56, cw * .32, 110 * scale);
    const base = 19 * scale + (beside ? bh / 2 + size * .34 : size * .94), text = d.v.toFixed(d.dec);
    g.font = `400 ${size}px ${SERIF}`; g.fillText(text, 0, base); const tw = g.measureText(text).width;
    g.globalAlpha = .75; g.font = `400 ${Math.max(12 * scale, size * .36)}px ${SANS}`; g.fillText(d.unit, tw + size * .1, base); g.globalAlpha = 1;
    const sh = beside ? Math.min(bh * .62, 90 * scale) : Math.min(bh * .36, 90 * scale), sw = beside ? cw * .44 : cw;
    const sx = beside ? cw - sw : 0, sy = beside ? 19 * scale + (bh - sh) / 2 : 19 * scale + size * 1.19 + 4 * scale;
    let lo = Math.min(...d.p), hi = Math.max(...d.p); const least = Math.max(Math.abs(hi) * .01, .1);
    if (hi - lo < least) { const q = (hi + lo) / 2; lo = q - least / 2; hi = q + least / 2; }
    const q = Math.max(1, scale), e = 3.5 * q, px = j => sx + e + (sw - 2 * e) * j / 71, py = v => sy + e + (sh - 2 * e) * (1 - (v - lo) / (hi - lo));
    g.strokeStyle = g.fillStyle = line; g.lineWidth = 2 * q; g.lineJoin = g.lineCap = 'round';
    g.beginPath(); d.p.forEach((v, j) => j ? g.lineTo(px(j), py(v)) : g.moveTo(px(0), py(v))); g.stroke();
    g.beginPath(); g.arc(px(71), py(d.v), e, 0, 7); g.fill();
    g.restore();
  }
  g.restore();
}
