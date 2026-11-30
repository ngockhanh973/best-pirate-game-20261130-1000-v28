// The enemy sloop: two crimson sails split by one mast, dark red to port and bright red
// to starboard. Rotated by exactly the heel passed in — the same heel as our ship —
// so it heels with the sea instead of looking ready to capsize.
const P = window.P;

P.sloop = function (c, cx, cy, heel, sc) {
  sc = sc || 1;
  c.save();
  c.translate(cx, cy); c.rotate((heel * Math.PI) / 180); c.scale(sc, sc);
  // Hull, bow to the right.
  c.fillStyle = P.C.hullDark;
  c.beginPath();
  c.moveTo(-65, 0); c.lineTo(65, 0); c.lineTo(56, 18); c.lineTo(-56, 18);
  c.closePath(); c.fill();
  c.strokeStyle = P.C.gold; c.lineWidth = 2;
  c.beginPath(); c.moveTo(-62, 1); c.lineTo(62, 1); c.stroke();
  // Two sails, one mast between them.
  c.fillStyle = P.C.crimson;
  c.beginPath(); c.moveTo(0, -95); c.lineTo(-62, -8); c.lineTo(0, -8); c.closePath(); c.fill();
  c.fillStyle = P.C.crimsonBright;
  c.beginPath(); c.moveTo(0, -95); c.lineTo(62, -8); c.lineTo(0, -8); c.closePath(); c.fill();
  c.strokeStyle = P.C.hullDark; c.lineWidth = 4;
  c.beginPath(); c.moveTo(0, -95); c.lineTo(0, 0); c.stroke();
  c.restore();
};
