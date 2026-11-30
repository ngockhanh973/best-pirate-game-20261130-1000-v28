// Small text and pill helpers. Every label is placed from measured widths, never guessed,
// so gaps between neighbours stay honest at 300 px as well as full size.
const P = window.P;

P.txt = function (c, s, x, y, font, color, align, base) {
  c.save();
  c.font = font; c.fillStyle = color;
  c.textAlign = align || 'left'; c.textBaseline = base || 'alphabetic';
  c.fillText(s, x, y);
  c.restore();
};

P.w = function (c, s, font) {
  c.save(); c.font = font; const w = c.measureText(s).width; c.restore();
  return w;
};

P.rr = function (c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
  c.closePath();
};

// A pill with centred text. Returns its box so callers can measure gaps from its edges.
P.pill = function (c, x, y, w, h, fill, stroke, s, font, color) {
  P.rr(c, x, y, w, h, h / 2);
  c.fillStyle = fill; c.fill();
  if (stroke) { c.lineWidth = 2; c.strokeStyle = stroke; c.stroke(); }
  if (s) P.txt(c, s, x + w / 2, y + h / 2 + 1, font, color, 'center', 'middle');
  return { x, y, w, h };
};

// A dark pill with gold text, the game's banner voice.
P.darkPill = function (c, x, y, w, h, s, font) {
  return P.pill(c, x, y, w, h, '#241A12', P.C.gold, s, font || ('bold 16px ' + P.F.label), P.C.gold);
};
