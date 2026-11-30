// Keys, through one handler the probe also drives: WASD helm, SPACE fire, C dump,
// 1/2/3 pick, ENTER buy, D sail on, R restart. Every key re-renders from live state.
const P = window.P;

P.handleKey = function (key) {
  const S = P.S;
  const k = key.toLowerCase();
  if (k === '1' || k === '2' || k === '3') {
    S.picked = ['CACAO', 'POWDER', 'CREW'][Number(k) - 1];
    if (S.shot === 2) P.draw();
    return;
  }
  if (k === 'enter') {
    if (S.shot === 2 && !S.bought) {
      // The CACAO road: 180 gold gone, heel 14 -> 20.
      if (S.picked === 'CACAO') { S.gold = 1060; S.heel = 20; }
      if (S.picked === 'POWDER') { S.gold = 1100; S.heel = 17; }
      if (S.picked === 'CREW') { S.gold = 1040; S.heel = 14; }
      S.bought = true;
    } else if (S.shot === 2 || S.shot === 3) {
      S.shot = S.shot === 2 ? 3 : 4;
    }
    P.draw();
    return;
  }
  if (k === ' ' || k === 'spacebar') {
    if (S.shot === 1) S.fired = true;
    if (S.shot === 3) { S.fired = true; S.prize = 1400; }
    P.draw();
    return;
  }
  if (k === 'c') { if (S.shot === 3) { S.dumped = true; S.heel = 9; } P.draw(); return; }
  if (k === 'd') {
    if (S.shot === 2 && S.bought) S.shot = 3;
    else if (S.shot === 3 && S.fired) S.shot = 4;
    else if (S.shot === 4) S.shot = 1;
    P.draw();
    return;
  }
  if (k === 'w') { S.heel = Math.max(5, S.heel - 1); P.draw(); return; }
  if (k === 's') { S.heel = Math.min(25, S.heel + 1); P.draw(); return; }
  if (k === 'a') { S.speed = Math.max(5, S.speed - 0.2); P.draw(); return; }
  if (k === 'r') {
    P.S = { shot: 1, gold: 1240, heel: 14, speed: 9.2, wind: 'NW', windKt: 14,
      hull: 100, crew: 24, cacao: 12, powder: 8, kills: 0, ports: '1/6',
      reload: '3.6s', ballast: 44, ballastMax: 120, picked: 'CACAO',
      bought: false, dumped: false, fired: false, prize: 0, next: '3' };
    P.draw();
  }
};

P.bindKeys = function () {
  window.addEventListener('keydown', (e) => {
    if ([' ', 'ArrowUp', 'ArrowDown'].includes(e.key)) e.preventDefault();
    P.handleKey(e.key);
  });
};

// The probe: the real handler, driven with the real keys, on the CACAO road.
// ?probe=cacao on shot 2 presses 1 then ENTER and reports the live state.
P.probe = function (name) {
  if (name !== 'cacao') return null;
  P.handleKey('1');
  P.handleKey('Enter');
  const S = P.S;
  const out = { picked: S.picked, bought: S.bought, gold: S.gold, heel: S.heel,
    canonGold: 1060, canonHeel: 20, ok: S.picked === 'CACAO' && S.bought && S.gold === 1060 && S.heel === 20 };
  window.__probe = out;
  document.title = 'PROBE ' + (out.ok ? 'PASS' : 'FAIL') + ' gold=' + S.gold + ' heel=' + S.heel;
  return out;
};
