// Copperdusk — the copper-hour pirate game. Identity + tokens, decided before any drawing.
// A dusk sea at the hour the copper sun drops: plum sky, burnt-orange horizon, deep teal water,
// parchment charts, crimson enemy sails. One bold place only: the copper sun band.
window.P = window.P || {};
const P = window.P;

P.ID = 'COPPERDUSK';
P.SHIP = 'COPPER MERIDIAN';
P.W = 1280;
P.H = 800;

P.C = {
  sea: '#0C2B36', seaDeep: '#071E26', skyTop: '#2E1B33', skyMid: '#7A3B2E',
  skyLow: '#C96A2B', parch: '#F3E6C4', parchDim: '#E4D3A8', gold: '#D9A441',
  goldDeep: '#9A6E1F', crimson: '#A93226', crimsonBright: '#D95D43',
  teal: '#2E7D6B', ink: '#241A12', red: '#C0392B', cream: '#F6EBCB',
  sailShade: '#E0D3AC', hull: '#5A3418', hullDark: '#3E2410', chart: '#0A2530',
  line: '#E8DCC0', mist: '#B9C9C4',
};
P.F = { disp: "Georgia, 'Times New Roman', serif", label: "Verdana, Geneva, sans-serif" };

// Fixed stage geometry every shot shares, so the four shots read as one game.
P.RINGS = { x: 695, y: 355, r: [55, 110, 165] };
P.COMPASS = { x: 1055, y: 418, r: 56 };
P.SLOOP = { x: 990, y: 255 };
P.SUN = { x: 555, y: 48, r: 36, halo: 46 };
P.CHART = { x: 800, y: 505, w: 456, h: 215 };
// Route fractions inside a chart box: copperlaw -> marrow -> gullrest -> saltpire,
// with a lower branch copperlaw -> wreckbell -> blacktide. All six ports sit on the route.
P.ROUTE = {
  copperlaw: [0.11, 0.84], marrow: [0.24, 0.60], gullrest: [0.42, 0.36],
  saltpire: [0.88, 0.36], wreckbell: [0.58, 0.84], blacktide: [0.88, 0.84],
};
P.PORTS = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE', 'WRECKBELL', 'BLACKTIDE'];
