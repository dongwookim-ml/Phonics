// The Christmas things that stand about the towns (js/christmas.js), drawn
// again as fine pixel art (js/fine.js): the same size and place as the old
// bitmaps, with twice the detail (four times for the big ones in front of
// the houses). hwSprite (js/halloween.js) asks FINE_PROPS for a painter by
// the old bitmap; each painter fills a w x h box of cells.

const FX_INK = '#2a1a36';

// Light from the top left over a round shape: lighter toward (cx - r/2,
// cy - r/2), darker toward the bottom right; `base` the middle colour.
function fxRound(base, cx, cy, r, k = 34) {
  return (x, y) => {
    const d = ((x + 0.5 - cx) + (y + 0.5 - cy) * 0.9) / r;
    const t = Math.max(-1, Math.min(1, d));
    return shade(base, Math.round(-t * k));
  };
}

function fxPenguin(g, x0, y0, W, H) {
  const u = W / 18;
  const cx = x0 + W / 2;
  const navy = '#2c3552';
  // Flippers, then body and head.
  g.poly([[cx - 6.5 * u, y0 + 9 * u], [cx - 9 * u, y0 + 15.5 * u], [cx - 7.5 * u, y0 + 16 * u], [cx - 5 * u, y0 + 12 * u]], shade(navy, -12));
  g.poly([[cx + 6.5 * u, y0 + 9 * u], [cx + 9 * u, y0 + 15.5 * u], [cx + 7.5 * u, y0 + 16 * u], [cx + 5 * u, y0 + 12 * u]], shade(navy, -12));
  g.disc(cx, y0 + 13 * u, 6.8 * u, 7.8 * u, fxRound(navy, cx, y0 + 13 * u, 8 * u, 26));
  g.disc(cx, y0 + 6 * u, 5.6 * u, 5.4 * u, fxRound(navy, cx, y0 + 6 * u, 6 * u, 26));
  // White face (a heart shape: two cheeks) and belly.
  const white = (x, y) => (x + y * 0.6 > cx + 7 * u ? '#d2dcec' : '#f6f8fc');
  g.disc(cx - 1.9 * u, y0 + 6.8 * u, 2.6 * u, 3 * u, white);
  g.disc(cx + 1.9 * u, y0 + 6.8 * u, 2.6 * u, 3 * u, white);
  g.disc(cx, y0 + 14.2 * u, 4.8 * u, 6.2 * u, white);
  // Eyes with a glint, pink cheeks, an orange beak.
  for (const s of [-1, 1]) {
    const ex = cx + s * 2 * u;
    g.rect(Math.round(ex - 0.8 * u), Math.round(y0 + 5.6 * u), Math.max(1, Math.round(1.4 * u)), Math.max(2, Math.round(2 * u)), '#1c1828');
    g.px(Math.round(ex - 0.8 * u), Math.round(y0 + 5.6 * u), '#ffffff');
    g.disc(cx + s * 3.4 * u, y0 + 8.4 * u, 0.9 * u, 0.6 * u, '#ff9ab0');
  }
  g.poly([[cx - 1.4 * u, y0 + 8 * u], [cx + 1.4 * u, y0 + 8 * u], [cx, y0 + 9.8 * u]], '#ff9a2a');
  g.px(cx - 1, y0 + 8 * u, '#ffd080');
  // A red striped scarf with its end hanging down.
  g.rect(cx - 5.4 * u, y0 + 10 * u, 10.8 * u, 1.8 * u, (x) => (Math.floor((x - cx) / Math.max(1, u * 1.5)) % 2 ? '#e8384a' : '#ffffff'));
  g.rect(cx + 2 * u, y0 + 11.6 * u, 2 * u, 4 * u, (x, y) => (Math.floor((y - y0) / Math.max(1, u * 1.3)) % 2 ? '#e8384a' : '#ffffff'));
  // Feet.
  g.disc(cx - 2.8 * u, y0 + H - 1.4 * u, 2.4 * u, 1.3 * u, '#ff9a2a');
  g.disc(cx + 2.8 * u, y0 + H - 1.4 * u, 2.4 * u, 1.3 * u, '#ff9a2a');
}

function fxGinger(g, x0, y0, W, H) {
  const u = W / 24;
  const cx = x0 + W / 2;
  const dough = '#c97a38';
  const body = fxRound(dough, cx, y0 + H * 0.45, 13 * u, 30);
  // Legs, arms, body, head.
  g.line(cx - 3.5 * u, y0 + 16 * u, cx - 6 * u, y0 + 23.2 * u, body, 5.2 * u);
  g.line(cx + 3.5 * u, y0 + 16 * u, cx + 6 * u, y0 + 23.2 * u, body, 5.2 * u);
  g.line(cx - 4 * u, y0 + 11.5 * u, cx - 10 * u, y0 + 9.5 * u, body, 4.8 * u);
  g.line(cx + 4 * u, y0 + 11.5 * u, cx + 10 * u, y0 + 9.5 * u, body, 4.8 * u);
  g.disc(cx, y0 + 14 * u, 5.6 * u, 6 * u, body);
  g.disc(cx, y0 + 5.6 * u, 5.4 * u, 5.2 * u, body);
  g.bevel(18, -18);
  // White icing squiggles on the hands and feet.
  const icing = '#fff8ee';
  for (const s of [-1, 1]) {
    for (let k = 0; k < 3; k++) g.px(cx + s * (8.6 * u + k * u * 0.6), y0 + 8.4 * u + (k % 2) * u, icing);
    for (let k = 0; k < 3; k++) g.px(cx + s * (4.4 * u + k * u * 0.7), y0 + 21.6 * u + (k % 2) * u, icing);
  }
  // Eyes, cheeks and an icing smile.
  for (const s of [-1, 1]) {
    g.disc(cx + s * 2 * u, y0 + 4.6 * u, 0.9 * u, 1.1 * u, '#2a1420');
    g.px(cx + s * 2 * u - 0.6 * u, y0 + 4 * u, '#ffffff');
    g.disc(cx + s * 3.4 * u, y0 + 7 * u, 0.9 * u, 0.6 * u, '#ff8a98');
  }
  for (let k = -2; k <= 2; k++) g.px(cx + k * u * 0.8, y0 + 7.6 * u + (Math.abs(k) < 2 ? 0.8 * u : 0), icing);
  // Gumdrop buttons and a little bow tie.
  g.poly([[cx - 2.4 * u, y0 + 10.2 * u], [cx, y0 + 11.2 * u], [cx - 2.4 * u, y0 + 12.2 * u]], '#3fb05a');
  g.poly([[cx + 2.4 * u, y0 + 10.2 * u], [cx, y0 + 11.2 * u], [cx + 2.4 * u, y0 + 12.2 * u]], '#3fb05a');
  g.disc(cx, y0 + 11.2 * u, 0.8 * u, 0.8 * u, '#e8384a');
  g.disc(cx, y0 + 14.6 * u, 1.1 * u, 1.1 * u, '#ff4a5a');
  g.disc(cx, y0 + 17.6 * u, 1.1 * u, 1.1 * u, '#ffd34d');
  for (const [bx, by] of [[cx - 0.4 * u, y0 + 14.2 * u], [cx - 0.4 * u, y0 + 17.2 * u]]) g.px(bx, by, '#ffffff');
}

function fxSnowman(g, x0, y0, W, H) {
  const u = W / 11;
  const cx = x0 + W / 2;
  const snow = (cx0, cy0, r) => (x, y) => {
    const d = ((x + 0.5 - cx0) * 0.8 + (y + 0.5 - cy0)) / r;
    return d > 0.45 ? '#c8d6ec' : d > -0.1 ? '#eef3fb' : '#ffffff';
  };
  g.disc(cx, y0 + 11.6 * u, 5.4 * u, 3.6 * u, snow(cx, y0 + 11.6 * u, 4 * u));
  g.disc(cx, y0 + 6 * u, 3.4 * u, 3 * u, snow(cx, y0 + 6 * u, 3 * u));
  // Top hat with a holly band.
  g.rect(cx - 3.4 * u, y0 + 3 * u, 6.8 * u, 0.9 * u + 0.5, '#2a2438');
  g.rect(cx - 2.2 * u, y0, 4.4 * u, 3.2 * u, (x) => (x < cx - u ? '#4a4060' : '#2e2a3a'));
  g.rect(cx - 2.2 * u, y0 + 2 * u, 4.4 * u, 0.8 * u + 0.5, '#e8384a');
  g.px(cx + 1.2 * u, y0 + 1.6 * u, '#3fb05a');
  // Coal eyes, carrot nose, smile, buttons.
  g.px(cx - 1.2 * u, y0 + 5.2 * u, '#1c1828'); g.px(cx + 1.2 * u, y0 + 5.2 * u, '#1c1828');
  g.poly([[cx, y0 + 6 * u], [cx + 2.6 * u, y0 + 6.5 * u], [cx, y0 + 7 * u]], '#ff8a2a');
  for (let k = -1; k <= 1; k++) g.px(cx + k * u * 0.9, y0 + 7.8 * u + (k ? 0 : 0.5), '#3a3448');
  for (const k of [0, 1, 2]) g.px(cx, y0 + (10.2 + k * 1.6) * u, '#3a3448');
  // Red scarf with a tail, twig arms.
  g.rect(cx - 3 * u, y0 + 8.4 * u, 6 * u, 1.1 * u + 0.5, (x) => (Math.floor(x / 2) % 2 ? '#e8384a' : '#c02a3a'));
  g.rect(cx + 1.4 * u, y0 + 9 * u, 1.2 * u + 0.5, 2.6 * u, '#c02a3a');
  g.line(cx - 4.4 * u, y0 + 10 * u, cx - 5.6 * u, y0 + 7.6 * u, '#7a4a22');
  g.line(cx + 4.4 * u, y0 + 10 * u, cx + 5.6 * u, y0 + 7.6 * u, '#7a4a22');
}

// A conical branch tier with an elliptical skirt. The front bows down
// toward the viewer, with a dark underside and light across its round face.
function fxFirTier(g, cx, tip, base, radius, skirt, unit, snow = false) {
  const shades = ['#25563f', '#326d4c', '#42855a', '#559b68', '#71ad79'];
  for (let x = Math.floor(cx - radius); x <= Math.ceil(cx + radius); x++) {
    const nx = (x + 0.5 - cx) / radius;
    if (Math.abs(nx) > 1) continue;
    const curve = Math.sqrt(1 - nx * nx);
    const top = tip + (base - tip) * Math.abs(nx);
    const bottom = base + skirt * curve;
    for (let y = Math.ceil(top); y < bottom; y++) {
      const width = Math.max(unit, radius * Math.min(1, (y - tip) / (base - tip)));
      const side = Math.max(-1, Math.min(1, (x + 0.5 - cx) / width));
      const light = Math.sqrt(Math.max(0, 1 - side * side)) * 2 - side * 1.6;
      let col = shades[Math.max(0, Math.min(4, Math.round(light + 1)))];
      if (y > bottom - unit * 0.65) col = '#234f3c';
      else if (snow && y > bottom - unit * 1.15) col = nx < 0.3 ? '#f3f4e7' : '#c6d8dc';
      else if (Math.floor((y - tip) / unit + nx * 2) % 4 === 0) col = shade(col, -8);
      g.px(x, y, col);
    }
  }
}

function fxTree(g, x0, y0, W, H) {
  const u = W / 13;
  const cx = x0 + W / 2;
  // A round pot, its lip and the trunk under the lowest branches.
  g.disc(cx, y0 + 16.1 * u, 2 * u, 0.6 * u, '#98664c');
  g.rect(cx - 2 * u, y0 + 14.8 * u, 4 * u, 1.3 * u,
    (x) => x < cx - 0.5 * u ? '#c29169' : x < cx + u ? '#b07d58' : '#875b43');
  g.disc(cx, y0 + 14.8 * u, 2.2 * u, 0.65 * u, '#d9b082');
  g.disc(cx, y0 + 14.8 * u, 1.7 * u, 0.4 * u, '#65513b');
  g.rect(cx - 0.6 * u, y0 + 12.8 * u, 1.2 * u, 2.1 * u, '#a77d4e');
  // Back-to-front tiers: a smaller tier overlaps the rounded one below.
  for (const [top, bot, half, rim] of [[7.5, 12.6, 6.2, 1.3], [5, 9.5, 4.7, 1.05], [3.1, 6.7, 3.1, 0.8]]) {
    fxFirTier(g, cx, y0 + top * u, y0 + bot * u, half * u, rim * u, u);
    // A curved gold thread wraps around the front, rather than crossing
    // the tree as a straight stripe.
    const rx = half * u * 0.69;
    let last;
    for (let dx = -rx; dx <= rx; dx++) {
      const yy = y0 + (bot - 1) * u + Math.sqrt(Math.max(0, 1 - (dx / rx) ** 2)) * rim * u * 0.7;
      if (last) g.line(last[0], last[1], cx + dx, yy, dx < 0 ? '#dfc682' : '#bb9b5f');
      last = [cx + dx, yy];
    }
  }
  // Baubles and a garland.
  const balls = [[-1.2, 6.6, '#ff4a5a'], [1.6, 8.6, '#ffd34d'], [-2.4, 10.4, '#5aa6f0'], [2.6, 11.8, '#ff4a5a'], [-0.2, 12.2, '#ff9ab8'], [0.4, 9.6, '#5aa6f0']];
  for (const [bx, by, col] of balls) {
    g.disc(cx + bx * u + 0.2 * u, y0 + by * u + 0.2 * u, 0.75 * u, 0.75 * u, '#234f3c');
    g.disc(cx + bx * u, y0 + by * u, 0.65 * u, 0.65 * u, fxRound(col, cx + bx * u, y0 + by * u, u, 25));
    g.disc(cx + (bx - 0.2) * u, y0 + (by - 0.2) * u, 0.18 * u, 0.18 * u, '#fff7da');
  }
  // The star.
  const sy = y0 + 1.7 * u;
  g.poly([[cx, sy - 1.6 * u], [cx + 0.5 * u, sy - 0.4 * u], [cx + 1.7 * u, sy - 0.3 * u], [cx + 0.7 * u, sy + 0.5 * u], [cx + 1.1 * u, sy + 1.7 * u],
    [cx, sy + 1 * u], [cx - 1.1 * u, sy + 1.7 * u], [cx - 0.7 * u, sy + 0.5 * u], [cx - 1.7 * u, sy - 0.3 * u], [cx - 0.5 * u, sy - 0.4 * u]], '#ffd34d');
  g.poly([[cx, sy - 1.6 * u], [cx, sy], [cx - 1.7 * u, sy - 0.3 * u], [cx - 0.5 * u, sy - 0.4 * u]], '#fff0b0');
  g.poly([[cx, sy], [cx + 1.7 * u, sy - 0.3 * u], [cx + 0.7 * u, sy + 0.5 * u], [cx + 1.1 * u, sy + 1.7 * u]], '#c59643');
}

function fxGifts(g, x0, y0, W, H) {
  const u = W / 12;
  const box = (x, y, w, h, base, rib) => {
    g.rect(x, y, w, h, (px) => (px < x + w * 0.62 ? base : shade(base, -30)));
    g.rect(x, y, w, Math.max(1, u * 0.7), shade(base, 30));
    g.rect(x + w * 0.62 - u * 0.6, y, u * 1.2, h, rib);
    g.rect(x, y + h * 0.45, w, u * 1.1, rib);
  };
  box(x0 + 0.3 * u, y0 + 6.3 * u, 11.4 * u, 5.4 * u, '#ff4a5a', '#ffd34d');
  box(x0 + 2.3 * u, y0 + 2.3 * u, 7.4 * u, 4 * u, '#5aa6f0', '#ffffff');
  // The bow on top.
  const bx = x0 + 2.3 * u + 7.4 * u * 0.62;
  g.disc(bx - 1.3 * u, y0 + 1.3 * u, 1.3 * u, 1 * u, '#ff4a5a');
  g.disc(bx + 1.3 * u, y0 + 1.3 * u, 1.3 * u, 1 * u, '#ff4a5a');
  g.disc(bx, y0 + 1.6 * u, 0.7 * u, 0.7 * u, '#c02a3a');
}

function fxCane(g, x0, y0, W, H) {
  const u = W / 7;
  const stripe = (x, y) => (Math.floor((x + y) / Math.max(2, 1.6 * u)) % 2 ? '#ff3a4a' : '#ffffff');
  // The hook, then the straight part.
  for (let a = Math.PI; a <= Math.PI * 2.05; a += 0.08) {
    g.disc(x0 + 3.6 * u + Math.cos(a) * 2.2 * u, y0 + 2.6 * u + Math.sin(a) * 2.2 * u, 0.9 * u, 0.9 * u, stripe);
  }
  g.rect(x0 + 4.9 * u, y0 + 2.6 * u, 1.8 * u, 7 * u, stripe);
  g.disc(x0 + 3.6 * u, y0 + 10.2 * u, 3.6 * u, 1.3 * u, (x, y) => (x > x0 + 4.6 * u ? '#d4e2f2' : '#ffffff'));
}

function fxSled(g, x0, y0, W, H) {
  const u = W / 15;
  // Runners: gold, curling up at the front.
  g.rect(x0 + 1 * u, y0 + 5.2 * u, 12 * u, 0.9 * u + 0.5, '#e0a52a');
  for (let a = -Math.PI / 2; a <= Math.PI / 2; a += 0.15) g.disc(x0 + 13 * u + Math.cos(a) * 1.2 * u, y0 + 4 * u + Math.sin(a) * 1.6 * u, 0.5 * u, 0.5 * u, '#ffd34d');
  for (const x of [3, 7.5, 11]) g.rect(x0 + x * u, y0 + 3.6 * u, 0.8 * u + 0.5, 1.8 * u, '#e0a52a');
  // The red seat with a gold trim and a curl at the back.
  g.rect(x0 + 1 * u, y0 + 1 * u, 12 * u, 2.8 * u, (x, y) => (y < y0 + 1.8 * u ? '#ff6a76' : x > x0 + 10 * u ? '#c02a3a' : '#e8384a'));
  g.rect(x0 + 1 * u, y0 + 3.4 * u, 12 * u, 0.6 * u + 0.5, '#ffd34d');
  g.disc(x0 + 1.4 * u, y0 + 1.4 * u, 1.3 * u, 1.3 * u, '#e8384a');
  g.disc(x0 + 1.4 * u, y0 + 1.4 * u, 0.5 * u, 0.5 * u, '#ffd34d');
}

function fxReindeer(g, x0, y0, W, H, nose = true) {
  const u = W / 18;
  const fur = '#a8703f';
  const body = fxRound(fur, x0 + 10 * u, y0 + 10 * u, 8 * u, 26);
  // Legs (back ones darker), body, neck, head.
  for (const [x, dark] of [[7.8, true], [14.6, true], [6, false], [12.8, false]]) {
    g.rect(x0 + x * u, y0 + 11 * u, 1.4 * u, 4.2 * u, dark ? shade(fur, -30) : fur);
    g.rect(x0 + x * u, y0 + 15 * u, 1.4 * u, 1 * u, '#4a3020');
  }
  g.disc(x0 + 11 * u, y0 + 10.4 * u, 6.2 * u, 2.8 * u, body);
  g.disc(x0 + 15.4 * u, y0 + 9.4 * u, 1.2 * u, 1 * u, '#f4e6cc');
  g.poly([[x0 + 4 * u, y0 + 5 * u], [x0 + 7 * u, y0 + 5.6 * u], [x0 + 8.6 * u, y0 + 10 * u], [x0 + 5.4 * u, y0 + 10.4 * u]], body);
  g.disc(x0 + 4.4 * u, y0 + 6 * u, 2.6 * u, 2.2 * u, body);
  g.disc(x0 + 2.4 * u, y0 + 7.2 * u, 1.6 * u, 1.2 * u, shade(fur, 16));
  // Belly patch, ear, eye, red nose, antlers, a collar with a bell.
  g.disc(x0 + 10.6 * u, y0 + 12 * u, 4 * u, 1 * u, '#e8d0a8');
  g.poly([[x0 + 6 * u, y0 + 4.6 * u], [x0 + 8.2 * u, y0 + 3.8 * u], [x0 + 6.8 * u, y0 + 5.6 * u]], shade(fur, -20));
  g.px(x0 + 3.6 * u, y0 + 5.4 * u, '#1c1828');
  if (nose) {
    g.disc(x0 + 1 * u, y0 + 7.2 * u, 1.1 * u, 1.1 * u, '#ff3040');
    g.px(x0 + 0.6 * u, y0 + 6.8 * u, '#ffb0b0');
  } else g.disc(x0 + 1.3 * u, y0 + 7.2 * u, 0.6 * u, 0.5 * u, '#3a2430');
  const antler = '#e0c090';
  g.line(x0 + 4.6 * u, y0 + 4 * u, x0 + 3.4 * u, y0 + 0.4 * u, antler, Math.max(1, u));
  g.line(x0 + 3.8 * u, y0 + 1.8 * u, x0 + 2.2 * u, y0 + 1 * u, antler, Math.max(1, u));
  g.line(x0 + 5.6 * u, y0 + 4 * u, x0 + 7 * u, y0 + 0.8 * u, antler, Math.max(1, u));
  g.line(x0 + 6.6 * u, y0 + 2 * u, x0 + 8.2 * u, y0 + 1.6 * u, antler, Math.max(1, u));
  g.line(x0 + 5.6 * u, y0 + 8.4 * u, x0 + 7.8 * u, y0 + 9 * u, '#e8384a', Math.max(1, u));
  g.disc(x0 + 6.6 * u, y0 + 9.8 * u, 0.8 * u, 0.8 * u, '#ffd34d');
  // A short white tail.
  g.disc(x0 + 17.2 * u, y0 + 8.6 * u, 0.9 * u, 0.7 * u, '#f4e6cc');
}

// Old bitmap => painter (the old bitmaps still set the size and anchor).
const FINE_PROPS = new Map([
  [XM_PENGUIN, fxPenguin],
  [XM_GINGER, fxGinger],
  [XM_SNOWMAN, fxSnowman],
  [XM_TREE, fxTree],
  [XM_GIFTS, fxGifts],
  [XM_CANE, fxCane],
  [XM_REINDEER, fxReindeer],
]);

// The painter for an old bitmap: its own, or none (Rudolph without his
// nose is made in js/christmas-play.js, after this file).
function finePainter(rows) {
  if (FINE_PROPS.has(rows)) return FINE_PROPS.get(rows);
  if (typeof XM_RUDOLPH_BARE !== 'undefined' && rows === XM_RUDOLPH_BARE) return (g, x, y, w, h) => fxReindeer(g, x, y, w, h, false);
  return null;
}

// The fine version of an hwSprite (same canvas size and anchor): drawn
// again by its painter, else the old bitmap doubled (Scale2x, once for
// each doubling) with its outline thinned to one cell.
function fineProp(rows, pal, shadow, scale) {
  if (ART_D !== 2) return null;
  const paint = finePainter(rows);
  const w = Math.max(...rows.map(r => r.length)) * scale;
  const h = rows.length * scale;
  const D = ART_D;
  let g;
  if (paint) {
    g = new Grid((w + 4) * D, (h + 2 * scale) * D);
    paint(g, 2 * D, 0, w * D, h * D);
    g.outline(FX_INK);
  } else {
    const one = new Grid(w / scale, h / scale).bitmap(rows, pal, 0, 0);
    g = scale2x(one.c, one.w, one.h);
    for (let k = 2; k < scale * D; k *= 2) g = scale2x(g.c, g.w, g.h);
    if (pal.o) thinInk(g, new Set([pal.o.toLowerCase()]));
  }
  const cv = makeCanvas(w + 4, h + 2 * scale);
  const ctx = cv.getContext('2d');
  if (shadow) {
    ctx.fillStyle = 'rgba(40,30,70,0.22)';
    ctx.beginPath();
    ctx.ellipse(cv.width / 2, h, w / 2, 2 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.imageSmoothingEnabled = false;
  if (paint) ctx.drawImage(g.raw(), 0, 0, cv.width, cv.height);
  else ctx.drawImage(g.raw(), 2, 0, w, h);
  return { canvas: cv, ax: cv.width / 2, ay: h };
}
