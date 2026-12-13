// Small stateless effects. Every function depends only on its inputs, so any frame can be rendered alone.
const clamp01 = v => Math.min(1, Math.max(0, v));
const smoothstep = v => { const t = clamp01(v); return t * t * (3 - 2 * t); };

// 8x8 ordered (Bayer) dither with a little hashed jitter, 0..1.
function bayer8(x, y) {
  let v = 0;
  for (let bit = 0; bit < 3; bit++) v = (v << 2) | ((((x ^ y) >> bit) & 1) << 1) | ((y >> bit) & 1);
  return v;
}
function noise(col, row) {
  let h = Math.imul(col ^ 0x5bd1e995, 0x2c1b3c6d) ^ Math.imul(row ^ 0x1b873593, 0x297a2d39);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  const jitter = ((h ^ (h >>> 12)) >>> 0) / 4294967296;
  return 0.75 * ((bayer8(col & 7, row & 7) + 0.5) / 64) + 0.25 * jitter;
}

// Left-to-right letter sweep. `spread` is how many letters are mid-reveal at once.
function glyphProgress(chars, progress, spread, paint) {
  const head = progress * (chars.length + spread);
  chars.forEach((ch, i) => {
    const age = (head - i) / spread;
    if (age <= 0) return;
    const fill = smoothstep((age - 0.37) / 0.63);
    const soft = ch.width * 0.49;
    paint(ch, Math.min(age, 1), fill, ch.x + fill * (ch.width + 0.95 * soft), soft, ch.x + ch.width);
  });
}

const mixColorChannels = (p, q, t) => ({
  r: p.r + (q.r - p.r) * t, g: p.g + (q.g - p.g) * t, b: p.b + (q.b - p.b) * t, a: p.a + (q.a - p.a) * t,
});
function formatColor({ r, g, b, a = 1 }) {
  const rgb = [r, g, b].map(Math.round).join(', ');
  return a < 1 ? `rgba(${rgb}, ${clamp01(a)})` : `rgb(${rgb})`;
}
// dim -> tint -> accent -> final, sampled at `at` in 0..1.
function colorWave(base, accent, final, at) {
  const tint = { ...mixColorChannels({ ...final, a: 1 }, accent, 0.78), a: clamp01(final.a * base.a) };
  const stops = [[0, base], [0.12, tint], [0.3, accent], [1, final]];
  if (at >= 1) return formatColor(final);
  const i = stops.findIndex(([time], n) => n > 0 && at < time);
  const [t0, c0] = stops[i - 1], [t1, c1] = stops[i];
  return formatColor(mixColorChannels(c0, c1, clamp01((at - t0) / (t1 - t0))));
}

function rotate(a, b, angle) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return [a * c + b * s, b * c - a * s];
}
// Orthographic projection of a gently breathing 3D point cloud.
function projectPoint(p, cx, cy, radius, yaw, pitch, clock) {
  const sway = Math.sin(clock / 1800 + p.ph) * 0.008 * p.j;
  const lift = Math.cos(clock / 2400 + p.ph) * 0.006 * p.j;
  const [x, z1] = rotate(p.x + sway * p.z, p.z - sway * p.x, yaw);
  const [y, z] = rotate(p.y + lift, z1, -pitch);
  return { x: cx + x * radius, y: cy - y * radius, z, size: p.s * (0.9 + Math.max(0, z) * 1.65) };
}

function particles(ctx, stars, clock, width, height) {
  ctx.save();
  for (const s of stars) {
    ctx.globalAlpha = s.a * (0.55 + 0.45 * Math.sin(clock / 1000 + s.ph));
    ctx.fillStyle = s.g ? '#c7fc8a' : '#f9daa4';
    ctx.beginPath();
    ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

module.exports = { noise, clamp01, smoothstep, glyphProgress, colorWave, mixColorChannels, formatColor, projectPoint, particles };
