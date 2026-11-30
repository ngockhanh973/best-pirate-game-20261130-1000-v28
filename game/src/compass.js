// The compass: dark face, gold ring, needle on the wind. N sits on its own line above
// the face — a full line below the CRIMSON SLOOP label, never on the same line as it.
const P = window.P;

// Wind direction to canvas angle: 0 deg is east, -90 north, -135 north-west.
P.windAngle = function (dir) {
  return { N: -90, NW: -135, W: 180, SW: 135, S: 90 }[dir] ?? -135;
};

P.compass = function (c, dir) {
  const g = P.COMPASS;
  c.save();
  c.fillStyle = '#241A12';
  c.beginPath(); c.arc(g.x, g.y, g.r, 0, Math.PI * 2); c.fill();
  c.lineWidth = 3; c.strokeStyle = P.C.gold; c.stroke();
  c.beginPath(); c.arc(g.x, g.y, g.r - 8, 0, Math.PI * 2);
  c.lineWidth = 1; c.strokeStyle = 'rgba(217,164,65,0.6)'; c.stroke();
  // Tick marks.
  c.strokeStyle = P.C.line; c.lineWidth = 2;
  for (let a = 0; a < 360; a += 30) {
    const r0 = g.r - 8, r1 = g.r - (a % 90 === 0 ? 18 : 13);
    const t = (a * Math.PI) / 180;
    c.beginPath();
    c.moveTo(g.x + Math.cos(t) * r0, g.y + Math.sin(t) * r0);
    c.lineTo(g.x + Math.cos(t) * r1, g.y + Math.sin(t) * r1);
    c.stroke();
  }
  // Needle: cream north half, gold south half.
  const a = (P.windAngle(dir) * Math.PI) / 180;
  const nx = Math.cos(a), ny = Math.sin(a);
  c.fillStyle = P.C.cream;
  c.beginPath();
  c.moveTo(g.x + nx * 40, g.y + ny * 40);
  c.lineTo(g.x - ny * 8, g.y + nx * 8); c.lineTo(g.x + ny * 8, g.y - nx * 8);
  c.closePath(); c.fill();
  c.fillStyle = P.C.gold;
  c.beginPath();
  c.moveTo(g.x - nx * 40, g.y - ny * 40);
  c.lineTo(g.x - ny * 8, g.y + nx * 8); c.lineTo(g.x + ny * 8, g.y - nx * 8);
  c.closePath(); c.fill();
  c.fillStyle = P.C.gold;
  c.beginPath(); c.arc(g.x, g.y, 5, 0, Math.PI * 2); c.fill();
  c.restore();
  // Cardinal letters outside the ring. N's centre sits 68 px below the label line.
  const f = 'bold 17px ' + P.F.label;
  P.txt(c, 'N', g.x, g.y - g.r - 12, f, '#FFFFFF', 'center', 'middle');
  P.txt(c, 'E', g.x + g.r + 14, g.y, f, '#FFFFFF', 'center', 'middle');
  P.txt(c, 'W', g.x - g.r - 14, g.y, f, '#FFFFFF', 'center', 'middle');
  P.txt(c, 'S', g.x, g.y + g.r + 12, f, '#FFFFFF', 'center', 'middle');
};
