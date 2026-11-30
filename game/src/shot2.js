// Shot 2 — port: pick one of three at Copperlaw Reach. Cacao is picked; buying it
// costs 180 gold and heels the ship to 20.
const P = window.P;

P.shot2 = function (c) {
  const s = P.snap(2);
  P.sea(c); P.sunAt(c, 90, 55, false);
  P.txt(c, 'COPPERLAW REACH', 640, 68, 'bold 46px ' + P.F.disp, '#FFFFFF', 'center');
  P.txt(c, 'Cheap cacao — load deep, sell far.', 640, 132, 'italic 18px ' + P.F.disp, '#FFFFFF', 'center');
  P.txt(c, 'PICK 1 OF 3 — GOLD 1,240', 640, 160, 'bold 20px ' + P.F.label, P.C.gold, 'center');
  P.pill(c, 900, 128, 220, 30, P.C.parch, P.C.goldDeep, s.enemy, 'bold 15px ' + P.F.label, P.C.ink);
  P.cards(c);
  // Our ship, small, bottom left; the sloop waits bottom right.
  P.ship(c, 200, 660, 14, 0.55);
  P.txt(c, P.SHIP, 75, 716, 'bold 15px ' + P.F.label, '#FFFFFF');
  P.sloop(c, 1010, 650, 14, 0.8);
  P.txt(c, 'CRIMSON SLOOP', 1010, 712, 'bold 16px ' + P.F.label, '#FFFFFF', 'center');
  P.pill(c, 945, 730, 130, 28, P.C.parch, P.C.goldDeep, 'SAIL ON', 'bold 15px ' + P.F.label, P.C.ink);
  // The heel the pick would give us, and what we hold now — two lines, one pill.
  P.rr(c, 390, 648, 500, 56, 28);
  c.fillStyle = P.C.parch; c.fill();
  c.lineWidth = 2; c.strokeStyle = P.C.goldDeep; c.stroke();
  const mid = P.S.bought
    ? 'HEEL 20° · BOUGHT — GOLD 1,060'
    : 'HEEL 14° → 20°';
  P.txt(c, mid, 640, 670, 'bold 17px ' + P.F.label, P.C.ink, 'center');
  P.txt(c, 'HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 640, 694, 'bold 14px ' + P.F.label, P.C.ink, 'center');
  P.keysHint(c); P.footer(c, s, false);
};
