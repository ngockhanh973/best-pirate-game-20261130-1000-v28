// The two top panels: who we are and what we hold, and how the ship herself stands.
const P = window.P;

P.panelTL = function (c, s) {
  const x = 24, y = 12, w = 466, h = 146;
  P.rr(c, x, y, w, h, 10);
  c.fillStyle = P.C.parch; c.fill();
  c.lineWidth = 3; c.strokeStyle = P.C.goldDeep; c.stroke();
  P.txt(c, P.SHIP, x + 18, y + 40, 'bold 32px ' + P.F.disp, P.C.ink);
  P.txt(c, 'GOLD ' + s.gold, x + 18, y + 82, 'bold 32px ' + P.F.disp, P.C.ink);
  // Hull bar: teal when whole, red when shot up.
  P.txt(c, 'HULL ' + s.hull + '%', x + 18, y + 116, 'bold 15px ' + P.F.label, P.C.ink);
  const bx = x + 118, bw = 200;
  c.fillStyle = '#FFFFFF'; c.fillRect(bx, y + 103, bw, 14);
  c.fillStyle = s.hull > 50 ? P.C.teal : P.C.red;
  c.fillRect(bx, y + 103, bw * s.hull / 100, 14);
  c.lineWidth = 1.5; c.strokeStyle = P.C.ink; c.strokeRect(bx, y + 103, bw, 14);
  P.txt(c, `CREW ${s.crew} · CACAO ${s.cacao} · POWDER ${s.powder}`, x + 18, y + 138, 'bold 14px ' + P.F.label, P.C.ink);
};

P.panelTR = function (c, s) {
  const x = 800, y = 12, w = 432, h = 146;
  P.rr(c, x, y, w, h, 10);
  c.fillStyle = P.C.parch; c.fill();
  c.lineWidth = 3; c.strokeStyle = P.C.goldDeep; c.stroke();
  P.txt(c, `HEEL ${s.heel}°`, x + 18, y + 38, 'bold 30px ' + P.F.disp, P.C.ink);
  P.txt(c, `SPEED ${s.speed} kn`, x + 18, y + 76, 'bold 30px ' + P.F.disp, P.C.ink);
  P.txt(c, `WIND ${s.wind} ${s.kt} kt`, x + 18, y + 114, 'bold 30px ' + P.F.disp, P.C.ink);
  P.txt(c, `Reload ${s.reload} · Kills ${s.kills} · Ports ${s.ports}`, x + 18, y + 140, 'bold 14px ' + P.F.label, P.C.ink);
};
