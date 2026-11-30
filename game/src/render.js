// Render: one canvas, one draw per state. ?shot=1..4 picks the shot for a render;
// screenshot mode shows the fired/dumped arcs so the stills tell the whole voyage.
const P = window.P;

P.draw = function () {
  const cv = document.getElementById('game');
  const c = cv.getContext('2d');
  c.clearRect(0, 0, P.W, P.H);
  const shots = { 1: P.shot1, 2: P.shot2, 3: P.shot3, 4: P.shot4 };
  (shots[P.S.shot] || P.shot1)(c);
  const st = document.getElementById('status');
  if (st) st.textContent = `Shot ${P.S.shot} of 4. Gold ${P.S.gold}. Heel ${P.S.heel} degrees.`;
};
