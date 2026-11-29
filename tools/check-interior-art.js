// Paintings must represent their spoken words, sit on the wall plane and
// keep their original touch lesson at both canvas densities, in both towns.
const assert = require('node:assert/strict');
const path = require('node:path');
const { launch } = require('./browser');

(async () => {
  const browser = await launch();
  try {
    for (const edition of ['princess', 'captain']) for (const density of [1, 2]) {
      const page = await browser.newPage({ viewport: { width: 1024, height: 768 } });
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(`file://${path.join(__dirname, '..', 'index.html')}?guest&edition=${edition}&density=${density}&christmas=0&halloween=0`);
      const result = await page.evaluate(() => {
        ui.start.classList.add('hidden');
        const said = [], failures = [], words = new Set();
        Sound.say = parts => said.push(...parts.filter(p => p.text).map(p => p.text));
        const names = ['yuna', ...TOWN_HOUSES.map(h => `house-${h.letter}`), ...VILLAGE_HOMES.map(h => `home-${h.id}`)];
        let frames = 0;
        for (const name of names) {
          const sc = sceneFor(name);
          state.scene = sc;
          for (const d of sc.decor) {
            frames++; words.add(d.word);
            const where = `${name}: ${d.word}`;
            if (!wallPictureArt(d.word).known) failures.push(`${where}: missing original art`);
            if (!d.object?.background || !sc.objects.includes(d.object)) failures.push(`${where}: not in scene depth order`);
            const wallIndex = sc.objects.findIndex(o => o.background && !o.wallPicture);
            if (sc.objects.indexOf(d.object) <= wallIndex) failures.push(`${where}: behind the wall`);
            // A corner on the sloping upper edge used to miss the square
            // overlay's target. It must speak this painting's exact lesson.
            const dx = d.width / 2 - 1, dy = -d.height / 2 + 1;
            const count = said.length;
            if (!tapOverlay(sc, d.x + dx, d.y + dx * d.slope + dy)) failures.push(`${where}: corner cannot be tapped`);
            const expected = d.letter ? `${d.word} starts with ${d.letter}.` : `${d.word}!`;
            if (said[count] !== expected) failures.push(`${where}: wrong touch lesson ${said[count]}`);
            if (d.object.touchFx !== d.touchFx) failures.push(`${where}: feedback missing`);
            if (hitWallPicture(d, d.x, d.y + d.height)) failures.push(`${where}: tap leaks below frame`);
          }
          for (const sg of sc.signs.filter(s => s.wallPoster)) {
            if (!tapOverlay(sc, sg.x, sg.y)) failures.push(`${name}: letter poster cannot be tapped`);
          }
        }
        // Painting pixels must not depend on an installed colour emoji font.
        const canvas = makeCanvas(100, 100), ctx = canvas.getContext('2d');
        ctx.fillText = () => { throw new Error('A painting used a font'); };
        for (const word of words) for (const slope of [-0.5, 0.5]) {
          ctx.clearRect(0, 0, 100, 100);
          drawWallPicture(ctx, wall({x:20,y:70},{x:80,y:70+60*slope}), 30, 25, word);
          if (!ctx.getImageData(0,0,100,100).data.some((v,i) => i%4===3 && v)) failures.push(`${word}: empty painting`);
        }
        for (const [letter, pixels] of WALL_LETTER_CACHE) {
          if (!pixels.length || pixels.some(([x,y]) => x < 1 || x > 30 || y < 1 || y > 26))
            failures.push(`${letter}: poster lettering reaches the canvas edge`);
        }
        return { frames, words: words.size, failures };
      });
      assert.deepEqual(errors, []);
      assert.deepEqual(result.failures, []);
      assert.ok(result.frames > 40 && result.words > 40);
      console.log(`${edition}, density ${density}: ${result.frames} frames, ${result.words} original pictures, projection and touch lessons OK`);
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
