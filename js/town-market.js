// The default town's low shopfronts surround the castle fountain. Letter
// houses keep their familiar interiors in town and the riverside neighborhood.
const TOWN_MARKET = {
  salon: { c: 13, r: 16, color: '#e985b2', title: 'data.hairSalon' },
  nails: { c: 25, r: 15, color: '#a897cf', title: 'nails.title' },
  shop: { c: 15, r: 24, color: '#dfb95d', title: 'town.clothesAndGifts' },
};

// Shopfronts are deliberately one storey, with big display windows, striped
// canopies and product-shaped rooftop signs instead of residential roofs.
const townProductCache = {};
function townProduct(kind) {
  if (townProductCache[kind]) return townProductCache[kind];
  // Paint at the native art density: no antialiased curves or upscaled
  // low-resolution icon. Every edge is an opaque pixel on the same grid.
  const d = ART_D, g = new Grid(34 * d, 34 * d), ink = '#493b52';
  const rect = (x,y,w,h,c) => g.rect(x*d,y*d,w*d,h*d,c);
  const disc = (x,y,rx,ry,c) => g.disc(x*d,y*d,rx*d,ry*d,c);
  const poly = (p,c) => g.poly(p.map(([x,y])=>[x*d,y*d]),c);
  const line = (x,y,u,v,c,w=1) => g.line(x*d,y*d,u*d,v*d,c,w*d);
  if (kind === 'salon') {
    // Steel blades with dark edges, pink loop handles and a brass pivot.
    poly([[6,2],[9,3],[23,20],[20,23],[6,5]],ink);
    poly([[7.5,4],[9,4.5],[21,20],[20,21]],'#b7c8d9');
    line(8,4.5,19.5,18.5,'#f6ffff',1.5);
    poly([[28,2],[28,5],[14,23],[11,20],[25,3]],ink);
    poly([[26.5,4],[25,4.5],[13,20],[14,21]],'#8b9fb8');
    line(26,4.5,14,19.5,'#effbff',1.5);
    for(const x of [9,25]) {
      disc(x,25,6,7.5,ink);
      disc(x-.5,24.5,4.5,6,'#c8588c');
      disc(x-1,23.5,3.5,4.5,'#f3a3c1');
      disc(x,25,2.5,4,ink);
      disc(x,24.5,1.5,3,'#fff8ec');
      rect(x-3,21,1,3,'#ffe1ee');
    }
    disc(17,17.5,3,3,ink);
    disc(17,17,2,2,'#e8ac46');
    rect(16,16,1.5,1,'#fff1b1');
    rect(17,17,1,1,'#8b613f');
  } else if (kind === 'nails') {
    poly([[9,12],[23,12],[26,15],[26,30],[24,32],[8,32],[6,30],[6,15]],ink);
    rect(8,16,16,13,'#b93f7d');
    rect(9,14,13,15,'#e76ba4');
    rect(10,15,8,13,'#ef8cbb');
    rect(9,29,14,1.5,'#ffbfd7');
    rect(11,17,2,9,'#fff2f6');
    rect(14,17,1,4,'#ffcfe5');
    rect(12,21,8,6,'#ffe7ec');
    disc(16,24,1.5,1.5,'#be477c');
    rect(11,1,11,12,ink);
    rect(12,2,8,9,'#705b88');
    rect(13,2,2,9,'#c2a8d8');
    rect(17,2,1,9,'#9380b1');
    rect(12,11,9,2,'#e6bc70');
    poly([[29,8],[30,11],[33,12],[30,13],[29,16],[28,13],[25,12],[28,11]],'#9c732a');
    line(29,10,29,14,'#ffe6a0');
    line(27,12,31,12,'#fff5cf');
  } else {
    poly([[11,2],[14,2],[15,6],[19,6],[20,2],[23,2],[24,13],[32,29],[30,32],[4,32],[2,29],[10,13]],ink);
    poly([[12,3],[13,3],[14,8],[20,8],[21,3],[22,3],[22,13],[28,28],[26,30],[7,30],[5,28],[12,13]],'#a06bcc');
    poly([[13,9],[20,9],[21,13],[26,29],[8,29],[13,13]],'#c58ae5');
    poly([[13,16],[15,16],[13,29],[9,29]],'#eac1ff');
    poly([[18,16],[20,16],[24,29],[20,29]],'#8b56b2');
    line(16,17,16,28,'#dfa8f4');
    rect(11,13,12,2.5,'#f7cb6d');
    rect(12,13,10,1,'#fff1b6');
    poly([[17,14],[14,12],[14,17],[17,15],[20,17],[20,12]],'#ffe4a0');
    rect(16,14,2,2,'#bb7a3b');
    line(7,29,27,29,'#f6ddff');
  }
  return townProductCache[kind] = g.sprite();
}

function drawTownStore(ctx, k, kind) {
  const theme = TOWN_MARKET[kind], color = theme.color;
  houseShadow(ctx, k);
  const W = wall(k.L, k.B), R = wall(k.B, k.R), H = 40;
  for (const [side, base] of [[W, '#f7e8e5'], [R, '#fff8ec']]) {
    wallRect(ctx, side, 0, side.len, 0, H, base);
    wallRect(ctx, side, 0, side.len, 0, 5, shade(color, -30));
    wallRect(ctx, side, 0, 2, 5, H, color);
    wallRect(ctx, side, side.len - 2, side.len, 5, H, color);
    wallRect(ctx, side, 0, side.len, 35, H, color);
  }
  // A glazed door and tall shop windows, with merchandise on their shelves.
  wallRect(ctx, W, 7, 22, 5, 31, '#81647b');
  wallRect(ctx, W, 9, 20, 7, 29, '#b5dfdd');
  wallRect(ctx, W, 10, 19, 9, 12, shade(color, -5));
  wallRect(ctx, W, 17, 19, 17, 19, '#ffe08c');
  for (const side of [W, R]) {
    const a = side === W ? 27 : 7, b = side.len - 5;
    wallRect(ctx, side, a - 2, b + 2, 7, 32, '#aa889d');
    wallRect(ctx, side, a, b, 9, 30, '#c8e9e9');
    wallRect(ctx, side, a + 1, b - 1, 11, 13, color);
    for (let x = a + 4, i = 0; x < b - 2; x += 10, i++) {
      if (kind === 'nails') {
        wallRect(ctx, side, x - 2, x + 3, 14, 23, ['#df6fa5','#a894d8','#72bfae'][i % 3]);
        wallRect(ctx, side, x - 1, x + 2, 23, 27, '#755777');
      } else if (kind === 'salon') {
        wallArch(ctx, side, x - 3, x + 4, 16, 27, ['#744b38','#ebbd5b','#b193cd'][i % 3]);
        wallRect(ctx, side, x - 1, x + 2, 13, 16, '#e5bd9e');
      } else {
        wallRect(ctx, side, x - 1, x + 2, 21, 27, '#c190df');
        wallRect(ctx, side, x - 3, x + 4, 14, 22, ['#b48bda','#e99eb7','#7fbfaf'][i % 3]);
        wallRect(ctx, side, x - 3, x + 4, 19, 21, '#ffe098');
      }
    }
    wallRect(ctx, side, a + 1, a + 2, 13, 27, '#f4ffff');
  }
  const up = p => ({ x: p.x, y: p.y - 43 });
  fillPoly(ctx, [up(k.T), up(k.R), up(k.B), up(k.L)], shade(color, 22));
  for (const side of [W, R]) wallRect(ctx, side, -2, side.len + 2, 39, 43, shade(color, -18));
  // Broad striped awnings project out from each window, distinct from houses.
  for (const side of [W, R]) for (let x = 4; x < side.len - 3; x += 4) {
    const strip = Math.floor(x / 4) % 2 ? '#fff9f0' : color;
    fillPoly(ctx, [wallPt(side,x,35), wallPt(side,x+4,35), { ...wallPt(side,x+4,29), y: wallPt(side,x+4,29).y+3 }, { ...wallPt(side,x,29), y: wallPt(side,x,29).y+3 }], strip);
    wallRect(ctx, side, x, x + 4, 26, 29, strip);
  }
  // Large, literal product icon on a cream-backed rooftop board.
  const mid = houseMid(k);
  px(ctx, mid.x - 2, mid.y - 54, 4, 18, shade(color, -35));
  // A stepped pixel border and a visible bottom/right edge give the sign
  // thickness without soft strokes around its silhouette.
  const x = Math.round(mid.x - 20), y = Math.round(mid.y - 83);
  for (const [dx,dy,w,h,c] of [[2,2,40,37,shade(color,-55)],[0,2,40,33,shade(color,-45)],
    [2,0,36,37,shade(color,-45)],[2,2,36,33,'#fff8ec'],[4,1,32,1,'#fff5db'],[1,4,1,29,'#fff5db'],
    [3,34,34,1,shade(color,15)],[37,4,1,30,shade(color,15)]]) px(ctx,x+dx,y+dy,w,h,c);
  ctx.drawImage(townProduct(kind), Math.round(mid.x - 17), Math.round(mid.y - 82));
}

function addMarketStore(sc, kind, keeper) {
  const S = TOWN_MARKET[kind];
  block(sc, S.c, S.r, 3, 3);
  const obj = addObject(sc, { c: S.c, r: S.r, w: 3, d: 3 }, footBounds(sc, S.c, S.r, 3, 3, 100, 14),
    ctx => drawTownStore(ctx, boxCorners(sc, S.c, S.r, 3, 3), kind), { kind: kind === 'nails' ? 'nail-salon' : kind, market: true, keeper });
  sc.npcs.push(keeper);
  const k = boxCorners(sc, S.c, S.r, 3, 3), mid = houseMid(k);
  sc.signs.push({ x: mid.x, y: mid.y - 36, text: I18n.t(S.title), color: S.color, shop: obj });
  return obj;
}

function addTownBoutique(sc) {
  const S = TOWN_MARKET.shop;
  const keeper = makeNpc({ who: I18n.t('captain-dino.shopkeeper'), look: 'merchant', c: S.c + 1, r: S.r + 4 }, null);
  Object.assign(keeper, { shop: true, badge: '👗' });
  addMarketStore(sc, 'shop', keeper);
}

// Move permanent villagers into nearby visible space rather than changing the
// renderer to draw people through buildings. Test actual sprite pixels against
// the same static-object depth order used by drawScene.
function townNpcCoverage(sc, n, c, r) {
  const pic = villagerSprite(n.look, 0), p = tileCenter(sc, c, r);
  const x = Math.round(p.x - (n.flip ? pic.canvas.width - pic.ax : pic.ax)), y = Math.round(p.y + 1 - pic.ay);
  const w = pic.canvas.width, h = pic.canvas.height;
  const objects = sc.objects.slice().sort((a,b) => (a.c0+a.c1+a.r0+a.r1)-(b.c0+b.c1+b.r0+b.r1));
  let at = 0;
  objects.forEach((o, i) => { if (o.background || (o.x < x+w && o.x+o.w > x && o.y < y+h && o.y+o.h > y && (c > o.c1+.5 || r > o.r1+.5))) at = i+1; });
  const front = objects.slice(at).filter(o => !o.background && o.x < x+w && o.x+o.w > x && o.y < y+h && o.y+o.h > y);
  if (!front.length) return 0;
  const data = pic.canvas.getContext('2d').getImageData(0,0,w,h).data;
  let total = 0, hidden = 0;
  for (let py = 0; py < h; py += 2) for (let px = 0; px < w; px += 2) {
    const sx = n.flip ? w-1-px : px;
    if (data[(py*w+sx)*4+3] < 40) continue;
    total++;
    if (front.some(o => hitObject(o, x+px, y+py))) hidden++;
  }
  return total ? hidden / total : 0;
}
function placeTownVillagers(sc) {
  const avoid = [...sc.doors, sc.start, ...sc.links, ...(sc.neighborhoodReturns||[]), {c:19,r:37}, {c:20,r:37}, {c:37,r:26}, {c:37,r:27}, {c:2,r:14}, {c:2,r:15}];
  const placed = [];
  const folks = [...sc.npcs.filter(n => n.shop || n.salon || n.nailSalon), ...sc.npcs.filter(n => !n.shop && !n.salon && !n.nailSalon)];
  for (const n of folks) {
    const candidates = [];
    for (let dr=-6; dr<=6; dr++) for (let dc=-6; dc<=6; dc++) {
      const c=n.c+dc, r=n.r+dr, t=tileAt(sc,c,r), p=tileCenter(sc,c,r);
      if (!t || t.blocked || avoid.some(a=>a.c===c && a.r===r) || sc.npcs.some(m=>m!==n && m.c===c && m.r===r)) continue;
      if (placed.some(m=>{const q=tileCenter(sc,m.c,m.r);return Math.abs(q.x-p.x)<25 && Math.abs(q.y-p.y)<35;})) continue;
      const dist=Math.abs(dc)+Math.abs(dr);
      if ((n.shop||n.salon||n.nailSalon) && dist>2) continue;
      candidates.push({c,r,score:dist+(t.type==='plaza'||t.type==='road'||t.type==='path'?0:2)});
    }
    candidates.sort((a,b)=>a.score-b.score);
    const spot = candidates.find(p=>townNpcCoverage(sc,n,p.c,p.r)<=.06);
    if (spot) Object.assign(n, { c:spot.c, r:spot.r });
    placed.push(n);
  }
}
