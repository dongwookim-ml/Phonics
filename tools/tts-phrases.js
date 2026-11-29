// Lists every line the game can say, with the voice that says it (by its
// Kokoro name), so tools/polly-build.py (Amazon Polly, see
// .github/workflows/polly.yml) can record them. Run: node tools/tts-phrases.js
// Anything missed here still plays, just with the device voice.

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
// The people of the Monster Village and its tower (level 6), who ask its
// long vowel questions (QUIZ_TYPES.monster): these tables in js/data.js
// (a captain file may splice its own people into them, as for the others).
const MONSTER_TABLES = ['MONSTER_NPCS', 'TOWER_NPCS', 'TOWER2_NPCS'];
// Content constants read from js/data.js (and, for the robot edition, the
// js/captain-*.js files, which change those tables and add their own), and
// js/kid-monsters.js in both: the monsters she drew, with their voices and hellos.
const NAMES = ['PLAYER', 'TITLES', 'LETTERS', 'LINES', 'PERSONA', 'VOICES', 'TTS_NARRATOR', 'TOWN_NPCS', 'TOWN_HOUSES', 'HOUSE_LETTERS', 'ALBUM_EXTRA_WORDS',
  'FOREST_NPCS', 'UNICORN_NPCS', 'CASTLE_UP_NPCS', 'WORD_FAMILIES', 'RHYME_SETS', 'SENTENCES', 'FOREST_STARS',
  'UNICORN_STARS', 'DUNGEON_NPCS', 'DUNGEON_STARS', 'FAIRY_NPCS', 'FAIRY_STARS', 'FAIRY_STARS_BEFORE', 'CAPTAIN_LINES', 'CAVE_LINES', 'CAPTAIN_HQ_NPCS',
  'VILLAGE_HOMES', 'HOME_HELLO', 'HOME_LEVEL', 'PROP_WORDS', 'ADVENT_WORDS', 'XMAS_DECOR', 'PART_SOUNDS', 'QUIZ_TYPES', 'SENTENCES_L1', 'SENTENCES_L2', 'CVC_A1', 'CVC_A2', 'CCVC', 'CVCC', 'LONG', 'DIGRAPH', 'MINIMAL_SETS',
  'LONG_VOWELS', 'LONG_TWINS', 'LONG_RHYMES', 'MONSTER_STARS', 'ONE_SOUND', 'TWO_SOUNDS', 'WEAK_PICTURES', 'LONG_RHYME_UNSURE', 'NEXT_STAGE',
  'SOUND_TEAMS', 'CLOUD_NPCS', 'CLOUD_STARS', 'CAMP_WORDS', 'CAMP_SENTENCES', 'SIGHT_NPCS', ...MONSTER_TABLES];
function loadData(edition) {
  const files = ['js/locales/ko.js', 'js/locales/en.js', 'js/i18n.js', 'js/data.js'];
  if (edition === 'captain') {
    files.push(...fs.readdirSync(path.join(root, 'js')).filter(f => /^captain-.*\.js$/.test(f)).sort().map(f => `js/${f}`));
  }
  files.push('js/kid-monsters.js');
  const src = files.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
  const store = { 'pixeltown-edition': edition };
  const ctx = { location: { search: '' }, localStorage: { getItem: k => store[k] || null, setItem() {} } };
  return vm.runInNewContext(`${src}
({ ${NAMES.map(n => `${n}: typeof ${n} === 'undefined' ? undefined : ${n}`).join(', ')} })`, ctx);
}

const B = vm.runInNewContext(`${['js/locales/ko.js', 'js/locales/en.js', 'js/i18n.js', 'js/books.js'].map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n')}
({ BOOKS, BOOK_LINES, bookSpoken, bookSentences, DECODABLE_BOOKS, decodeTokens })`);

const out = new Map();
const add = (voice, text, speed = 0.95) => {
  const t = String(text).trim().replace(/\s+/g, ' ');
  if (t) out.set(`${voice}|${t}`, { voice, text: t, speed });
};

function collect(D) {
  // Every way a line can come out: each title, the default name.
  function fills(text, vars = {}) {
    const res = new Set();
    // The robot edition has just the one title.
    for (const t of D.TITLES.captain.look === 'robot' ? [D.TITLES.captain] : Object.values(D.TITLES)) {
      const own = { name: D.PLAYER.spoken, title: t.en, little: t.en.toLowerCase() };
      res.add(text.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : own[k] !== undefined ? own[k] : m)));
    }
    return [...res];
  }
  const lines = (voice, kinds, vars) => {
    for (const k of kinds) for (const l of D.LINES[k]) for (const t of fills(l, vars)) add(voice, t);
  };
  // The robot's part show-off lines (LINES.partShow: by slot, then by part),
  // said by whoever gave the part, or by the narrator at the workbench.
  const partShow = [];
  const flat = v => (typeof v === 'string' ? partShow.push(v) : Object.values(v).forEach(flat));
  if (D.LINES.partShow) flat(D.LINES.partShow);

  // Who asks what: each place's people ask that place's kinds of question
  // (QUIZ_TYPES), and the next village's once she has mastered those
  // (NEXT_STAGE, nextKind in js/quiz.js); the cave monsters ask the Unicorn
  // Village's.
  const town = new Set([...D.TOWN_NPCS.map(n => n.look), ...D.TOWN_HOUSES.map(h => h.look), 'king', 'queen', 'maid',
    ...D.CASTLE_UP_NPCS.map(n => n.look), ...(D.CAPTAIN_HQ_NPCS || []).map(n => n.look)]);
  const forest = new Set(D.FOREST_NPCS.map(n => n.look));
  const unicorn = new Set([...D.UNICORN_NPCS, ...D.DUNGEON_NPCS].map(n => n.look));
  const monsters = new Set(D.DUNGEON_NPCS.map(n => n.look));
  const fairies = new Set(D.FAIRY_NPCS.map(n => n.look));
  // The Monster Village and its tower, and any home there.
  const monsterVillage = new Set([...MONSTER_TABLES.flatMap(k => D[k] || []),
    ...D.VILLAGE_HOMES.filter(h => (D.HOME_LEVEL || {})[h.scene] === 6)].map(n => n.look));
  // The Cloud Village (letter teams) and the Word Camp (sight words).
  const cloud = new Set(D.CLOUD_NPCS.map(n => n.look));
  const camp = new Set(D.SIGHT_NPCS.map(n => n.look));
  const asked = place => D.QUIZ_TYPES[place].concat(D.NEXT_STAGE[place] ? D.QUIZ_TYPES[D.NEXT_STAGE[place]] : []);
  const kindsOf = look => new Set([].concat(town.has(look) ? asked('town').concat(asked('house')) : [],
    forest.has(look) ? asked('forest') : [], unicorn.has(look) ? asked('unicorn').concat(asked('dungeon')) : [], fairies.has(look) ? asked('fairy') : [],
    monsterVillage.has(look) ? asked('monster') : [], cloud.has(look) ? asked('cloud') : [], camp.has(look) ? asked('sight') : []));
  const first = list => list.map(([w]) => w);
  const cvc = first(D.CVC_A1.concat(D.CVC_A2));
  const sentences = D.SENTENCES.concat(D.SENTENCES_L1, D.SENTENCES_L2);
  // Long vowels (the Monster Village): every word, and the rhymes it asks
  // about (RHYME_SETS' long ones, by the vowel sounds that say a letter's
  // name, and LONG_RHYMES).
  const longWords = D.LONG_VOWELS.flatMap(g => first(g.words));
  const longRhymes = D.RHYME_SETS.filter(r => ['eɪ', 'i', 'aɪ', 'oʊ', 'ɑr'].includes(r.v)).concat(D.LONG_RHYMES);
  // The lines each kind of question says in the asker's voice (js/quiz.js),
  // and the words it says in that voice (`voiced`).
  const kindLines = { word: ['ask'], start: ['firstSound'], findStart: [], rhyme: ['rhyme', 'rhymeEnd'], sameStart: ['sameStart'],
    oddRhyme: ['oddRhyme', 'rhymeEnd'], family: ['ask2'], vowel: ['vowel'],
    ending: ['ending'], read: ['read'], blend: ['blend'], sentence: ['sentence'], meaning: ['meaning', 'silly'], spell: ['spell'],
    longBlend: ['longBlend'], longRead: ['read'], longWord: ['ask'], longRhyme: ['rhyme', 'rhymeEnd'],
    // The words and sentences of these are the narrator's (below).
    teamRead: ['read'], teamWord: ['ask'], teamFill: ['teamFill'], sightHear: ['ask'], sightFill: ['sentence'] };
  const kindWords = {
    word: D.LETTERS.flatMap(l => first(l.words)),
    start: D.LETTERS.flatMap(l => first(l.words)),
    rhyme: D.RHYME_SETS.flatMap(r => first(r.set)),
    sameStart: D.LETTERS.flatMap(l => first(l.words)),
    oddRhyme: D.RHYME_SETS.flatMap(r => first(r.set)),
    family: cvc.concat(first(D.WORD_FAMILIES.flat()), D.MINIMAL_SETS.flat()),
    vowel: cvc,
    ending: cvc,
    spell: cvc.concat(first(D.CCVC), first(D.CVCC), first(D.LONG), first(D.DIGRAPH)),
    longWord: longWords,
    longRhyme: longRhymes.flatMap(r => first(r.set)),
  };
  for (const [look, style] of Object.entries(D.VOICES)) {
    const v = style.tts;
    if (!v) continue;
    for (const l of D.PERSONA[look] || []) for (const t of fills(l)) add(v, t);
    // Calling her over when nothing has been tapped for a while (js/guide.js).
    for (const l of D.LINES.nudge || []) for (const t of fills(l)) add(v, t);
    // Praise, the hints after a miss and the answer shown after a second one
    // (choose in js/game.js), and the present.
    lines(v, ['praise', 'listen', 'showMe', 'tapIt', 'soon', 'again', 'next', 'gift', 'yes', 'keep', 'treasure', 'shelf']);
    // A cheer instead of the praise for answers right in a row (js/album.js).
    lines(v, ['combo', 'combo5', 'comboMore']);
    const kinds = kindsOf(look);
    const asks = new Set();
    for (const k of kinds) {
      lines(v, kindLines[k]);
      for (const w of kindWords[k] || []) asks.add(w);
    }
    // Blending starts with its first steps: "Which picture starts with this
    // sound?" before the pure sound (the narrator's); two sounds ask as blend does.
    if (kinds.has('blend')) lines(v, ['oneSound']);
    // The word in each question, said by whoever asks it (`voiced` in quiz.js).
    for (const w of asks) add(v, w, 0.85);
    // "Which one starts with C?", the letter said by its name (letter houses).
    if (kinds.has('findStart')) for (const lead of D.LINES.findStart) for (const h of D.TOWN_HOUSES.filter(h=>!h.simpleSound)) add(v, `${lead} ${h.letter}?`);
    if (kinds.has('sentence') || kinds.has('meaning')) {
      for (const x of sentences) {
        const [before, after] = x.s.split('{}');
        add(v, before + x.w[0] + after, 0.85);
        add(v, before, 0.85);
        if (after.replace(/[.!?\s]/g, '')) add(v, after, 0.85);
      }
      add(v, 'hmm, hmm', 0.85);
    }
    // A unicorn (car) given as a present: the cave's and the Monster Village's
    // people give them too (rewardChoices in js/game.js, from level 3).
    if (unicorn.has(look) || monsterVillage.has(look) || cloud.has(look)) lines(v, ['newUnicorn']);
    if (monsters.has(look)) lines(v, ['caught'].concat(D.CAVE_LINES ? D.CAVE_LINES.villain : []));
    if (fairies.has(look)) lines(v, ['newFairy']);
    if (look === 'merchant') lines(v, ['shop', 'bought', 'poor', 'poorPond', 'soldOut']);
    if (look === 'stylist') lines(v, ['salon', 'salonDone', 'salonPoor']);
    // Anyone who gives presents (not the cave villains), and the shop.
    const gives = town.has(look) || forest.has(look) || fairies.has(look) || monsterVillage.has(look) || cloud.has(look) || camp.has(look) || D.UNICORN_NPCS.some(n => n.look === look) || look === 'merchant';
    if (gives) for (const t of partShow) add(v, t);
  }
  const robots = D.TITLES.captain.look === 'robot';
  // Village home residents say hello as she comes in (enterDoor in game.js).
  // Their questions are their village's, recorded above by their look.
  for (const h of D.VILLAGE_HOMES) for (const l of D.HOME_HELLO[h.theme]) for (const t of fills(l)) add(D.VOICES[h.look].tts, t);
  // Each letter house's host: "This is the C house. C says kuh." (houseHello in game.js)
  for (const h of D.TOWN_HOUSES.filter(h=>!h.simpleSound)) {
    const l = D.LETTERS.find(x => x.letter === h.letter);
    add(D.VOICES[h.look].tts, `This is the ${l.letter} ${robots ? 'workshop' : 'house'}. ${l.letter} says ${l.sound}.`);
    // Once she has every question there right: on to another house (houseSendOff).
    for (const n of D.TOWN_HOUSES.filter(n=>!n.simpleSound)) if (n !== h) for (const t of D.LINES.houseDone || []) {
      add(D.VOICES[h.look].tts, t.replace(/\{letter\}/g, h.letter).replace(/\{next\}/g, n.letter).replace(/\{home\}/g, robots ? 'workshop' : 'house'));
    }
  }
  // The fisherman's game at the pond (js/minigame.js): his lines; the pure
  // sounds and "moon starts with M." are the narrator's, recorded below.
  const fisher = D.TOWN_NPCS.find(n => /fisher/.test(n.look));
  if (fisher && D.LINES.fishAsk) lines(D.VOICES[fisher.look].tts, ['fishHello', 'fishAsk', 'fishDone']);

  // The narrator: words, letters and lines said by nobody in particular.
  const N = D.TTS_NARRATOR;
  for (const x of D.ALBUM_EXTRA_WORDS) add(N, x.w, 0.8);
  const words = new Set();
  for (const l of D.LETTERS) for (const [w] of l.words) words.add(w);
  for (const f of D.WORD_FAMILIES) for (const [w] of f) words.add(w);
  for (const r of D.RHYME_SETS) for (const [w] of r.set) words.add(w);
  for (const list of [D.CVC_A1, D.CVC_A2, D.CCVC, D.CVCC, D.LONG, D.DIGRAPH]) for (const [w] of list) words.add(w);
  for (const x of sentences) { words.add(x.w[0]); x.alike.forEach(w => words.add(w)); x.other.forEach(([w]) => words.add(w)); }
  // Long vowels: every word, its short twin (what she picked, "kit…") and the rhymes.
  for (const w of longWords.concat(first(D.LONG_TWINS), longRhymes.flatMap(r => first(r.set)))) words.add(w);
  // Blending's first steps: the one-sound pictures (what she picked, "dog…",
  // and the answer, "sun!") and the two-sound words.
  for (const w of D.ONE_SOUND.flatMap(x => first(x.words)).concat(first(D.TWO_SOUNDS))) words.add(w);
  // Letter teams (the Cloud Village): every word, and the team's hint after
  // a miss, "O U, like in house!" (teamRule in js/quiz.js).
  for (const g of D.SOUND_TEAMS) {
    for (const [w] of g.words) words.add(w);
    for (const k of g.keys) lines(N, ['teamLike'], { team: g.team.toUpperCase().split('').join(' '), key: k });
  }
  // Sight words (the Word Camp): each as she picked it ("the"; "the!" is the
  // answer) and its sentence.
  for (const w of D.CAMP_WORDS.flat()) words.add(w);
  for (const x of D.CAMP_SENTENCES) add(N, x.s.replace('{}', x.w), 0.85);
  // Words said when she taps a thing on the map (js/touch.js).
  for (const w of D.PROP_WORDS) words.add(w);
  // The Advent calendar's words, one behind each door (js/christmas-play.js).
  for (const [w] of D.ADVENT_WORDS || []) words.add(w);
  // The Christmas decorations and their kinds, said in the decoration box (js/christmas-decor.js).
  for (const k of D.XMAS_DECOR || []) { words.add(k.word); for (const [, w] of k.items) words.add(w); }
  for (const w of words) { add(N, w, 0.8); add(N, `${w}!`, 0.8); }
  for (const l of D.LETTERS) for (const [w] of l.words) add(N, `${w} starts with ${l.letter}.`);
  // Letter names: spelled-out answers.
  for (const l of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') add(N, l, 0.8);
  // Letter sounds (js/quiz.js): "/c/" is the pure sound on its own, for
  // spelling tiles and sounding a word out; "C says kuh." after a wrong letter.
  const soundOf = l => D.PART_SOUNDS[l] || (D.LETTERS.find(x => x.letter === l.toUpperCase()) || {}).sound;
  for (const l of 'abcdefghijklmnopqrstuvwxyz') {
    const s = soundOf(l);
    if (!s) continue;
    add(N, `/${l}/`, 0.8);
    add(N, `${l.toUpperCase()} says ${s}.`);
  }
  // Letter pairs with one sound (sh, ck...) on spelling tiles.
  for (const g of Object.keys(D.PART_SOUNDS)) if (g.length > 1) add(N, `/${g}/`, 0.8);
  lines(N, ['levelUp'].concat((D.CAVE_LINES && D.CAVE_LINES.narrator) || []));
  for (const r of D.RHYME_SETS.concat(D.LONG_RHYMES)) for (const [a] of r.set) for (const [b] of r.set) if (a !== b) add(N, `${a}, ${b}!`, 0.9);
  // The odd one of an oddRhyme question, said after the rhyming two ("dog
  // doesn't rhyme."): a rhyme picture she names for sure (pic 2 in every
  // list, not a weak or unsure one, as sureRhymes in js/quiz.js).
  const unsure = new Set([...D.WEAK_PICTURES, ...D.LONG_RHYME_UNSURE].concat([D.CVC_A1, D.CVC_A2, D.CCVC, D.CVCC, D.LONG, D.DIGRAPH]
    .flat().concat(D.LONG_VOWELS.flatMap(g => g.words)).filter(x => x[2] < 2).map(([w]) => w)));
  for (const r of D.RHYME_SETS) for (const [w] of r.set) if (!unsure.has(w)) add(N, `${w} doesn't rhyme.`);
  // What makes a vowel say its name, after a miss on a long vowel: "Magic e
  // makes the A say its name!", "O A says O!" (rule in js/quiz.js).
  for (const g of D.LONG_VOWELS) {
    if (g.team.includes('_')) lines(N, ['magicE'], { letter: g.says });
    else lines(N, ['vowelTeam'], { team: g.team.toUpperCase().split('').join(' '), letter: g.says });
  }
  // Christmas play (js/christmas-play.js): Santa's own lines in his voice,
  // the narrator's for the hunt, the room's tree, stocking and calendar.
  if (D.VOICES.santa) lines(D.VOICES.santa.tts, ['santaThanks', 'santaStocking']);
  lines(N, ['xmFoundGift', 'xmFoundNose', 'xmRudolphSad', 'xmRudolph', 'xmTree', 'xmTreeEmpty', 'xmHang', 'xmWait', 'xmAdventDone', 'xmRoll', 'xmWhee'].filter(k => D.LINES[k]));
  if (D.LINES.xmDoor) for (let n = 1; n <= D.ADVENT_WORDS.length; n++) lines(N, ['xmDoor'], { n });
  lines(N, ['start', 'castle', 'room', 'dressup', 'yes', 'forest', 'unicorn', 'dungeon', 'mount', 'dismount', 'upstairs', 'fairyland', 'knock', 'monster', 'tower', 'tower2', 'cloud', 'sight', 'halloween', 'halloweenHi', 'christmas', 'christmasHi', 'christmasHo']);
  // Her growing fairy friend (js/friend.js) and the town going to sleep (js/guide.js).
  lines(N, ['friendHello', 'friendEmpty', 'friendGrow', 'sleep'].filter(k => D.LINES[k]));
  // The villages' little games (js/village-games.js): the narrator says
  // what to do as one starts and hands over the coins. Everything else in
  // them is the host's own question lines and the narrator's words and
  // sounds, listed above.
  lines(N, ['miniRhyme', 'miniSpell', 'miniBlend', 'miniRead', 'miniDone', 'miniSound'].filter(k => D.LINES[k]));
  // The sound magic (js/blend-magic.js): its hello, 🐢, 🐇 and the pop, and
  // blending's two-sound step opening.
  lines(N, ['magicHello', 'magicSlow', 'magicFast', 'magicPop', 'blendTwo'].filter(k => D.LINES[k]));
  // Today's adventures and the treasure chest (js/quest.js). Tapping a
  // quest's picture says its word, which is recorded with the words below.
  lines(N, ['questHello', 'questReady', 'questChest'].filter(k => D.LINES[k]));
  for (const t of partShow) add(N, t);
  for (const l of D.TOWN_HOUSES.filter(h=>!h.simpleSound)) lines(N, ['house'], { letter: l.letter });
  // Gates opening, medals and the sticker album (js/album.js). A sticker says
  // what its word starts with, unless it starts with two letters that make
  // one sound (chair, ship, three) or one that sounds like another (one).
  lines(N, ['openForest', 'openFairy', 'openUnicorn', 'openDungeon', 'openMonster', 'openCloud', 'medalVillage', 'album']);
  for (const l of D.TOWN_HOUSES.filter(h=>!h.simpleSound)) lines(N, ['medalHouse'], { letter: l.letter });
  const stickers = [...D.WORD_FAMILIES.flat(), ...D.RHYME_SETS.flatMap(r => r.set), ...sentences.map(x => x.w),
    ...[D.CVC_A1, D.CVC_A2, D.CCVC, D.CVCC, D.LONG, D.DIGRAPH].flat(), ...D.LONG_VOWELS.flatMap(g => g.words), ...D.LONG_RHYMES.flatMap(r => r.set),
    ...D.ONE_SOUND.flatMap(x => x.words), ...D.TWO_SOUNDS].map(([w]) => w);
  for (const w of stickers) if (/^[a-z]+$/.test(w) && !/^(ch|sh|th|wh|ph|gh|kn|wr)/.test(w) && w !== 'one') add(N, `${w} starts with ${w[0].toUpperCase()}.`);
  for (const stars of [D.FOREST_STARS, D.UNICORN_STARS, D.DUNGEON_STARS, D.FAIRY_STARS, D.FAIRY_STARS_BEFORE, D.MONSTER_STARS, D.CLOUD_STARS]) lines(N, ['locked'], { stars });
  // The train (js/train.js).
  lines(N, ['trainHello', 'trainGo']);
  for (const t of robots ? [D.TITLES.captain] : Object.values(D.TITLES)) add(N, `${t.en} ${D.PLAYER.spoken}!`);

  // The royal library: the librarian's welcome, then the narrator reads each
  // book a sentence at a time and asks its questions (js/library.js).
  for (const l of B.BOOK_LINES.welcome.concat(B.BOOK_LINES.invite)) for (const t of fills(l)) add(D.VOICES.librarian.tts, t);
  for (const k of ['quiz', 'right', 'tryAgain', 'reveal', 'done', 'theEnd']) for (const l of B.BOOK_LINES[k]) for (const t of fills(l)) add(N, t);
  for (const b of B.BOOKS) {
    // Independent story pages and sentence help use these same clips.
    add(N, `${b.title}.`, 0.85);
    for (const p of b.pages) for (const s of B.bookSentences(p.text)) add(N, s, 0.85);
    for (const q of b.quiz) {
      add(N, q.q);
      for (const o of q.options) add(N, B.bookSpoken(o), 0.85);
    }
  }
  // The books she reads herself: a word she taps is said whole ("cat!"), a
  // sight word as it is ("the"), and ▶ reads the page slowly (js/library.js).
  for (const k of ['selfStart', 'selfLocked', 'selfDone']) for (const l of B.BOOK_LINES[k]) for (const t of fills(l)) add(N, t);
  for (const b of B.DECODABLE_BOOKS) {
    for (const p of b.pages) {
      add(N, p.text, 0.85);
      for (const t of B.decodeTokens(p.text)) {
        if (t.sight || !t.level) add(N, t.word === 'I' ? t.word : t.word.toLowerCase(), 0.8);
        else add(N, `${t.word.toLowerCase()}!`, 0.8);
      }
    }
  }
}
for (const edition of ['princess', 'captain']) collect(loadData(edition));

// Pure letter sounds: the narrator's "/m/" (a spelling tile, or spliced into
// "M says mmm." by whoever says it) is cut from the narrator's own words, so
// it records every anchor word of tools/letter-sounds.json too.
const N = loadData('princess').TTS_NARRATOR;
const SOUNDS = JSON.parse(fs.readFileSync(path.join(__dirname, 'letter-sounds.json'), 'utf8')).sounds;
for (const [key, s] of Object.entries(SOUNDS)) {
  add(N, `/${key}/`, 0.8);
  for (const [word] of s.anchors) if (!out.has(`${N}|${word}`)) add(N, word, 0.8);
}

const list = [...out.values()];
fs.writeFileSync(path.join(__dirname, 'tts-phrases.json'), JSON.stringify(list, null, 0));
const per = {};
for (const x of list) per[x.voice] = (per[x.voice] || 0) + 1;
console.log(list.length, 'phrases', per);
