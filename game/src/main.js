// Boot: wire the canvas, read ?shot= and ?probe=, draw the first frame.
import './tokens.js';
import './state.js';
import './labels.js';
import './sea.js';
import './sun.js';
import './wake.js';
import './ship.js';
import './sloop.js';
import './compass.js';
import './chart.js';
import './rings.js';
import './arcs.js';
import './pills.js';
import './ballast.js';
import './hud.js';
import './cards.js';
import './crates.js';
import './tally.js';
import './footer.js';
import './shot1.js';
import './shot2.js';
import './shot3.js';
import './shot4.js';
import './input.js';
import './render.js';

const P = window.P;
const q = new URLSearchParams(location.search);
const shot = Number(q.get('shot') || '1');
if (shot >= 1 && shot <= 4) P.S.shot = shot;
// Stills show the voyage mid-telling: the miss fired, the dump done, the gold arc in.
if (P.S.shot === 1) P.S.fired = true;
if (P.S.shot === 3) { P.S.dumped = true; P.S.fired = true; }
P.bindKeys();
P.draw();
const probe = q.get('probe');
if (probe) P.probe(probe);
window.__ready = true;
