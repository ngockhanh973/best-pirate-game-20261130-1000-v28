// The copper sun and its halo, with GULLREST labelled straight on the sea below it —
// no grey block behind the name, so the label never reads as a smear on the water.
const P = window.P;

P.sunAt = function (c, x, y, withLabel) {
  const s = P.SUN;
  // One clean disc and one thin ring: no soft glow wash, so nothing smears
  // the water under the sun or crowds the GULLREST label below it.
  c.save();
  c.fillStyle = '#F6EBCB';
  c.beginPath(); c.arc(x, y, s.r, 0, Math.PI * 2); c.fill();
  c.lineWidth = 3; c.strokeStyle = P.C.gold;
  c.beginPath(); c.arc(x, y, s.halo, 0, Math.PI * 2); c.stroke();
  c.restore();
  if (withLabel) {
    // GULLREST: baseline 124, cap top ~110, halo bottom 94 -> 16 px clear of the glow.
    P.txt(c, 'GULLREST', x, 124, 'bold 16px ' + P.F.label, '#FFFFFF', 'center');
  }
};

P.sun = function (c) {
  P.sunAt(c, P.SUN.x, P.SUN.y, true);
};
