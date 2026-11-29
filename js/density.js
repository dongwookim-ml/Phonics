// Art density: how many canvas pixels make one world pixel. The game's
// coordinates stay in world pixels (a tile is 32 x 16), but the canvases the
// art is drawn on hold ART_D x ART_D pixels for each of them, so new art can
// place half-pixels (0.5 steps) and draw twice the detail, while older art
// drawn in whole world pixels still lands where it always did.
//
// A dense canvas (makeCanvas in js/sprites.js, the view in js/game.js) is
// marked `_d` and reports its size in world pixels: `cv.width` is the world
// width, `cv.realWidth` the canvas pixels behind it. Its context starts
// scaled by ART_D, and the patches below keep that true for the calls the
// game already makes: setTransform / resetTransform / getTransform work in
// world pixels, drawImage of a dense canvas draws it at its world size,
// and getImageData / putImageData read and write one pixel per world pixel
// (enough for the alpha maps taps are tested against).
//
// ?density=1 draws everything the old way, for comparing.

const ART_D = (() => {
  try {
    const m = /[?&]density=([12])/.exec(location.search);
    if (m) return +m[1];
  } catch (e) { /* not in a browser */ }
  return 2;
})();

// Gives `cv` a density of `d` canvas pixels per world pixel, keeping its
// current world size.
function makeDense(cv, d = ART_D) {
  if (d === 1 || cv._d) return cv;
  const W = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'width');
  const H = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'height');
  const w = W.get.call(cv);
  const h = H.get.call(cv);
  cv._d = d;
  const reset = () => cv.getContext('2d').setTransform(1, 0, 0, 1, 0, 0);
  Object.defineProperty(cv, 'width', { configurable: true, get: () => W.get.call(cv) / d, set: v => { W.set.call(cv, Math.max(1, Math.round(v * d))); reset(); } });
  Object.defineProperty(cv, 'height', { configurable: true, get: () => H.get.call(cv) / d, set: v => { H.set.call(cv, Math.max(1, Math.round(v * d))); reset(); } });
  Object.defineProperty(cv, 'realWidth', { configurable: true, get: () => W.get.call(cv) });
  Object.defineProperty(cv, 'realHeight', { configurable: true, get: () => H.get.call(cv) });
  cv.width = w;
  cv.height = h;
  return cv;
}

if (typeof CanvasRenderingContext2D !== 'undefined') (() => {
  const P = CanvasRenderingContext2D.prototype;
  const setT = P.setTransform;
  const getT = P.getTransform;
  const draw = P.drawImage;
  const getData = P.getImageData;
  const putData = P.putImageData;
  const k = ctx => (ctx.canvas && ctx.canvas._d) || 1;

  P.setTransform = function (a, b, c, d, e, f) {
    const s = k(this);
    if (s === 1) return setT.apply(this, arguments);
    if (typeof a === 'object' || a === undefined) {
      const m = a ? DOMMatrix.fromMatrix(a) : new DOMMatrix();
      return setT.call(this, m.a * s, m.b * s, m.c * s, m.d * s, m.e * s, m.f * s);
    }
    return setT.call(this, a * s, b * s, c * s, d * s, e * s, f * s);
  };
  P.resetTransform = function () { this.setTransform(1, 0, 0, 1, 0, 0); };
  P.getTransform = function () {
    const m = getT.call(this);
    const s = k(this);
    return s === 1 ? m : new DOMMatrix([m.a / s, m.b / s, m.c / s, m.d / s, m.e / s, m.f / s]);
  };

  // A dense canvas is drawn at its world size; a source rectangle is in
  // world pixels.
  P.drawImage = function (img, ...a) {
    // A picture drawn in whole world pixels (pixelCanvas) is drawn by its
    // doubled copy (finePixels in js/fine-hero.js), made the first time.
    // (Onto another whole-pixel canvas it is drawn as it is.)
    if (img && img._pix && ART_D === 2 && k(this) > 1 && typeof finePixels === 'function') {
      if (!img._fine) img._fine = finePixels(img);
      img = img._fine;
    }
    const s = img && img._d;
    if (!s) return draw.call(this, img, ...a);
    if (a.length === 2) return draw.call(this, img, a[0], a[1], img.width, img.height);
    if (a.length === 8) return draw.call(this, img, a[0] * s, a[1] * s, a[2] * s, a[3] * s, a[4], a[5], a[6], a[7]);
    return draw.call(this, img, ...a);
  };

  // One pixel per world pixel: of each ART_D x ART_D block, the most solid.
  P.getImageData = function (x, y, w, h, ...rest) {
    const s = k(this);
    if (s === 1) return getData.call(this, x, y, w, h, ...rest);
    const big = getData.call(this, x * s, y * s, w * s, h * s, ...rest).data;
    const out = new ImageData(Math.max(1, w), Math.max(1, h));
    const o = out.data;
    const BW = w * s;
    for (let j = 0; j < h; j++) {
      for (let i = 0; i < w; i++) {
        let best = -1;
        let at = 0;
        for (let v = 0; v < s; v++) {
          for (let u = 0; u < s; u++) {
            const p = ((j * s + v) * BW + i * s + u) * 4;
            if (big[p + 3] > best) { best = big[p + 3]; at = p; }
          }
        }
        const q = (j * w + i) * 4;
        o[q] = big[at]; o[q + 1] = big[at + 1]; o[q + 2] = big[at + 2]; o[q + 3] = big[at + 3];
      }
    }
    return out;
  };
  P.putImageData = function (img, x, y, ...rest) {
    const s = k(this);
    if (s === 1) return putData.call(this, img, x, y, ...rest);
    const big = new ImageData(img.width * s, img.height * s);
    const d = img.data;
    const b = big.data;
    for (let j = 0; j < big.height; j++) {
      for (let i = 0; i < big.width; i++) {
        const p = (Math.floor(j / s) * img.width + Math.floor(i / s)) * 4;
        const q = (j * big.width + i) * 4;
        b[q] = d[p]; b[q + 1] = d[p + 1]; b[q + 2] = d[p + 2]; b[q + 3] = d[p + 3];
      }
    }
    return putData.call(this, big, x * s, y * s);
  };
})();

// The canvas pixels of one world pixel on `ctx` (1 on an ordinary canvas).
function densityOf(ctx) {
  return (ctx && ctx.canvas && ctx.canvas._d) || 1;
}
