// Six crates overboard: the dump that levels the guns. Crates sit in a loose ellipse
// on the water, each one crossed like a nailed lid.
const P = window.P;

P.crates = function (c) {
  const cy = 618;
  c.save();
  c.strokeStyle = 'rgba(232,220,192,0.55)'; c.lineWidth = 2;
  c.beginPath(); c.ellipse(360, cy, 160, 26, 0, 0, Math.PI * 2); c.stroke();
  c.restore();
  for (let i = 0; i < 6; i++) {
    const x = 200 + i * 52, y = cy - 14;
    c.fillStyle = '#7A4A22'; c.fillRect(x, y, 34, 28);
    c.lineWidth = 2; c.strokeStyle = '#3E2410'; c.strokeRect(x, y, 34, 28);
    c.beginPath();
    c.moveTo(x + 4, y + 4); c.lineTo(x + 30, y + 24);
    c.moveTo(x + 30, y + 4); c.lineTo(x + 4, y + 24);
    c.stroke();
  }
  P.txt(c, '— 6 CRATES OVERBOARD', 140, cy + 62, 'italic 17px ' + P.F.disp, '#FFFFFF');
};
