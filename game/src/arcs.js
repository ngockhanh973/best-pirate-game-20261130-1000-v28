// Cannon arcs. Red is the shot that bent wide with the heel and missed; gold is the
// shot after the dump, flat and true into the rings. Both end exactly where they end —
// the red arc stops at its X and never runs on toward the rings.
const P = window.P;

P.quadPt = function (p0, cp, p1, t) {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * cp[0] + t * t * p1[0],
          u * u * p0[1] + 2 * u * t * cp[1] + t * t * p1[1]];
};

P.quadLen = function (p0, cp, p1) {
  let len = 0, prev = p0;
  for (let i = 1; i <= 60; i++) {
    const pt = P.quadPt(p0, cp, p1, i / 60);
    len += Math.hypot(pt[0] - prev[0], pt[1] - prev[1]); prev = pt;
  }
  return len;
};

P.quadApex = function (p0, cp, p1) {
  let best = p0;
  for (let i = 0; i <= 60; i++) {
    const pt = P.quadPt(p0, cp, p1, i / 60);
    if (pt[1] < best[1]) best = pt;
  }
  return best;
};

// Shot 1: the miss. Bow (540,462), bending left of the rings, up to the X.
P.RED_ARC_1 = { p0: [540, 462], cp: [450, 260], p1: [655, 165] };
// Shot 3: the high wide shot before the dump, and the flat gold shot after it.
P.RED_ARC_3 = { p0: [555, 465], cp: [470, 95], p1: [660, 215] };
P.GOLD_ARC_3 = { p0: [560, 468], cp: [575, 185], p1: [688, 350] };

P.drawQuad = function (c, a, color, width, dash) {
  c.save();
  c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round';
  if (dash) c.setLineDash(dash);
  c.beginPath(); c.moveTo(a.p0[0], a.p0[1]);
  c.quadraticCurveTo(a.cp[0], a.cp[1], a.p1[0], a.p1[1]);
  c.stroke(); c.restore();
};

P.xMark = function (c, x, y) {
  c.save();
  c.fillStyle = '#FFFFFF';
  c.beginPath(); c.arc(x, y, 11, 0, Math.PI * 2); c.fill();
  c.lineWidth = 2; c.strokeStyle = P.C.red; c.stroke();
  c.strokeStyle = P.C.red; c.lineWidth = 3; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 5, y - 5); c.lineTo(x + 5, y + 5);
  c.moveTo(x + 5, y - 5); c.lineTo(x - 5, y + 5);
  c.stroke(); c.restore();
};
