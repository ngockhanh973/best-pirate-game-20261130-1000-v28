// Target rings: three pale circles and one red heart the arcs aim at.
const P = window.P;

P.rings = function (c) {
  const g = P.RINGS;
  c.save();
  c.strokeStyle = P.C.line; c.lineWidth = 2;
  for (const r of g.r) { c.beginPath(); c.arc(g.x, g.y, r, 0, Math.PI * 2); c.stroke(); }
  c.fillStyle = P.C.red;
  c.beginPath(); c.arc(g.x, g.y, 6, 0, Math.PI * 2); c.fill();
  c.restore();
};
