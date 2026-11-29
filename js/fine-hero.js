// Fine people: the hero and the villagers are put together from many small
// world-pixel bitmaps (every dress, crown and hairstyle in js/heroes/*.js),
// so rather than drawing each again, the finished picture is doubled with
// a pixel-art scaler (Scale2x: diagonal steps become smooth, rounded
// slopes, nothing is blurred) and the face is drawn again at full density:
// eyes with lashes and a shine, a small smile, soft cheeks.

// Reads an ordinary (1x) canvas into a list of colours ('#rrggbbaa' or null).
function fineCells(cv) {
  const w = cv.width;
  const h = cv.height;
  const d = cv.getContext('2d').getImageData(0, 0, w, h).data;
  const out = new Array(w * h).fill(null);
  const hex = v => v.toString(16).padStart(2, '0');
  for (let k = 0; k < w * h; k++) {
    if (d[k * 4 + 3] < 8) continue;
    out[k] = `#${hex(d[k * 4])}${hex(d[k * 4 + 1])}${hex(d[k * 4 + 2])}${d[k * 4 + 3] === 255 ? '' : hex(d[k * 4 + 3])}`;
  }
  return out;
}

// Scale2x (EPX) of w x h cells into a Grid twice the size.
function scale2x(cells, w, h) {
  const g = new Grid(w * 2, h * 2);
  const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? null : cells[y * w + x]);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const P = at(x, y);
      const A = at(x, y - 1);
      const B = at(x + 1, y);
      const C = at(x - 1, y);
      const D = at(x, y + 1);
      let e0 = P; let e1 = P; let e2 = P; let e3 = P;
      if (C === A && C !== D && A !== B) e0 = A;
      if (A === B && A !== C && B !== D) e1 = B;
      if (D === C && D !== B && C !== A) e2 = C;
      if (B === D && B !== A && D !== C) e3 = D;
      // Only round off the outside of a shape, never eat into one with
      // the background (a 1-pixel feature keeps its body).
      g.c[(2 * y) * g.w + 2 * x] = e0;
      g.c[(2 * y) * g.w + 2 * x + 1] = e1;
      g.c[(2 * y + 1) * g.w + 2 * x] = e2;
      g.c[(2 * y + 1) * g.w + 2 * x + 1] = e3;
    }
  }
  return g;
}

// Doubling makes every outline two cells thick: thin them to one, the
// fill on the inner side taking the cell (`ink` the outline colours).
function thinInk(g, ink) {
  const old = g.c.slice();
  const at = (x, y) => (x < 0 || y < 0 || x >= g.w || y >= g.h ? null : old[y * g.w + x]);
  const isInk = c => !!c && ink.has(c);
  for (let y = 0; y < g.h; y++) {
    for (let x = 0; x < g.w; x++) {
      if (!isInk(at(x, y))) continue;
      for (const [dx, dy] of [[1, 0], [0, 1]]) {
        const a = at(x - dx, y - dy);
        const b = at(x + dx, y + dy);
        // The second cell of a pair gives way to what follows it; the
        // first only on the right or bottom edge of a shape.
        if (isInk(a) && b && !isInk(b)) { g.c[y * g.w + x] = b; break; }
        if (isInk(b) && a && !isInk(a) && !at(x + 2 * dx, y + 2 * dy)) { g.c[y * g.w + x] = a; break; }
      }
    }
  }
}

// The face, drawn again: `face` the palette's colours { s skin, k eyes,
// m mouth, p cheeks }; `rows` the rows of the picture the face may be in.
function fineFace(g, cells, w, face, [r0, r1]) {
  const norm = c => (c || '').toLowerCase();
  const S = norm(face.s);
  const K = norm(face.k);
  const Pk = norm(face.p);
  const at = (x, y) => norm(cells[y * w + x]);
  const lash = mix(face.k, '#000000', 0.25);
  const iris = mix(face.k, '#7a4a9a', 0.45);
  const shine = '#ffffff';
  // Eyes: a column of two eye pixels with skin on both sides.
  const eyes = [];
  for (let y = r0; y < r1; y++) {
    for (let x = 1; x < w - 1; x++) {
      if (at(x, y) === K && at(x, y + 1) === K && at(x, y - 1) !== K && at(x - 1, y) === S && at(x + 1, y) === S) eyes.push([x, y]);
    }
  }
  if (eyes.length === 2) {
    const mid = (eyes[0][0] + eyes[1][0]) / 2;
    for (const [x, y] of eyes) {
      const out = x < mid ? -1 : 1; // which way is outward
      const X = 2 * x;
      const Y = 2 * y;
      // 2 cells wide and 4 tall: a shine at the top left, the iris
      // lighter at the bottom.
      g.px(X, Y, K); g.px(X + 1, Y, K);
      g.px(X, Y + 1, shine); g.px(X + 1, Y + 1, K);
      g.px(X, Y + 2, K); g.px(X + 1, Y + 2, K);
      g.px(X, Y + 3, iris); g.px(X + 1, Y + 3, iris);
    }
  }
  for (let y = r0; y < r1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const c = at(x, y);
      // Cheeks: a soft oval, lighter at its edge.
      if (c === Pk && at(x, y - 1) !== K) {
        const soft = mix(face.p, face.s, 0.5);
        g.px(2 * x, 2 * y, soft); g.px(2 * x + 1, 2 * y, soft);
        g.px(2 * x, 2 * y + 1, face.p); g.px(2 * x + 1, 2 * y + 1, face.p);
      }
    }
  }
}

// Strands in the hair: thin darker lines running down it, so it reads as
// hair rather than a flat cap.
function fineHair(g, hair) {
  const h = hair.toLowerCase();
  const dark = shade(hair, -26);
  const old = g.c.slice();
  const at = (x, y) => (x < 0 || y < 0 || x >= g.w || y >= g.h ? null : (old[y * g.w + x] || '').toLowerCase());
  for (let y = 2; y < g.h; y++) {
    for (let x = 1; x < g.w - 1; x++) {
      if (at(x, y) !== h || at(x - 1, y) !== h || at(x + 1, y) !== h || at(x, y - 1) !== h) continue;
      if ((x + Math.floor(y / 5)) % 5 === 0) g.c[y * g.w + x] = dark;
    }
  }
}

// The fine version of a person drawn on an ordinary canvas `cv` (or `cv`
// itself when the art isn't dense).
function finePerson(cv, face, faceRows) {
  if (ART_D !== 2) return cv;
  const cells = fineCells(cv);
  const g = scale2x(cells, cv.width, cv.height);
  thinInk(g, new Set([face && face.o, '#3f2c48', '#4a2c4f', '#3a2a44'].filter(Boolean).map(c => c.toLowerCase())));
  if (face) fineFace(g, cells, cv.width, face, faceRows);
  if (face && face.h) fineHair(g, face.h);
  return g.sprite();
}

// A canvas of w x h world pixels for art drawn in whole world pixels: it
// stays one pixel to a world pixel (its alpha map, getImageData and so on
// read it as drawn), but wherever it is drawn its doubled copy is used
// (js/density.js): Scale2x, with its outline thinned to one cell.
function pixelCanvas(w, h) {
  const cv = makeCanvas(w, h, 1);
  cv._pix = true;
  return cv;
}

// The darkest colour that most often borders the empty space: the outline.
function inkOf(cells, w, h) {
  const count = new Map();
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = cells[y * w + x];
      if (!c) continue;
      const edge = x === 0 || y === 0 || x === w - 1 || y === h - 1 || !cells[y * w + x - 1] || !cells[y * w + x + 1] || !cells[(y - 1) * w + x] || !cells[(y + 1) * w + x];
      if (edge) count.set(c, (count.get(c) || 0) + 1);
    }
  }
  let best = null;
  let most = 0;
  for (const [c, n] of count) {
    const [r, g, b, a] = fineRGB(c);
    if (a < 250 || r * 0.3 + g * 0.59 + b * 0.11 > 95) continue;
    if (n > most) { most = n; best = c; }
  }
  return best;
}

// The doubled copy of a pixelCanvas.
function finePixels(cv) {
  const cells = fineCells(cv);
  const g = scale2x(cells, cv.width, cv.height);
  const ink = inkOf(cells, cv.width, cv.height);
  if (ink) thinInk(g, new Set([ink]));
  return g.sprite();
}
