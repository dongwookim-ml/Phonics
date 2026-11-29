// The train: a station in town and a stop in every village outside, so she
// can ride to any village that is open instead of walking through the ones
// before it. Walking still works: the villages lie one after another in the
// order their questions get harder (town → forest → unicorns, with the cave
// beside them → fairies → monsters → clouds), and the train skips the walk.
//
// Tapping the station or a stop walks her to its front and opens the train
// card: a button for each place on the line, the place she is in marked,
// the ones still shut grey with the stars they need. A pick plays a short
// ride (a little train puffing across a card) and she gets off at that
// place's stop. The cave and rooms have no stop.
//
// villageStars(key)   stars a village needs (the Fairy Village stays open
//                     at its old 15 for a child who has spelled there)
// addTrainStation(sc) the station in town (both editions)
// trainDress(sc)      a stop in a village, as it is built (sceneFor, js/game.js)
// openTrain / closeTrain  the card

// ---- Stars ------------------------------------------------------------------

function villageStars(key) {
  if (key === 'fairy') {
    const h = typeof state !== 'undefined' && state.history;
    if (h && Object.values(h).some(x => x && x.kind === 'spell')) return FAIRY_STARS_BEFORE;
    return FAIRY_STARS;
  }
  return { forest: FOREST_STARS, unicorn: UNICORN_STARS, dungeon: DUNGEON_STARS, monster: MONSTER_STARS, cloud: CLOUD_STARS }[key] || 0;
}

// ---- The line ---------------------------------------------------------------

// The places on the line in the order they are shown: the free ones next to
// town, then the villages in the order they open.
function trainLine() {
  const cap = isCaptain();
  return [
    { key: 'town', icon: cap ? '🤖' : '🏰' },
    ...(!cap ? Object.keys(NEIGHBORHOODS).map(key => ({ key, icon: NEIGHBORHOODS[key].icon })) : []),
    { key: 'math', icon: '🔢' },
    { key: 'sight', icon: '⛺' },
    { key: 'forest', icon: cap ? '🦖' : '🌲' },
    { key: 'unicorn', icon: cap ? '🚗' : '🦄' },
    { key: 'fairy', icon: cap ? '🛸' : '🧚' },
    { key: 'monster', icon: '👾' },
    { key: 'cloud', icon: '☁️' },
  ].map(p => Object.assign(p, { stars: villageStars(p.key) }));
}
const trainOpen = p => !p.stars || starsEarned() >= p.stars;
// A place's name without the picture in front of it (the card shows it big).
const trainName = key => place(key).replace(/^[^\p{L}\p{N}]+/u, '');

// ---- Drawing ----------------------------------------------------------------

// A box on the ground, in tile units (c0, r0, w, d) and h pixels tall, its
// two near walls and its top. `front` is drawn on the near-left wall.
function trainBox(ctx, sc, c0, r0, w, d, h, col, top) {
  const k = (c, r) => ({ x: sc.ox + 16 + (c - r) * 16, y: sc.oy + (c + r) * 8 });
  const up = p => ({ x: p.x, y: p.y - h });
  const a = k(c0, r0 + d), b = k(c0 + w, r0 + d), e = k(c0 + w, r0), f = k(c0, r0);
  fillPoly(ctx, [a, b, up(b), up(a)], shade(col, -10));
  fillPoly(ctx, [b, e, up(e), up(b)], shade(col, -28));
  fillPoly(ctx, [up(a), up(b), up(e), up(f)], top || mix(col, '#ffffff', 0.25));
  if (ART_D > 1 && h >= 4) {
    // Half-pixel edges: a lit rim round the top, a dark seam at the foot.
    const rim = shade(top || mix(col, '#ffffff', 0.25), 16);
    const seg = (P, Q, dy, colr) => fillPoly(ctx, [{ x: P.x, y: P.y + dy }, { x: Q.x, y: Q.y + dy }, { x: Q.x, y: Q.y + dy + 0.5 }, { x: P.x, y: P.y + dy + 0.5 }], colr);
    seg(up(a), up(b), 0, rim);
    seg(up(b), up(e), 0, rim);
    seg(a, b, -0.5, shade(col, -34));
    seg(b, e, -0.5, shade(col, -48));
  }
  return { a, b, e, f, up };
}

// Rails along row r from column c0 to c1, painted on the ground.
function drawRails(g, sc, r, c0, c1) {
  const k = (c, rr) => ({ x: sc.ox + 16 + (c - rr) * 16, y: sc.oy + (c + rr) * 8 });
  for (let c = c0; c <= c1; c += 0.5) {
    const p = k(c + 0.25, r + 0.15), q = k(c + 0.25, r + 0.85);
    for (let s = 0; s <= 1; s += 0.08) px(g, Math.round(p.x + (q.x - p.x) * s), Math.round(p.y + (q.y - p.y) * s), 2, 2, '#8a6a4a');
  }
  for (const rr of [r + 0.3, r + 0.7]) {
    const p = k(c0, rr), q = k(c1 + 1, rr);
    for (let s = 0; s <= 1; s += 0.004) px(g, Math.round(p.x + (q.x - p.x) * s), Math.round(p.y + (q.y - p.y) * s), 1, 1, '#7d8494');
  }
}

// A little engine and a carriage parked on the rails at row r, the engine at
// column c, facing +c. `t` puffs the chimney.
function drawParkedTrain(ctx, sc, c, r, t, look) {
  const k = (cc, rr) => ({ x: sc.ox + 16 + (cc - rr) * 16, y: sc.oy + (cc + rr) * 8 });
  const wheels = (c0, c1) => {
    for (const cc of [c0, c1]) {
      const p = k(cc, r + 0.82);
      ctx.fillStyle = '#2e2e3a'; ctx.beginPath(); ctx.arc(Math.round(p.x), Math.round(p.y) - 4, 4, 0, Math.PI * 2); ctx.fill();
      px(ctx, Math.round(p.x) - 1, Math.round(p.y) - 5, 2, 2, '#c9c2b4');
    }
  };
  const car = (cc, col) => {
    trainBox(ctx, sc, cc + 0.08, r + 0.18, 0.84, 0.64, 7, '#4a4a58');
    const b = trainBox(ctx, sc, cc + 0.1, r + 0.2, 0.8, 0.6, 20, col, look.roof);
    // Windows on the near-left side.
    const w0 = b.a, w1 = b.b;
    for (const s of [0.25, 0.6]) {
      const x = Math.round(w0.x + (w1.x - w0.x) * s), y = Math.round(w0.y + (w1.y - w0.y) * s) - 15;
      fillPoly(ctx, [{ x, y }, { x: x + 6, y: y + 3 }, { x: x + 6, y: y + 9 }, { x, y: y + 6 }], '#fff4c8');
    }
  };
  car(c - 1, look.car);
  wheels(c - 0.75, c - 0.25);
  // The engine: a long boiler, a cab at the back and a chimney at the front.
  trainBox(ctx, sc, c + 0.08, r + 0.18, 0.84, 0.64, 7, '#3a3a46');
  trainBox(ctx, sc, c + 0.35, r + 0.25, 0.6, 0.5, 17, look.engine);
  const cab = trainBox(ctx, sc, c + 0.05, r + 0.2, 0.35, 0.6, 26, shade(look.engine, -12), look.roof);
  const ch = trainBox(ctx, sc, c + 0.75, r + 0.4, 0.15, 0.2, 26, '#3a3a46');
  // A gold band round the boiler, a lamp and a red buffer at the front.
  const bandA = k(c + 0.6, r + 0.75), bandB = k(c + 0.6, r + 0.25);
  void bandB;
  px(ctx, Math.round(bandA.x) - 1, Math.round(bandA.y) - 17, 2, 16, '#ffd34d');
  const nose = k(c + 0.95, r + 0.6);
  px(ctx, Math.round(nose.x) - 2, Math.round(nose.y) - 14, 4, 4, '#fff4a8');
  trainBox(ctx, sc, c + 0.92, r + 0.25, 0.1, 0.5, 5, '#d83a3a');
  wheels(c + 0.25, c + 0.7);
  void cab;
  const top = ch.up(ch.e);
  const puff = (t || 0) % 1.6;
  for (let i = 0; i < 3; i++) {
    const s = (puff + i * 0.5) % 1.6;
    ctx.fillStyle = `rgba(255,255,255,${Math.max(0, 0.8 - s / 2)})`;
    ctx.beginPath();
    ctx.arc(Math.round(top.x - 2 + s * 6), Math.round(top.y - 4 - s * 14), 2 + s * 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

// The station house: brick walls, a red roof, a big door and a clock.
function drawStation(ctx, sc, S, look) {
  const base = trainBox(ctx, sc, S.c, S.r, S.w, S.d, 30, look.wall);
  if (ART_D > 1) {
    // Faint brick courses on the front wall.
    const W = wall(base.a, base.b);
    wallTex(ctx, W, 0, W.len, 0, 30, (u, v) => {
      const row = Math.floor(v / 3);
      const bu = ((u + (row % 2) * 4) % 8 + 8) % 8;
      return v - row * 3 < 0.5 || bu < 0.5 ? shade(look.wall, -14) : null;
    });
  }
  // Door in the middle of the near-left wall, windows either side.
  const along = (s, dy) => ({ x: base.a.x + (base.b.x - base.a.x) * s, y: base.a.y + (base.b.y - base.a.y) * s - dy });
  const quad = (s0, s1, y0, y1, col) => fillPoly(ctx, [along(s0, y0), along(s1, y0), along(s1, y1), along(s0, y1)], col);
  quad(0.4, 0.6, 0, 22, look.door);
  quad(0.42, 0.58, 2, 20, shade(look.door, 18));
  for (const s of [0.12, 0.72]) { quad(s, s + 0.16, 10, 22, '#fff4c8'); quad(s + 0.075, s + 0.085, 10, 22, look.wall); }
  // A canopy over the door.
  quad(0.32, 0.68, 23, 27, look.roof);
  // The roof: a low hip, overhanging a little.
  const k = (c, r) => ({ x: sc.ox + 16 + (c - r) * 16, y: sc.oy + (c + r) * 8 - 30 });
  const o = 0.2;
  const A = k(S.c - o, S.r + S.d + o), B = k(S.c + S.w + o, S.r + S.d + o), E = k(S.c + S.w + o, S.r - o), F = k(S.c - o, S.r - o);
  const ridge0 = k(S.c + 0.7, S.r + S.d / 2), ridge1 = k(S.c + S.w - 0.7, S.r + S.d / 2);
  const lift = p => ({ x: p.x, y: p.y - 18 });
  fillPoly(ctx, [F, A, lift(ridge0)], shade(look.roof, -6));
  fillPoly(ctx, [A, B, lift(ridge1), lift(ridge0)], look.roof);
  fillPoly(ctx, [B, E, lift(ridge1)], shade(look.roof, -22));
  // A clock on the roof's front.
  const m = { x: (A.x + B.x) / 2 * 0.5 + (lift(ridge0).x + lift(ridge1).x) / 2 * 0.5, y: (A.y + B.y) / 2 * 0.5 + (lift(ridge0).y + lift(ridge1).y) / 2 * 0.5 };
  ctx.fillStyle = '#fffaf0';
  ctx.beginPath(); ctx.arc(Math.round(m.x), Math.round(m.y), 5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#4a2c4f'; ctx.lineWidth = 1; ctx.stroke();
  px(ctx, Math.round(m.x), Math.round(m.y) - 3, 1, 3, '#4a2c4f');
  px(ctx, Math.round(m.x), Math.round(m.y), 2, 1, '#4a2c4f');
}

// A village's stop: a little shelter with a bench, on one tile.
function drawTrainStop(ctx, sc, c, r, look) {
  trainBox(ctx, sc, c + 0.1, r + 0.1, 0.8, 0.8, 3, '#c9c2b4');
  const k = (cc, rr) => ({ x: sc.ox + 16 + (cc - rr) * 16, y: sc.oy + (cc + rr) * 8 });
  // Two posts at the back and a bench in front of them.
  for (const [cc, rr] of [[c + 0.2, r + 0.2], [c + 0.8, r + 0.2]]) { const p = k(cc, rr); px(ctx, Math.round(p.x) - 1, Math.round(p.y) - 30, 2, 28, '#6c5a7a'); }
  trainBox(ctx, sc, c + 0.25, r + 0.45, 0.5, 0.2, 6, look.door);
  // The roof.
  const up = p => ({ x: p.x, y: p.y - 31 });
  fillPoly(ctx, [up(k(c, r + 0.7)), up(k(c + 1, r + 0.7)), up(k(c + 1, r)), up(k(c, r))], look.roof);
  fillPoly(ctx, [up(k(c, r + 0.7)), up(k(c + 1, r + 0.7)), { x: up(k(c + 1, r + 0.7)).x, y: up(k(c + 1, r + 0.7)).y + 3 }, { x: up(k(c, r + 0.7)).x, y: up(k(c, r + 0.7)).y + 3 }], shade(look.roof, -20));
}

const trainLook = () => isCaptain()
  ? { wall: '#cfd8e6', roof: '#3f8fd8', door: '#ff9a3a', engine: '#3f6fd8', car: '#ff9a3a' }
  : { wall: '#ffe9d6', roof: '#e0566f', door: '#b9a0ff', engine: '#e0566f', car: '#8fc8ff' };

// ---- The station in town ----------------------------------------------------

// At the east end of the railway, clear of the castle/HQ silhouette and
// nearby roofs. Its front path leads back to the town's upper street.
const TRAIN_STATION = { c: 34, r: 4, w: 3, d: 2, front: [{ c: 35, r: 6 }], rail: { r: 2, c0: 24, c1: 37 }, engine: 34 };

function addTrainStation(sc) {
  const S = TRAIN_STATION;
  const look = trainLook();
  // Trees there make way.
  const clear = o => o.tree && o.c0 >= S.rail.c0 && o.c0 <= S.rail.c1 && o.r0 >= S.rail.r - 1 && o.r0 <= S.r + S.d + 1;
  for (const o of sc.objects.filter(clear)) tileAt(sc, o.c0, o.r0).blocked = false;
  sc.objects = sc.objects.filter(o => !clear(o));
  const path = isCaptain() ? 'road' : 'path';
  clearNeighborhoodPath(sc, 35, 6, 37, 6, path);
  clearNeighborhoodPath(sc, 37, 6, 37, 14, path);
  block(sc, S.c, S.r, S.w, S.d);
  for (let c = S.engine - 1; c <= S.engine; c++) block(sc, c, S.rail.r, 1, 1);
  const paint = sc.paintGround;
  sc.paintGround = g => { if (paint) paint(g); drawRails(g, sc, S.rail.r, S.rail.c0, S.rail.c1); };
  const m = tileCenter(sc, S.c + S.w / 2 - 0.5, S.r + S.d / 2 - 0.5);
  const station = addObject(sc, { c: S.c, r: S.r, w: S.w, d: S.d }, { x: m.x - 60, y: m.y - 78, w: 120, h: 100 },
    ctx => drawStation(ctx, sc, S, look), { train: true, front: S.front });
  const e = tileCenter(sc, S.engine - 0.5, S.rail.r);
  const parked = addObject(sc, { c: S.engine - 1, r: S.rail.r, w: 2, d: 1 }, { x: e.x - 40, y: e.y - 50, w: 80, h: 64 },
    ctx => drawParkedTrain(ctx, sc, S.engine, S.rail.r, 0, look), { train: true, front: S.front });
  parked.animated = (ctx, t) => drawParkedTrain(ctx, sc, S.engine, S.rail.r, t, look);
  sc.signs.push({ x: m.x, y: m.y - 70, text: `🚉 ${I18n.t('train.station')}`, color: look.roof, train: station });
  sc.trainStop = { front: S.front, obj: station };
}

// ---- A stop in each village ---------------------------------------------------

// Each village's stop stands near where she comes in, on a free tile that
// leaves every door, gate and villager reachable; she gets off in front of it.
function trainDress(sc) {
  if (!sc.outdoor || sc.trainStop || !trainLine().some(p => state.scenes[p.key] === sc)) return;
  const taken = (c, r) => {
    const t = tileAt(sc, c, r);
    return !t || t.blocked || t.type === 'water' || t.mat || t.rug ||
      sc.links.some(l => Math.abs(l.c - c) + Math.abs(l.r - r) <= 2) ||
      sc.doors.some(d => Math.abs(d.c - c) + Math.abs(d.r - r) <= 1) ||
      sc.npcs.some(n => Math.abs(n.c - c) <= 1 && Math.abs(n.r - r) <= 1);
  };
  const s = sc.start;
  const spots = [];
  for (let r = 1; r < sc.D - 1; r++) for (let c = 1; c < sc.W - 1; c++) {
    const d = Math.abs(c - s.c) + Math.abs(r - s.r);
    if (d >= 3 && d <= 12) spots.push({ c, r, d });
  }
  spots.sort((a, b) => a.d - b.d || a.r - b.r || a.c - b.c);
  const goals = [...sc.links, ...sc.doors, ...sc.npcs.map(n => ({ c: n.c, r: n.r }))];
  for (const p of spots) {
    if (taken(p.c, p.r)) continue;
    const front = [{ c: p.c, r: p.r + 1 }, { c: p.c + 1, r: p.r }].find(f => !taken(f.c, f.r));
    if (!front) continue;
    const t = tileAt(sc, p.c, p.r);
    t.blocked = true;
    const ok = findPath(sc, s, (c, r) => c === front.c && r === front.r) &&
      goals.every(g => findPath(sc, s, (c, r) => Math.abs(c - g.c) + Math.abs(r - g.r) <= 1, true));
    if (!ok) { t.blocked = false; continue; }
    const look = trainLook();
    const m = tileCenter(sc, p.c, p.r);
    const obj = addObject(sc, { c: p.c, r: p.r, w: 1, d: 1 }, { x: m.x - 20, y: m.y - 44, w: 40, h: 54 },
      ctx => drawTrainStop(ctx, sc, p.c, p.r, look), { train: true, front: [front] });
    sc.signs.push({ x: m.x, y: m.y - 46, text: '🚉', color: look.roof, train: obj });
    sc.trainStop = { front: [front], obj };
    return;
  }
}

// ---- The card -------------------------------------------------------------------

let trainUi = null;

function trainCard() {
  if (trainUi) return trainUi;
  const card = document.createElement('section');
  card.id = 'train';
  card.className = 'train hidden';
  card.innerHTML = '<div class="tr-head"><div class="tr-title"></div><button type="button" class="tr-close">✕</button></div><div class="tr-stops"></div>';
  document.body.append(card);
  card.querySelector('.tr-close').addEventListener('click', () => { Sound.tap(); closeTrain(); });
  const ride = document.createElement('div');
  ride.id = 'train-ride';
  ride.className = 'train-ride hidden';
  ride.innerHTML = '<canvas width="320" height="120"></canvas><div class="tr-to"></div>';
  document.body.append(ride);
  trainUi = { card, stops: card.querySelector('.tr-stops'), title: card.querySelector('.tr-title'), ride, canvas: ride.querySelector('canvas'), to: ride.querySelector('.tr-to') };
  return trainUi;
}

// Walks her to the station or stop `o` and opens the card.
function trainTap(o) {
  Sound.tap();
  walkTo((c, r) => o.front.some(f => f.c === c && f.r === r), openTrain);
}

function openTrain() {
  if (state.busy) return;
  const ui = trainCard();
  ui.title.textContent = `🚂 ${I18n.t('train.whereTo')}`;
  ui.stops.textContent = '';
  for (const p of trainLine()) {
    const b = document.createElement('button');
    b.type = 'button';
    const here = state.scene === state.scenes[p.key];
    const open = trainOpen(p);
    b.className = `tr-stop${here ? ' here' : ''}${open ? '' : ' locked'}`;
    b.innerHTML = '<span class="ic"></span><span class="nm"></span><span class="st"></span>';
    b.querySelector('.ic').textContent = p.icon;
    b.querySelector('.nm').textContent = trainName(p.key);
    b.querySelector('.st').textContent = here ? I18n.t('train.here') : open ? '' : `🔒 ⭐${p.stars}`;
    b.addEventListener('click', () => trainPick(p, b));
    ui.stops.append(b);
  }
  ui.card.classList.remove('hidden');
  state.busy = true;
  Sound.say([{ text: line('trainHello'), narrator: true }]);
}

function closeTrain() {
  if (!trainUi) return;
  trainUi.card.classList.add('hidden');
  state.busy = busyNow();
}

function trainPick(p, b) {
  if (state.scene === state.scenes[p.key]) { Sound.tap(); closeTrain(); return; }
  if (!trainOpen(p)) {
    Sound.locked();
    b.classList.remove('wiggle'); void b.offsetWidth; b.classList.add('wiggle');
    showPlace(I18n.t('game.opensAtStarsYouHave', p.stars, starsEarned()));
    Sound.say([{ text: line('locked', { stars: p.stars }) }]);
    return;
  }
  Sound.tap();
  closeTrain();
  trainRide(p);
}

// The ride: a little train puffs across the card for two and a half
// seconds, then she gets off at the place's stop.
function trainRide(p) {
  const ui = trainCard();
  getOffToGoIn();
  state.busy = true;
  ui.to.textContent = `${p.icon} ${trainName(p.key)}`;
  ui.ride.classList.remove('hidden');
  Sound.say([{ text: line('trainGo'), narrator: true }]);
  const g = ui.canvas.getContext('2d');
  const look = trainLook();
  const t0 = performance.now();
  const D = 2600;
  const frame = now => {
    const s = Math.min(1, (now - t0) / D);
    drawRideFrame(g, s, (now - t0) / 1000, look);
    if (s < 1) { requestAnimationFrame(frame); return; }
    const sc = sceneFor(p.key);
    const at = sc.trainStop ? sc.trainStop.front[0] : null;
    ui.ride.classList.add('hidden');
    state.busy = false;
    changeScene(p.key, at, place(p.key));
  };
  requestAnimationFrame(frame);
}

// One frame of the ride, side on: hills, the rails, the train at s (0..1).
function drawRideFrame(g, s, t, look) {
  const W = g.canvas.width, H = g.canvas.height;
  g.fillStyle = isCaptain() ? '#bfe4ff' : '#ffe6f2';
  g.fillRect(0, 0, W, H);
  // Hills that slide by.
  for (const [col, y, k, sp] of [['#bfe8b0', 70, 0.035, 20], ['#9fd890', 82, 0.05, 50]]) {
    g.fillStyle = col;
    for (let x = 0; x < W; x += 2) {
      const h = Math.round(y - 12 * Math.sin((x + t * sp) * k));
      g.fillRect(x, h, 2, H - h);
    }
  }
  g.fillStyle = '#8a6a4a';
  for (let x = -((t * 120) % 12); x < W; x += 12) g.fillRect(Math.round(x), 100, 6, 3);
  g.fillStyle = '#7d8494';
  g.fillRect(0, 98, W, 2);
  const x0 = Math.round(-150 + s * (W + 170));
  const bob = Math.round(Math.sin(t * 18));
  const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x0 + x, y + bob, w, h); };
  // Carriage, then engine in front (on the right).
  rect(0, 70, 56, 24, look.car); rect(4, 74, 12, 9, '#fff4c8'); rect(22, 74, 12, 9, '#fff4c8'); rect(40, 74, 12, 9, '#fff4c8');
  rect(-2, 66, 60, 5, look.roof);
  rect(56, 86, 6, 3, '#4a4a58');
  rect(62, 62, 22, 32, shade(look.engine, -12)); rect(66, 66, 14, 10, '#fff4c8'); rect(60, 58, 26, 5, look.roof);
  rect(84, 72, 34, 22, look.engine); rect(104, 58, 8, 14, '#3a3a46'); rect(118, 84, 6, 10, '#3a3a46');
  for (const x of [8, 40, 70, 92, 110]) { g.fillStyle = '#3a3a46'; g.beginPath(); g.arc(x0 + x, 96 + bob, 6, 0, Math.PI * 2); g.fill(); g.fillStyle = '#c9c2b4'; g.fillRect(x0 + x - 1, 95 + bob, 2, 2); }
  // Puffs from the chimney.
  for (let i = 0; i < 4; i++) {
    const a = (t * 1.6 + i / 4) % 1;
    g.fillStyle = `rgba(255,255,255,${0.85 - a * 0.8})`;
    g.beginPath();
    g.arc(x0 + 108 - a * 40, 52 - a * 30 + bob, 4 + a * 8, 0, Math.PI * 2);
    g.fill();
  }
}
