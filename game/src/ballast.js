// The ballast pill: text, then a fill bar a clear 18 px after the text ends, then the
// percentage. The bar is the ballast itself — gold fill over white, never the reverse.
const P = window.P;

P.ballast = function (c, x, y, w, snap) {
  const h = 34;
  P.rr(c, x, y, w, h, h / 2);
  c.fillStyle = P.C.parch; c.fill();
  c.lineWidth = 2; c.strokeStyle = P.C.goldDeep; c.stroke();
  const label = `BALLAST ${snap.ballast}t / 120t · HEEL ${snap.heel}°`;
  const font = 'bold 15px ' + P.F.label;
  P.txt(c, label, x + 16, y + h / 2 + 1, font, P.C.ink, 'left', 'middle');
  const textEnd = x + 16 + P.w(c, label, font);
  const barX = textEnd + 18, barW = 110, barY = y + 10;
  c.fillStyle = '#FFFFFF'; c.fillRect(barX, barY, barW, 14);
  c.fillStyle = P.C.gold; c.fillRect(barX, barY, barW * snap.pct / 100, 14);
  c.lineWidth = 1.5; c.strokeStyle = P.C.ink; c.strokeRect(barX, barY, barW, 14);
  P.txt(c, snap.pct + '%', x + w - 16, y + h / 2 + 1, font, P.C.ink, 'right', 'middle');
  return { x, y, w, h, textEnd, barX };
};
