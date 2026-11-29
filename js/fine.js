// Fine pixel art: a small raster painter for drawing sprites at the full
// density of the canvases (js/density.js), one cell per canvas pixel, so a
// sprite gets twice the detail of the old world-pixel art without any
// blurring. Shapes snap to whole cells (no anti-aliasing), and `outline`
// adds the dark selective outline that keeps small things readable.
//
//   const g = new Grid(36, 44);          // cells (canvas pixels)
//   g.disc(18, 26, 12, 15, '#2e2a3a');   // centre and radii in cells
//   g.outline();
//   g.sprite()                            // a dense canvas, 18 x 22 world px
//
// A colour may be a function (x, y) => colour (or null to skip a cell) for
// gradients, dithering and patterns.

const FINE_RGB = new Map();
function fineRGB(hex) {
  let v = FINE_RGB.get(hex);
  if (v === undefined) {
    const n = parseInt(hex.slice(1, 7), 16);
    const a = hex.length > 7 ? parseInt(hex.slice(7, 9), 16) : 255;
    v = [(n >> 16) & 255, (n >> 8) & 255, n & 255, a];
    FINE_RGB.set(hex, v);
  }
  return v;
}

class Grid {
  constructor(w, h) {
    this.w = Math.round(w);
    this.h = Math.round(h);
    this.c = new Array(this.w * this.h).fill(null);
  }

  get(x, y) {
    x = Math.floor(x); y = Math.floor(y);
    return x < 0 || y < 0 || x >= this.w || y >= this.h ? null : this.c[y * this.w + x];
  }

  px(x, y, col) {
    x = Math.floor(x); y = Math.floor(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const c = typeof col === 'function' ? col(x, y, this.c[y * this.w + x]) : col;
    if (c !== undefined) this.c[y * this.w + x] = c;
  }

  rect(x, y, w, h, col) {
    for (let j = Math.round(y); j < Math.round(y + h); j++) for (let i = Math.round(x); i < Math.round(x + w); i++) this.px(i, j, col);
    return this;
  }

  // An ellipse: every cell whose centre is inside.
  disc(cx, cy, rx, ry, col) {
    ry = ry === undefined ? rx : ry;
    for (let j = Math.floor(cy - ry); j <= Math.ceil(cy + ry); j++) {
      for (let i = Math.floor(cx - rx); i <= Math.ceil(cx + rx); i++) {
        const dx = (i + 0.5 - cx) / rx;
        const dy = (j + 0.5 - cy) / ry;
        if (dx * dx + dy * dy <= 1) this.px(i, j, col);
      }
    }
    return this;
  }

  // A polygon (any shape, even-odd), points as [x, y].
  poly(pts, col) {
    const ys = pts.map(p => p[1]);
    for (let j = Math.floor(Math.min(...ys)); j <= Math.ceil(Math.max(...ys)); j++) {
      const y = j + 0.5;
      const xs = [];
      for (let k = 0; k < pts.length; k++) {
        const [x0, y0] = pts[k];
        const [x1, y1] = pts[(k + 1) % pts.length];
        if ((y0 <= y && y1 > y) || (y1 <= y && y0 > y)) xs.push(x0 + (y - y0) * (x1 - x0) / (y1 - y0));
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        for (let i = Math.round(xs[k]); i < Math.round(xs[k + 1]); i++) this.px(i, j, col);
      }
    }
    return this;
  }

  // A line one cell thick (or `t` cells).
  line(x0, y0, x1, y1, col, t = 1) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0) * k / n;
      const y = y0 + (y1 - y0) * k / n;
      if (t <= 1) this.px(x, y, col);
      else this.disc(x, y, t / 2, t / 2, col);
    }
    return this;
  }

  // Rows of letters, one cell each, coloured by `pal` (unknown letters skipped).
  bitmap(rows, pal, x = 0, y = 0, flip = false) {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const col = pal[row[flip ? row.length - 1 - i : i]];
        if (col) this.px(x + i, y + j, col);
      }
    });
    return this;
  }

  // Recolours filled cells: f(x, y, colour) => new colour (or the same).
  map(f) {
    for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) {
      const c = this.c[j * this.w + i];
      if (c) this.c[j * this.w + i] = f(i, j, c) || c;
    }
    return this;
  }

  // Light from the top left: cells along the top-left edge of the shape
  // lighter, along the bottom-right edge darker.
  bevel(light = 22, dark = -26, only) {
    const old = this.c.slice();
    const at = (x, y) => (x < 0 || y < 0 || x >= this.w || y >= this.h ? null : old[y * this.w + x]);
    for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) {
      const c = old[j * this.w + i];
      if (!c || (only && !only(c))) continue;
      if (at(i, j - 1) !== c || at(i - 1, j) !== c) this.c[j * this.w + i] = shade(c, light);
      else if (at(i, j + 1) !== c || at(i + 1, j) !== c) this.c[j * this.w + i] = shade(c, dark);
    }
    return this;
  }

  // A one-cell outline round everything drawn: each empty cell touching the
  // shape takes a dark version of what it touches (or `ink`).
  outline(ink) {
    const old = this.c.slice();
    for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) {
      if (old[j * this.w + i]) continue;
      let near = null;
      for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        const x = i + dx; const y = j + dy;
        if (x >= 0 && y >= 0 && x < this.w && y < this.h && old[y * this.w + x]) { near = old[y * this.w + x]; break; }
      }
      if (near) this.c[j * this.w + i] = ink || mix(near.slice(0, 7), '#2a1838', 0.72);
    }
    return this;
  }

  // An ordinary canvas, one pixel per cell.
  raw() {
    const cv = document.createElement('canvas');
    cv.width = this.w;
    cv.height = this.h;
    const ctx = cv.getContext('2d');
    const img = ctx.createImageData(this.w, this.h);
    const d = img.data;
    for (let k = 0; k < this.c.length; k++) {
      const c = this.c[k];
      if (!c) continue;
      const [r, g, b, a] = fineRGB(c);
      d[k * 4] = r; d[k * 4 + 1] = g; d[k * 4 + 2] = b; d[k * 4 + 3] = a;
    }
    ctx.putImageData(img, 0, 0);
    return cv;
  }

  // Draws it on `ctx` with its top left at world (x, y): ART_D cells to a
  // world pixel.
  draw(ctx, x, y) {
    const smooth = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(this.raw(), x, y, this.w / ART_D, this.h / ART_D);
    ctx.imageSmoothingEnabled = smooth;
  }

  // A dense canvas holding just this.
  sprite() {
    const cv = makeCanvas(this.w / ART_D, this.h / ART_D);
    this.draw(cv.getContext('2d'), 0, 0);
    return cv;
  }
}

// A soft dithered ground shadow under something standing (in cells).
function fineShadow(g, cx, cy, rx, ry) {
  g.disc(cx, cy, rx, ry, (x, y) => ((x + y) % 2 === 0 || Math.abs(x + 0.5 - cx) < rx * 0.75 ? '#28204a38' : undefined));
}
