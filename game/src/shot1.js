// Shot 1 — sail: the heel is 14, the wind is NW, and the first shot bends wide.
// The label sits a full line above the compass N; the X stands far clear of the miss pill.
const P = window.P;

P.shot1 = function (c) {
  const s = P.snap(1);
  P.sea(c); P.sun(c); P.wake(c); P.islands(c);
  P.panelTL(c, s); P.panelTR(c, s);
  P.ship(c, 330, 405, 14, 1);
  P.txt(c, P.SHIP, 225, 562, 'bold 16px ' + P.F.label, '#FFFFFF');
  // The miss: pill on the left, arc and X far to its right.
  P.missPill(c);
  if (P.S.fired) {
    P.drawQuad(c, P.RED_ARC_1, P.C.crimsonBright, 4, [10, 8]);
    P.xMark(c, P.RED_ARC_1.p1[0], P.RED_ARC_1.p1[1]);
  }
  P.rings(c);
  P.pill(c, 595, 530, 200, 30, P.C.parch, P.C.goldDeep, s.enemy, 'bold 15px ' + P.F.label, P.C.ink);
  // Enemy sloop heels exactly 14, the same as our ship.
  P.sloop(c, 990, 255, 14, 0.95);
  P.txt(c, 'CRIMSON SLOOP', 875, 308, 'bold 16px ' + P.F.label, '#FFFFFF');
  P.compass(c, 'NW');
  P.chart(c, P.CHART.x, P.CHART.y, P.CHART.w, P.CHART.h);
  P.keysHint(c); P.footer(c, s, false);
};
