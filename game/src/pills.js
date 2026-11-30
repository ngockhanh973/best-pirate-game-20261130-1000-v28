// Banners and pills that speak: the miss callout, the before/after heel notes,
// the struck prize. Widths come from measured text, so nothing crowds its neighbour.
const P = window.P;

// A banner pill sized to its text, centred on (cx, y).
P.banner = function (c, cx, y, s, font, fill, color, stroke) {
  const w = P.w(c, s, font) + 44, h = 30;
  return P.pill(c, cx - w / 2, y, w, h, fill, stroke || null, s, font, color);
};

P.missPill = function (c) {
  // Left edge 150, right edge ~470: the red arc and its X stand 130+ px clear of it.
  return P.darkPill(c, 150, 168, 320, 28, 'ARC BENDS WITH HEEL — MISS');
};

P.beforePill = function (c) {
  return P.darkPill(c, 24, 185, 216, 28, 'BEFORE — HEEL 20° · WIDE', 'bold 14px ' + P.F.label);
};

P.dumpBanner = function (c) {
  // Two lines on one red banner; right edge 508 keeps the red arc clear of it.
  const x = 248, y = 172, w = 260, h = 46;
  P.rr(c, x, y, w, h, 8);
  c.fillStyle = P.C.crimson; c.fill();
  c.lineWidth = 2; c.strokeStyle = P.C.gold; c.stroke();
  P.txt(c, 'DUMP CARGO TO LEVEL GUNS', x + w / 2, y + 19, 'bold 15px ' + P.F.label, '#FFFFFF', 'center');
  P.txt(c, 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn', x + w / 2, y + 38, 'bold 12px ' + P.F.label, '#FFE9A8', 'center');
  return { x, y, w, h };
};

P.afterPill = function (c) {
  return P.darkPill(c, 200, 552, 360, 30, 'AFTER DUMP — HEEL 9° · ON TARGET');
};
