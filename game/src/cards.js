// The port's pick-one-of-three: cacao, powder, crew. Cacao is picked; the price of
// each choice is printed plainly, with what the ship becomes if you take it.
const P = window.P;

P.cards = function (c) {
  const cards = [
    { x: 140, name: 'CACAO', sub: '+12 crates', price: '−180g', pick: true,
      lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'], key: 'Press 1 · ENTER to buy' },
    { x: 500, name: 'POWDER', sub: '+8 kegs', price: '−140g', pick: false,
      lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'], key: 'Press 2 · ENTER to buy' },
    { x: 860, name: 'CREW', sub: '+6 hands', price: '−200g', pick: false,
      lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'], key: 'Press 3 · ENTER to buy' },
  ];
  for (const cd of cards) {
    const y = 195, w = 280, h = 360;
    P.rr(c, cd.x, y, w, h, 10);
    c.fillStyle = P.C.parch; c.fill();
    c.lineWidth = 3; c.strokeStyle = P.C.goldDeep; c.stroke();
    P.txt(c, cd.name, cd.x + w / 2, y + 52, 'bold 30px ' + P.F.disp, P.C.ink, 'center');
    P.txt(c, cd.sub, cd.x + w / 2, y + 82, 'italic 16px ' + P.F.disp, P.C.crimson, 'center');
    P.txt(c, cd.price, cd.x + w / 2, y + 152, 'bold 46px ' + P.F.disp, P.C.ink, 'center');
    c.strokeStyle = P.C.goldDeep; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(cd.x + 40, y + 185); c.lineTo(cd.x + w - 40, y + 185); c.stroke();
    cd.lines.forEach((ln, i) => P.txt(c, ln, cd.x + w / 2, y + 228 + i * 32, 'bold 15px ' + P.F.label, P.C.ink, 'center'));
    P.txt(c, cd.key, cd.x + w / 2, y + 330, 'italic 14px ' + P.F.disp, P.C.ink, 'center');
    if (cd.pick) {
      P.pill(c, cd.x + w / 2 - 52, y - 16, 104, 28, P.C.gold, P.C.goldDeep,
        '✓ PICKED', 'bold 14px ' + P.F.label, P.C.ink);
    }
  }
};
