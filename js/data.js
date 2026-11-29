// Phonics content, rewards and characters for PixelTown.
// Everything a parent might want to tweak lives in this file.

// Which game this is: 'princess' (the original) or 'captain' (the robot
// edition). Chosen on the login screen; ?edition=captain overrides it.
const EDITION = (() => {
  try {
    const q = /[?&]edition=(\w+)/.exec(location.search);
    const e = q ? q[1] : localStorage.getItem('pixeltown-edition');
    return e === 'captain' ? 'captain' : 'princess';
  } catch (e) { return 'princess'; }
})();
const isCaptain = () => EDITION === 'captain';

// Scene builders for the captain edition, by scene name (js/captain-*.js
// fill this in). A scene without one uses the princess builder.
const CAPTAIN_SCENES = {};

// The hero's name and title, chosen on the start screen and saved.
// `spoken` is read by the English voice, `shown` is on screen.
// `look` is 'girl' or 'boy': which hero sprite and wardrobe she or he gets.
const PLAYER = { spoken: 'Yuna', shown: I18n.t('data.yuna'), title: 'princess', look: 'girl' };
if (isCaptain()) Object.assign(PLAYER, { spoken: 'Max', shown: I18n.t('data.max'), title: 'captain', look: 'robot' });

// Use the parent's English spelling for personalized labels in the English UI.
const playerDisplayName = () => I18n.language === 'en' ? PLAYER.spoken : PLAYER.shown;

// Titles the hero can pick. `en` is what villagers call her, `label` is the localized display title.
// A title with a `look` decides the hero's look; the others let you choose.
const TITLES = {
  princess: { label: I18n.t('data.princess'),   en: 'Princess', icon: '👸', look: 'girl' },
  prince:   { label: I18n.t('data.prince'),   en: 'Prince',   icon: '🤴', look: 'boy' },
  queen:    { label: I18n.t('data.queen'),   en: 'Queen',    icon: '👑', look: 'girl' },
  king:     { label: I18n.t('data.king'),     en: 'King',     icon: '🤴', look: 'boy' },
  knight:   { label: I18n.t('data.knight'),   en: 'Knight',   icon: '🛡️' },
  fairy:    { label: I18n.t('data.fairy'),   en: 'Fairy',    icon: '🧚', look: 'girl' },
  wizard:   { label: I18n.t('data.wizard'), en: 'Wizard',   icon: '🧙' },
  explorer: { label: I18n.t('data.explorer'), en: 'Explorer', icon: '🧭' },
  captain:  { label: isCaptain() ? I18n.t('data.captain') : I18n.t('data.captain2'), en: 'Captain', icon: isCaptain() ? '🤖' : '⚓', look: isCaptain() ? 'robot' : undefined },
};

// Place names, shown on signs and when she arrives. Values may be functions
// of the hero (her room carries her name); use place(key).
const PLACES = isCaptain() ? {
  town: I18n.t('data.robotTown'), forest: I18n.t('data.dinosaurVillage'), fairy: I18n.t('data.droneVillage'), unicorn: I18n.t('data.carVillage'), dungeon: I18n.t('data.villainCave'),
  castle: I18n.t('data.captainHeadquarters'), castle2: I18n.t('data.headquartersUpstairs'), library: I18n.t('data.headquartersLibrary'), room: () => I18n.t('data.captainSRoom'), shop: I18n.t('data.partsShop'),
  game: I18n.t('account.robotTown'),
} : {
  town: I18n.t('data.phonicsTown'), forest: I18n.t('data.starlightForestVillage'), fairy: I18n.t('data.fairyVillage'), unicorn: I18n.t('data.unicornVillage'), dungeon: I18n.t('data.crystalCave'),
  castle: () => I18n.t('data.sCastle', TITLES[PLAYER.title].label), castle2: I18n.t('data.castleUpstairs'), library: I18n.t('data.royalLibrary'), room: () => I18n.t('data.sRoom', playerDisplayName()), shop: I18n.t('data.starlightShop'),
  game: I18n.t('account.phonicsTown'),
};
const place = key => (typeof PLACES[key] === 'function' ? PLACES[key]() : PLACES[key]);
// Just the name, without its emoji.
const placeName = key => place(key).replace(/^[^\p{L}]+\s/u, '');

// Letters and words. `sound` is what the speech engine says for the
// letter sound; short spellings like "buh" work better than IPA.
// The original word curriculum. All 26 house displays are in HOUSE_LETTERS.
const LETTERS = [
  { letter: 'A', sound: 'ah',  color: '#ff7a8a', words: [['apple', '🍎'], ['ant', '🐜'], ['alligator', '🐊'], ['ambulance', '🚑'], ['avocado', '🥑'], ['anchor', '⚓'], ['astronaut', '👨‍🚀'], ['arrow', '🏹']] },
  { letter: 'B', sound: 'buh', color: '#6fa8ff', words: [['bus', '🚌'], ['ball', '⚽'], ['banana', '🍌'], ['bear', '🐻'], ['bird', '🐦'], ['book', '📖'], ['boat', '⛵'], ['butterfly', '🦋']] },
  { letter: 'C', sound: 'kuh', color: '#ffb347', words: [['cat', '🐱'], ['car', '🚗'], ['cake', '🎂'], ['cow', '🐮'], ['corn', '🌽'], ['carrot', '🥕'], ['cookie', '🍪'], ['camel', '🐫']] },
  { letter: 'D', sound: 'duh', color: '#a78bfa', words: [['dog', '🐶'], ['duck', '🦆'], ['drum', '🥁'], ['dolphin', '🐬'], ['door', '🚪'], ['dinosaur', '🦕'], ['donut', '🍩'], ['dragon', '🐉']] },
  { letter: 'F', sound: 'fff', color: '#5cc98a', words: [['fish', '🐟'], ['frog', '🐸'], ['fox', '🦊'], ['flag', '🚩'], ['fire', '🔥'], ['foot', '🦶'], ['fork', '🍴'], ['fairy', '🧚']] },
  { letter: 'G', sound: 'guh', color: '#f59ec8', words: [['goat', '🐐'], ['grapes', '🍇'], ['gift', '🎁'], ['guitar', '🎸'], ['gorilla', '🦍'], ['ghost', '👻'], ['glasses', '👓'], ['girl', '👧']] },
  { letter: 'H', sound: 'hhh', color: '#ff9a6b', words: [['hat', '🎩'], ['horse', '🐴'], ['house', '🏠'], ['heart', '❤️'], ['hippo', '🦛'], ['hammer', '🔨'], ['honey', '🍯'], ['helicopter', '🚁']] },
  { letter: 'M', sound: 'mmm', color: '#ff6fb5', words: [['moon', '🌙'], ['monkey', '🐵'], ['milk', '🥛'], ['mouse', '🐭'], ['mushroom', '🍄'], ['map', '🗺️'], ['mango', '🥭'], ['mountain', '⛰️']] },
  { letter: 'N', sound: 'nnn', color: '#7fd4d9', words: [['nose', '👃'], ['nut', '🥜'], ['net', '🥅'], ['nine', '9️⃣'], ['noodles', '🍜'], ['notebook', '📓'], ['newspaper', '📰']] },
  { letter: 'P', sound: 'puh', color: '#e48a5c', words: [['pig', '🐷'], ['pizza', '🍕'], ['penguin', '🐧'], ['panda', '🐼'], ['popcorn', '🍿'], ['pumpkin', '🎃'], ['pencil', '✏️'], ['pineapple', '🍍']] },
  { letter: 'S', sound: 'sss', color: '#4cc3d9', words: [['sun', '☀️'], ['snake', '🐍'], ['star', '⭐'], ['sock', '🧦'], ['spoon', '🥄'], ['strawberry', '🍓'], ['snowman', '⛄'], ['spider', '🕷️']] },
  { letter: 'T', sound: 'tuh', color: '#c39bff', words: [['tiger', '🐯'], ['tree', '🌳'], ['turtle', '🐢'], ['tomato', '🍅'], ['train', '🚂'], ['tent', '⛺'], ['tooth', '🦷'], ['taxi', '🚕']] },
  { letter: 'L', sound: 'lll', color: '#9bd36b', words: [['lion', '🦁'], ['leaf', '🍃'], ['lemon', '🍋'], ['ladybug', '🐞'], ['lollipop', '🍭'], ['lizard', '🦎'], ['lock', '🔒'], ['llama', '🦙']] },
  { letter: 'R', sound: 'rrr', color: '#ff8f8f', words: [['rabbit', '🐰'], ['rainbow', '🌈'], ['ring', '💍'], ['robot', '🤖'], ['rocket', '🚀'], ['rose', '🌹'], ['rooster', '🐓'], ['raccoon', '🦝']] },
];

// Keep the established quiz curriculum unchanged. Extra alphabet homes have
// their own picture-word lessons; X uses familiar words ending in /ks/.
const HOUSE_LETTERS = LETTERS.concat([
  {letter:'E',sound:'eh',color:'#efa080',words:[['egg','🥚'],['elephant','🐘']]},
  {letter:'I',sound:'ih',color:'#85bfdc',words:[['insect','🦗']]},
  {letter:'J',sound:'juh',color:'#bb9bd9',words:[['juice','🧃'],['jet','✈️']]},
  {letter:'K',sound:'kuh',color:'#dcad6d',words:[['kite','🪁'],['key','🔑'],['kiwi','🥝']]},
  {letter:'O',sound:'aw',color:'#edaa72',words:[['octopus','🐙'],['ox','🐂']]},
  {letter:'Q',sound:'kwuh',color:'#ba9cdc',words:[['queen','👸'],['quilt','🛏️']]},
  {letter:'U',sound:'uh',color:'#e4a1b8',words:[['umbrella','☂️'],['up','⬆️']]},
  {letter:'V',sound:'vvv',color:'#84bda9',words:[['violin','🎻'],['van','🚐'],['volcano','🌋']]},
  {letter:'W',sound:'wuh',color:'#83bcd7',words:[['watermelon','🍉'],['web','🕸️']]},
  {letter:'X',sound:'ks',color:'#c99cc9',ending:true,words:[['fox','🦊'],['box','📦'],['six','6️⃣']]},
  {letter:'Y',sound:'yuh',color:'#d9bc6b',words:[['yoyo','🪀'],['yarn','🧶']]},
  {letter:'Z',sound:'zzz',color:'#a6bb87',words:[['zero','0️⃣'],['zebra','🦓']]},
]);
const houseLetter = L => HOUSE_LETTERS.find(l=>l.letter===L);
// Alphabet-album words, separate from sound-matching questions. Xylophone
// begins with /z/; neither word teaches the X house's ending /ks/ sound.
const ALBUM_EXTRA_WORDS = [
  {w:'xylophone',e:'🎵',L:'X'},
  {w:'x-ray',label:'X-ray',e:'🦴',L:'X'},
];
const NEIGHBORHOODS = {
  riverside: { name: 'district.riverside', icon:'🌊', color:'#78b8c8',
    entrance: { cols:[8,9], row:3 }, townReturn:{c:8,r:6}, start:{c:15,r:29} },
};
for (const [key, district] of Object.entries(NEIGHBORHOODS)) PLACES[key] = I18n.t(district.name);

// Optional recorded audio. Set to true and drop files into audio/ as
//   audio/letters/b.mp3  (the letter sound, e.g. "buh")
//   audio/words/bus.mp3  (the whole word)
// Any missing file falls back to the browser's speech voice.
const USE_RECORDINGS = false;

// ---- Princess wardrobe ---------------------------------------------------
// Items marked `girl` or `boy` only suit that look; the rest suit both.
// `forest`, `unicorn` and `fairy` items are that village's own treasures:
// its folk give them before anything else, and nobody in town does (the
// forest's also come from the villages past it; rewardChoices in
// js/game.js). Every item is drawn in js/sprites.js.

// [main, shade, light, trim]
const DRESS_COLORS = {
  pink:     { name: I18n.t('captain-hero.pink'),   icon: '💗', c: ['#ff8fc0', '#e0609a', '#ffc8e0', '#ffd34d'] },
  lavender: { name: I18n.t('captain-hero.purple'),   icon: '💜', c: ['#b9a0ff', '#8f70e0', '#e0d4ff', '#ffd34d'] },
  sky:      { name: I18n.t('captain-hero.skyBlue'),   icon: '🩵', c: ['#8fd3ff', '#5aa6e0', '#d4f0ff', '#ffffff'] },
  mint:     { name: I18n.t('captain-hero.mint'),   icon: '💚', c: ['#8fe8c4', '#4fbf90', '#d4fff0', '#ffd34d'] },
  gold:     { name: I18n.t('captain-hero.gold'),   icon: '💛', c: ['#ffd66b', '#e0a83a', '#fff2b8', '#ffffff'] },
  snow:     { name: I18n.t('captain-hero.white'),   icon: '🤍', c: ['#ffffff', '#d4d4f0', '#ffffff', '#9fd4ff'] },
  rose:     { name: I18n.t('captain-hero.red'),   icon: '❤️', c: ['#ff6b7f', '#cf3f57', '#ffb4c0', '#ffd34d'] },
  peach:    { name: I18n.t('data.peach'), icon: '🍑', c: ['#ffb89a', '#e8866a', '#ffe0d2', '#ffffff'] },
  orange:   { name: I18n.t('captain-hero.orange'),   icon: '🧡', c: ['#ffa04a', '#e0702a', '#ffd4a8', '#ffffff'] },
  green:    { name: I18n.t('captain-hero.green'),   icon: '🌿', c: ['#6fcf6a', '#3f9a4a', '#c4f4b8', '#ffd34d'] },
  aqua:     { name: I18n.t('data.aqua'),   icon: '🌊', c: ['#4fd0d8', '#2a9cb0', '#c0f4f8', '#ffffff'] },
  navy:     { name: I18n.t('data.navy'),   icon: '💙', c: ['#4a68d0', '#2e449c', '#9ab2ff', '#ffd34d'] },
  berry:    { name: I18n.t('data.plum'),   icon: '🍇', c: ['#c860c0', '#963a94', '#f0b4ec', '#ffd34d'] },
  choco:    { name: I18n.t('data.chocolate'),   icon: '🍫', c: ['#a8704a', '#7a4a30', '#e0b48a', '#ffd34d'] },
  black:    { name: I18n.t('captain-hero.black'),   icon: '🖤', c: ['#4a4560', '#2e2a40', '#7a7494', '#ffd34d'] },
  night:    { name: I18n.t('data.midnightBlue'), icon: '🌌', c: ['#5a5ab8', '#3a3a86', '#9a9ae8', '#ffd34d'], forest: true },
};
// Dresses for a girl; tunics, coats, suits, armour and robes for a boy,
// in the colour above.
const DRESS_SHAPES = {
  ballgown: { name: I18n.t('data.ballGown'), icon: '👗', girl: true },
  long:     { name: I18n.t('data.longDress'),     icon: '👘', girl: true },
  tutu:     { name: I18n.t('data.balletDress'),   icon: '🩰', girl: true },
  party:    { name: I18n.t('data.partyDress'),   icon: '🎀', girl: true },
  cake:     { name: I18n.t('data.layeredDress'),   icon: '🧁', girl: true },
  mermaid:  { name: I18n.t('data.mermaidDress'),   icon: '🧜', girl: true },
  hanbok:   { name: I18n.t('data.floralHanbok'),       icon: '🎎', girl: true },
  petal:    { name: I18n.t('data.petalDress'),   icon: '🌷', girl: true, fairy: true },
  tunic:    { name: I18n.t('data.knightSTunic'),     icon: '👕', boy: true },
  coat:     { name: I18n.t('data.princeSCoat'),     icon: '🧥', boy: true },
  robe:     { name: I18n.t('data.kingSRobe'),     icon: '🥻', boy: true },
  suit:     { name: I18n.t('data.smartSuit'),     icon: '🤵', boy: true },
  armour:   { name: I18n.t('data.knightSArmour'),     icon: '🛡️', boy: true },
  sailor:   { name: I18n.t('data.sailorSuit'),      icon: '⚓', boy: true },
  dopo:     { name: I18n.t('data.boySHanbok'),     icon: '🎎', boy: true },
  explorer: { name: I18n.t('data.explorerOutfit'),     icon: '🧭', boy: true },
  wizard:   { name: I18n.t('data.wizardSRobe'),   icon: '🧙', boy: true },
  leaf:     { name: I18n.t('data.leafTunic'),     icon: '🍃', boy: true, fairy: true },
};
const HEADWEAR = {
  none:    { name: I18n.t('captain-drone.none'),       icon: '' },
  tiara:   { name: I18n.t('data.sparklingTiara'), icon: '💎', girl: true },
  crown:   { name: I18n.t('data.goldenCrown'),   icon: '👑' },
  flowers: { name: I18n.t('data.flowerCrown'),     icon: '🌸', girl: true },
  bow:     { name: I18n.t('data.bigRibbon'),     icon: '🎀', girl: true },
  heartband: { name: I18n.t('data.heartHeadband'), icon: '💖', girl: true },
  bunny:   { name: I18n.t('data.bunnyHeadband'), icon: '🐰', girl: true },
  kitty:   { name: I18n.t('data.catHeadband'), icon: '🐱', girl: true },
  butterfly: { name: I18n.t('data.butterflyClip'),   icon: '🦋', girl: true },
  starpins: { name: I18n.t('data.starHairClip'),  icon: '⭐', girl: true },
  sunhat:  { name: I18n.t('data.strawHat'),    icon: '👒', girl: true },
  circlet: { name: I18n.t('data.princeSCirclet'),     icon: '💫', boy: true },
  kingcrown: { name: I18n.t('data.kingSCrown'), icon: '👑', boy: true },
  feather: { name: I18n.t('data.featherHat'),   icon: '🎩', boy: true },
  helmet:  { name: I18n.t('data.knightSHelmet'),   icon: '⛑️', boy: true },
  pirate:  { name: I18n.t('data.pirateHat'),   icon: '🏴‍☠️', boy: true },
  wizardhat: { name: I18n.t('data.wizardHat'), icon: '🧙', boy: true },
  safari:  { name: I18n.t('data.explorerHat'), icon: '🤠', boy: true },
  cap:     { name: I18n.t('data.baseballCap'),   icon: '🧢', boy: true },
  gat:     { name: I18n.t('data.traditionalGat'),     icon: '🎩', boy: true },
  horn:    { name: I18n.t('data.unicornHorn'),   icon: '🦄', unicorn: true },
};
const HAND_ITEMS = {
  none:    { name: I18n.t('captain-drone.none'),     icon: '' },
  wand:    { name: I18n.t('data.starWand'), icon: '🪄', girl: true },
  bouquet: { name: I18n.t('data.bouquet'),   icon: '💐', girl: true },
  heartwand: { name: I18n.t('data.heartWand'), icon: '💗', girl: true },
  moonwand: { name: I18n.t('data.moonWand'), icon: '🌙', girl: true },
  parasol: { name: I18n.t('data.laceParasol'), icon: '⛱️', girl: true },
  fan:     { name: I18n.t('data.taegeukFan'), icon: '🪭', girl: true },
  teddy:   { name: I18n.t('data.teddyBear'),   icon: '🧸' },
  balloon: { name: I18n.t('data.redBalloon'), icon: '🎈' },
  sword:   { name: I18n.t('data.braveSword'), icon: '🗡️', boy: true },
  sceptre: { name: I18n.t('data.goldenSceptre'),   icon: '🔱', boy: true },
  starsword: { name: I18n.t('data.starlightSword'), icon: '🌟', boy: true, forest: true },
  shield:  { name: I18n.t('data.knightSShield'), icon: '🛡️', boy: true },
  bow:     { name: I18n.t('data.woodenBow'),   icon: '🏹', boy: true },
  staff:   { name: I18n.t('data.magicStaff'), icon: '🔮', boy: true },
  telescope: { name: I18n.t('captain-hero.telescope'),  icon: '🔭', boy: true },
  flag:    { name: I18n.t('data.flag'),      icon: '🚩', boy: true },
};
// Things worn on the back.
const BACK_ITEMS = {
  none:  { name: I18n.t('captain-drone.none'),       icon: '' },
  wings: { name: I18n.t('data.fairyWings'),   icon: '🧚', forest: true, girl: true },
  cape:  { name: I18n.t('data.starlightCape'),   icon: '✨', forest: true },
  angel: { name: I18n.t('data.angelWings'),   icon: '🪽', girl: true },
  butterfly: { name: I18n.t('data.butterflyWings'), icon: '🦋', fairy: true, girl: true },
  redcape: { name: I18n.t('data.knightSCape'), icon: '🦸', boy: true },
  dragon: { name: I18n.t('data.dragonWings'),    icon: '🐉', forest: true, boy: true },
  rainbow: { name: I18n.t('data.rainbowCape'), icon: '🌈', unicorn: true },
};
const HAIR_COLORS = {
  brown: { name: I18n.t('data.brownHair'), icon: '🤎', c: ['#7a4a2e', '#a8703f'] },
  black: { name: I18n.t('data.blackHair'), icon: '🖤', c: ['#2e2433', '#5a4663'] },
  gold:  { name: I18n.t('data.blondeHair'), icon: '💛', c: ['#f0bb45', '#ffe08a'] },
  pink:  { name: I18n.t('data.pinkHair'), icon: '🌷', c: ['#ff94c4', '#ffd0e6'] },
  red:   { name: I18n.t('data.redHair'), icon: '🍎', c: ['#d0583a', '#f4905e'] },
  blue:  { name: I18n.t('data.blueHair'), icon: '💙', c: ['#4a72d8', '#8ab0ff'] },
  purple: { name: I18n.t('data.purpleHair'), icon: '💜', c: ['#8a5ad0', '#c4a2ff'] },
  mint:  { name: I18n.t('data.mintHair'), icon: '🌱', c: ['#3fb498', '#9aecd4'] },
};
// Hairstyles: the shape of her hair, cut at the hair salon in town
// (js/salon.js) for stars, then hers to wear like the rest. A girl's and a
// boy's styles each suit that look only. Drawn by HAIR_STYLE_ART in
// js/sprites.js.
const HAIR_STYLES = {
  long:     { name: I18n.t('data.longStraightHair'),   icon: '💁‍♀️', girl: true },
  bob:      { name: I18n.t('data.bobHaircut'),    icon: '✂️', girl: true },
  pigtails: { name: I18n.t('data.pigtails'), icon: '🎀', girl: true },
  ponytail: { name: I18n.t('data.ponytail'),    icon: '🎗️', girl: true },
  bun:      { name: I18n.t('data.bun'),      icon: '🍡', girl: true },
  braids:   { name: I18n.t('data.braids'),   icon: '🥨', girl: true },
  curly:    { name: I18n.t('data.curlyHair'),    icon: '🌀', girl: true },
  short:    { name: I18n.t('data.shortHair'),   icon: '💇‍♂️', boy: true },
  spiky:    { name: I18n.t('data.spikyHair'),   icon: '⚡', boy: true },
  curls:    { name: I18n.t('data.curlyFringe'), icon: '🌀', boy: true },
  shaggy:   { name: I18n.t('data.shaggyHair'), icon: '🦁', boy: true },
};

// Treasures are not worn: they stand on the treasure shelf, the wardrobe's
// last tab. Each one is a present like the clothes.
const TREASURES = {
  shell:    { name: I18n.t('data.seashell'), icon: '🐚' },
  gem:      { name: I18n.t('data.sparklingJewel'),  icon: '💎' },
  orb:      { name: I18n.t('data.crystalBall'),  icon: '🔮' },
  yoyo:     { name: I18n.t('data.yoYo'),       icon: '🪀' },
  kite:     { name: I18n.t('data.traditionalKite'),     icon: '🪁' },
  puzzle:   { name: I18n.t('data.puzzle'),       icon: '🧩' },
  doll:     { name: I18n.t('data.woodenDoll'),  icon: '🪆' },
  carousel: { name: I18n.t('data.carousel'),   icon: '🎠' },
  piano:    { name: I18n.t('data.littlePiano'), icon: '🎹' },
  violin:   { name: I18n.t('data.violin'),   icon: '🎻' },
  trumpet:  { name: I18n.t('data.trumpet'),     icon: '🎺' },
  drum:     { name: I18n.t('data.littleDrum'),    icon: '🥁' },
  paints:   { name: I18n.t('data.paints'),       icon: '🎨' },
  clover:   { name: I18n.t('data.fourLeafClover'), icon: '🍀' },
  key:      { name: I18n.t('data.goldenKey'),  icon: '🗝️' },
  compass:  { name: I18n.t('data.compass'),     icon: '🧭' },
  bell:     { name: I18n.t('data.silverBell'),     icon: '🔔' },
  boat:     { name: I18n.t('data.toyBoat'),  icon: '⛵' },
  mirror:   { name: I18n.t('data.handMirror'),     icon: '🪞' },
  cupcake:  { name: I18n.t('data.cupcake'),   icon: '🧁' },
  shroom:   { name: I18n.t('data.glowingMushroom'),  icon: '🍄', forest: true },
  acorn:    { name: I18n.t('data.acorn'),     icon: '🌰', forest: true },
  marble:   { name: I18n.t('data.rainbowMarble'), icon: '🌈', unicorn: true },
  plush:    { name: I18n.t('data.unicornToy'), icon: '🦄', unicorn: true },
  teapot:   { name: I18n.t('data.fairyTeapot'), icon: '🫖', fairy: true },
  tulip:    { name: I18n.t('data.tulipPot'),  icon: '🌷', fairy: true },
};

// Unicorns to ride. These only come from the Unicorn Village.
//   body, shade, mane colours (top to bottom), horn
const UNICORNS = {
  none:     { name: I18n.t('captain-car.noRide'),       icon: '' },
  snow:     { name: I18n.t('data.cloudUnicorn'),   icon: '🤍', unicorn: true, body: '#ffffff', shade: '#d8d4f0', mane: ['#ff9ec4', '#b9a0ff', '#8fd3ff'], horn: '#ffd34d' },
  pink:     { name: I18n.t('data.candyflossUnicorn'), icon: '💗', unicorn: true, body: '#ffd0e6', shade: '#f0a0c8', mane: ['#ff6fa8', '#ffffff', '#ff6fa8'], horn: '#ffe08a' },
  lavender: { name: I18n.t('data.lavenderUnicorn'), icon: '💜', unicorn: true, body: '#e4d8ff', shade: '#b9a0f0', mane: ['#8f70e0', '#ff9ec4', '#8f70e0'], horn: '#ffffff' },
  sky:      { name: I18n.t('data.skyUnicorn'),   icon: '🩵', unicorn: true, body: '#d4f0ff', shade: '#9ccce8', mane: ['#5aa6e0', '#ffffff', '#5aa6e0'], horn: '#ffd34d' },
  mint:     { name: I18n.t('data.mintUnicorn'),   icon: '💚', unicorn: true, body: '#d8fff0', shade: '#98dcc0', mane: ['#4fbf90', '#ffe066', '#4fbf90'], horn: '#ff9ec4' },
  gold:     { name: I18n.t('data.goldenUnicorn'),   icon: '💛', unicorn: true, body: '#fff2b8', shade: '#e8c870', mane: ['#ff9a6b', '#ffffff', '#ff9a6b'], horn: '#ffffff' },
  rainbow:  { name: I18n.t('data.rainbowUnicorn'), icon: '🌈', unicorn: true, body: '#ffffff', shade: '#dcd8f4', mane: ['#ff6b7f', '#ffb347', '#ffe066', '#5fd08a', '#6fb7ff', '#b98cff'], horn: '#ffd34d' },
  night:    { name: I18n.t('data.moonlightUnicorn'),   icon: '🌙', unicorn: true, body: '#6a6ac8', shade: '#48489a', mane: ['#ffe066', '#ffffff', '#ffe066'], horn: '#ffe066' },
};

const DEFAULT_OUTFIT = { dress: 'pink', shape: 'ballgown', head: 'tiara', hand: 'none', hair: 'brown', style: 'long', back: 'none', ride: 'none' };
// What a boy hero starts in, and what replaces anything that only suits girls.
const DEFAULT_BOY_OUTFIT = { dress: 'sky', shape: 'tunic', head: 'circlet', hand: 'none', hair: 'brown', style: 'short', back: 'none', ride: 'none' };

// ---- People --------------------------------------------------------------

// Villager looks: [hair, skin, shirt, pants/skirt, hat]
const LOOKS = {
  knight:  { hair: '#6b4a2e', shirt: '#b8c4d8', pants: '#6f7f99', hat: 'helmet' },
  flower:  { hair: '#e8a040', shirt: '#ff9ec4', pants: '#ffffff', hat: 'bonnet' },
  granny:  { hair: '#e8e4ee', shirt: '#9f8fd8', pants: '#7d6fb8', hat: 'none' },
  fisher:  { hair: '#4a3628', shirt: '#7fc4e8', pants: '#5a6f8f', hat: 'cap' },
  baker:   { hair: '#8a5a3a', shirt: '#ffffff', pants: '#e8b07a', hat: 'chef' },
  kid:     { hair: '#2e2433', shirt: '#ffd34d', pants: '#5aa6e0', hat: 'none' },
  bard:    { hair: '#c04a4a', shirt: '#5cc98a', pants: '#8a5a3a', hat: 'feather' },
  farmer:  { hair: '#a8703f', shirt: '#ff8f5a', pants: '#6f8f4a', hat: 'straw' },
  king:    { hair: '#8a5a3a', shirt: '#d84a6a', pants: '#7a3a8a', hat: 'crown' },
  queen:   { hair: '#f0bb45', shirt: '#b98cff', pants: '#b98cff', hat: 'crown', gown: true },
  maid:    { hair: '#4a3628', shirt: '#4a4a6a', pants: '#ffffff', hat: 'bonnet' },
  fairy:   { hair: '#ffb0e0', shirt: '#b8f0ff', pants: '#e0c8ff', hat: 'flowerband', gown: true },
  elf:     { hair: '#f0d070', shirt: '#4fb36a', pants: '#3a7a4a', hat: 'leaf' },
  wizard:  { hair: '#e8e4ee', shirt: '#6a4ab8', pants: '#4a3a8a', hat: 'wizard' },
  gnome:   { hair: '#e8e4ee', shirt: '#ff8f5a', pants: '#5a6f8f', hat: 'mushroom' },
  ranger:  { hair: '#4a3628', shirt: '#8a6a3a', pants: '#4a5a3a', hat: 'leaf' },
};

// Outdoor villagers ask about any word.
const TOWN_NPCS = [
  { name: I18n.t('data.gateKnight'), look: 'knight', c: 18, r: 11 },
  { name: I18n.t('data.florist'),   look: 'flower', c: 5,  r: 17 },
  { name: I18n.t('data.grandma'),     look: 'granny', c: 16, r: 18 },
  { name: I18n.t('data.fisherman'), look: 'fisher', c: 27, r: 28 },
  { name: I18n.t('data.baker'), look: 'baker',  c: 12, r: 16 },
  { name: I18n.t('data.littleFriend'),   look: 'kid',    c: 34, r: 19 },
  { name: I18n.t('data.musician'),     look: 'bard',   c: 26, r: 20 },
  { name: I18n.t('data.farmer'), look: 'farmer', c: 9,  r: 31 },
];

// One house per letter. Each house has a resident who asks words for
// its letter. c, r is the house's back corner; houses are 3 x 3 tiles.
// Tall workshops are staggered around the roads so their roofs leave the
// HQ and neighboring buildings visible in the isometric view.
const TOWN_HOUSES = [
  { letter: 'A', c: 3,  r: 11, who: I18n.t('data.appleLady'),   look: 'farmer' },
  { letter: 'B', c: 9,  r: 11, who: I18n.t('data.mrBear'), look: 'baker' },
  { letter: 'C', c: 13, r: 18, who: I18n.t('data.bigSisterCat'),   look: 'flower' },
  { letter: 'D', c: 25, r: 15, who: I18n.t('data.bigBrotherDog'),   look: 'kid' },
  { letter: 'F', c: 29, r: 11, who: I18n.t('data.mrFrog'), look: 'fisher' },
  { letter: 'G', c: 34, r: 11, who: I18n.t('data.giftGivingGrandma'),   look: 'granny' },
  { letter: 'H', c: 3,  r: 23, who: I18n.t('data.hatMaker'),   look: 'bard' },
  { letter: 'M', c: 9,  r: 23, who: I18n.t('data.moonLady'),     look: 'maid' },
  { letter: 'N', c: 13, r: 23, who: I18n.t('data.acornFriend'),   look: 'kid' },
  { letter: 'P', c: 22, r: 23, who: I18n.t('data.pizzaChef'),   look: 'baker' },
  { letter: 'S', c: 27, r: 23, who: I18n.t('data.starLady'),     look: 'flower' },
  { letter: 'T', c: 33, r: 23, who: I18n.t('data.tigerKnight'), look: 'knight' },
];

// Smaller, two-tile homes: twelve in town and fourteen beside the river. Existing house
// identities/medals remain stable; Robot Town keeps its twelve workshops.
if (!isCaptain()) {
  const old = Object.fromEntries(TOWN_HOUSES.map(h=>[h.letter,h]));
  const townLots = [[3,7],[3,16],[3,25],[8,32],[14,33],
    [25,35],[34,34],[34,25],[34,16],[30,5],[8,24],[29,10]];
  // Keep the two vacated plots together as an open green beside the river.
  const riverLots = [3,10,18,25].flatMap(r=>[3,9,21,27].map(c=>[c,r])).slice(2);
  const looks = ['flower','farmer','baker','granny','kid','bard','maid'];
  const homes = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((letter,i)=>{
    const [c,r]=i<12?townLots[i]:riverLots[i-12], prior=old[letter];
    return Object.assign({},prior||{letter,who:I18n.t('district.resident',letter),look:looks[i%looks.length]},
      {c,r,w:2,d:2,scene:i<12?'town':'riverside',simpleSound:!prior});
  });
  TOWN_HOUSES.splice(0,TOWN_HOUSES.length,...homes);
  const people = { knight:[18,11], flower:[10,21], granny:[21,24], fisher:[28,27],
    baker:[14,21], kid:[31,20], bard:[23,23], farmer:[11,30] };
  for (const npc of TOWN_NPCS) { const [c,r]=people[npc.look]; Object.assign(npc,{c,r}); }
}

// ---- Voices and lines ------------------------------------------------------

// How each kind of villager sounds. `voice` lists preferred system voices
// (the first one installed wins); otherwise a voice of the right `gender` is
// picked for each person. Pitch and rate keep people distinct even when the
// device has only one English voice.
// `tts` names the voice of the pre-recorded lines in audio/tts (Amazon Polly;
// tools/polly-build.py maps these names to Polly voices). `lift` plays this
// person's chit-chat a little faster and higher (above 1) or slower and
// deeper (below 1), so people who share a recorded voice sound apart;
// questions, quiz words and letter sounds are never lifted. The rest
// describes the device voice used as a fallback.
const TTS_NARRATOR = 'af_heart';
// Optional live speech server (server/ in this repo, e.g. on Railway) for
// lines that were not pre-recorded, such as a custom name. Leave empty to
// use the device voice for those.
const TTS_SERVER = 'https://phonics-production-5a6d.up.railway.app';
const VOICES = {
  knight: { gender: 'male', tts: 'am_michael',   pitch: 0.75, rate: 0.92, voice: ['Daniel', 'Google UK English Male', 'Microsoft Ryan', 'Arthur'] },
  flower: { gender: 'female', tts: 'af_bella', pitch: 1.35, rate: 1.0,  voice: ['Samantha', 'Microsoft Aria', 'Google US English'] },
  granny: { gender: 'female', tts: 'bf_isabella', pitch: 1.05, rate: 0.8,  voice: ['Moira', 'Martha', 'Microsoft Hazel', 'Google UK English Female'] },
  fisher: { gender: 'male', tts: 'am_eric',   pitch: 0.85, rate: 0.95, voice: ['Fred', 'Rishi', 'Microsoft Guy', 'Aaron'] },
  baker:  { gender: 'male', tts: 'am_adam',   pitch: 1.0,  rate: 1.0,  voice: ['Alex', 'Tom', 'Microsoft Andrew', 'Google US English'] },
  kid:    { gender: 'female', tts: 'af_sky', lift: 1.12, pitch: 1.65, rate: 1.08, voice: ['Junior', 'Zoe', 'Microsoft Ana'] },
  bard:   { gender: 'male', tts: 'bm_fable',   pitch: 1.2,  rate: 1.05, voice: ['Oliver', 'Gordon', 'Microsoft Brian'] },
  farmer: { gender: 'male', tts: 'am_liam',   pitch: 0.9,  rate: 0.9,  voice: ['Aaron', 'Fred', 'Microsoft Christopher'] },
  king:   { gender: 'male', tts: 'bm_george', lift: 0.93, pitch: 0.65, rate: 0.85, voice: ['Arthur', 'Daniel', 'Google UK English Male', 'Microsoft George'] },
  queen:  { gender: 'female', tts: 'bf_alice', pitch: 1.1,  rate: 0.88, voice: ['Serena', 'Kate', 'Google UK English Female', 'Microsoft Sonia'] },
  maid:   { gender: 'female', tts: 'bf_lily', pitch: 1.25, rate: 0.98, voice: ['Karen', 'Tessa', 'Microsoft Libby', 'Microsoft Jenny'] },
};

// Things people say. {title} {name} is the hero ("Princess Yuna"), {little} the title in lower case.
const LINES = {
  ask: [
    'Listen carefully.', 'Here is my word.', 'Can you find this one?', 'Which word am I saying?',
    'Ready? Listen!', 'Ears open, here it comes.', 'Find the word I say.',
  ],
  praise: [
    'Wonderful!', 'You got it!', 'Brilliant, {title}!', 'That is exactly right!',
    'Wow, great listening!', 'Perfect!', 'Hooray, well done!', 'You are so clever!',
  ],
  // After a wrong answer (choose in js/game.js). Lines never put "a" or
  // "the" before the quiz word that follows them.
  // First miss: what she picked, then one of these and the word again.
  listen: ['Listen.', 'Listen again.', 'Listen one more time.'],
  // Second miss: the right card glows and the answer is said.
  showMe: ['Here it is!', 'Look, this one!', 'This is the one!'],
  tapIt: ['Your turn! Tap it.', 'Can you tap it?', 'Now you tap it!'],
  // Once she has tapped it. It comes back later.
  soon: ["Good try! Let's practise it again later.", "Good try! I'll ask you again soon.", 'Well done for trying! We will play it again later.'],
  // Asking a question she missed again.
  again: ["Let's try this one again!", 'Here is that one again!', 'Remember this one? Try again!'],
  // Before a question, after the first chat with someone that day.
  next: ['Here is another one!', 'Ready for one more?', 'Okay, listen!', 'One more for you!'],
  gift: [
    'I have a little present for you. Would you like to try it on?', 'This is for you, {title}! Do you want to wear it?',
    'Ta-da! A present! Shall we try it?', 'You earned a gift! Would you like to put it on?',
  ],
  yes: ['You look lovely!', 'So pretty!', 'That suits you perfectly!', 'Beautiful, {title}!', 'Wow, look at you!'],
  keep: ["Okay! I'll put it in your wardrobe.", 'Into the wardrobe it goes!', 'Lovely! You can try it on in your room later.'],
  // A treasure for her shelf (giftLine in game.js says the present line
  // until this one is recorded in the giver's voice).
  treasure: ['A little treasure for you!', 'Look! A shiny treasure for you!', 'Here is a treasure for your shelf!'],
  // Once it is on the shelf (acceptReward in game.js; nothing is said until
  // it is recorded in the giver's voice).
  shelf: ['Onto your treasure shelf it goes!', 'It looks so pretty on your shelf!'],
  room:['Here is your room, {title}!', 'Welcome to your own room!', 'Your wardrobe is waiting for you!'],
  dressup: ["Let's dress up!", 'What shall we wear today?', 'Pick your favourite!'],
  castle: ['Welcome home, {title}!', 'Back to the castle!', 'Home sweet home!'],
  house: ['Knock, knock! The {letter} house!', 'Here is the {letter} house!', "Let's visit the {letter} house!"],
  start: [`Good morning, {title} {name}! Let's visit the town!`, 'What a sunny day, {title} {name}! Shall we go and say hello to everyone?'],
};

// Greetings in each person's own style.
const PERSONA = {
  knight: ['Good day, {title} {name}! I am guarding the castle gate.', 'Halt! Oh, it is you, {title} {name}. Fancy a word game?', 'At your service, {title} {name}!'],
  flower: ['Hi, {title} {name}! Smell these roses. They smell so sweet!', 'Hello! I just picked fresh flowers this morning.', 'Oh, {title} {name}! You look like a flower today.'],
  granny: ['Oh, my dear {title} {name}! How you have grown!', 'Come here, sweetie. Grandma has a word for you.', 'Hello, darling. Would you like a cookie later?'],
  fisher: ['Ahoy, {title} {name}! The fish are jumping today.', "Quiet, the fish might hear us! Let's play quietly.", 'Hello there! I caught a big one this morning.'],
  baker:  ['Good morning, {title} {name}! My bread just came out of the oven.', 'Hello! Something smells yummy in here, right?', 'Welcome, welcome! Fresh cakes for everyone!'],
  kid:    ['Hey, {title} {name}! Wanna play a game with me?', 'Yay, you came! I have a super fun word for you.', 'Hi hi hi! Guess what? I have a word!'],
  bard:   ['La la la! Hello, {title} {name}! Let me sing you a word.', 'Greetings, {title}! Listen to my song.', 'Ding ding! A musical word, coming right up!'],
  farmer: ['Howdy, {title} {name}! My carrots are growing so big.', 'Hello there! The cows say hi too. Moo!', 'Morning, {title}! Busy day on the farm.'],
  king:   ['There you are, my little {little}! Shall we play a word game?', 'My dear {name}, I have a royal word for you.', 'Ho ho! The king has a puzzle for you.'],
  queen:  ['Hello, my sweet {name}. Did you have fun in town today?', 'My darling {little}, let me hear how well you listen.', 'You look wonderful today, {name}.'],
  maid:   ['Good afternoon, {title} {name}. Shall I give you a word?', 'Hello, {title}! I have tidied your room. Now, a word game?', 'Hello, {title}! Would you like some tea after this?'],
};

// ---- Castle upstairs -----------------------------------------------------

// The second floor of the castle: the royal library, a balcony and the
// treasure corner. Its people ask town questions (level 1).
LOOKS.librarian = { hair: '#e8e4ee', shirt: '#4a6ab8', pants: '#2e3a6a', hat: 'none' };
LOOKS.harpist = { hair: '#ffcf6a', shirt: '#ffb0d0', pants: '#ffe0ee', hat: 'flowerband', gown: true };
const CASTLE_UP_NPCS = [
  { name: I18n.t('data.royalLibrarian'),       look: 'librarian', c: 2, r: 4 },
  { name: I18n.t('data.courtHarpist'), look: 'harpist',   c: 6, r: 2 },
];
Object.assign(VOICES, {
  librarian: { gender: 'male', tts: 'bm_lewis', pitch: 0.8, rate: 0.88, voice: ['Daniel', 'Arthur', 'Google UK English Male', 'Microsoft Ryan'] },
  harpist:   { gender: 'female', tts: 'af_river', pitch: 1.3, rate: 0.95, voice: ['Samantha', 'Kate', 'Microsoft Aria', 'Google US English'] },
});
Object.assign(PERSONA, {
  librarian: ['Welcome to the royal library, {title} {name}!', 'Every book in here is full of words. Shall we find one?', 'Ah, {title} {name}! I was just reading about dragons.'],
  harpist:   ['Hello, {title} {name}! Listen to my harp. Pling, pling!', 'Welcome, {title}! Music and words go together.', 'What a lovely day for a song on the balcony!'],
});
LINES.upstairs = ['Up, up, up the stairs!', 'Up we go to the second floor!', 'Look, the royal library is up here!'];

// ---- Starlight Forest ----------------------------------------------------

// Stars needed before the forest gate at the south end of town opens.
const FOREST_STARS = 10;

// Forest questions use four words that all start with the same letter, so
// she has to listen to the middle and the end of the word.
const WORD_FAMILIES = [
  [['cat', '🐱'], ['cap', '🧢'], ['can', '🥫'], ['cup', '🥤'], ['cow', '🐮']],
  [['bat', '🦇'], ['bag', '👜'], ['bed', '🛏️'], ['bus', '🚌'], ['bug', '🐛'], ['box', '📦']],
  [['dog', '🐶'], ['duck', '🦆'], ['drum', '🥁'], ['door', '🚪']],
  [['hat', '🎩'], ['hen', '🐔'], ['hug', '🤗'], ['horse', '🐴']],
  [['map', '🗺️'], ['man', '👨'], ['mug', '☕'], ['moon', '🌙']],
  [['pig', '🐷'], ['pan', '🍳'], ['pen', '🖊️'], ['pin', '📌']],
  [['sun', '☀️'], ['sad', '😢'], ['six', '6️⃣'], ['sock', '🧦']],
  [['ten', '🔟'], ['tub', '🛁'], ['tap', '🚰'], ['tent', '⛺']],
  [['rat', '🐀'], ['red', '🔴'], ['run', '🏃'], ['ring', '💍']],
  [['leg', '🦵'], ['lip', '👄'], ['lock', '🔒'], ['lion', '🦁']],
  [['net', '🥅'], ['nut', '🥜'], ['nap', '😴'], ['nose', '👃'], ['nine', '9️⃣']],
  [['fox', '🦊'], ['fish', '🐟'], ['fork', '🍴'], ['foot', '🦶']],
  [['web', '🕸️'], ['wolf', '🐺'], ['watch', '⌚'], ['whale', '🐳']],
  [['bin', '🗑️'], ['bell', '🔔'], ['bone', '🦴'], ['boot', '👢'], ['bee', '🐝']],
  [['cake', '🎂'], ['corn', '🌽'], ['cookie', '🍪'], ['car', '🚗']],
  [['ram', '🐏'], ['rice', '🍚'], ['rose', '🌹'], ['rain', '🌧️'], ['robot', '🤖']],
  [['mom', '👩'], ['mad', '😠'], ['milk', '🥛'], ['mouse', '🐭'], ['mask', '😷'], ['mail', '📬']],
  [['yum', '😋'], ['yarn', '🧶'], ['yawn', '🥱']],
  [['van', '🚐'], ['vest', '🦺'], ['violin', '🎻'], ['volcano', '🌋'], ['vampire', '🧛']],
  [['kid', '🧒'], ['king', '🤴'], ['kite', '🪁'], ['key', '🔑'], ['kiss', '💋'], ['koala', '🐨']],
  [['gas', '⛽'], ['gift', '🎁'], ['goat', '🐐'], ['girl', '👧'], ['ghost', '👻'], ['guitar', '🎸']],
  [['fire', '🔥'], ['flag', '🚩'], ['fairy', '🧚'], ['frog', '🐸']],
];

// Pictures a child may call something else (jet ✈️ is an airplane, mug ☕
// a cup): fine next to a written or spoken word, but never the only clue,
// so questions that show just the picture (read, findStart) leave them out.
const WEAK_PICTURES = new Set(['mom', 'man', 'kid', 'pin', 'rat', 'tub', 'tap', 'mug', 'cup', 'jet', 'net', 'lip', 'pan', 'gas',
  'run', 'nap', 'sad', 'mad', 'yum', 'yawn', 'kiss', 'hug', 'sing', 'dish', 'bin', 'mail', 'shop', 'lake', 'ram', 'red']);

const FOREST_NPCS = [
  { name: I18n.t('data.flowerFairy'),     look: 'fairy',  c: 12, r: 6 },
  { name: I18n.t('data.forestElf'),     look: 'elf',    c: 20, r: 9 },
  { name: I18n.t('data.starlightWizard'), look: 'wizard', c: 14, r: 15 },
  { name: I18n.t('data.grandpaMushroom'), look: 'gnome', c: 5, r: 14 },
  { name: I18n.t('data.forestKeeper'),     look: 'ranger', c: 22, r: 19 },
  { name: I18n.t('data.littleFairy'),   look: 'fairy',  c: 8,  r: 22 },
];

Object.assign(VOICES, {
  fairy:  { gender: 'female', tts: 'af_nova', pitch: 1.75, rate: 1.05, voice: ['Zoe', 'Allison', 'Microsoft Ana'] },
  elf:    { gender: 'male', tts: 'am_puck', lift: 1.1, pitch: 1.3,  rate: 1.02, voice: ['Oliver', 'Tom', 'Microsoft Brian'] },
  wizard: { gender: 'male', tts: 'bm_lewis',   pitch: 0.6,  rate: 0.8,  voice: ['Gordon', 'Arthur', 'Daniel', 'Microsoft George'] },
  gnome:  { gender: 'male', tts: 'am_santa',   pitch: 1.1,  rate: 0.85, voice: ['Ralph', 'Fred', 'Aaron'] },
  ranger: { gender: 'female', tts: 'af_river', pitch: 0.95, rate: 0.95, voice: ['Fiona', 'Tessa', 'Karen', 'Microsoft Hazel'] },
});

Object.assign(PERSONA, {
  fairy:  ['Twinkle twinkle! Hello, {title} {name}!', 'Hee hee! I was dancing on a flower. Want to play?', 'Sprinkle, sprinkle! A magic word for you!'],
  elf:    ['Welcome to the Starlight Forest, {title} {name}!', 'Hush, the trees are listening. Are you ready?', 'Ah, a visitor! Elves love word puzzles.'],
  wizard: ['Hmm, hmm. A new visitor. Let us test those clever ears.', 'Abracadabra! These words all look alike. Listen very closely.', 'Welcome, {title} {name}. My puzzles are a little tricky.'],
  gnome:  ['Oh ho! A visitor! Mind the mushrooms, {title} {name}.', 'Hello, little one. I have lived here a hundred years!', 'Psst! Want to hear a secret word?'],
  ranger: ['Hello, {title} {name}! I look after the forest animals.', 'Did you see the fireflies? Aren\'t they beautiful?', 'Good evening, {title}. Let\'s see how well you listen.'],
});

LINES.ask2 = [
  'They all start the same. Listen to the whole word!', 'Listen to the middle sound.', 'Listen carefully to the end of the word.',
  'Tricky one! Which word is it?', 'Use your super ears!',
];
LINES.forest = ['Welcome to the Starlight Forest!', 'Wow, the forest is sparkling!', 'Look at all the fireflies!'];
LINES.locked = ['Collect {stars} stars to open this gate!', 'This gate opens with {stars} stars. Keep going!'];
// The train (js/train.js): its card opening, and a ride starting.
LINES.trainHello = ['Where shall we go? Pick a stop!', 'Choo choo! Where to today?'];
LINES.trainGo = ['All aboard! Choo choo!', 'Next stop, here we come! Choo choo!'];

// ---- Progress she can see (js/album.js) -------------------------------------

// The narrator, when a gate's stars are reached.
LINES.openForest = isCaptain() ? ['Dinosaur Village is open!'] : ['The Starlight Forest is open!'];
LINES.openFairy = isCaptain() ? ['Drone Village is open!'] : ['The Fairy Village is open!'];
LINES.openUnicorn = isCaptain() ? ['Car Village is open!'] : ['The Unicorn Village is open!'];
LINES.openDungeon = isCaptain() ? ['The Villain Cave is open!'] : ['The Crystal Cave is open!'];
// The asker, instead of the praise, at 3 and 5 answers right the first time
// in a row (then every 5). The quiz word follows, so no "a" or "the" at the
// end. Nothing is said when a row ends.
LINES.combo = ['Three in a row!', 'Three in a row! Hooray!'];
LINES.combo5 = ['Five in a row! Super star!', 'Five in a row! Amazing!'];
LINES.comboMore = ['You are on a roll!', 'Wow, super listening!'];
// The narrator: a letter house's medal, a village's medal, the sticker album
// (the word chip book in the robot edition).
LINES.medalHouse = ['You know all the {letter} words!'];
LINES.medalVillage = ['You got a medal! Hooray!', 'A shiny medal for you!'];
LINES.album = isCaptain() ? ['Your word chip book!', "Let's look at your word chips!"] : ['Your sticker book!', "Let's look at your stickers!"];

// ---- Question variety ------------------------------------------------------

// Which kinds of questions each kind of person asks. A person never asks
// the same kind twice in a row.
//   word       hear a word, pick it from written words
//   start      hear a word (with its picture), pick the letter it starts with
//   findStart  hear a letter's name, pick the picture that starts with it
//   rhyme      pick the picture that rhymes with a word
//   sameStart  see and hear a word with its picture (cat 🐱), pick the
//              picture that starts with the same sound (🐮); in a letter
//              house, a word of that letter
//   oddRhyme   three pictures (four at the top tier), all but one rhyme:
//              pick the one that doesn't
//   family     hear a word, pick it from four that share the first letter
//   vowel      fill in the missing middle letter: c ? t
//   ending     fill in the missing last letter: ca ?
//   read       read a written word, pick its picture
//   blend      hear a word's sounds ("/s/ /u/ /n/"), pick its picture; it
//              starts with one sound, then two (ONE_SOUND, TWO_SOUNDS)
//   spell      hear a word, tap its letters (Fairy Village)
const QUIZ_TYPES = {
  town: ['word', 'start', 'rhyme', 'sameStart'],
  house: ['word', 'findStart', 'rhyme', 'sameStart'],
  forest: ['family', 'vowel', 'ending', 'read', 'rhyme', 'blend', 'oddRhyme'],
};

// How many recent answers of a kind to keep out of new questions (at most
// half of the questions the kind can ask at her tier).
const RECENT_WORDS = 24;

// Rhymes, by their vowel sound (v): easy questions take the other cards
// from sets with another vowel, the hardest add one with the same vowel.
const RHYME_SETS = [
  { v: 'æ', rime: 'at', set: [['cat', '🐱'], ['hat', '🎩'], ['bat', '🦇'], ['rat', '🐀']] },
  { v: 'æ', rime: 'an', set: [['can', '🥫'], ['man', '👨'], ['van', '🚐'], ['pan', '🍳']] },
  { v: 'æ', rime: 'ap', set: [['cap', '🧢'], ['map', '🗺️'], ['tap', '🚰'], ['nap', '😴']] },
  { v: 'æ', rime: 'ag', set: [['bag', '👜'], ['flag', '🚩']] },
  { v: 'æ', rime: 'ant', set: [['ant', '🐜'], ['plant', '🌱']] },
  { v: 'ɛ', rime: 'ed', set: [['bed', '🛏️'], ['red', '🔴'], ['sled', '🛷']] },
  { v: 'ɛ', rime: 'en', set: [['hen', '🐔'], ['ten', '🔟'], ['pen', '🖊️']] },
  { v: 'ɛ', rime: 'et', set: [['net', '🥅'], ['jet', '✈️']] },
  { v: 'ɛ', rime: 'ell', set: [['bell', '🔔'], ['shell', '🐚']] },
  { v: 'ɪ', rime: 'ing', set: [['ring', '💍'], ['king', '🤴'], ['sing', '🎤']] },
  { v: 'ɪ', rime: 'ip', set: [['ship', '🚢'], ['lip', '👄']] },
  { v: 'ɪ', rime: 'in', set: [['pin', '📌'], ['bin', '🗑️']] },
  { v: 'ɪ', rime: 'ick', set: [['chick', '🐤'], ['brick', '🧱'], ['sick', '🤒']] },
  { v: 'ɑ', rime: 'og', set: [['dog', '🐶'], ['frog', '🐸']] },
  { v: 'ɑ', rime: 'ox', set: [['fox', '🦊'], ['box', '📦']] },
  { v: 'ɑ', rime: 'ock', set: [['clock', '⏰'], ['lock', '🔒']] },
  { v: 'ɑ', rime: 'op', set: [['stop', '🛑'], ['shop', '🏪']] },
  { v: 'ʌ', rime: 'un', set: [['sun', '☀️'], ['run', '🏃'], ['one', '1️⃣']] },
  { v: 'ʌ', rime: 'ug', set: [['bug', '🐛'], ['mug', '☕'], ['hug', '🤗'], ['plug', '🔌']] },
  { v: 'ʌ', rime: 'uck', set: [['duck', '🦆'], ['truck', '🚚']] },
  { v: 'ʌ', rime: 'um', set: [['drum', '🥁'], ['thumb', '👍']] },
  { v: 'eɪ', rime: 'ake', set: [['cake', '🎂'], ['snake', '🐍'], ['lake', '🏞️']] },
  { v: 'eɪ', rime: 'ain', set: [['train', '🚂'], ['rain', '🌧️'], ['chain', '⛓️']] },
  { v: 'eɪ', rime: 'ate', set: [['eight', '8️⃣'], ['plate', '🍽️'], ['skate', '⛸️']] },
  { v: 'i', rime: 'ee', set: [['bee', '🐝'], ['tree', '🌳'], ['three', '3️⃣'], ['key', '🔑']] },
  { v: 'aɪ', rime: 'ite', set: [['kite', '🪁'], ['light', '💡'], ['night', '🌃']] },
  { v: 'aɪ', rime: 'ice', set: [['rice', '🍚'], ['dice', '🎲'], ['ice', '🧊']] },
  { v: 'aɪ', rime: 'ie', set: [['pie', '🥧'], ['tie', '👔'], ['butterfly', '🦋']] },
  { v: 'oʊ', rime: 'oat', set: [['goat', '🐐'], ['boat', '⛵'], ['coat', '🧥']] },
  { v: 'oʊ', rime: 'ose', set: [['nose', '👃'], ['rose', '🌹']] },
  { v: 'oʊ', rime: 'one', set: [['bone', '🦴'], ['phone', '📱'], ['cone', '🍦']] },
  { v: 'oʊ', rime: 'ow', set: [['snow', '❄️'], ['rainbow', '🌈']] },
  { v: 'u', rime: 'oon', set: [['moon', '🌙'], ['spoon', '🥄'], ['balloon', '🎈'], ['raccoon', '🦝']] },
  { v: 'u', rime: 'oo', set: [['shoe', '👟'], ['two', '2️⃣'], ['kangaroo', '🦘']] },
  { v: 'ʊ', rime: 'ook', set: [['book', '📖'], ['cook', '👨‍🍳']] },
  { v: 'aʊ', rime: 'ouse', set: [['mouse', '🐭'], ['house', '🏠']] },
  { v: 'aʊ', rime: 'own', set: [['crown', '👑'], ['clown', '🤡']] },
  { v: 'ɛr', rime: 'air', set: [['bear', '🐻'], ['pear', '🍐'], ['chair', '🪑']] },
  { v: 'ɪr', rime: 'ear', set: [['ear', '👂'], ['deer', '🦌']] },
  { v: 'ɑr', rime: 'ar', set: [['star', '⭐'], ['car', '🚗'], ['guitar', '🎸']] },
  { v: 'ɔr', rime: 'oor', set: [['four', '4️⃣'], ['door', '🚪'], ['dinosaur', '🦕']] },
];

// Short sounds for single letters inside a word, spelled the way lines
// like "M says mmm." say them. A spoken "/m/" is the pure sound itself
// (see js/audio.js); c, h and r use their LETTERS sounds. A doubled letter
// (the ll of bell, the gg of egg) says the single letter's sound.
const PART_SOUNDS = {
  a: 'ah', e: 'eh', i: 'ih', o: 'aw', u: 'uh',
  b: 'buh', d: 'duh', g: 'guh', m: 'mmm', n: 'nnn', p: 'puh', t: 'tuh', x: 'ks', k: 'kuh', l: 'lll', s: 'sss', f: 'fff',
  v: 'vvv', w: 'wuh', z: 'zzz', j: 'juh', y: 'yuh',
  // Letter pairs that say one sound, on one spelling tile.
  sh: 'shh', ch: 'chuh', th: 'thh', ck: 'kuh', ng: 'ng',
};

// Sounds a Korean five-year-old hears as the same: Korean has one sound
// for e and ae, no f, v, z or th (it sounds like s or t), and one for l
// and r. A question never puts two letters (or two words that differ only
// in them) from one pair side by side. `same` are letters that can say the
// same sound (c and k), and `looks` letters that look alike.
const HARD_PAIRS = {
  vowels: [['a', 'e'], ['e', 'i'], ['a', 'u'], ['o', 'u']],
  consonants: [['f', 'p'], ['b', 'v'], ['l', 'r'], ['b', 'p'], ['d', 't'], ['g', 'k'], ['m', 'n'], ['s', 'z'], ['j', 'z'], ['t', 'th'], ['s', 'th']],
  same: [['c', 'k'], ['c', 's'], ['g', 'j'], ['x', 'z']],
  looks: [['b', 'd'], ['p', 'q'], ['b', 'p'], ['n', 'u'], ['m', 'w']],
};

LINES.firstSound = ['Which letter does it start with?', 'What is the first letter?', 'Which letter comes first?'];
// A wrong rhyme: listen to the end of the word.
LINES.rhymeEnd = ['Listen to the end.', 'Listen to the end of the word.'];
// A letter house's host once she has got every question there right (its
// medal): no more questions here, so on to the nearest house with new words
// (houseSendOff in js/game.js); {home} is house, or workshop for the robot.
LINES.houseDone = [
  'You know all my {letter} words! There are no more questions here. How about the {next} {home}?',
  'Great job! You did every question in the {letter} {home}. Let\'s visit the {next} {home} next!',
];
LINES.findStart = ['Which one starts with', 'Which picture starts with', 'What begins with'];
LINES.rhyme = ['Which one rhymes with', 'Find a word that sounds like', 'What rhymes with'];
// The word follows: "Which one starts like … cat".
LINES.sameStart = ['Which one starts like', 'Which picture starts like', 'What starts the same as'];
// Before the pictures' words, said in the order they are shown.
LINES.oddRhyme = ["Which one doesn't rhyme?", "Listen! Which one doesn't rhyme?", "Find the one that doesn't rhyme!"];
LINES.vowel = ['Which letter goes in the middle?', 'What letter is missing in the middle?', 'Can you find the middle letter?'];
LINES.ending = ['Which letter goes at the end?', 'What letter is missing at the end?', 'Can you find the last letter?'];
LINES.read = ['Can you read this word?', 'Read the word, then find the picture!', 'Read it all by yourself!'];
LINES.blend = ['Listen to the sounds. Which picture is it?', 'Put the sounds together!', 'What do these sounds make?'];
// Said by the narrator when a kind of question goes up a tier.
LINES.levelUp = ['Level up!', 'Wow, level up!'];

// ---- Unicorn Village (level 3) ----------------------------------------------

// The Unicorn Village lies past the Starlight Forest (its south gate). The
// villages open in the order their questions get harder: forest, unicorns,
// the cave beside them, fairies, monsters, clouds.
const UNICORN_STARS = 20;

// Sentence questions. {} is the blank. `alike` are words that sound close to
// the answer (she has to listen to the sentence); `other` are pictures that
// don't make sense in the sentence (she has to think about the meaning).
const SENTENCES = [
  { s: 'The {} is hot and bright.',       w: ['sun', '☀️'],     alike: ['run', 'bun'],      other: [['fish', '🐟'], ['sock', '🧦']] },
  { s: 'I sleep in my {}.',               w: ['bed', '🛏️'],     alike: ['red', 'bad'],      other: [['cake', '🎂'], ['frog', '🐸']] },
  { s: 'The {} says moo.',                w: ['cow', '🐄'],     alike: ['cat', 'cup'],      other: [['duck', '🦆'], ['pig', '🐷']] },
  { s: 'The {} can swim in the pond.',    w: ['fish', '🐟'],    alike: ['dish', 'fig'],     other: [['car', '🚗'], ['bed', '🛏️']] },
  { s: 'I wear my {} on my head.',        w: ['hat', '🎩'],     alike: ['hot', 'cat'],      other: [['shoe', '👟'], ['cake', '🎂']] },
  { s: 'The {} says woof woof.',          w: ['dog', '🐶'],     alike: ['dot', 'log'],      other: [['cat', '🐱'], ['bee', '🐝']] },
  { s: 'I drink {} in the morning.',      w: ['milk', '🥛'],    alike: ['mix', 'silk'],     other: [['car', '🚗'], ['sock', '🧦']] },
  { s: 'The {} sings in the tree.',       w: ['bird', '🐦'],    alike: ['bed', 'bun'],      other: [['fish', '🐟'], ['car', '🚗']] },
  { s: 'I eat a red {}.',                 w: ['apple', '🍎'],   alike: ['ant', 'ax'],       other: [['chair', '🪑'], ['shoe', '👟']] },
  { s: 'The {} hops and says ribbit.',    w: ['frog', '🐸'],    alike: ['fog', 'fox'],      other: [['cow', '🐄'], ['fish', '🐟']] },
  { s: 'Please open the {}.',             w: ['door', '🚪'],    alike: ['dog', 'duck'],     other: [['sun', '☀️'], ['moon', '🌙']] },
  { s: 'My birthday {} is sweet.',        w: ['cake', '🎂'],    alike: ['cape', 'lake'],    other: [['shoe', '👟'], ['frog', '🐸']] },
  { s: 'I ride the {} to school.',        w: ['bus', '🚌'],     alike: ['bun', 'bug'],      other: [['bed', '🛏️'], ['apple', '🍎']] },
  { s: 'A unicorn has a shiny {}.',       w: ['horn', '🦄'],    alike: ['corn', 'horse'],   other: [['bus', '🚌'], ['fish', '🐟']] },
  { s: 'I brush my {} at night.',         w: ['teeth', '🦷'],   alike: ['tea', 'tent'],     other: [['car', '🚗'], ['tree', '🌳']] },
  { s: 'I hug my teddy {}.',              w: ['bear', '🧸'],    alike: ['pear', 'bed'],     other: [['bus', '🚌'], ['spoon', '🥄']] },
  { s: 'I put on my {} and my shoes.',    w: ['socks', '🧦'],   alike: ['box', 'rocks'],    other: [['cake', '🎂'], ['moon', '🌙']] },
  { s: 'The {} shines at night.',         w: ['moon', '🌙'],    alike: ['spoon', 'man'],    other: [['pig', '🐷'], ['shoe', '👟']] },
  { s: 'The {} is big and green.',        w: ['tree', '🌳'],    alike: ['three', 'tea'],    other: [['milk', '🥛'], ['sun', '☀️']] },
  { s: 'I see the {} after the rain.',    w: ['rainbow', '🌈'], alike: ['rabbit', 'robot'], other: [['sock', '🧦'], ['bed', '🛏️']] },
  // Animals
  { s: 'The {} says meow.',               w: ['cat', '🐱'],     alike: ['hat', 'cap'],      other: [['cake', '🎂'], ['bus', '🚌']] },
  { s: 'The {} says oink oink.',          w: ['pig', '🐷'],     alike: ['big', 'dig'],      other: [['hat', '🎩'], ['door', '🚪']] },
  { s: 'The {} says quack.',              w: ['duck', '🦆'],    alike: ['truck', 'luck'],   other: [['moon', '🌙'], ['shoe', '👟']] },
  { s: 'The {} buzzes by the flower.',    w: ['bee', '🐝'],     alike: ['key', 'bean'],     other: [['car', '🚗'], ['bed', '🛏️']] },
  { s: 'The {} has a long trunk.',        w: ['elephant', '🐘'], alike: ['elf', 'egg'],     other: [['cup', '🥤'], ['sock', '🧦']] },
  { s: 'The {} eats a carrot.',           w: ['rabbit', '🐰'],  alike: ['ribbon', 'robot'], other: [['chair', '🪑'], ['moon', '🌙']] },
  { s: 'The {} gives a big roar.',        w: ['lion', '🦁'],    alike: ['line', 'lemon'],   other: [['spoon', '🥄'], ['cup', '🥤']] },
  { s: 'The {} lays an egg.',             w: ['hen', '🐔'],     alike: ['ten', 'pen'],      other: [['car', '🚗'], ['shoe', '👟']] },
  { s: 'The little {} likes cheese.',     w: ['mouse', '🐭'],   alike: ['house', 'mouth'],  other: [['tree', '🌳'], ['bus', '🚌']] },
  { s: 'The big {} swims in the sea.',    w: ['whale', '🐳'],   alike: ['snail', 'wheel'],  other: [['cake', '🎂'], ['chair', '🪑']] },
  { s: 'The {} has a very long neck.',    w: ['giraffe', '🦒'], alike: ['giant', 'jelly'],  other: [['egg', '🥚'], ['bed', '🛏️']] },
  { s: 'The {} has black and white stripes.', w: ['zebra', '🦓'], alike: ['zero', 'zipper'], other: [['cup', '🥤'], ['apple', '🍎']] },
  { s: 'The {} has a shell on its back.', w: ['turtle', '🐢'],  alike: ['purple', 'turkey'], other: [['cake', '🎂'], ['hat', '🎩']] },
  // Food
  { s: 'I peel a yellow {}.',             w: ['banana', '🍌'],  alike: ['bandage', 'basket'], other: [['shoe', '👟'], ['car', '🚗']] },
  { s: 'I lick my ice cream {}.',         w: ['cone', '🍦'],    alike: ['bone', 'comb'],    other: [['dog', '🐶'], ['bed', '🛏️']] },
  { s: 'I put jam on my {}.',             w: ['bread', '🍞'],   alike: ['red', 'break'],    other: [['frog', '🐸'], ['moon', '🌙']] },
  { s: 'Mom makes hot {} in a pot.',      w: ['soup', '🍲'],    alike: ['soap', 'hoop'],    other: [['sock', '🧦'], ['car', '🚗']] },
  { s: 'I eat {} with lots of cheese.',   w: ['pizza', '🍕'],   alike: ['pillow', 'piano'], other: [['car', '🚗'], ['shoe', '👟']] },
  { s: 'The {} is orange and crunchy.',   w: ['carrot', '🥕'],  alike: ['parrot', 'carpet'], other: [['bed', '🛏️'], ['door', '🚪']] },
  { s: 'I crack an {} for breakfast.',    w: ['egg', '🥚'],     alike: ['leg', 'peg'],      other: [['car', '🚗'], ['tree', '🌳']] },
  // Body
  { s: 'I smell a flower with my {}.',    w: ['nose', '👃'],    alike: ['toes', 'note'],    other: [['cup', '🥤'], ['bus', '🚌']] },
  { s: 'I hear music with my {}.',        w: ['ears', '👂'],    alike: ['tears', 'eel'],    other: [['cake', '🎂'], ['car', '🚗']] },
  { s: 'I clap my {} when I am happy.',   w: ['hands', '✋'],   alike: ['sand', 'hats'],    other: [['moon', '🌙'], ['milk', '🥛']] },
  { s: 'I close my {} to sleep.',         w: ['eyes', '👀'],    alike: ['ice', 'pies'],     other: [['shoe', '👟'], ['cake', '🎂']] },
  { s: 'I kick the ball with my {}.',     w: ['foot', '🦶'],    alike: ['food', 'book'],    other: [['moon', '🌙'], ['cake', '🎂']] },
  // Home
  { s: 'I sit on my {} to eat.',          w: ['chair', '🪑'],   alike: ['hair', 'chain'],   other: [['sun', '☀️'], ['milk', '🥛']] },
  { s: 'I take a bath in the {}.',        w: ['tub', '🛁'],     alike: ['cub', 'tug'],      other: [['tree', '🌳'], ['car', '🚗']] },
  { s: 'I read my {} at bedtime.',        w: ['book', '📖'],    alike: ['hook', 'cook'],    other: [['cow', '🐄'], ['apple', '🍎']] },
  { s: 'I wash my hands with {}.',        w: ['soap', '🧼'],    alike: ['soup', 'rope'],    other: [['car', '🚗'], ['frog', '🐸']] },
  { s: 'Grandma calls me on the {}.',     w: ['phone', '📱'],   alike: ['bone', 'foam'],    other: [['egg', '🥚'], ['bird', '🐦']] },
  { s: 'Turn on the {} so I can see.',    w: ['light', '💡'],   alike: ['kite', 'night'],   other: [['pig', '🐷'], ['cake', '🎂']] },
  { s: 'I eat soup with my {}.',          w: ['spoon', '🥄'],   alike: ['moon', 'spot'],    other: [['sock', '🧦'], ['dog', '🐶']] },
  // Weather and sky
  { s: 'A white {} floats in the sky.',   w: ['cloud', '☁️'],   alike: ['clown', 'loud'],   other: [['bed', '🛏️'], ['cow', '🐄']] },
  { s: 'I wear my boots in the {}.',      w: ['rain', '🌧️'],    alike: ['brain', 'rake'],   other: [['cake', '🎂'], ['bird', '🐦']] },
  { s: 'I make a man out of {}.',         w: ['snow', '❄️'],    alike: ['slow', 'glow'],    other: [['frog', '🐸'], ['bus', '🚌']] },
  { s: 'The {} blows my hat away.',       w: ['wind', '🌬️'],    alike: ['wing', 'wig'],     other: [['egg', '🥚'], ['bed', '🛏️']] },
  { s: 'I hold an {} in the rain.',       w: ['umbrella', '☂️'], alike: ['under', 'uncle'], other: [['fish', '🐟'], ['cake', '🎂']] },
  { s: 'The little {} twinkles in the sky.', w: ['star', '⭐'],    alike: ['jar', 'stop'],     other: [['sock', '🧦'], ['pig', '🐷']] },
  // School and play
  { s: 'I draw a picture with my {}.',    w: ['crayon', '🖍️'],  alike: ['crab', 'crow'],    other: [['milk', '🥛'], ['moon', '🌙']] },
  { s: 'I carry my books in my {}.',      w: ['bag', '👜'],     alike: ['bat', 'wag'],      other: [['sun', '☀️'], ['frog', '🐸']] },
  { s: 'I write my name with my {}.',     w: ['pencil', '✏️'],  alike: ['penguin', 'pebble'], other: [['cow', '🐄'], ['egg', '🥚']] },
  { s: 'I bounce the {} on the floor.',   w: ['ball', '⚽'],    alike: ['tall', 'fall'],    other: [['moon', '🌙'], ['cloud', '☁️']] },
  { s: 'I fly my {} on a windy day.',     w: ['kite', '🪁'],    alike: ['bite', 'kit'],     other: [['egg', '🥚'], ['chair', '🪑']] },
  { s: 'The {} goes choo choo.',          w: ['train', '🚂'],   alike: ['rain', 'tray'],    other: [['egg', '🥚'], ['tree', '🌳']] },
  { s: 'I blow out the {} on my cake.',   w: ['candles', '🕯️'], alike: ['handles', 'sandals'], other: [['frog', '🐸'], ['bus', '🚌']] },
  // Princesses and fairy tales
  { s: 'The princess wears a gold {}.',   w: ['crown', '👑'],   alike: ['clown', 'brown'],  other: [['cow', '🐄'], ['bus', '🚌']] },
  { s: 'The king lives in a big {}.',     w: ['castle', '🏰'],  alike: ['tassel', 'cattle'], other: [['cup', '🥤'], ['sock', '🧦']] },
  { s: 'The {} breathes fire.',           w: ['dragon', '🐉'],  alike: ['wagon', 'drum'],   other: [['milk', '🥛'], ['sock', '🧦']] },
  { s: 'The prince rides a white {}.',    w: ['horse', '🐴'],   alike: ['house', 'hose'],   other: [['cake', '🎂'], ['spoon', '🥄']] },
  { s: 'The witch flies on her {}.',      w: ['broom', '🧹'],   alike: ['room', 'bloom'],   other: [['fish', '🐟'], ['egg', '🥚']] },
  { s: 'Cinderella lost her glass {}.',   w: ['shoe', '👠'],    alike: ['shop', 'two'],     other: [['cow', '🐄'], ['tree', '🌳']] },
  { s: 'The {} swims with her fish tail.', w: ['mermaid', '🧜'], alike: ['mirror', 'merry'], other: [['bus', '🚌'], ['chair', '🪑']] },
];

// Easier and harder sentences for the tiers (TIERS below); SENTENCES above
// are the hardest ('old'). lv 1: a 3-letter answer, the words that sound
// alike make no sense and the other pictures are silly. lv 2: a blend or a
// longer answer, close sounding words, and one other picture of the right
// kind of thing. Their alike words never differ from the answer in just a
// sound she can't tell apart yet (pan, pen; HARD_PAIRS): only the old ones do.
const SENTENCES_L1 = [
  { lv: 1, s: 'The red {} runs in the woods.',     w: ['fox', '🦊'],  alike: ['box', 'fix'],  other: [['cup', '🥤'], ['pen', '🖊️']] },
  { lv: 1, s: 'I put my toys in the {}.',          w: ['box', '📦'],  alike: ['fox', 'ox'],   other: [['hen', '🐔'], ['leg', '🦵']] },
  { lv: 1, s: 'Look at the {} to find the way.',   w: ['map', '🗺️'],  alike: ['mop', 'cap'],  other: [['pig', '🐷'], ['egg', '🥚']] },
  { lv: 1, s: 'I drink juice from my {}.',         w: ['cup', '🥤'],  alike: ['pup', 'cut'],  other: [['bed', '🛏️'], ['fox', '🦊']] },
  { lv: 1, s: 'A bug has {} legs.',                w: ['six', '6️⃣'],  alike: ['sit', 'mix'],  other: [['hat', '🎩'], ['sun', '☀️']] },
  { lv: 1, s: 'I have {} fingers.',                w: ['ten', '🔟'],  alike: ['hen', 'pen'],  other: [['bus', '🚌'], ['fox', '🦊']] },
  { lv: 1, s: 'A little {} sits on the leaf.',     w: ['bug', '🐛'],  alike: ['mug', 'hug'],  other: [['bus', '🚌'], ['bed', '🛏️']] },
  { lv: 1, s: 'I write with my {}.',               w: ['pen', '🖊️'],  alike: ['hen', 'ten'],  other: [['dog', '🐶'], ['sun', '☀️']] },
  { lv: 1, s: 'We all ride in the {}.',            w: ['van', '🚐'],  alike: ['fan', 'man'],  other: [['cup', '🥤'], ['hat', '🎩']] },
  { lv: 1, s: 'The {} sleeps upside down.',        w: ['bat', '🦇'],  alike: ['bag', 'hat'],  other: [['bed', '🛏️'], ['egg', '🥚']] },
  { lv: 1, s: 'I hop on one {}.',                  w: ['leg', '🦵'],  alike: ['log', 'peg'],  other: [['cup', '🥤'], ['hat', '🎩']] },
  { lv: 1, s: 'The squirrel eats a {}.',           w: ['nut', '🥜'],  alike: ['net', 'hut'],  other: [['bus', '🚌'], ['bed', '🛏️']] },
  { lv: 1, s: 'A strawberry is {}.',               w: ['red', '🔴'],  alike: ['bed', 'rod'],  other: [['dog', '🐶'], ['bus', '🚌']] },
  { lv: 1, s: 'The spider makes a {}.',            w: ['web', '🕸️'],  alike: ['wet', 'bed'],  other: [['cup', '🥤'], ['pig', '🐷']] },
  { lv: 1, s: 'The {} flies in the sky.',          w: ['jet', '✈️'],  alike: ['net', 'jam'],  other: [['pig', '🐷'], ['bed', '🛏️']] },
  { lv: 1, s: 'Dad cooks eggs in a {}.',           w: ['pan', '🍳'],  alike: ['man', 'can'],  other: [['hat', '🎩'], ['dog', '🐶']] },
  { lv: 1, s: 'Soup comes in a {}.',               w: ['can', '🥫'],  alike: ['cat', 'fan'],  other: [['sun', '☀️'], ['leg', '🦵']] },
  { lv: 1, s: 'The {} wags its tail.',             w: ['dog', '🐶'],  alike: ['dig', 'dot'],  other: [['cup', '🥤'], ['bus', '🚌']] },
  { lv: 1, s: 'I put on my {} and go out.',        w: ['cap', '🧢'],  alike: ['map', 'tap'],  other: [['egg', '🥚'], ['pig', '🐷']] },
  { lv: 1, s: 'The {} has a little chick.',        w: ['hen', '🐔'],  alike: ['ten', 'hat'],  other: [['box', '📦'], ['cup', '🥤']] },
];
const SENTENCES_L2 = [
  { lv: 2, s: 'The {} jumps into the pond.',          w: ['frog', '🐸'],  alike: ['fog', 'flag'],   other: [['drum', '🥁'], ['tent', '⛺']] },
  { lv: 2, s: 'We sleep in a {} when we go camping.', w: ['tent', '⛺'],  alike: ['ten', 'test'],   other: [['crab', '🦀'], ['tub', '🛁']] },
  { lv: 2, s: 'The {} walks sideways on the sand.',   w: ['crab', '🦀'],  alike: ['cab', 'grab'],   other: [['tent', '⛺'], ['flag', '🚩']] },
  { lv: 2, s: 'Boom, boom! I bang my {}.',            w: ['drum', '🥁'],  alike: ['drip', 'dream'], other: [['milk', '🥛'], ['frog', '🐸']] },
  { lv: 2, s: 'We slide down the snowy hill on a {}.', w: ['sled', '🛷'], alike: ['bled', 'bed'],  other: [['milk', '🥛'], ['hand', '✋']] },
  { lv: 2, s: 'Cars {} at the red light.',            w: ['stop', '🛑'],  alike: ['step', 'shop'],  other: [['crab', '🦀'], ['gift', '🎁']] },
  { lv: 2, s: 'Fish {} in the sea.',                  w: ['swim', '🏊'],  alike: ['swing', 'slim'], other: [['milk', '🥛'], ['tent', '⛺']] },
  { lv: 2, s: 'I wave a {} at the race.',             w: ['flag', '🚩'],  alike: ['flat', 'frog'],  other: [['milk', '🥛'], ['crab', '🦀']] },
  { lv: 2, s: 'I open my birthday {}.',               w: ['gift', '🎁'],  alike: ['lift', 'gust'],  other: [['crab', '🦀'], ['drum', '🥁']] },
  { lv: 2, s: 'I wear a {} when I have a cold.',      w: ['mask', '😷'],  alike: ['mast', 'mass'],  other: [['frog', '🐸'], ['tent', '⛺']] },
  { lv: 2, s: "I hold Mom's {} to cross the road.",   w: ['hand', '✋'],  alike: ['band', 'sand'],  other: [['crab', '🦀'], ['sled', '🛷']] },
  { lv: 2, s: 'The cow gives us {}.',                 w: ['milk', '🥛'],  alike: ['silk', 'mint'],  other: [['egg', '🥚'], ['drum', '🥁']] },
  { lv: 2, s: 'A {} is green and has spikes.',        w: ['cactus', '🌵'], alike: ['catch', 'cats'], other: [['frog', '🐸'], ['milk', '🥛']] },
  { lv: 2, s: 'I carry apples in a {}.',              w: ['basket', '🧺'], alike: ['blanket', 'biscuit'], other: [['frog', '🐸'], ['drum', '🥁']] },
  { lv: 2, s: 'The {} sticks to the fridge.',         w: ['magnet', '🧲'], alike: ['magic', 'market'], other: [['crab', '🦀'], ['milk', '🥛']] },
  { lv: 2, s: 'The {} blasts off to the moon.',       w: ['rocket', '🚀'], alike: ['pocket', 'racket'], other: [['milk', '🥛'], ['bus', '🚌']] },
  { lv: 2, s: 'We carve a {} for Halloween.',         w: ['pumpkin', '🎃'], alike: ['pumping', 'napkin'], other: [['sled', '🛷'], ['crab', '🦀']] },
  { lv: 2, s: 'I wear a {} when I ride my bike.',     w: ['helmet', '⛑️'], alike: ['hammer', 'hello'], other: [['milk', '🥛'], ['frog', '🐸']] },
  { lv: 2, s: 'The little {} says cheep, cheep.',     w: ['chick', '🐤'], alike: ['chin', 'sick'], other: [['drum', '🥁'], ['frog', '🐸']] },
  { lv: 2, s: 'I find a pretty {} at the beach.',     w: ['shell', '🐚'], alike: ['shelf', 'smell'], other: [['milk', '🥛'], ['sled', '🛷']] },
  { lv: 2, s: 'The big {} carries the sand.',         w: ['truck', '🚚'], alike: ['trick', 'duck'], other: [['chick', '🐤'], ['milk', '🥛']] },
  { lv: 2, s: 'The {} says tick tock.',               w: ['clock', '⏰'], alike: ['click', 'block'], other: [['frog', '🐸'], ['bell', '🔔']] },
  { lv: 2, s: 'I paint a picture with a {}.',         w: ['brush', '🖌️'], alike: ['bush', 'brick'], other: [['crab', '🦀'], ['milk', '🥛']] },
  { lv: 2, s: 'The big {} sails on the sea.',         w: ['ship', '🚢'], alike: ['shop', 'chip'],  other: [['truck', '🚚'], ['drum', '🥁']] },
  { lv: 2, s: 'The {} grows in a pot.',               w: ['plant', '🌱'], alike: ['plan', 'pants'], other: [['drum', '🥁'], ['crab', '🦀']] },
  { lv: 2, s: 'I put on my {} and my shirt.',         w: ['pants', '👖'], alike: ['plants', 'ants'], other: [['frog', '🐸'], ['clock', '⏰']] },
  { lv: 2, s: 'The princess wears a pink {}.',       w: ['dress', '👗'], alike: ['desk', 'press'],  other: [['crab', '🦀'], ['drum', '🥁']] },
  { lv: 2, s: 'I ring the {}. Ding, dong!',           w: ['bell', '🔔'], alike: ['belt', 'shell'],  other: [['milk', '🥛'], ['frog', '🐸']] },
];

// ---- Word bank and difficulty (js/quiz.js) ---------------------------------

// More first letters in the established town question bank. K says the same sound as C, so no question shows both.
const LETTERS_MORE = [
  { letter: 'E', sound: 'eh',  color: '#7ab8ff', words: [['egg', '🥚'], ['elephant', '🐘'], ['elf', '🧝'], ['envelope', '✉️']] },
  { letter: 'O', sound: 'aw',  color: '#ffa94d', words: [['octopus', '🐙'], ['ox', '🐂'], ['otter', '🦦']] },
  { letter: 'K', sound: 'kuh', color: '#c78bff', words: [['king', '🤴'], ['key', '🔑'], ['kangaroo', '🦘'], ['koala', '🐨'], ['kiwi', '🥝'], ['kite', '🪁']] },
  { letter: 'V', sound: 'vvv', color: '#6fd3a8', words: [['van', '🚐'], ['violin', '🎻'], ['volcano', '🌋'], ['vest', '🦺']] },
  { letter: 'W', sound: 'wuh', color: '#5fb0e8', words: [['watermelon', '🍉'], ['wolf', '🐺'], ['web', '🕸️'], ['watch', '⌚'], ['whale', '🐳']] },
  { letter: 'Z', sound: 'zzz', color: '#ff9fb0', words: [['zebra', '🦓'], ['zero', '0️⃣']] },
];
LETTERS.push(...LETTERS_MORE);
// More words for each letter's questions (word, start, findStart,
// sameStart), from the word lists below, so a letter house has more than
// eight to ask: pictures she names for sure, by no other name (ALIAS) that
// starts with another sound, each starting with its letter's own sound (no
// ch, sh or th, no soft g). A house's poster keeps its first three words.
const LETTER_WORDS_MORE = {
  B: [['bed', '🛏️'], ['box', '📦'], ['bat', '🦇'], ['bag', '👜'], ['bell', '🔔'], ['bone', '🦴'], ['bee', '🐝'], ['balloon', '🎈']],
  C: [['can', '🥫'], ['clock', '⏰'], ['crown', '👑'], ['clown', '🤡'], ['crab', '🦀'], ['cactus', '🌵']],
  D: [['dice', '🎲'], ['deer', '🦌'], ['dress', '👗']],
  F: [['four', '4️⃣'], ['five', '5️⃣']],
  H: [['hand', '✋'], ['hotdog', '🌭']],
  P: [['pen', '🖊️'], ['plant', '🌱'], ['pear', '🍐'], ['peach', '🍑']],
  S: [['six', '6️⃣'], ['soap', '🧼'], ['sandwich', '🥪'], ['snail', '🐌'], ['sled', '🛷'], ['stop', '🛑']],
  T: [['ten', '🔟'], ['truck', '🚚'], ['trumpet', '🎺']],
  L: [['leg', '🦵'], ['light', '💡']],
  R: [['rice', '🍚']],
};
for (const l of LETTERS) l.words.push(...(LETTER_WORDS_MORE[l.letter] || []));

// Other names a child may use for a picture, so a wrong card is never
// right by her own name for it (🦍 is "monkey" to her: not a wrong M).
const ALIAS = {
  gorilla: ['monkey'], alligator: ['crocodile'], rabbit: ['bunny'], gift: ['present'], nut: ['peanut'], dolphin: ['fish'],
  net: ['goal'], notebook: ['book'], boat: ['ship'], taxi: ['car'], rose: ['flower'], noodles: ['ramen'], arrow: ['bow'],
  rooster: ['chicken', 'hen'], ladybug: ['bug'], panda: ['bear'], lollipop: ['candy'], newspaper: ['paper'], tiger: ['cat'],
  ambulance: ['car'], mountain: ['hill'], heart: ['love'], penguin: ['bird'], duck: ['bird'], hen: ['chicken'], cap: ['hat'],
  van: ['car', 'bus'], bug: ['worm'], web: ['spider'], mom: ['lady'], rat: ['mouse'], tub: ['bath'], tap: ['water'],
  mug: ['cup', 'coffee'], jet: ['airplane', 'plane'], kid: ['boy', 'girl'], lip: ['mouth'], pan: ['egg'], nap: ['sleep'],
  sad: ['cry'], ox: ['cow', 'bull'], grin: ['smile'], drip: ['water'], ship: ['boat'], king: ['prince'], shop: ['store'],
  chick: ['bird'], brick: ['wall'], helmet: ['hat'], laptop: ['computer'], tennis: ['ball'], backpack: ['bag'],
  drumstick: ['chicken'], koala: ['bear'], otter: ['beaver'], kangaroo: ['animal'],
  volcano: ['mountain'], elf: ['fairy'], watch: ['clock'], wolf: ['dog'], whale: ['fish'], envelope: ['letter', 'mail'],
  zebra: ['horse'], violin: ['guitar'],
};

// Words for the tiers, each [word, picture, pic, parts?]. pic 2: the
// picture alone names the word (safe where the picture is the answer:
// read, blend, findStart); pic 1: fine beside the written or spoken word.
// `parts` are its sounds (sh, ck... are one) or, for long words, its
// syllables. Every letter says its usual sound.
// First 3-letter words: very common, clear pictures.
const CVC_A1 = [
  ['cat', '🐱', 2], ['dog', '🐶', 2], ['pig', '🐷', 2], ['sun', '☀️', 2], ['bus', '🚌', 2], ['hat', '🎩', 2],
  ['bed', '🛏️', 2], ['box', '📦', 2], ['fox', '🦊', 2], ['hen', '🐔', 2], ['map', '🗺️', 2], ['cup', '🥤', 1],
  ['man', '👨', 1], ['six', '6️⃣', 2], ['ten', '🔟', 2], ['bug', '🐛', 2], ['pen', '🖊️', 2], ['van', '🚐', 2],
  ['bat', '🦇', 2], ['cap', '🧢', 2], ['bag', '👜', 2], ['can', '🥫', 2], ['leg', '🦵', 2],
];
// The other 3-letter words.
const CVC_A2 = [
  ['nut', '🥜', 2], ['red', '🔴', 1], ['web', '🕸️', 2], ['mom', '👩', 1], ['pin', '📌', 1], ['rat', '🐀', 1],
  ['tub', '🛁', 1], ['tap', '🚰', 1], ['mug', '☕', 1], ['jet', '✈️', 1], ['net', '🥅', 1], ['kid', '🧒', 1],
  ['lip', '👄', 1], ['pan', '🍳', 1], ['gas', '⛽', 1], ['run', '🏃', 1], ['nap', '😴', 1], ['sad', '😢', 1],
  ['yum', '😋', 1],
];
// Blends: two letters first (frog) or last (milk).
const CCVC = [
  ['frog', '🐸', 2], ['flag', '🚩', 2], ['crab', '🦀', 2], ['drum', '🥁', 2], ['sled', '🛷', 2], ['stop', '🛑', 2],
  ['swim', '🏊', 2], ['plug', '🔌', 1], ['clip', '📎', 1], ['clap', '👏', 1], ['grin', '😁', 1], ['drip', '💧', 1],
];
const CVCC = [
  ['milk', '🥛', 2], ['tent', '⛺', 2], ['gift', '🎁', 2], ['hand', '✋', 2], ['mask', '😷', 2], ['golf', '🏌️', 1],
  ['fist', '✊', 1], ['wind', '🌬️', 1], ['vest', '🦺', 1],
];
// Five or more letters: one syllable with blends at both ends, or two
// short syllables (spelled one syllable at a time).
const LONG = [
  ['plant', '🌱', 2], ['pants', '👖', 2], ['cactus', '🌵', 2, ['cac', 'tus']], ['basket', '🧺', 2, ['bas', 'ket']],
  ['magnet', '🧲', 2, ['mag', 'net']], ['laptop', '💻', 2, ['lap', 'top']], ['helmet', '⛑️', 1, ['hel', 'met']],
  ['rabbit', '🐰', 2, ['rab', 'bit']], ['tennis', '🎾', 1, ['ten', 'nis']], ['sunset', '🌇', 1, ['sun', 'set']],
  ['pumpkin', '🎃', 2, ['pump', 'kin']], ['hotdog', '🌭', 2, ['hot', 'dog']], ['trumpet', '🎺', 2, ['trum', 'pet']],
];
// Letter pairs that say one sound (sh, ch, ck, ll, ss, ng): one tile each.
const DIGRAPH = [
  ['fish', '🐟', 2, ['f', 'i', 'sh']], ['ship', '🚢', 2, ['sh', 'i', 'p']], ['duck', '🦆', 2, ['d', 'u', 'ck']],
  ['sock', '🧦', 2, ['s', 'o', 'ck']], ['lock', '🔒', 2, ['l', 'o', 'ck']], ['bell', '🔔', 2, ['b', 'e', 'll']],
  ['ring', '💍', 2, ['r', 'i', 'ng']], ['king', '🤴', 2, ['k', 'i', 'ng']], ['shop', '🏪', 1, ['sh', 'o', 'p']],
  ['chick', '🐤', 2, ['ch', 'i', 'ck']], ['shell', '🐚', 2, ['sh', 'e', 'll']], ['clock', '⏰', 2, ['c', 'l', 'o', 'ck']],
  ['truck', '🚚', 2, ['t', 'r', 'u', 'ck']], ['brick', '🧱', 2, ['b', 'r', 'i', 'ck']], ['brush', '🖌️', 1, ['b', 'r', 'u', 'sh']],
  ['dress', '👗', 2, ['d', 'r', 'e', 'ss']], ['chess', '♟️', 1, ['ch', 'e', 'ss']],
  ['rocket', '🚀', 2, ['r', 'o', 'ck', 'e', 't']], ['ticket', '🎫', 1, ['t', 'i', 'ck', 'e', 't']],
  ['shrimp', '🦐', 2, ['sh', 'r', 'i', 'm', 'p']], ['sandwich', '🥪', 2, ['s', 'a', 'n', 'd', 'w', 'i', 'ch']],
  ['backpack', '🎒', 2, ['b', 'a', 'ck', 'p', 'a', 'ck']], ['chopstick', '🥢', 2, ['ch', 'o', 'p', 's', 't', 'i', 'ck']],
  ['lipstick', '💄', 2, ['l', 'i', 'p', 's', 't', 'i', 'ck']], ['drumstick', '🍗', 1, ['d', 'r', 'u', 'm', 's', 't', 'i', 'ck']],
];
// Words that differ in one sound, all with pictures, for the hardest tiers.
const MINIMAL_SETS = [
  ['pan', 'pen', 'pin'], ['bag', 'bug'], ['cap', 'cup'], ['net', 'nut'],
  ['cat', 'hat', 'bat', 'rat'], ['can', 'man', 'van', 'pan'], ['hen', 'pen', 'ten'], ['box', 'fox'], ['bug', 'mug'],
  ['map', 'cap', 'tap'], ['bed', 'red'], ['cat', 'cap', 'can'], ['bat', 'bag'], ['pin', 'pig'], ['map', 'man'],
  ['bus', 'bug'],
];

// ---- Difficulty ---------------------------------------------------------------

// Each kind of question has tiers, easiest first (js/quiz.js). A tier sets:
//   n         how many cards
//   pics      pictures on word cards
//   far       other cards far from the answer (another first letter or vowel)
//   near      one other card she finds hard to tell apart (HARD_PAIRS); for
//             sentences, words that sound alike may be such words (pan, pen)
//   sound     the letter's pure sound is said with the question ("/k/")
//   single    first-sound words start with one consonant (no tr, sn...)
//   lower     lower-case letter cards
//   sameVowel a rhyme card with the same vowel (sun, drum)
//   words     which word list (see Quiz bank in js/quiz.js)
//   minimal   cards are words that differ in one sound (MINIMAL_SETS)
//   lv        sentence level: 1, 2 or 'old' (SENTENCES)
//   step      a first step before the tiers a kind had: its questions are
//             of that kind of their own (blending's oneSound, twoSounds)
//   then      that many cards once she knows LETTER_MASTERY.more letters
//   letters   passed only by knowing every letter (LETTER_MASTERY), and a
//             tier she never goes back down to
// Spelling: `extra` letter tiles beside the word's own, `vowelFoil` one of
// them a vowel, `firstGiven` the first letter is already in, `noX` no x
// words, `setting` only when the parent panel turns it on.
const SPELL_TIERS = [
  { words: 'CVC_A1', extra: 1, firstGiven: true, noX: true }, // 1: c _ _ given, 4 tiles
  { words: 'CVC', extra: 2, vowelFoil: true },                 // 2: 3 letters, 5 tiles
  { words: 'DIGRAPH4', extra: 3, vowelFoil: true },            // 3: fish, duck, bell: sh, ck, ll on one tile
  { words: 'BLEND4', extra: 3, vowelFoil: true },              // 4: frog, milk: 4 letters
  { words: 'ONE5', extra: 3, vowelFoil: true },                // 5: plant, truck, shell
  { words: 'TWO', extra: 3, vowelFoil: true, near: true, setting: 'twoSyllables' }, // 6: rab-bit, rock-et
];
const TIERS = {
  word:      [{ n: 2, pics: true, far: true }, { n: 3, pics: true }, { n: 3 }, { n: 3, near: true }],
  start:     [{ n: 2, far: true, sound: true, single: true }, { n: 3, sound: true }, { n: 3 }, { n: 3, near: true, lower: true }],
  findStart: [{ n: 2, far: true, sound: true, single: true }, { n: 3, sound: true }, { n: 3, near: true }],
  rhyme:     [{ n: 2 }, { n: 3 }, { n: 3, sameVowel: true }],
  sameStart: [{ n: 2, far: true, sound: true, single: true }, { n: 3, sound: true }, { n: 3 }, { n: 3, near: true }],
  // n counts the odd one too: it has another vowel, at a `far` tier another
  // last sound too (cat, hat, dog); at a `sameVowel` tier the rhyme's vowel (cat, hat, can).
  oddRhyme:  [{ n: 3, far: true }, { n: 3 }, { n: 3, sameVowel: true }, { n: 4 }],
  family:    [{ n: 3, pics: true, words: 'CVC_A1' }, { n: 3, words: 'CVC' }, { n: 4, words: 'FAM' }, { n: 4, minimal: true }],
  vowel:     [{ n: 2, far: true, words: 'CVC_A1' }, { n: 3, words: 'CVC' }, { n: 3, near: true, words: 'CVC' }],
  ending:    [{ n: 2, far: true, words: 'CVC_A1' }, { n: 3, words: 'CVC' }, { n: 3, near: true, words: 'CVC' }],
  read:      [{ n: 2, far: true, words: 'CVC_A1' }, { n: 3, words: 'CVC' }, { n: 3, minimal: true }, { n: 3, words: 'BLEND4' }],
  // One sound, then two (ONE_SOUND, TWO_SOUNDS below), then three-letter words.
  blend:     [{ step: 'oneSound', n: 2, then: 3, letters: true }, { step: 'twoSounds', n: 2, far: true },
    { n: 2, far: true, words: 'CVC_A1' }, { n: 3, words: 'CVC' }, { n: 3, minimal: true }, { n: 3, words: 'BLEND4' }],
  sentence:  [{ n: 2, lv: 1, pics: true }, { n: 3, lv: 1 }, { n: 3, lv: 2 }, { n: 3, lv: 'old', near: true }],
  meaning:   [{ n: 2, lv: 1 }, { n: 3, lv: 1 }, { n: 3, lv: 2 }, { n: 3, lv: 'old' }],
  spell:     SPELL_TIERS,
};
// The highest tier each place asks (every place starts at tier 1), counted
// from a kind's first tier without a `step`: blending's first steps come on
// top, so the forest asks it up to its 6th tier, as up to the 4th before.
const TIER_BAND = { town: [1, 4], house: [1, 4], forest: [1, 4], unicorn: [1, 3], dungeon: [1, 4], fairy: [1, 6] };
// Up a tier after her first 3 first tries at it all right (`streak`: an
// easy tier is soon passed), else after 5 of the last 6 (so she settles
// where she gets most right); down after 2 misses in a row. After a miss the next one is a
// tier easier, and every 6th question is from the tier below, unless her
// last `sure` first tries of that kind were all right (she doesn't need
// the easier ones); those don't count. A kind she has `mastered` here (at
// the highest tier the place asks, its last 5 right) is asked only now and
// then (`review`, a share), and once a place's every kind is, the next
// village's are asked there too (NEXT_STAGE).
const SKILL = { window: 6, promoteAt: 5, streak: 3, demoteAfter: 2, reviewEvery: 6, sure: 8, mastered: 5, review: 0.2 };
// Where a place's questions go on once she has mastered them all: the
// village after it (the cave asks the unicorns' questions, so on to the
// fairies'). Its people's voices say those questions too (tools/tts-phrases.js).
const NEXT_STAGE = { town: 'forest', house: 'forest', forest: 'unicorn', unicorn: 'fairy', dungeon: 'fairy', fairy: 'monster' };

// ---- Sound blending's first steps (TIERS.blend, js/quiz.js) ------------------

// Blending ("/s/ … /u/ … /n/", pick ☀️) starts with two steps before the
// three-letter words:
//   oneSound   she hears one letter's pure sound ("/s/") and picks the
//              picture that starts with it, two cards and then three; she
//              moves on once she knows every letter here (LETTER_MASTERY)
//   twoSounds  she hears two ("/b/ … E") and picks the picture; a long vowel
//              is said by its letter's name, as in the Monster Village
// Every letter but x (no word starts with its /ks/) and q (always qu, two
// sounds /kw/, and its 👸 is a princess to her): 24, with words that start
// with that very sound (no ch for c, th for t, the e of ear or the o of
// one) and pictures she names for sure; ALIAS keeps a picture she may call
// something else off a question about that other sound.
const ONE_SOUND = [
  { l: 'a', words: [['apple', '🍎'], ['ant', '🐜'], ['avocado', '🥑']] },
  { l: 'b', words: [['bus', '🚌'], ['bed', '🛏️'], ['box', '📦'], ['bee', '🐝'], ['ball', '⚽'], ['banana', '🍌'], ['bear', '🐻'], ['book', '📖'], ['balloon', '🎈']] },
  { l: 'c', words: [['cat', '🐱'], ['cake', '🎂'], ['cow', '🐮'], ['corn', '🌽'], ['carrot', '🥕'], ['cookie', '🍪'], ['camel', '🐫']] },
  { l: 'd', words: [['dog', '🐶'], ['door', '🚪'], ['dinosaur', '🦕'], ['donut', '🍩'], ['dice', '🎲'], ['deer', '🦌']] },
  { l: 'e', words: [['egg', '🥚'], ['elephant', '🐘']] },
  { l: 'f', words: [['fox', '🦊'], ['fish', '🐟'], ['five', '5️⃣'], ['fire', '🔥'], ['foot', '🦶'], ['fork', '🍴'], ['four', '4️⃣']] },
  { l: 'g', words: [['guitar', '🎸'], ['ghost', '👻'], ['girl', '👧']] },
  { l: 'h', words: [['hat', '🎩'], ['hand', '✋'], ['horse', '🐴'], ['house', '🏠'], ['hippo', '🦛'], ['hammer', '🔨'], ['honey', '🍯']] },
  { l: 'i', words: [['insect', '🦗']] },
  { l: 'j', words: [['juice', '🧃']] },
  { l: 'k', words: [['kite', '🪁'], ['key', '🔑'], ['kiwi', '🥝']] },
  { l: 'l', words: [['leg', '🦵'], ['lion', '🦁'], ['lemon', '🍋'], ['leaf', '🍃'], ['lock', '🔒'], ['lizard', '🦎']] },
  { l: 'm', words: [['moon', '🌙'], ['monkey', '🐵'], ['mouse', '🐭'], ['milk', '🥛'], ['map', '🗺️'], ['mushroom', '🍄'], ['mango', '🥭']] },
  { l: 'n', words: [['nose', '👃'], ['nine', '9️⃣']] },
  { l: 'o', words: [['octopus', '🐙']] },
  { l: 'p', words: [['pig', '🐷'], ['pen', '🖊️'], ['pizza', '🍕'], ['popcorn', '🍿'], ['pumpkin', '🎃'], ['peach', '🍑']] },
  { l: 'r', words: [['ring', '💍'], ['rainbow', '🌈'], ['robot', '🤖'], ['rice', '🍚']] },
  { l: 's', words: [['sun', '☀️'], ['sock', '🧦'], ['six', '6️⃣'], ['soap', '🧼'], ['sandwich', '🥪']] },
  { l: 't', words: [['ten', '🔟'], ['tent', '⛺'], ['tomato', '🍅'], ['tooth', '🦷']] },
  { l: 'u', words: [['umbrella', '☂️']] },
  { l: 'v', words: [['violin', '🎻'], ['van', '🚐'], ['volcano', '🌋']] },
  { l: 'w', words: [['watermelon', '🍉'], ['web', '🕸️']] },
  { l: 'y', words: [['yoyo', '🪀'], ['yarn', '🧶']] },
  { l: 'z', words: [['zero', '0️⃣'], ['zebra', '🦓']] },
];
Object.assign(ALIAS, { insect: ['bug', 'grasshopper'], juice: ['milk'], queen: ['princess'] });
// Two-sound words: [word, picture, its sounds], a long vowel as its
// capital (said by the narrator as the letter's name: b-E is "/b/ … E").
// Words she names for sure from the picture: no tie (👔 a shirt), tea (🍵 a
// cup), toe, bow (🎀 a ribbon) or ape (🦍 a monkey).
const TWO_SOUNDS = [
  ['bee', '🐝', ['b', 'E']], ['key', '🔑', ['k', 'E']], ['pie', '🥧', ['p', 'I']], ['car', '🚗', ['c', 'R']],
  ['ear', '👂', ['E', 'r']], ['egg', '🥚', ['e', 'g']], ['ice', '🧊', ['I', 's']], ['eight', '8️⃣', ['A', 't']],
];
// The one-sound step is passed by knowing every letter on it. A letter is
// known once she has picked its picture right on the first try `right`
// times, and her latest try at it was right. Questions favour letters she
// doesn't know yet, `working` at a time (new ones in LETTER_ORDER), bring a
// missed one back `soon` (that many one-sound questions later), and now and
// then (`review`, a share) ask one she knows. Two cards until she knows
// `more` letters, then three.
const LETTER_MASTERY = { right: 2, working: 4, soon: 2, review: 0.2, more: 8 };
// New letters come in this order, the first ones the easiest to hear apart.
const LETTER_ORDER = 'satipnckehrmdgoulfbjzwvy';
// The easy word the sound magic (js/blend-magic.js) shows the first time
// she is at the two-sound and the three-sound step.
// Two each: never the word of the question it comes before.
const MAGIC_INTRO = { 2: ['bee', 'key'], 3: ['sun', 'hat'] };
// Asked by the villager before the sound (the one-sound step).
LINES.oneSound = ['Which picture starts with this sound?', 'Listen! Which one starts with this sound?'];
// The narrator: the Unicorn Village's game at the one-sound step, the sound
// magic (only once they are recorded), and the two-sound step opening.
LINES.miniSound = ['Listen to the sound. Tap the picture!'];
LINES.magicHello = ["Let's put the sounds together!"];
LINES.magicSlow = ['Slowly…'];
LINES.magicFast = ['Faster!'];
LINES.magicPop = ['Pop!'];
LINES.blendTwo = ['You can blend two sounds now!'];

// ---- Long vowels: the Monster Village's questions (level 6) ----------------

// The next step after short vowels and blends: the vowel says its own name.
// Each group is one way to spell that sound (`team`; a_e is a magic e, as in
// cake) and `says` is the letter whose name it says (ar says the name of R).
// Words are [word, picture, pic, parts] as in the banks above, but `parts`
// are its sounds, with the long vowel as that capital letter: c-A-k is
// sounded out "/k/ … A … /k/", the narrator saying the letter's name in the
// middle (never "/k/ /a/ /k/ /e/"); an s that says /z/ is a z (n-O-z).
// pic 0: no picture, so only ever a written card (longWord).
const LONG_VOWELS = [
  { team: 'a_e', says: 'A', words: [
    ['cake', '🎂', 2, ['c', 'A', 'k']], ['snake', '🐍', 2, ['s', 'n', 'A', 'k']], ['skate', '⛸️', 2, ['s', 'k', 'A', 't']],
    ['plane', '✈️', 2, ['p', 'l', 'A', 'n']], ['cape', '', 0, ['c', 'A', 'p']], ['tape', '', 0, ['t', 'A', 'p']]] },
  { team: 'i_e', says: 'I', words: [
    ['kite', '🪁', 2, ['k', 'I', 't']], ['bike', '🚲', 2, ['b', 'I', 'k']], ['five', '5️⃣', 2, ['f', 'I', 'v']],
    ['nine', '9️⃣', 2, ['n', 'I', 'n']], ['pine', '🌲', 1, ['p', 'I', 'n']], ['bite', '', 0, ['b', 'I', 't']]] },
  { team: 'o_e', says: 'O', words: [
    ['bone', '🦴', 2, ['b', 'O', 'n']], ['nose', '👃', 2, ['n', 'O', 'z']], ['rose', '🌹', 2, ['r', 'O', 'z']],
    ['note', '🎵', 1, ['n', 'O', 't']], ['hope', '', 0, ['h', 'O', 'p']]] },
  // Only where u_e says "yoo", the name of U (tube is "toob" to the narrator).
  { team: 'u_e', says: 'U', words: [['cube', '🧊', 1, ['c', 'U', 'b']], ['cute', '', 0, ['c', 'U', 't']]] },
  { team: 'ee', says: 'E', words: [
    ['bee', '🐝', 2, ['b', 'E']], ['tree', '🌳', 2, ['t', 'r', 'E']], ['three', '3️⃣', 2, ['th', 'r', 'E']],
    ['sheep', '🐑', 2, ['sh', 'E', 'p']], ['feed', '', 0, ['f', 'E', 'd']]] },
  { team: 'ea', says: 'E', words: [
    ['leaf', '🍃', 2, ['l', 'E', 'f']], ['peach', '🍑', 2, ['p', 'E', 'ch']], ['beach', '🏖️', 2, ['b', 'E', 'ch']],
    ['meat', '🍖', 1, ['m', 'E', 't']], ['seat', '💺', 1, ['s', 'E', 't']]] },
  { team: 'ai', says: 'A', words: [['rain', '🌧️', 2, ['r', 'A', 'n']], ['train', '🚂', 2, ['t', 'r', 'A', 'n']], ['snail', '🐌', 2, ['s', 'n', 'A', 'l']]] },
  { team: 'ay', says: 'A', words: [['day', '', 0, ['d', 'A']], ['play', '', 0, ['p', 'l', 'A']], ['tray', '', 0, ['t', 'r', 'A']]] },
  { team: 'oa', says: 'O', words: [
    ['boat', '⛵', 2, ['b', 'O', 't']], ['goat', '🐐', 2, ['g', 'O', 't']], ['coat', '🧥', 2, ['c', 'O', 't']],
    ['soap', '🧼', 2, ['s', 'O', 'p']], ['road', '🛣️', 1, ['r', 'O', 'd']]] },
  { team: 'ow', says: 'O', words: [['snow', '❄️', 2, ['s', 'n', 'O']], ['bowl', '🥣', 1, ['b', 'O', 'l']]] },
  { team: 'igh', says: 'I', words: [['light', '💡', 2, ['l', 'I', 't']], ['night', '🌃', 1, ['n', 'I', 't']]] },
  { team: 'ie', says: 'I', words: [['pie', '🥧', 2, ['p', 'I']], ['tie', '👔', 1, ['t', 'I']]] },
  { team: 'ar', says: 'R', words: [
    ['star', '⭐', 2, ['s', 't', 'R']], ['car', '🚗', 2, ['c', 'R']],
    ['shark', '🦈', 2, ['sh', 'R', 'k']], ['scarf', '🧣', 2, ['s', 'c', 'R', 'f']]] },
];
// Short and long twins for hearing a magic e or a vowel team (longWord): the
// same letters, but one more makes the vowel say its name. [short, long]
const LONG_TWINS = [
  ['kit', 'kite'], ['cap', 'cape'], ['pin', 'pine'], ['hop', 'hope'], ['not', 'note'], ['cub', 'cube'],
  ['bit', 'bite'], ['plan', 'plane'], ['cut', 'cute'], ['tap', 'tape'],
  ['cot', 'coat'], ['got', 'goat'], ['ran', 'rain'], ['set', 'seat'], ['met', 'meat'], ['rod', 'road'], ['fed', 'feed'],
];
// More rhymes with a long vowel, beside RHYME_SETS' own (cake, bee, kite,
// goat, star...), for longRhyme: pictures she names for sure. `v` is the
// vowel sound, as there; a rhyme may be spelled two ways (snail, whale).
const LONG_RHYMES = [
  { v: 'eɪ', rime: 'ail', set: [['snail', '🐌'], ['whale', '🐳']] },
];
Object.assign(ALIAS, {
  plane: ['airplane', 'jet'], skate: ['skates'], bike: ['bicycle'], pine: ['tree'], note: ['music'], cube: ['ice'],
  sheep: ['lamb'], beach: ['umbrella', 'sand'], meat: ['bone', 'chicken'], seat: ['chair'], rain: ['cloud'], coat: ['jacket'],
  road: ['street'], snow: ['snowflake'], bowl: ['cereal', 'spoon'], light: ['lamp'], night: ['city'], tie: ['shirt'],
  shark: ['fish'],
  // Pictures she may mix up, never on one question.
  pie: ['cake'], goat: ['sheep'],
});
// Rhyme pictures she may not name for sure (🏞️ "park", 🍦 "ice cream"):
// never the word she rhymes with or the answer in longRhyme.
const LONG_RHYME_UNSURE = new Set(['lake', 'chain', 'plate', 'cone', 'night', 'tie']);

// The Monster Village and its tower ask only about long vowels (js/quiz.js):
//   longBlend  hear "/k/ … A … /k/" and pick the picture
//   longRead   read a word with no voice and pick its picture
//   longWord   hear a word and find it written (kite), its short twin (kit)
//              beside it at the top tier
//   longRhyme  pick the picture that rhymes with a long vowel word
QUIZ_TYPES.monster = ['longBlend', 'longRead', 'longWord', 'longRhyme'];
// Their tiers, one spelling at a time: NAME0 the magic e and ee words with
// one sound before the vowel (cake, kite, bone, bee), NAME1 all such words
// but ar (rain, boat, light too), NAME all of them (snake, tree, star too);
// `easy` (longWord) only magic e and ee words. `mark` colours the
// letters that make the vowel say its name (c a k e) and shows that letter
// among the sound dots; `twin` puts the short twin beside the long word;
// `endSound` puts in a rhyme card that ends the same after a short vowel
// (kite, bat); for these `far` also means another vowel and another last
// sound, and `near` one card that shares all but one of the sounds (boat:
// goat, or bat).
Object.assign(TIERS, {
  longBlend: [{ n: 2, far: true, mark: true, words: 'NAME0' }, { n: 3, mark: true, words: 'NAME1' }, { n: 3, words: 'NAME' }, { n: 3, near: true, words: 'NAME' }],
  longRead:  [{ n: 2, far: true, mark: true, words: 'NAME0' }, { n: 3, mark: true, words: 'NAME1' }, { n: 3, words: 'NAME' }, { n: 3, near: true, words: 'NAME' }],
  longWord:  [{ n: 2, far: true, easy: true }, { n: 3, easy: true }, { n: 3, twin: true }],
  longRhyme: [{ n: 2, far: true }, { n: 3, endSound: true }, { n: 3, sameVowel: true }],
});
TIER_BAND.monster = [1, 4];

// The asker, before a word's sounds. Reading, hearing a word and rhymes use
// LINES.read, ask and rhyme.
LINES.longBlend = ['One letter says its name. Listen!', 'Listen to the sounds. One letter says its name!'];
// The narrator, after a miss: what makes the vowel say its name. {letter}
// is that letter, {team} the letters that spell it, one by one ("O A").
LINES.magicE = ['Magic e makes the {letter} say its name!'];
LINES.vowelTeam = ['{team} says {letter}!'];

QUIZ_TYPES.unicorn = ['sentence', 'meaning'];

LINES.sentence = ['Listen to my sentence. Which word is missing?', 'Here is a sentence. Find the missing word!', 'Listen closely to the whole sentence.'];
LINES.meaning = ['Which word makes sense?', 'Fill in the blank! What fits best?', 'Hmm, what word goes here?'];
// A word that doesn't fit the sentence, before it is hummed again.
LINES.silly = ['Hmm, that sounds silly!', 'Silly! Does that make sense?', 'Hee hee, that is silly!'];
LINES.unicorn = ['Welcome to the Unicorn Village!', 'Look, rainbows everywhere!', 'Neigh! The unicorns are happy to see you!'];
LINES.mount = ['Giddy up!', "Let's go, unicorn!", 'Wheee! Off we go!'];
LINES.dismount = ['Wait here, unicorn. I will be right back!', 'Stay here, unicorn!', 'Unicorns wait outside. See you soon!'];
LINES.newUnicorn = ['I want to be your friend! Will you ride me?', 'A unicorn for you! Do you want to ride now?', 'Neigh! Shall we go for a ride?'];

LOOKS.keeper = { hair: '#c04a4a', shirt: '#ff9ec4', pants: '#8fd3ff', hat: 'straw' };

// Unicorns that talk have `unicorn` (their colour) instead of a villager look.
const UNICORN_NPCS = [
  { name: I18n.t('data.rainbowUnicorn'), look: 'unicorn', unicorn: 'rainbow', c: 17, r: 7 },
  { name: I18n.t('data.ranchHelper'),     look: 'keeper', c: 11, r: 9 },
  { name: I18n.t('data.candyflossUnicorn'), look: 'unicorn', unicorn: 'pink', c: 23, r: 14 },
  { name: I18n.t('data.rainbowFairy'),   look: 'fairy', c: 8, r: 19 },
  { name: I18n.t('data.cloudUnicorn'),   look: 'unicorn', unicorn: 'snow', c: 23, r: 21 },
  { name: I18n.t('data.moonlightUnicorn'),   look: 'unicorn', unicorn: 'night', c: 12, r: 24 },
];

Object.assign(VOICES, {
  // `lift` plays her recordings a little faster and higher: bright and bouncy.
  unicorn: { gender: 'female', tts: 'af_bella', lift: 1.12, pitch: 1.55, rate: 1.0, voice: ['Samantha', 'Karen', 'Google US English', 'Microsoft Jenny'] },
  keeper:  { gender: 'female', tts: 'af_jessica', pitch: 1.2,  rate: 1.0,  voice: ['Tessa', 'Karen', 'Microsoft Aria'] },
});
Object.assign(PERSONA, {
  unicorn: ['Neigh! Hello, {title} {name}!', 'Sparkle, sparkle! Do you like my mane?', 'Hello! I love sentences. Want to play?', 'Neigh! My horn is glowing today!'],
  keeper:  ['Hi, {title} {name}! I take care of the unicorns.', 'Welcome to the unicorn farm!', 'The unicorns love clever friends like you!'],
});

// ---- Crystal Cave (level 4) and the shop ------------------------------------

// The Crystal Cave opens from a rocky hill on the Unicorn Village's west edge.
const DUNGEON_STARS = 25;

// Cute cave monsters ask sentence questions like the unicorns. Answering
// right "catches" one: it goes poof and leaves 1 to `coins` coins behind.
// Caught monsters come back after a while, or when she comes in again.
const DUNGEON_NPCS = [
  { name: I18n.t('data.squishySlime'), look: 'slime',     c: 4,  r: 9,  coins: 2 },
  { name: I18n.t('data.littleBat'),   look: 'bat',       c: 10, r: 2,  coins: 2 },
  { name: I18n.t('data.shyGhost'), look: 'ghost',     c: 13, r: 7,  coins: 3 },
  { name: I18n.t('data.babyDragon'), look: 'dragon',    c: 7,  r: 5,  coins: 3 },
  { name: I18n.t('data.wigglyMushroom'), look: 'shroom',    c: 3,  r: 3,  coins: 2 },
  { name: I18n.t('data.pinkSlime'), look: 'slimepink', c: 12, r: 11, coins: 2 },
];
const MONSTER_RESPAWN_MS = 60000;

QUIZ_TYPES.dungeon = ['sentence', 'meaning'];

// Monsters are drawn by monsterSprite() in js/sprites.js.
for (const m of ['slime', 'slimepink', 'bat', 'ghost', 'dragon', 'shroom']) LOOKS[m] = { monster: m };
LOOKS.merchant = { hair: '#ff9a6b', shirt: '#ffd34d', pants: '#8a5a3a', hat: 'feather' };

Object.assign(VOICES, {
  slime:     { gender: 'female', tts: 'af_kore',   pitch: 1.7,  rate: 1.0,  voice: ['Junior', 'Zoe', 'Microsoft Ana'] },
  slimepink: { gender: 'female', tts: 'af_aoede',   pitch: 1.8,  rate: 1.05, voice: ['Junior', 'Zoe', 'Microsoft Ana'] },
  bat:       { gender: 'male',   tts: 'am_puck', lift: 1.1, pitch: 1.5,  rate: 1.1,  voice: ['Oliver', 'Tom', 'Microsoft Brian'] },
  ghost:     { gender: 'female', tts: 'bf_emma', lift: 1.06, pitch: 1.4,  rate: 0.85, voice: ['Zoe', 'Allison', 'Microsoft Ana'] },
  dragon:    { gender: 'male',   tts: 'am_fenrir', lift: 1.12, pitch: 0.9,  rate: 1.0,  voice: ['Oliver', 'Gordon', 'Microsoft Brian'] },
  shroom:    { gender: 'male',   tts: 'am_michael', pitch: 1.3,  rate: 0.95, voice: ['Ralph', 'Fred', 'Aaron'] },
  merchant:  { gender: 'male',   tts: 'am_liam',  pitch: 1.05, rate: 1.0,  voice: ['Aaron', 'Fred', 'Microsoft Christopher'] },
});
Object.assign(PERSONA, {
  slime:     ['Hello! I am a wobbly slime. Catch me if you can!', 'Hi there! Answer my question and I will give you coins!', 'Wiggle, wiggle! Hello, {title} {name}!'],
  slimepink: ['Hello! I am a pink slime. I love sentences!', 'Bounce, bounce! Can you catch me, {title} {name}?', 'Hi! I have a shiny coin for you.'],
  bat:       ['Hello! I am a little bat. I sleep upside down!', 'Oh, hello, {title} {name}! Do you want to play?', 'Flap, flap! Catch me with a right answer!'],
  ghost:     ['Boo! Did I scare you? I am a friendly ghost.', 'Oh! You found me, {title} {name}! I am a little shy.', 'Answer my riddle and I will go poof!'],
  dragon:    ['Roar! I am a baby dragon. My fire is just tiny sparkles!', 'Hello, {title} {name}! I guard the shiny coins.', 'Roar! Can you beat a dragon at words?'],
  shroom:    ['Hello! I am a mushroom. I glow in the dark!', 'Hey there, {title} {name}! I hide under my big hat.', 'Answer me, and I will share my coins.'],
  merchant:  ['Welcome to the Starlight Shop, {title} {name}!', 'Hello, hello! Come and see my treasures!', 'Ah, {title} {name}! Do you have coins today?'],
});

LINES.dungeon = ['Welcome to the Crystal Cave!', 'Wow, the crystals are glowing!', "The cave sparkles! Let's find some monsters."];
// Said by a monster as it goes poof.
LINES.caught = ['You caught me! Here are some shiny coins!', 'Poof! You win! Take these coins!', 'Okay, okay, you got me! Coins for you!', 'Wow, so clever! Here, have my coins!'];
// The shopkeeper.
LINES.shop = ['What would you like today?', 'Pick something lovely!', 'Everything here is extra special!'];
LINES.bought = ['Thank you! It is yours now!', 'A wonderful choice!', 'Here you go! Enjoy it!'];
LINES.poor = ['Oh, you need a few more coins. Catch some monsters in the cave!', 'Almost! Visit the Crystal Cave for more coins.', 'Not enough coins yet. The cave monsters have lots!'];
// Before the cave opens, coins come from the fishing game at the town pond.
LINES.poorPond = ['Oh, you need a few more coins. Go fishing at the town pond!', 'Almost! Catch some fish at the pond for more coins.'];
LINES.soldOut = ['Wow, you have everything already!', 'You bought all my treasures! Amazing!'];

// ---- Hair salon (the princess edition's town) ---------------------------

// The salon cuts a new hairstyle (HAIR_STYLES) or colours her hair
// (HAIR_COLORS) for stars (js/salon.js); one she has had before is free.
// Stars spent there are gone from the ⭐ count, but every gate and goal
// counts all the stars she has ever earned (starsEarned in js/game.js), so
// nothing she opened closes again.
const SALON_PRICE = { style: 5, hair: 3 };
PLACES.salon = I18n.t('data.hairSalon');
LOOKS.stylist = { hair: '#ff8fc0', shirt: '#ffffff', pants: '#b98cff', hat: 'none' };
VOICES.stylist = { gender: 'female', tts: 'af_jessica', lift: 1.08, pitch: 1.3, rate: 1.0, voice: ['Samantha', 'Karen', 'Microsoft Aria'] };
PERSONA.stylist = ['Welcome to the hair salon, {title} {name}!', 'Hello! Shall we try a new hairstyle today?', 'Come on in, {title} {name}! Time for a new look!'];
// The hairdresser: as the salon opens, a new look, too few stars.
LINES.salon = ['Pick a hairstyle you like!', 'Which one would you like to try?'];
LINES.salonDone = ['Ta-da! You look wonderful!', 'All done! Do you like it?', 'So pretty! Look in the mirror!'];
LINES.salonPoor = ['Oh, you need a few more stars. Answer some questions and come back!', 'Almost! Earn a few more stars, then come back.'];

// Shop-only treasures, bought with coins. `price` is in coins; everything
// else in the shop is priced by shopPrice() in js/game.js.
Object.assign(DRESS_COLORS, {
  crystal: { name: I18n.t('data.crystal'), icon: '💠', c: ['#a8f0f0', '#64c4d4', '#e4ffff', '#c8a0ff'], shop: true, price: 10 },
});
Object.assign(HAIR_COLORS, {
  silver: { name: I18n.t('data.silverHair'), icon: '🩶', c: ['#c4c4dc', '#f2f2ff'], shop: true, price: 8 },
});
Object.assign(HEADWEAR, {
  gemband: { name: I18n.t('data.jewelHeadband'), icon: '💠', shop: true, price: 10 },
});
Object.assign(HAND_ITEMS, {
  lantern: { name: I18n.t('data.fireflyLantern'), icon: '🏮', shop: true, price: 8 },
});

// ---- Fairy Village (level 5) ------------------------------------------------

// The Fairy Village opens from the Unicorn Village's east gate. It opened at
// 15 stars before the villages were put in order of their questions; a child
// who has already spelled there (a 'spell' answer in her history) keeps it
// open at that (villageStars in js/train.js).
const FAIRY_STARS = 30;
const FAIRY_STARS_BEFORE = 15;

// Little fairies that fly along above the hero's head. These only come from
// the Fairy Village (or the shop). `dress`, `wing`, `hair` and `glow` colour the sprite.
const FAIRIES = {
  none:     { name: I18n.t('captain-drone.none'),       icon: '' },
  pink:     { name: I18n.t('data.petalFairy'),   icon: '🌸', fairy: true, price: 10, dress: '#ff8fc0', wing: '#ffd8ec', hair: '#ffe08a', glow: '#ffb0d8' },
  lavender: { name: I18n.t('data.lavenderFairy'), icon: '💜', fairy: true, price: 10, dress: '#b9a0ff', wing: '#e8dcff', hair: '#7a4a2e', glow: '#d0b8ff' },
  sky:      { name: I18n.t('data.dewFairy'),   icon: '💧', fairy: true, price: 10, dress: '#8fd3ff', wing: '#e0f6ff', hair: '#ffffff', glow: '#a8e4ff' },
  mint:     { name: I18n.t('data.sproutFairy'),   icon: '🌱', fairy: true, price: 10, dress: '#8fe8b0', wing: '#e0fff0', hair: '#a8703f', glow: '#b0ffd0' },
  sun:      { name: I18n.t('data.sunshineFairy'),   icon: '🌼', fairy: true, price: 10, dress: '#ffd66b', wing: '#fff6c8', hair: '#ff9a6b', glow: '#fff0a0' },
  star:     { name: I18n.t('data.starlightFairy'),   icon: '⭐', fairy: true, price: 10, dress: '#6a6ac8', wing: '#d8d8ff', hair: '#ffe066', glow: '#fff6a8' },
};
DEFAULT_OUTFIT.fairy = 'none';
DEFAULT_BOY_OUTFIT.fairy = 'none';

// Fairy dust: every right answer in the Fairy Village gives between these
// two amounts. She feeds it to her fairy friend, who grows (FRIEND_STAGES).
const FAIRY_DUST = [2, 4];

// Fairy folk have wings. `gives` is the little fairy each one offers first.
LOOKS.fairyqueen = { hair: '#fff2b8', shirt: '#e4d8ff', pants: '#c8b0ff', hat: 'crown', gown: true, wings: '#d8c8ff' };
LOOKS.pixie      = { hair: '#ff94c4', shirt: '#ffd0e6', pants: '#ff9ec4', hat: 'flowerband', gown: true, wings: '#ffd8ec' };
LOOKS.dewfairy   = { hair: '#8fd3ff', shirt: '#d4f0ff', pants: '#9ccce8', hat: 'dewdrop', gown: true, wings: '#d4f4ff' };
LOOKS.sprout     = { hair: '#a8703f', shirt: '#b0f0c8', pants: '#5fc48a', hat: 'leaf', wings: '#d8ffe8' };
LOOKS.sunny      = { hair: '#ff9a6b', shirt: '#fff2b8', pants: '#ffd66b', hat: 'petalcap', gown: true, wings: '#fff6c8' };

const FAIRY_NPCS = [
  { name: I18n.t('data.fairyQueen'), look: 'fairyqueen', gives: 'star', c: 14, r: 3 },
  { name: I18n.t('data.petalFairy'), look: 'pixie',      gives: 'pink', c: 6,  r: 9 },
  { name: I18n.t('data.sunshineFairy'), look: 'sunny',      gives: 'sun',  c: 19, r: 9 },
  { name: I18n.t('data.dewFairy'), look: 'dewfairy',   gives: 'sky',  c: 15, r: 18 },
  { name: I18n.t('data.sproutFairy'), look: 'sprout',     gives: 'mint', c: 6,  r: 18 },
];

Object.assign(VOICES, {
  fairyqueen: { gender: 'female', tts: 'bf_emma',  pitch: 1.2,  rate: 0.9,  voice: ['Serena', 'Kate', 'Google UK English Female', 'Microsoft Sonia'] },
  pixie:      { gender: 'female', tts: 'af_kore',  pitch: 1.7,  rate: 1.05, voice: ['Zoe', 'Allison', 'Microsoft Ana'] },
  dewfairy:   { gender: 'female', tts: 'af_aoede', pitch: 1.5,  rate: 0.95, voice: ['Samantha', 'Karen', 'Microsoft Aria'] },
  sprout:     { gender: 'female', tts: 'af_sarah', lift: 1.12, pitch: 1.6,  rate: 1.05, voice: ['Tessa', 'Zoe', 'Microsoft Jenny'] },
  sunny:      { gender: 'female', tts: 'af_bella', pitch: 1.55, rate: 1.0,  voice: ['Samantha', 'Google US English', 'Microsoft Aria'] },
});
Object.assign(PERSONA, {
  fairyqueen: ['Welcome to the Fairy Village, {title} {name}!', 'Hello, dear {name}. My fairies love clever spellers.', 'Ah, {title} {name}! Shall we make some word magic?'],
  pixie:      ['Hee hee! Hello, {title} {name}! I live in a tulip.', 'Flutter flutter! I have a word for you to spell!', 'Hi! I just woke up in my flower. Want to play?'],
  dewfairy:   ['Hello, {title} {name}! I sprinkle the morning dew.', 'Splish! I was sitting on a lily pad. Ready to spell?', 'Hi there! Every dewdrop has a letter inside.'],
  sprout:     ['Hi, {title} {name}! I help the little seeds grow.', 'Pop! A new leaf! And a new word for you!', "Hello! Let's grow a word, one letter at a time."],
  sunny:      ['Good morning, {title} {name}! I bring the sunshine.', 'Hello, sunshine! I have a sparkly word for you.', "Yay, a visitor! Let's spell together!"],
});

// Spelling twice, so it comes up most; reading and blending are easier.
QUIZ_TYPES.fairy = ['spell', 'read', 'spell', 'blend'];

LINES.spell = ['Can you spell it?', 'Spell the word you hear!', 'Tap the letters in order.', 'Which letters make this word?', "Let's spell it together!"];
LINES.fairyland = ['Welcome to the Fairy Village!', 'Look, the flowers are giant here!', 'Sparkle, sparkle! The fairies are waiting for you.'];
LINES.newFairy = ['A little fairy wants to fly with you! Shall she come along?', 'This fairy would love to be your friend! Shall she fly with you?', 'Flutter flutter! A fairy friend for you! Shall she come now?'];

// ---- A friend that grows, fishing, first steps and rest (M3) -----------------

// Fairy dust (batteries in the robot edition) fed to her fairy friend makes
// it grow: these are the totals fed for stage 1 (a brighter glow), 2 (a
// crown, or an antenna on a buddy) and 3 (a little dance). At 2 to 4 dust a
// right answer that is about 4, 9 and 16 answers in the Fairy Village.
// Each tap on the friend feeds it one. Nothing ever shrinks or gets hungry.
const FRIEND_STAGES = [10, 25, 45];
// Said by the narrator in her room (js/friend.js). friendGrow has one line
// per stage, in order.
LINES.friendHello = isCaptain() ? ['Tap me! Charge me up with batteries!'] : ['Tap me! Sprinkle some fairy dust on me!'];
LINES.friendEmpty = isCaptain() ? ["Let's get more batteries in Drone Village!"] : ["Let's get more fairy dust in the Fairy Village!"];
LINES.friendGrow = isCaptain()
  ? ['Beep! My lights are brighter!', 'Look! A shiny new antenna!', 'Full power! Watch me dance!']
  : ['Yay! I am glowing brighter!', 'Look! A little crown for me!', 'I am all grown up! Watch me dance!'];

// The fisherman's game at the town pond (js/minigame.js): fish with pictures
// swim by and he says "Catch the fish that starts with /m/!" (the letter's
// pure sound). The robot edition plays it with a magnet crane and boxes.
// `rounds` fish to catch, `fish` in the water each time, `coins` at the end.
const FISHING = { rounds: 5, fish: 4, coins: 3 };
LINES.fishHello = isCaptain() ? ["Let's play with my magnet crane!"] : ["Let's go fishing together!"];
// The pure sound follows, so these never end with a full stop.
LINES.fishAsk = isCaptain() ? ['Pick up the box that starts with', 'Find the box that starts with'] : ['Catch the fish that starts with', 'Find the fish that starts with'];
LINES.fishDone = isCaptain()
  ? ['Great job! Here are some coins for you!', 'All the boxes are loaded! Coins for you!']
  : ['What a great catch! Here are some coins for you!', 'A full bucket! These coins are for you!'];

// A little game in each village (js/village-games.js), from one villager's
// dialog there: `rounds` rounds of the village's own kind of question at
// her tier, `choices` pictures to pick from (four letters to spell), and
// the fishing game's coins at the end. `host` is that villager's look.
//   forest   rhyme  hop on the mushroom that rhymes (hatch the egg)
//   fairy    spell  tap the letters of a word she hears, in order
//   unicorn  blend  hear /c/ /a/ /t/, tap the unicorn (car) with its picture
//                   (at the first steps /s/ or /b/ … E; its end card shows
//                   the letters she knows)
//   dungeon  read   read a word, open the chest (free the crystal) with its picture
const VILLAGE_GAMES = {
  rounds: FISHING.rounds, choices: 3, coins: FISHING.coins,
  forest:  { kind: 'rhyme', host: isCaptain() ? 'dinoTops' : 'gnome' },
  fairy:   { kind: 'spell', host: isCaptain() ? 'droneDoc' : 'pixie' },
  unicorn: { kind: 'blend', host: isCaptain() ? 'mechanic' : 'keeper' },
  dungeon: { kind: 'read', host: isCaptain() ? 'canbot' : 'dragon' },
};
// The narrator says what to do as a village's game starts, and hands over
// the coins at the end. Everything else in them is already recorded.
LINES.miniRhyme = isCaptain() ? ['Hatch the egg that rhymes!'] : ['Hop on the mushroom that rhymes!'];
LINES.miniSpell = ['Tap the letters in order!'];
LINES.miniBlend = ['Listen to the sounds. Tap the picture!'];
LINES.miniRead = ['Read the word. Tap its picture!'];
LINES.miniDone = ['Hooray! Coins for you!'];

// A villager calls her over when nothing has been tapped for a while
// (js/guide.js); recorded in every voice, like the PERSONA lines.
LINES.nudge = ['{title} {name}, over here!'];
// The play-time limit in the parent panel: the town goes to sleep.
LINES.sleep = ['Time to rest! See you tomorrow.'];

// ---- Today's adventures and the treasure chest (M3, js/quest.js) ---------------

// Three little quests a day, one from each group (answering, playing,
// going somewhere), picked among the ones she can do with what is open.
// Each is a picture and `n` dots she fills: stars she earns, rounds she
// wins in the little games (fishing and the villages' games; the quest is
// still called `fish`, as saved quests have it), stickers new to her album,
// fairy dust she earns, letter houses she goes into... counted from what
// she does that day. `stars` keeps a
// quest back until that many stars open its gate; a quest with `place` is
// going through that gate, and shows the place's own picture. `word` is
// said when she taps the picture (only once it is recorded). The robot
// edition has boxes, batteries, workshops and its own villages.
const QUESTS = {
  stars:   { group: 'learn', icon: '⭐', n: 5, word: 'star' },
  gift:    { group: 'learn', icon: '🎁', n: 1, word: 'gift' },
  sticker: { group: 'learn', icon: '📒', n: 2 },
  dust:    { group: 'learn', icon: isCaptain() ? '⚡' : '✨', n: 5, stars: FAIRY_STARS },
  fish:    { group: 'play', icon: isCaptain() ? '🕹️' : '🎮', n: 3 },
  book:    { group: 'play', icon: '📖', n: 1, word: 'book' },
  feed:    { group: 'play', icon: isCaptain() ? '🤖' : '🧚', n: 1, word: isCaptain() ? 'robot' : 'fairy' }, // shows her friend itself
  house:   { group: 'go', icon: isCaptain() ? '🔧' : '🏠', n: 1, word: isCaptain() ? null : 'house' },
  forest:  { group: 'go', place: true, n: 1, stars: FOREST_STARS, word: isCaptain() ? 'dinosaur' : 'tree' },
  fairy:   { group: 'go', place: true, n: 1, stars: FAIRY_STARS, word: isCaptain() ? 'drone' : 'fairy' },
  unicorn: { group: 'go', place: true, n: 1, stars: UNICORN_STARS, word: isCaptain() ? 'car' : 'unicorn' },
  dungeon: { group: 'go', place: true, n: 1, stars: DUNGEON_STARS, word: isCaptain() ? null : 'crystal' },
};
// The chest opens once a day, when all three are done. A day she doesn't
// play changes nothing: no streak, nothing lost.
const QUEST_CHEST = { coins: 5 };
// The narrator: the card opens, all three are done, the chest opens.
LINES.questHello = isCaptain() ? ["Here are today's missions!"] : ["Here are today's adventures!"];
LINES.questReady = ['All done! Open the treasure chest!'];
LINES.questChest = isCaptain() ? ['Mission complete! Coins for you!'] : ['You found the treasure! Coins for you!'];

// ---- Monster Village and the Monster Tower (both editions) -------------------

// The Monster Village opens from the Fairy Village's east gate, in
// both editions alike. Its people ask the next step after short vowels:
// long vowels, the ones that say their name (QUIZ_TYPES.monster). In the
// middle stands the Monster Tower, two floors of them. Everyone there is
// one of the monsters she drew herself (KID_MONSTERS in js/kid-monsters.js,
// with their names, voices and hellos). Built in js/monster-village.js.
const MONSTER_STARS = 40;
PLACES.monster = I18n.t('data.monsterVillage');
PLACES.tower = I18n.t('data.monsterTower');
PLACES.tower2 = I18n.t('data.monsterTowerUpstairs');
// Each of her monsters lives in one place, with room round it: three on
// each floor of the tower, the rest out in the village (the long ones,
// the caterpillar and the snake, where there is room to stretch).
const MONSTER_NPCS = [
  { look: 'kidmon2',  c: 5,  r: 10 },
  { look: 'kidmon3',  c: 18, r: 7 },
  { look: 'kidmon8',  c: 19, r: 17 },
  { look: 'kidmon9',  c: 10, r: 18 },
  { look: 'kidmon10', c: 16, r: 22 },
  { look: 'kidmon12', c: 7,  r: 14 },
];
const TOWER_NPCS = [
  { look: 'kidmon1', c: 2, r: 4 },
  { look: 'kidmon4', c: 6, r: 2 },
  { look: 'kidmon5', c: 8, r: 6 },
];
const TOWER2_NPCS = [
  { look: 'kidmon6',  c: 2, r: 3 },
  { look: 'kidmon7',  c: 6, r: 1 },
  { look: 'kidmon11', c: 5, r: 7 },
];
// Said as she comes in (the narrator, like the other places).
LINES.monster = ['Welcome to the Monster Village!', 'Rawr! The monsters are happy to see you!'];
LINES.tower = ['Welcome to the Monster Tower!', 'The monsters live up here. Say hello!'];
LINES.tower2 = ['Up, up, up the stairs!', 'More monsters live up here. Say hello!'];
LINES.openMonster = ['The Monster Village is open!'];

// ---- Cloud Village (level 7, both editions): letter teams ----------------------

// The Cloud Village opens from the west end of the Monster Village, in both
// editions alike. Its people ask the next step after long vowels: letters
// that team up for a sound of their own (moon, cloud, coin, fork, bird) and
// the pairs th and wh. Built in js/word-villages.js.
//
// Words are [word, picture, pic] as in the banks above (pic 0: no picture,
// so only ever written). `says` names the team's sound: teams that say the
// same sound (ou and ow, oi and oy, er, ir and ur) are never rival cards,
// since "cloud" and "clowd" sound alike. `id` tells the two sounds of oo
// apart. `keys` are the words a hint names ("O O, like in moon!"), never
// the word she has to find. `first`: the teams of the first tiers.
const SOUND_TEAMS = [
  { id: 'oo', team: 'oo', says: 'oo', first: true, keys: ['moon', 'spoon', 'boot'], words: [
    ['moon', '🌙', 2], ['spoon', '🥄', 2], ['boot', '🥾', 2], ['broom', '🧹', 2], ['tooth', '🦷', 2],
    ['roof', '', 0], ['food', '', 0], ['pool', '', 0], ['zoo', '', 0]] },
  { id: 'oo2', team: 'oo', says: 'u', keys: ['book', 'foot', 'cook'], words: [
    ['book', '📖', 2], ['foot', '🦶', 2], ['cook', '👨‍🍳', 1], ['hook', '', 0], ['wood', '', 0], ['good', '', 0]] },
  { id: 'ou', team: 'ou', says: 'ow', first: true, keys: ['cloud', 'house', 'mouse'], words: [
    ['cloud', '☁️', 2], ['house', '🏠', 2], ['mouse', '🐭', 2], ['mouth', '👄', 2], ['loud', '', 0], ['out', '', 0], ['round', '', 0]] },
  { id: 'ow', team: 'ow', says: 'ow', first: true, keys: ['cow', 'owl', 'crown'], words: [
    ['cow', '🐄', 2], ['owl', '🦉', 2], ['crown', '👑', 2], ['clown', '🤡', 2], ['town', '', 0], ['down', '', 0], ['brown', '', 0]] },
  { id: 'oi', team: 'oi', says: 'oi', first: true, keys: ['coin', 'boil', 'oil'], words: [
    ['coin', '🪙', 2], ['oil', '', 0], ['boil', '', 0], ['soil', '', 0], ['join', '', 0], ['point', '', 0]] },
  { id: 'oy', team: 'oy', says: 'oi', first: true, keys: ['boy', 'toy', 'joy'], words: [
    ['boy', '👦', 2], ['toy', '🧸', 2], ['joy', '', 0]] },
  { id: 'or', team: 'or', says: 'or', first: true, keys: ['fork', 'corn', 'horse'], words: [
    ['fork', '🍴', 2], ['corn', '🌽', 2], ['horse', '🐴', 2], ['storm', '', 0], ['horn', '', 0], ['fort', '', 0], ['short', '', 0], ['north', '', 0]] },
  { id: 'er', team: 'er', says: 'er', keys: ['her', 'fern', 'herd'], words: [
    ['her', '', 0], ['fern', '', 0], ['herd', '', 0], ['germ', '', 0]] },
  { id: 'ir', team: 'ir', says: 'er', keys: ['bird', 'girl', 'shirt'], words: [
    ['bird', '🐦', 2], ['girl', '👧', 2], ['shirt', '👕', 2], ['skirt', '', 0], ['dirt', '', 0], ['first', '', 0], ['stir', '', 0]] },
  { id: 'ur', team: 'ur', says: 'er', keys: ['nurse', 'purse', 'turn'], words: [
    ['nurse', '👩‍⚕️', 2], ['purse', '👛', 2], ['surf', '', 0], ['burn', '', 0], ['turn', '', 0], ['fur', '', 0], ['curl', '', 0]] },
  { id: 'th', team: 'th', says: 'th', pair: true, keys: ['bath', 'thin', 'path'], words: [
    ['bath', '🛁', 2], ['thin', '', 0], ['thick', '', 0], ['path', '', 0], ['math', '', 0], ['moth', '', 0]] },
  { id: 'wh', team: 'wh', says: 'wh', pair: true, keys: ['whale', 'whip', 'when'], words: [
    ['whale', '🐳', 2], ['whip', '', 0], ['when', '', 0], ['wheel', '', 0], ['white', '', 0]] },
];
// Other names she may use for their pictures, joined to the ones above.
for (const [w, more] of Object.entries({
  boot: ['shoe'], tooth: ['teeth'], foot: ['leg'], cook: ['chef'], mouse: ['rat'], mouth: ['lips'], owl: ['bird'],
  coin: ['money'], toy: ['bear', 'teddy'], fork: ['knife'], nurse: ['doctor'], purse: ['bag'], bath: ['tub'],
})) ALIAS[w] = [...new Set((ALIAS[w] || []).concat(more))];
// Letter pairs that stand on a rival card of a th or wh question (ship, chick).
const TEAM_PAIRS = ['th', 'wh', 'sh', 'ch'];

// The Cloud Village's kinds (js/quiz.js):
//   teamRead  read a word (its team coloured at first) and pick its picture
//   teamWord  hear a word (the narrator's) and find it written
//   teamFill  hear a word and pick the letters missing from it (m ? n: oo)
QUIZ_TYPES.cloud = ['teamRead', 'teamWord', 'teamFill'];
// `first`: only the first teams (oo, ou, ow, oi, oy, or); `far`: another
// first letter and another sound; `near`: one card as close as can be (the
// same first letter and another team; for teamFill, any team with another
// sound); `mark` colours the team; `pictured`: only words with a picture.
Object.assign(TIERS, {
  teamRead: [{ n: 2, far: true, mark: true, first: true }, { n: 3, mark: true, first: true }, { n: 3, mark: true }, { n: 3, near: true }],
  teamWord: [{ n: 2, far: true, first: true }, { n: 3, first: true }, { n: 3 }, { n: 3, near: true }],
  teamFill: [{ n: 2, pictured: true, first: true }, { n: 3, pictured: true, first: true }, { n: 3, pictured: true }, { n: 3 }],
});
TIER_BAND.cloud = [1, 4];
NEXT_STAGE.monster = 'cloud';
// The asker, before the word (the narrator's).
LINES.teamFill = ['Listen. Which letters are missing?', 'Which letters make the sound? Listen!'];
// The narrator, after a miss: the team's letters one by one and a word she
// knows it from ("O U, like in house!").
LINES.teamLike = ['{team}, like in {key}!'];

const CLOUD_STARS = 50;
PLACES.cloud = I18n.t('data.cloudVillage');
// Everyone there is one of the town's kinds of people (a robot of the same
// voice in the robot edition), so their hellos are recorded already.
const CLOUD_NPCS = [
  { name: I18n.t('data.cloudSinger'),   look: isCaptain() ? 'botdj' : 'bard',       c: 7,  r: 12 },
  { name: I18n.t('data.cloudKid'),      look: isCaptain() ? 'botkid' : 'kid',       c: 16, r: 6 },
  { name: I18n.t('data.cloudGardener'), look: isCaptain() ? 'botgarden' : 'flower', c: 6,  r: 15 },
  { name: I18n.t('data.cloudGranny'),   look: isCaptain() ? 'botgranny' : 'granny', c: 15, r: 17 },
  { name: I18n.t('data.cloudGuard'),    look: isCaptain() ? 'botfire' : 'knight',   c: 17, r: 14 },
];
LINES.cloud = ['Welcome to the Cloud Village!', 'Up in the clouds! Look, a rainbow!'];
LINES.openCloud = ['The Cloud Village is open!'];

// ---- Word Camp (both editions, free): sight words ------------------------------

// The Word Camp is through the gate at the east end of the town's upper
// road, open from the start. Its campers ask the little words every book is
// full of, most of which can't be sounded out (the, said, was, you): she
// learns them by sight. Built in js/word-villages.js.
// Three sets, the most common first.
const CAMP_WORDS = [
  ['the', 'a', 'I', 'is', 'to', 'you', 'it', 'in', 'my', 'we', 'he', 'she'],
  ['and', 'go', 'no', 'me', 'see', 'like', 'can', 'at', 'on', 'up', 'look', 'do'],
  ['are', 'was', 'said', 'of', 'have', 'come', 'here', 'they', 'what', 'with', 'for', 'this', 'that', 'play', 'want', 'little'],
];
// One sentence a word, {} for the blank (never the first word, but for I,
// so no card needs a capital). `lv` is the word's set.
const CAMP_SENTENCES = [
  { s: 'Look at {} dog.', w: 'the', lv: 1 }, { s: 'I have {} red hat.', w: 'a', lv: 1 }, { s: '{} can hop.', w: 'I', lv: 1 },
  { s: 'The sun {} hot.', w: 'is', lv: 1 }, { s: 'I go {} bed.', w: 'to', lv: 1 }, { s: 'I like {}.', w: 'you', lv: 1 },
  { s: 'Is {} a big bug?', w: 'it', lv: 1 }, { s: 'The cat is {} the box.', w: 'in', lv: 1 }, { s: 'This is {} mom.', w: 'my', lv: 1 },
  { s: 'Can {} go now?', w: 'we', lv: 1 }, { s: 'Can {} run fast?', w: 'he', lv: 1 }, { s: 'Can {} sing?', w: 'she', lv: 1 },
  { s: 'Mom {} dad sat.', w: 'and', lv: 2 }, { s: 'We {} to the pond.', w: 'go', lv: 2 }, { s: 'I have {} pets.', w: 'no', lv: 2 },
  { s: 'Give it to {}.', w: 'me', lv: 2 }, { s: 'I can {} a bat.', w: 'see', lv: 2 }, { s: 'I {} jam.', w: 'like', lv: 2 },
  { s: 'A frog {} hop.', w: 'can', lv: 2 }, { s: 'Look {} the sun.', w: 'at', lv: 2 }, { s: 'The cup is {} the mat.', w: 'on', lv: 2 },
  { s: 'Get {} and run.', w: 'up', lv: 2 }, { s: 'Come and {} at it.', w: 'look', lv: 2 }, { s: 'I {} not nap.', w: 'do', lv: 2 },
  { s: 'You {} my pal.', w: 'are', lv: 3 }, { s: 'It {} a big fish.', w: 'was', lv: 3 }, { s: 'Mom {} yes.', w: 'said', lv: 3 },
  { s: 'A cup {} milk.', w: 'of', lv: 3 }, { s: 'I {} a pet pig.', w: 'have', lv: 3 }, { s: 'Can you {} in?', w: 'come', lv: 3 },
  { s: 'Sit {} with me.', w: 'here', lv: 3 }, { s: 'Can {} swim?', w: 'they', lv: 3 }, { s: 'Tell me {} it is.', w: 'what', lv: 3 },
  { s: 'Run {} me.', w: 'with', lv: 3 }, { s: 'It is {} you.', w: 'for', lv: 3 }, { s: 'I like {} hat.', w: 'this', lv: 3 },
  { s: 'Look at {} big ship.', w: 'that', lv: 3 }, { s: 'Let us {} tag.', w: 'play', lv: 3 }, { s: 'I {} a hug.', w: 'want', lv: 3 },
  { s: 'A {} frog hops.', w: 'little', lv: 3 },
];
// The Word Camp's kinds (js/quiz.js):
//   sightHear  hear a word (the narrator's) and find it written
//   sightFill  hear a sentence and pick the word missing from it
// `set`: the words asked (the cards beside them come from that set and the
// ones before); `far`: a card that starts with another letter, is another
// length and doesn't rhyme; `near`: one that looks most like it (this, that).
QUIZ_TYPES.sight = ['sightHear', 'sightFill'];
Object.assign(TIERS, {
  sightHear: [{ n: 2, far: true, set: 1 }, { n: 3, set: 1 }, { n: 3, set: 2 }, { n: 3, set: 3 }, { n: 3, near: true, set: 3 }],
  sightFill: [{ n: 2, far: true, set: 1 }, { n: 3, set: 1 }, { n: 3, set: 2 }, { n: 3, set: 3 }],
});
TIER_BAND.sight = [1, 5];
PLACES.sight = I18n.t('data.wordCamp');
const SIGHT_NPCS = [
  { name: I18n.t('data.campLeader'), look: isCaptain() ? 'botfarm' : 'farmer',   c: 9,  r: 8 },
  { name: I18n.t('data.campCook'),   look: isCaptain() ? 'botchef' : 'baker',    c: 14, r: 12 },
  { name: I18n.t('data.campScout'),  look: isCaptain() ? 'botfisher' : 'fisher', c: 8,  r: 14 },
  { name: I18n.t('data.campKid'),    look: isCaptain() ? 'botkid' : 'kid',       c: 12, r: 8 },
];
LINES.sight = ['Welcome to the Word Camp!', 'Little words are everywhere. Let us find some!'];

// ---- Village homes -----------------------------------------------------------

// Every home in the villages can be entered. c, r is the home's back corner
// and w its size (w x w tiles); `door` lists the tiles in front of its door.
// Inside, one resident asks that village's questions (HOME_LEVEL by scene).
// Residents use the villages' own looks, so their questions are recorded.
// `theme` picks the room inside (HOME_THEMES in js/world.js) and what the
// resident says when she comes in (HOME_HELLO). A unicorn resident has
// `unicorn` (its colour); `gives` is the fairy friend a fairy offers first.
// The captain files swap in their own homes (captainHomes in js/captain-town.js).
const HOME_LEVEL = { forest: 2, unicorn: 3, fairy: 5 };
const VILLAGE_HOMES = [
  { id: 'mush1', scene: 'forest',  c: 5,  r: 4,  w: 2, door: [[7, 5], [6, 6]],     theme: 'mushroom', color: '#ff6b7f', who: I18n.t('data.mrMushroom'),   look: 'gnome' },
  { id: 'mush2', scene: 'forest',  c: 22, r: 3,  w: 2, door: [[24, 4], [23, 5]],   theme: 'mushroom', color: '#b98cff', who: I18n.t('data.littleElf'),     look: 'elf' },
  { id: 'mush3', scene: 'forest',  c: 3,  r: 20, w: 2, door: [[5, 21], [4, 22]],   theme: 'mushroom', color: '#ff8fc0', who: I18n.t('data.babyFairy'),     look: 'fairy' },
  { id: 'mush4', scene: 'forest',  c: 9,  r: 9,  w: 2, door: [[11, 10], [10, 11]], theme: 'mushroom', color: '#ffb347', who: I18n.t('data.forestWizard'),   look: 'wizard' },
  { id: 'uni1',  scene: 'unicorn', c: 3,  r: 9,  w: 3, door: [[4, 12]],  theme: 'unicorn', color: '#ff9ec4', who: I18n.t('data.lavenderUnicorn'), look: 'unicorn', unicorn: 'lavender' },
  { id: 'uni2',  scene: 'unicorn', c: 21, r: 5,  w: 3, door: [[22, 8]],  theme: 'stable',  color: '#b9a0ff', who: I18n.t('data.stableHelper'),   look: 'keeper' },
  { id: 'uni3',  scene: 'unicorn', c: 10, r: 11, w: 3, door: [[11, 14]], theme: 'unicorn', color: '#8fd3ff', who: I18n.t('data.skyUnicorn'),   look: 'unicorn', unicorn: 'sky' },
  { id: 'uni4',  scene: 'unicorn', c: 20, r: 11, w: 3, door: [[21, 14]], theme: 'unicorn', color: '#ff9ec4', who: I18n.t('data.mintUnicorn'),   look: 'unicorn', unicorn: 'mint' },
  { id: 'uni5',  scene: 'unicorn', c: 8,  r: 2,  w: 3, door: [[9, 5]],   theme: 'unicorn', color: '#b9a0ff', who: I18n.t('data.goldenUnicorn'),   look: 'unicorn', unicorn: 'gold' },
  { id: 'fae1',  scene: 'fairy',   c: 5,  r: 5,  w: 2, door: [[7, 6], [6, 7]],     theme: 'teacup', color: '#ff9ec4', who: I18n.t('data.teacupFairy'),     look: 'pixie' },
  { id: 'fae2',  scene: 'fairy',   c: 15, r: 1,  w: 2, door: [[17, 2], [16, 3]],   theme: 'tulip',  color: '#c8a8ff', who: I18n.t('data.tulipFairy'),     look: 'sunny', gives: 'lavender' },
  { id: 'fae3',  scene: 'fairy',   c: 20, r: 7,  w: 2, door: [[22, 8], [21, 9]],   theme: 'teacup', color: '#8fc8ff', who: I18n.t('data.raindropFairy'),   look: 'dewfairy' },
  { id: 'fae4',  scene: 'fairy',   c: 4,  r: 17, w: 2, door: [[5, 19]],            theme: 'tulip',  color: '#ff9ec4', who: I18n.t('data.flowerBudFairy'), look: 'sprout' },
  { id: 'fae5',  scene: 'fairy',   c: 7,  r: 1,  w: 2, door: [[9, 2], [8, 3]],     theme: 'tulip',  color: '#ffd66b', who: I18n.t('data.sunflowerFairy'), look: 'sunny' },
  { id: 'fae6',  scene: 'fairy',   c: 18, r: 14, w: 2, door: [[20, 15], [19, 16]], theme: 'teacup', color: '#8fdcc0', who: I18n.t('data.mintFairy'),     look: 'pixie' },
];

// What a home's resident says when she comes in, by theme.
const HOME_HELLO = {
  mushroom: ['Welcome to my mushroom house, {title} {name}!', 'Come in, come in! It is cozy under my mushroom.', 'Hello! Mind your head, my roof is a mushroom cap!'],
  unicorn:  ['Neigh! Welcome to my home, {title} {name}!', 'Come in! This is my cozy unicorn home.', 'Hello! Do you like my rainbow carpet?'],
  stable:   ['Welcome to the unicorn stable, {title} {name}!', 'Come in! The unicorns sleep here on soft hay.', 'Hello! I brush the unicorns every morning.'],
  teacup:   ['Welcome to my teacup house, {title} {name}!', 'Hello! Would you like some tea in my teacup house?', 'Come in! Everything in here is round, like a cup.'],
  tulip:    ['Welcome to my tulip house, {title} {name}!', 'Come in! It smells so sweet in here.', 'Hello! My house opens up when the sun comes out.'],
};
// Said by the narrator at the door of a home.
LINES.knock = ['Knock, knock! Hello?', 'Can I come in?', "Let's peek inside!"];

// Tapping a thing says its English word (the narrator). Most of those words
// are recorded already from the word lists above; these are the extra ones.
const PROP_WORDS = ['tent', 'fire', 'log', 'star', 'moon', 'cloud', 'rainbow', 'fountain', 'flower', 'bush', 'plant', 'table', 'harp', 'chest', 'coin', 'crystal', 'unicorn', 'drone', 'gear', 'gate',
  // Halloween's things (js/halloween.js).
  'pumpkin', 'ghost', 'candy', 'hay', 'boo', 'cat', 'pot', 'skeleton', 'witch', 'coffin', 'spider', 'scarecrow',
  // Christmas's things (js/christmas.js).
  'tree', 'snowman', 'present', 'sled', 'penguin', 'reindeer', 'gingerbread', 'Christmas tree', 'candy cane',
  // Christmas play (js/christmas-play.js).
  'Rudolph', 'stocking', 'fireplace', 'calendar', 'snowball'];
// Halloween: the narrator's hello as the game starts, instead of LINES.start
// (js/halloween.js), in both editions.
LINES.halloween = ['Happy Halloween, {title} {name}! Look, the whole town is dressed up!', 'Trick or treat, {title} {name}! Shall we go and find the pumpkins?'];
// The greeting on the login and start screens, said when tapped.
LINES.halloweenHi = ['Happy Halloween!'];
// Christmas: the narrator's hello as the game starts (js/christmas.js), the
// greeting on the first screens, and Santa when his sleigh is tapped.
LINES.christmas = ['Merry Christmas, {title} {name}! Look, it is snowing, and the whole town is dressed up!', 'Merry Christmas, {title} {name}! Answer well, and you may get a Christmas present!'];
LINES.christmasHi = ['Merry Christmas!'];
LINES.christmasHo = ['Ho, ho, ho! Merry Christmas!'];
// Santa in the town at Christmas (js/christmas-play.js): he asks town
// questions in his own deep voice, like any villager, and tells her about
// Rudolph's lost nose and the presents that fell out of his sleigh.
LOOKS.santa = { hair: '#ffffff', shirt: '#e8404a', pants: '#e8404a', hat: 'none' };
VOICES.santa = { gender: 'male', tts: 'bm_george', lift: 0.86, pitch: 0.55, rate: 0.85, voice: ['Arthur', 'Daniel', 'Google UK English Male', 'Microsoft George'] };
PERSONA.santa = [
  "Ho, ho, ho! Merry Christmas, {title} {name}! Oh dear, Rudolph lost his red nose, and my presents fell out of the sleigh. Can you find them?",
  'Ho, ho, ho! Have you been good this year, {title} {name}? I think so!',
  'Ho, ho, ho! Hello, {title} {name}! Rudolph and I love your town.',
];
// Santa, in his voice: thanks for finding everything (with his special
// present), and what is in her stocking the next morning.
LINES.santaThanks = ["Ho, ho, ho! You found Rudolph's nose and all my presents! Thank you, {title} {name}! This special present is for you."];
LINES.santaStocking = ['Ho, ho, ho! I filled your stocking last night. Merry Christmas!'];
// The narrator: the hunt round the town, Rudolph, her room's tree, the
// stocking, the Advent calendar and the snow.
LINES.xmFoundGift = ['You found a present!', 'Another present for Santa!'];
LINES.xmFoundNose = ["You found Rudolph's red nose!"];
LINES.xmRudolphSad = ['Oh no! Rudolph lost his red nose. Can you find it?'];
LINES.xmRudolph = ["Rudolph's nose is shining bright!"];
LINES.xmTree = ['Look at all your ornaments!', 'Your tree is so pretty!'];
LINES.xmTreeEmpty = ['Answer questions to get ornaments for your tree!'];
LINES.xmHang = ["Let's hang your stocking! Santa will fill it tonight."];
LINES.xmWait = ['Santa comes tonight. Come back tomorrow!'];
LINES.xmDoor = ['Door {n}!'];
LINES.xmAdventDone = ['Come back tomorrow for the next door!'];
LINES.xmRoll = ['Roll, roll, roll!'];
LINES.xmWhee = ['Wheee!'];
// The Advent calendar's doors, one a day: each has a Christmas word.
const ADVENT_WORDS = [['bell', '🔔'], ['star', '⭐'], ['snow', '❄️'], ['tree', '🎄'], ['gift', '🎁'], ['sock', '🧦'], ['sled', '🛷'], ['hat', '🎩'],
  ['cake', '🍰'], ['deer', '🦌'], ['elf', '🧝'], ['cookie', '🍪'], ['candle', '🕯️'], ['angel', '👼'], ['ribbon', '🎀'], ['mitten', '🧤'],
  ['scarf', '🧣'], ['toy', '🧸'], ['drum', '🥁'], ['moon', '🌙'], ['candy', '🍬'], ['card', '💌'], ['snowman', '⛄'], ['Santa', '🎅']];
// Christmas decorations (js/christmas-decor.js): at Christmas a right answer
// gives one she doesn't have yet, and it goes up in her room. Five kinds of
// ten; a toy marked with an edition is that edition's only. Each is
// [id, its English word (said when she taps it in the box), edition].
const XMAS_DECOR = [
  { kind: 'ornament', word: 'ornaments', icon: '🎄', items: [['redball', 'red ball'], ['goldball', 'gold ball'], ['blueball', 'blue ball'],
    ['ornstar', 'star'], ['ornbell', 'bell'], ['snowflake', 'snowflake'], ['ornheart', 'heart'], ['icicle', 'icicle'], ['pinecone', 'pinecone'], ['angel', 'angel']] },
  { kind: 'toy', word: 'toys', icon: '🧸', items: [['teddy', 'teddy bear'], ['train', 'toy train'], ['drum', 'drum'], ['top', 'spinning top'],
    ['ball', 'ball'], ['blocks', 'blocks'], ['doll', 'doll', 'princess'], ['rockinghorse', 'rocking horse', 'princess'],
    ['unicorntoy', 'unicorn', 'princess'], ['musicbox', 'music box', 'princess'], ['robot', 'robot', 'captain'], ['rocket', 'rocket', 'captain'],
    ['racecar', 'race car', 'captain'], ['dino', 'dinosaur', 'captain']] },
  { kind: 'sweet', word: 'sweets', icon: '🍪', items: [['gingerman', 'gingerbread man'], ['cane', 'candy cane'], ['cookie', 'cookie'],
    ['cupcake', 'cupcake'], ['lollipop', 'lollipop'], ['cocoa', 'hot cocoa'], ['cake', 'cake'], ['peppermint', 'peppermint'],
    ['gingerhouse', 'gingerbread house'], ['milk', 'milk']] },
  { kind: 'light', word: 'lights', icon: '🕯️', items: [['candle', 'candle'], ['lantern', 'lantern'], ['starlamp', 'star lamp'], ['moonlamp', 'moon lamp'],
    ['fairylights', 'fairy lights'], ['fireflies', 'firefly jar'], ['lamp', 'lamp'], ['treelamp', 'tree lamp'], ['heartlamp', 'heart lamp'],
    ['snowlamp', 'snowman lamp']] },
  { kind: 'decor', word: 'decorations', icon: '🎀', items: [['wreath', 'wreath'], ['snowglobe', 'snow globe'], ['poinsettia', 'poinsettia'],
    ['nutcracker', 'nutcracker'], ['elf', 'elf'], ['polarbear', 'polar bear'], ['holly', 'holly'], ['penguin', 'penguin'], ['mittens', 'mittens'],
    ['bow', 'bow']] },
];
