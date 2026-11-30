// The tally: the voyage chart, the ledger that adds up, and two small charts that
// show heel falling and wind rising. The last line stays 20 px clear of the panel edge.
const P = window.P;

P.tally = function (c) {
  const x = 90, y = 20, w = 1100, h = 700;
  P.rr(c, x, y, w, h, 14);
  c.fillStyle = P.C.parch; c.fill();
  c.lineWidth = 3; c.strokeStyle = P.C.goldDeep; c.stroke();
  P.txt(c, 'THE TALLY', 640, 88, 'bold 54px ' + P.F.disp, P.C.ink, 'center');
  P.txt(c, 'GOLD 2,860', 640, 136, 'bold 36px ' + P.F.disp, P.C.goldDeep, 'center');
  P.pill(c, 640 - 70, 150, 140, 28, P.C.gold, P.C.goldDeep, '★ NEW BEST', 'bold 14px ' + P.F.label, P.C.ink);
  // Left: the voyage.
  P.txt(c, 'THE VOYAGE', 132, 210, 'bold 22px ' + P.F.disp, P.C.ink);
  P.chart(c, 132, 224, 470, 200);
  P.txt(c, 'Copperlaw Reach → Gullrest → Saltpire', 132, 452, 'italic 16px ' + P.F.disp, P.C.ink);
  P.miniChart(c, 132, 470, 225, 78, 'HEEL °', P.C.red, [14, 20, 9], ['14', '20', '9']);
  P.miniChart(c, 377, 470, 225, 78, 'WIND kt', P.C.teal, [14, 14, 18], ['14', '14', '18']);
  P.txt(c, 'PORTS 2/6 · KILLS 1 · RELOAD 4.1s', 132, 592, 'bold 19px ' + P.F.label, P.C.ink);
  // Right: the ledger.
  P.txt(c, 'LEDGER', 660, 210, 'bold 22px ' + P.F.disp, P.C.ink);
  let ly = 252;
  for (const [k, v] of P.LEDGER) {
    P.txt(c, k, 660, ly, 'bold 20px ' + P.F.label, P.C.ink);
    P.txt(c, v, 1148, ly, 'bold 20px ' + P.F.label, P.C.ink, 'right');
    ly += 44;
  }
  c.strokeStyle = P.C.ink; c.lineWidth = 2;
  c.beginPath(); c.moveTo(660, ly - 12); c.lineTo(1148, ly - 12); c.stroke();
  P.txt(c, 'FINAL GOLD', 660, ly + 26, 'bold 22px ' + P.F.label, P.C.ink);
  P.txt(c, P.FINAL_GOLD, 1148, ly + 26, 'bold 26px ' + P.F.label, P.C.ink, 'right');
  P.txt(c, 'HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', 660, ly + 66, 'bold 15px ' + P.F.label, P.C.ink);
  P.txt(c, 'NEXT VOYAGE — PICK 1 OF 3', 660, ly + 112, 'bold 19px ' + P.F.label, P.C.ink);
  const next = ['1 · SAIL NORTH — ICE & IVORY', '2 · SAIL EAST — SPICE & STORM', '3 · SAIL SOUTH — WRECK & GOLD'];
  next.forEach((ln, i) => P.txt(c, ln, 660, ly + 144 + i * 28, 'bold 16px ' + P.F.label, P.C.ink));
};

// A small line chart with a coloured axis label and point values.
P.miniChart = function (c, x, y, w, h, label, color, vals, tags) {
  P.rr(c, x, y, w, h, 8);
  c.fillStyle = '#FBF3DC'; c.fill();
  c.lineWidth = 1.5; c.strokeStyle = P.C.goldDeep; c.stroke();
  P.txt(c, label, x + 10, y + 18, 'bold 13px ' + P.F.label, color);
  const lo = Math.min(...vals) - 2, hi = Math.max(...vals) + 2;
  const px = (i) => x + 24 + (i * (w - 48)) / (vals.length - 1);
  const py = (v) => y + h - 16 - ((v - lo) / (hi - lo)) * (h - 34);
  c.strokeStyle = color; c.lineWidth = 2;
  c.beginPath();
  vals.forEach((v, i) => { if (i === 0) c.moveTo(px(i), py(v)); else c.lineTo(px(i), py(v)); });
  c.stroke();
  vals.forEach((v, i) => {
    c.fillStyle = color;
    c.beginPath(); c.arc(px(i), py(v), 4, 0, Math.PI * 2); c.fill();
    P.txt(c, tags[i], px(i), py(v) - 10, 'bold 12px ' + P.F.label, P.C.ink, 'center');
  });
};
