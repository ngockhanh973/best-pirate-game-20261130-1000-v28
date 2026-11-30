// Shot 4 — tally: the voyage, the ledger, and the next voyage to pick.
const P = window.P;

P.shot4 = function (c) {
  const s = P.snap(4);
  P.sea(c); P.sun(c);
  P.tally(c);
  P.keysHint(c); P.footer(c, s, false);
};
