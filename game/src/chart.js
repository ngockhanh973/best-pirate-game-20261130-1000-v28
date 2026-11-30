// The chart of the six ports. The route runs COPPERLAW -> MARROW -> GULLREST -> SALTPIRE
// with a lower branch COPPERLAW -> WRECKBELL -> BLACKTIDE, so every port sits on the route.
const P = window.P;

P.chart = function (c, x, y, w, h) {
  c.fillStyle = P.C.chart; c.fillRect(x, y, w, h);
  c.lineWidth = 2; c.strokeStyle = P.C.crimson; c.strokeRect(x, y, w, h);
  const px = (f) => x + f * w, py = (f) => y + f * h;
  const R = P.ROUTE;
  P.txt(c, 'CHART — 6 PORTS', x + 16, y + 30, 'bold 20px ' + P.F.disp, P.C.gold);
  // Route lines.
  c.strokeStyle = P.C.gold; c.lineWidth = 2.5; c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(px(R.copperlaw[0]), py(R.copperlaw[1]));
  c.lineTo(px(R.marrow[0]), py(R.marrow[1]));
  c.lineTo(px(R.gullrest[0]), py(R.gullrest[1]));
  c.lineTo(px(R.saltpire[0]), py(R.saltpire[1]));
  c.moveTo(px(R.copperlaw[0]), py(R.copperlaw[1]));
  c.lineTo(px(R.wreckbell[0]), py(R.wreckbell[1]));
  c.lineTo(px(R.blacktide[0]), py(R.blacktide[1]));
  c.stroke();
  // Port dots and labels. Saltpire is the white destination dot.
  const dot = (key, lx, ly, align) => {
    const [fx, fy] = R[key];
    c.fillStyle = key === 'saltpire' ? '#FFFFFF' : P.C.gold;
    c.beginPath(); c.arc(px(fx), py(fy), 5, 0, Math.PI * 2); c.fill();
    P.txt(c, key.toUpperCase(), px(fx) + lx, py(fy) + ly, 'bold 13px ' + P.F.label, '#FFFFFF', align || 'center');
  };
  dot('copperlaw', 0, 20, 'center');
  dot('marrow', -14, 2, 'right');
  dot('gullrest', -12, -8, 'right');
  dot('saltpire', 0, -16, 'center');
  dot('wreckbell', 0, 20, 'center');
  dot('blacktide', 0, 20, 'center');
};
