// Shot 3 — battle: before the dump the heel is 20 and the shot flies high and wide;
// after the dump the heel is 9 and the gold arc runs flat into the rings.
const P = window.P;

P.shot3 = function (c) {
  const s = P.snap(3);
  P.sea(c); P.sun(c); P.wake(c); P.islands(c);
  P.panelTL(c, s); P.panelTR(c, s);
  P.beforePill(c);
  P.dumpBanner(c);
  P.ship(c, 350, 408, 9, 1);
  P.txt(c, '−69', 105, 368, 'bold 18px ' + P.F.label, P.C.red);
  if (P.S.dumped) {
    P.drawQuad(c, P.RED_ARC_3, P.C.crimsonBright, 4, [10, 8]);
    P.xMark(c, P.RED_ARC_3.p1[0], P.RED_ARC_3.p1[1]);
  }
  if (P.S.fired) {
    P.drawQuad(c, P.GOLD_ARC_3, P.C.gold, 5, null);
  }
  P.rings(c);
  P.txt(c, '−29', 548, 508, 'bold 18px ' + P.F.label, P.C.red);
  P.pill(c, 590, 530, 210, 30, P.C.parch, P.C.goldDeep, s.enemy, 'bold 15px ' + P.F.label, P.C.ink);
  P.afterPill(c);
  P.crates(c);
  P.pill(c, 465, 665, 110, 28, P.C.parch, P.C.goldDeep, '−29 ×2', 'bold 15px ' + P.F.label, P.C.ink);
  // Enemy sloop heels exactly 9, the same as our ship after the dump.
  P.sloop(c, 990, 255, 9, 0.95);
  P.txt(c, 'CRIMSON SLOOP', 875, 308, 'bold 16px ' + P.F.label, '#FFFFFF');
  P.compass(c, 'W');
  P.chart(c, P.CHART.x, P.CHART.y, P.CHART.w, P.CHART.h);
  P.keysHint(c); P.footer(c, s, true);
};
