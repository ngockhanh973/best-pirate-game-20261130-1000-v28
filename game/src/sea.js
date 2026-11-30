// The stage: plum-to-copper dusk sky, a star field, and deep teal sea with a faint chart grid.
const P = window.P;

// Deterministic stars so every render matches.
P._stars = (function () {
  let s = 1234567; const out = [];
  for (let i = 0; i < 90; i++) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    out.push([(s % 1280), ((s >> 9) % 100), 0.4 + ((s >> 17) % 10) / 16]);
  }
  return out;
})();

P.sea = function (c) {
  const sky = c.createLinearGradient(0, 0, 0, 108);
  sky.addColorStop(0, P.C.skyTop); sky.addColorStop(0.55, P.C.skyMid);
  sky.addColorStop(1, P.C.skyLow);
  c.fillStyle = sky; c.fillRect(0, 0, P.W, 108);
  for (const [x, y, a] of P._stars) {
    c.globalAlpha = a; c.fillStyle = '#FFF6D8';
    c.fillRect(x, y, 2, 2);
  }
  c.globalAlpha = 1;
  const sea = c.createLinearGradient(0, 108, 0, P.H);
  sea.addColorStop(0, P.C.sea); sea.addColorStop(1, P.C.seaDeep);
  c.fillStyle = sea; c.fillRect(0, 108, P.W, P.H - 108);
  // Faint chart grid on the water.
  c.strokeStyle = 'rgba(232,220,192,0.07)'; c.lineWidth = 1;
  for (let x = 64; x < P.W; x += 64) { c.beginPath(); c.moveTo(x, 108); c.lineTo(x, P.H); c.stroke(); }
  for (let y = 172; y < P.H; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(P.W, y); c.stroke(); }
  // Long swell curves, barely there.
  c.strokeStyle = 'rgba(232,220,192,0.10)';
  for (const [y0, amp] of [[430, 26], [560, 34], [690, 30]]) {
    c.beginPath(); c.moveTo(0, y0);
    c.bezierCurveTo(320, y0 - amp, 960, y0 + amp, 1280, y0);
    c.stroke();
  }
};
