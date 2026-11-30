// The footer every shot shares: the chart's name, and the ballast that decides the heel.
// Shot 3 adds the struck prize on the right.
const P = window.P;

P.footer = function (c, s, struck) {
  const y = 758, h = 34;
  const id = 'CHART OF THE SIX PORTS — ' + P.ID;
  const f = 'bold 15px ' + P.F.label;
  const idW = P.w(c, id, f) + 36;
  P.rr(c, 24, y, idW, h, h / 2);
  c.fillStyle = '#241A12'; c.fill();
  c.lineWidth = 2; c.strokeStyle = P.C.gold; c.stroke();
  P.txt(c, id, 24 + 18, y + h / 2 + 1, f, P.C.gold, 'left', 'middle');
  P.ballast(c, 24 + idW + 16, y, 470, s);
  if (struck) {
    P.pill(c, 1256 - 300, y, 300, h, P.C.parch, P.C.goldDeep,
      'STRUCK — PRIZE +1,400g', 'bold 15px ' + P.F.label, P.C.ink);
  }
};

P.keysHint = function (c) {
  P.txt(c, 'WASD HELM · SPACE FIRE · C DUMP', 24, 746, 'bold 15px ' + P.F.label, '#FFFFFF');
};
