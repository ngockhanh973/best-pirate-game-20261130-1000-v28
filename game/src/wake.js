// Wake strokes and the three low islands the route threads between.
// Island ovals are sand on teal; their labels sit clear above them.
const P = window.P;

P.wake = function (c) {
  c.strokeStyle = 'rgba(246,235,203,0.85)'; c.lineWidth = 3;
  c.lineCap = 'round';
  for (const [x, y, len] of [[58, 412, 92], [78, 432, 118], [58, 452, 84], [96, 470, 60]]) {
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + len, y); c.stroke();
  }
};

P.island = function (c, cx, cy, rx) {
  c.fillStyle = P.C.parchDim;
  c.beginPath(); c.ellipse(cx, cy, rx, 12, 0, 0, Math.PI * 2); c.fill();
  c.lineWidth = 2; c.strokeStyle = P.C.gold; c.stroke();
  c.fillStyle = P.C.ink;
  for (const dx of [-rx * 0.45, 0, rx * 0.45]) {
    c.beginPath(); c.arc(cx + dx, cy, 4, 0, Math.PI * 2); c.fill();
  }
  c.fillStyle = P.C.gold;
  c.beginPath(); c.arc(cx, cy, 4, 0, Math.PI * 2); c.fill();
};

P.islands = function (c) {
  P.txt(c, 'MARROW CAY', 40, 212, 'bold 16px ' + P.F.label, '#FFFFFF');
  P.island(c, 110, 278, 76);
  P.txt(c, 'COPPERLAW REACH', 15, 552, 'bold 16px ' + P.F.label, '#FFFFFF');
  P.island(c, 110, 612, 76);
  P.txt(c, 'WRECKBELL SOUND', 238, 655, 'bold 16px ' + P.F.label, '#FFFFFF');
  P.island(c, 292, 705, 76);
};
