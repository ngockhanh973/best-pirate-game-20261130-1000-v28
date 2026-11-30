// Canon numbers for the voyage. Nothing here is invented: gold, heel, wind, hull and cargo
// follow one ledger from shot 1 to shot 4, and the tally adds up to the same final gold.
const P = window.P;

// Live play state: what the keys change.
P.S = {
  shot: 1, gold: 1240, heel: 14, speed: 9.2, wind: 'NW', windKt: 14,
  hull: 100, crew: 24, cacao: 12, powder: 8, kills: 0, ports: '1/6',
  reload: '3.6s', ballast: 44, ballastMax: 120, picked: 'CACAO',
  bought: false, dumped: false, fired: false, prize: 0, next: '3',
};

// The display snapshot each shot shows. Shot 2 is the port before the buy; shot 3 is
// after the dump and the strike; shot 4 is the final ledger.
P.snap = function (n) {
  if (n === 1) return { gold: '1,240', heel: 14, speed: '9.2', wind: 'NW', kt: 14,
    hull: 100, crew: 24, cacao: 12, powder: 8, kills: 0, ports: '1/6',
    reload: '3.6s', ballast: 44, pct: 37, enemy: 'ENEMY 2.1 nm' };
  if (n === 2) return { gold: '1,240', heel: 14, speed: '9.2', wind: 'NW', kt: 14,
    hull: 100, crew: 24, cacao: 12, powder: 8, kills: 0, ports: '1/6',
    reload: '3.6s', ballast: 44, pct: 37, enemy: 'ENEMY 4.5 nm' };
  if (n === 3) return { gold: '2,460', heel: 9, speed: '8.4', wind: 'W', kt: 18,
    hull: 31, crew: 24, cacao: 18, powder: 6, kills: 1, ports: '2/6',
    reload: '4.1s', ballast: 60, pct: 50, enemy: 'ENEMY HULL 42%' };
  return { gold: '2,860', heel: 9, speed: '8.4', wind: 'W', kt: 18,
    hull: 31, crew: 24, cacao: 18, powder: 6, kills: 1, ports: '2/6',
    reload: '4.1s', ballast: 44, pct: 37, enemy: '' };
};

// The ledger the tally proves: 1240 - 180 + 1400 + 640 - 240 = 2860.
P.LEDGER = [
  ['START GOLD', '1,240'], ['PORT: CACAO', '−180'], ['PRIZE', '+1,400'],
  ['CARGO SOLD 18 crates', '+640'], ['CREW WAGES 24 hands', '−240'],
];
P.FINAL_GOLD = '2,860';
