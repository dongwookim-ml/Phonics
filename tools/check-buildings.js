// Audit visible building silhouettes, not padded sprite rectangles: a roof
// can hide its neighbor even when their ground footprints never intersect.
// Shadows and translucent effects are excluded from the opaque-pixel check.
const assert = require('node:assert/strict');
const path = require('node:path');
const { launch } = require('./browser');
const { hiddenVillagers } = require('./scene-visibility');

async function main() {
  const browser = await launch();
  try {
    for (const edition of ['princess', 'captain']) {
      for (const season of ['ordinary', 'halloween', 'christmas']) {
        const page = await browser.newPage();
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        await page.route(/^https?:/, route => route.abort());
        await page.goto('file://' + path.join(__dirname, '../index.html') +
          `?guest&edition=${edition}&halloween=${+(season === 'halloween')}&christmas=${+(season === 'christmas')}`);
        const report = await page.evaluate(() => {
          const names = ['town', 'forest', 'unicorn', 'fairy', 'monster', 'cloud', 'sight', 'math'];
          for (let i = 0; i < names.length; i++) {
            for (const link of sceneFor(names[i]).links || []) {
              if (typeof link.target === 'string' && !names.includes(link.target)) names.push(link.target);
            }
          }
          let scenes = 0, buildings = 0;
          const bad = [];
          for (const name of names) {
            const sc = sceneFor(name);
            if (!sc.outdoor) continue;
            scenes++;
            const objects = sc.objects.filter(o => o.canvas && !o.background &&
              (o.house || o.home || o.market || ['shop', 'castle', 'tower', 'cave', 'math-shop'].includes(o.kind) ||
               sc.doors.some(d => d.obj === o) || sc.trainStop?.obj === o || ['tent', 'gas'].includes(o.react?.word)));
            const boxes = objects.map((o, i) => ({
              o, id: o.house?.letter || o.home?.id || o.kind || (o.train ? 'station' : o.react?.word) || `building-${i}`,
              px: o.canvas.getContext('2d').getImageData(0, 0, o.w, o.h).data,
            }));
            buildings += boxes.length;
            for (let a = 0; a < boxes.length; a++) for (let b = a + 1; b < boxes.length; b++) {
              const A = boxes[a], B = boxes[b], label = `${name}: ${A.id} / ${B.id}`;
              if (A.o.c0 <= B.o.c1 && B.o.c0 <= A.o.c1 && A.o.r0 <= B.o.r1 && B.o.r0 <= A.o.r1) {
                bad.push(`${label}: ground footprints intersect`);
              }
              const x0 = Math.ceil(Math.max(A.o.x, B.o.x)), y0 = Math.ceil(Math.max(A.o.y, B.o.y));
              const x1 = Math.min(A.o.x + A.o.w, B.o.x + B.o.w), y1 = Math.min(A.o.y + A.o.h, B.o.y + B.o.h);
              let pixels = 0;
              for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
                const ai = (Math.floor(y - A.o.y) * A.o.w + Math.floor(x - A.o.x)) * 4 + 3;
                const bi = (Math.floor(y - B.o.y) * B.o.w + Math.floor(x - B.o.x)) * 4 + 3;
                if (A.px[ai] > 220 && B.px[bi] > 220) pixels++;
              }
              if (pixels) bad.push(`${label}: ${pixels} opaque pixels overlap`);
            }
          }
          return { scenes, buildings, bad };
        });
        assert.deepEqual(errors, [], `${edition}/${season}: browser errors`);
        assert.ok(report.scenes >= 8 && report.buildings >= 50, 'Expected all villages and their buildings');
        assert.deepEqual(report.bad, [], `${edition}/${season}: overlapping buildings`);
        const villagers = await page.evaluate(hiddenVillagers, ['town', 'unicorn']);
        // Check the permanent neighbors of the relocated homes, including
        // shopkeepers. Seasonal visitors have their own placement rules.
        const neighbors = await page.evaluate(() => ['town', 'unicorn'].flatMap(scene =>
          sceneFor(scene).npcs.filter(n => !n.christmas).map(n => `${scene}:${n.name}`)));
        assert.deepEqual(villagers.filter(n => neighbors.includes(`${n.scene}:${n.name}`) && n.cover > 10), [],
          `${edition}/${season}: a nearby villager is hidden`);
        console.log(`PASS buildings ${edition}/${season}: ${report.scenes} villages, ${report.buildings} buildings, no silhouette or footprint overlaps`);
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
}
main().catch(e => { console.error(e); process.exitCode = 1; });
