// Our ship: three big cream sails, no jib. The whole ship is drawn upright in local
// coordinates and rotated by the heel, so sail edges and deck lean exactly with the heel.
const P = window.P;

P.ship = function (c, cx, cy, heel, sc) {
  sc = sc || 1;
  c.save();
  c.translate(cx, cy); c.rotate((heel * Math.PI) / 180); c.scale(sc, sc);
  // Hull, bow to the right.
  c.fillStyle = P.C.hull;
  c.beginPath();
  c.moveTo(-210, 0); c.lineTo(210, 0); c.lineTo(198, 30); c.lineTo(168, 38);
  c.lineTo(-172, 38); c.lineTo(-210, 12); c.closePath(); c.fill();
  c.lineWidth = 3; c.strokeStyle = P.C.hullDark; c.stroke();
  // Deck line and portholes.
  c.strokeStyle = P.C.gold; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-206, 2); c.lineTo(206, 2); c.stroke();
  c.fillStyle = P.C.gold;
  for (const x of [-160, -95, -30, 35, 100, 165]) {
    c.beginPath(); c.arc(x, 22, 6, 0, Math.PI * 2); c.fill();
  }
  // Three sails: plain rectangles, vertical edges in local space, so after the heel
  // rotation each sail edge leans exactly heel degrees from vertical.
  const sails = [[-178, -150, 76], [-38, -175, 76], [102, -140, 76]];
  for (const [x, top, w] of sails) {
    c.fillStyle = P.C.cream; c.fillRect(x, top, w, -top - 4);
    c.fillStyle = P.C.sailShade; c.fillRect(x + w * 0.62, top, w * 0.38, -top - 4);
    c.lineWidth = 2; c.strokeStyle = '#8A7A52'; c.strokeRect(x, top, w, -top - 4);
    c.strokeStyle = P.C.hullDark; c.lineWidth = 4;
    c.beginPath(); c.moveTo(x + w / 2, top - 6); c.lineTo(x + w / 2, 0); c.stroke();
  }
  // Red pennant on the middle mast.
  c.fillStyle = P.C.crimson;
  c.beginPath(); c.moveTo(0, -181); c.lineTo(28, -172); c.lineTo(0, -163); c.closePath(); c.fill();
  c.restore();
};
