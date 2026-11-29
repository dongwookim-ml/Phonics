// Small original paintings, rasterized in 24 square cells. No font or emoji
// renderer is involved: the same pixels are projected onto either wall.
const WALL_PICTURE_CACHE = new Map();
const WALL_LETTER_CACHE = new Map();

// Educational lettering stays readable, but follows the poster's plane
// too. Rasterize it once with the shared ink-measured label renderer.
function drawWallPosterLetters(ctx, W, x, v, letter, color) {
  const key = letter + color;
  let pixels = WALL_LETTER_CACHE.get(key);
  if (!pixels) {
    const cv = makeCanvas(32, 28, 1), g = cv.getContext('2d');
    const text = letter + letter.toLowerCase();
    const look = { size: 20, ink: shade(color, -60), box: false, padX: 0, padY: 0 };
    const box = labelBox(text, look);
    // Wide pairs such as Mm and Ww need a little more room than Aa.
    look.size = Math.floor(20 * Math.min(1, 28 / box.w, 24 / box.h));
    drawLabel(g, 16, 14, text, look);
    const data = g.getImageData(0, 0, 32, 28).data;
    pixels = [];
    for (let y = 0; y < 28; y++) for (let u = 0; u < 32; u++) {
      const i = (y * 32 + u) * 4;
      if (data[i + 3] > 96) pixels.push([u, y]);
    }
    WALL_LETTER_CACHE.set(key, pixels);
  }
  for (const [u, y] of pixels) wallRect(ctx, W, x - 16 + u, x - 15 + u, v + 13 - y, v + 14 - y, shade(color, -60));
}

function wallPictureArt(word) {
  if (WALL_PICTURE_CACHE.has(word)) return WALL_PICTURE_CACHE.get(word);
  const g = new Grid(24, 24);
  const r = (...a) => g.rect(...a), e = (...a) => g.disc(...a);
  const p = (...a) => g.poly(...a), l = (...a) => g.line(...a);
  const ink = '#514858', white = '#fff9e9', gold = '#efbb59';
  const green = '#58946a', light = '#95c785', red = '#d86a76', blue = '#729eb8';
  const brown = '#a87853', pink = '#eaa0b1', dark = '#715947';
  const eye = (x, y) => r(x, y, 2, 2, ink);
  const face = (col, ears = 'round') => {
    if (ears === 'round') { e(6, 7, 4, 4, col); e(18, 7, 4, 4, col); }
    if (ears === 'point') { p([[4,11],[4,3],[11,8]],col); p([[13,8],[20,3],[20,11]],col); }
    e(12, 13, 9, 8, col); e(12, 17, 5, 3, white);
    eye(7,11); eye(15,11); r(11,15,2,2,ink); r(11,18,2,1,dark);
  };
  const wheel = x => { e(x,18,3,3,ink); e(x,18,1,1,white); };
  const car = (col, tall = false) => {
    r(3,tall?5:11,18,tall?12:6,col);
    p([[7,6],[16,6],[20,13],[4,13]],col);
    r(8,7,4,5,'#d7e8e5'); r(13,7,4,5,blue);
    r(3,14,18,2,shade(col,20)); r(20,13,2,2,gold); wheel(7); wheel(18);
  };
  const horse = (unicorn, zebra = false) => {
    p([[6,20],[8,12],[7,5],[11,6],[16,4],[19,8],[21,10],[20,14],[15,13],[17,20]],unicorn || zebra ? white : brown);
    p([[7,6],[11,5],[10,11],[8,15],[8,20],[3,20],[5,13]],unicorn ? '#b594cb' : zebra ? ink : dark);
    if(unicorn) p([[14,5],[16,0],[17,6]],gold);
    eye(15,8); r(18,12,2,1,ink); r(11,16,2,4,unicorn?'#e4ccd9':'#c5996b');
  };
  const flower = () => { l(12,10,12,21,green,2); p([[12,17],[5,13],[5,17],[12,20]],light); e(12,8,7,6,red); e(10,7,4,3,pink); r(11,8,3,2,'#b94d63'); };
  let known = true;
  switch (word) {
    case 'apple':
      e(8,13,6,8,red); e(15,13,6,8,'#bd5265'); e(7,11,3,4,'#f09b98'); r(11,2,2,5,dark); p([[13,4],[16,1],[20,2],[17,5]],green); break;
    case 'ant':
      for(const x of [7,12,17]) { l(x,12,x-3,18,dark); l(x,12,x+2,17,dark); e(x,11,3,3,brown); }
      l(18,9,20,5,ink); l(17,9,16,5,ink); eye(18,9); break;
    case 'alligator':
      p([[1,15],[6,10],[16,10],[17,7],[21,8],[22,13],[20,17],[7,17]],green);
      r(6,16,3,4,green); r(16,16,3,4,green); r(16,13,6,1,dark); eye(18,8);
      for(let x=6;x<17;x+=3)p([[x,11],[x+1,8],[x+3,11]],light); r(17,14,1,2,white); break;
    case 'bus': car(gold,true); for(let x=5;x<20;x+=5)r(x,7,3,5,blue); break;
    case 'ball':
      e(12,12,9,9,white); p([[10,8],[15,9],[16,13],[12,16],[8,12]],ink);
      p([[4,7],[8,4],[7,8]],ink); p([[17,4],[20,8],[17,8]],ink); p([[5,17],[9,20],[9,17]],ink); p([[17,17],[20,15],[18,20]],ink); break;
    case 'banana':
      p([[5,4],[8,7],[8,14],[12,17],[17,16],[21,12],[20,18],[16,21],[10,21],[5,18],[3,12]],gold);
      l(5,8,6,15,'#ffe2a0',2); l(6,15,11,19,'#ffe2a0',2); r(4,3,3,3,dark); break;
    case 'cat': face(gold,'point'); l(2,15,8,16,dark); l(16,16,22,15,dark); break;
    case 'dog': face(brown,'none'); e(5,11,3,7,dark); e(19,11,3,7,dark); break;
    case 'fox': face('#d68d54','point'); p([[4,14],[10,16],[11,19],[7,18]],white); p([[20,14],[14,16],[13,19],[17,18]],white); break;
    case 'tiger': face(gold,'round'); for(const y of [8,12,16]) { r(3,y,4,2,dark); r(17,y,4,2,dark); } r(11,5,2,4,dark); break;
    case 'lion': e(12,12,11,11,brown); face(gold,'none'); break;
    case 'monkey': face(brown); e(8,12,4,5,'#e3bf92'); e(16,12,4,5,'#e3bf92'); eye(7,11); eye(15,11); r(11,16,2,1,ink); break;
    case 'pig': face(pink,'point'); e(12,16,5,3,red); r(9,15,2,2,white); r(14,15,2,2,white); break;
    case 'rabbit': e(8,6,3,6,white); e(16,6,3,6,white); r(7,2,2,7,pink); r(15,2,2,7,pink); face('#e0d7d5','none'); break;
    case 'goat': l(6,8,5,2,dark,2); l(18,8,19,2,dark,2); face('#d7c6ab','none'); p([[9,19],[12,23],[15,19]],white); break;
    case 'ox': l(5,8,2,4,gold,2); l(19,8,22,4,gold,2); face(brown,'none'); break;
    case 'elephant': face('#9ca9bc'); e(4,12,4,7,'#8295a9'); e(20,12,4,7,'#8295a9'); r(10,13,4,9,'#9ca9bc'); r(13,19,4,3,'#9ca9bc'); break;
    case 'horse': horse(false); break;
    case 'unicorn': horse(true); break;
    case 'zebra': horse(false,true); for(let y=7;y<21;y+=4)r(8,y,7,2,ink); r(17,8,2,4,ink); eye(15,8); break;
    case 'car': car(red); break;
    case 'taxi': car(gold); r(10,3,6,2,gold); break;
    case 'van': car('#b6c8d0',true); break;
    case 'truck': r(2,5,12,12,red); r(15,10,6,7,gold); r(16,8,4,5,blue); r(3,7,9,1,pink); wheel(6); wheel(18); break;
    case 'cake': r(4,10,16,11,pink); r(4,10,16,3,white); r(4,16,16,2,white); r(6,20,12,2,red); r(11,5,2,5,blue); e(12,3,2,2,gold); break;
    case 'duck': e(11,16,8,5,gold); e(16,8,5,5,gold); r(19,9,4,2,'#d98d48'); p([[4,15],[1,11],[3,19]],gold); eye(16,7); e(10,15,4,2,'#ffe3a3'); break;
    case 'drum': e(12,17,9,4,red); r(3,7,18,10,red); for(let x=4;x<20;x+=5) { l(x,8,x+3,17,gold); l(x+3,17,x+5,8,gold); } e(12,7,9,3,white); l(3,2,16,8,brown); l(20,2,10,8,brown); break;
    case 'fish': p([[3,12],[0,6],[0,18]],blue); e(13,12,9,6,blue); e(11,11,5,3,'#99c6d2'); eye(18,10); p([[9,7],[13,3],[17,7]],gold); break;
    case 'frog': e(6,7,4,4,green); e(18,7,4,4,green); e(12,14,10,7,light); eye(5,6); eye(17,6); l(8,16,16,16,green); break;
    case 'grapes': l(12,2,12,7,brown,2); p([[12,4],[17,2],[20,5],[15,7]],green); for(const [x,y] of [[7,8],[15,8],[5,13],[12,13],[18,13],[9,18],[15,18],[12,21]]) { e(x,y,3,3,'#9473ae'); r(x-1,y-1,1,1,'#c4a6d1'); } break;
    case 'gift': r(4,9,16,13,red); r(2,7,20,4,pink); r(10,7,4,15,gold); e(8,5,4,3,gold); e(16,5,4,3,gold); r(7,4,2,2,white); r(15,4,2,2,white); break;
    case 'hat': r(6,4,12,13,ink); r(6,12,12,4,red); r(2,17,20,4,ink); r(8,5,2,7,'#817488'); break;
    case 'house': r(4,10,16,12,'#e4c89b'); p([[2,11],[12,2],[22,11]],red); r(6,13,4,4,blue); r(14,14,4,8,brown); r(5,10,14,1,dark); break;
    case 'moon': e(11,12,9,10,gold); e(16,8,8,9,null); r(18,17,2,2,gold); r(20,4,2,2,gold); break;
    case 'milk': r(6,8,12,14,white); p([[6,8],[9,3],[15,3],[18,8]],'#c9dadc'); r(9,2,6,2,blue); r(7,12,10,6,blue); r(9,13,2,4,'#acd2d7'); break;
    case 'nose': p([[11,4],[15,4],[16,12],[20,16],[18,19],[6,19],[4,16],[9,13]],'#dfae89'); e(9,17,2,1,dark); e(16,17,2,1,dark); l(12,6,11,14,'#f1cdb0',2); break;
    case 'nut': e(9,8,6,6,'#c99660'); e(14,16,7,7,'#c99660'); for(let y=6;y<21;y+=4)l(7,y,16,y+2,'#a77548'); l(10,5,14,20,'#edc58e'); break;
    case 'net': l(3,5,3,22,dark,2); l(21,5,21,22,dark,2); for(let x=4;x<=20;x+=4)l(x,6,x,19,blue); for(let y=6;y<=19;y+=4)l(3,y,21,y,blue); break;
    case 'pizza': p([[3,3],[22,9],[10,22]],gold); l(3,3,21,9,brown,3); for(const [x,y] of [[8,9],[15,11],[10,17]])e(x,y,2,2,red); r(8,12,1,2,green); r(15,8,2,1,green); break;
    case 'penguin': e(12,13,8,10,ink); e(12,15,5,6,white); e(8,8,3,3,white); e(16,8,3,3,white); eye(7,7); eye(15,7); p([[10,10],[14,10],[12,13]],gold); r(5,21,6,2,gold); r(13,21,6,2,gold); break;
    case 'sun': for(const [x,y] of [[12,1],[12,22],[1,12],[22,12],[4,4],[20,4],[4,20],[20,20]])l(12,12,x,y,gold,2); e(12,12,7,7,gold); e(10,10,4,4,'#ffe2a0'); break;
    case 'snake': l(5,20,18,20,green,4); l(18,20,18,14,green,4); l(18,14,8,14,green,4); l(8,14,8,7,green,4); e(10,6,5,3,light); eye(12,4); l(14,7,19,7,red); break;
    case 'star': p([[12,2],[15,8],[22,9],[17,14],[18,22],[12,18],[5,22],[6,14],[1,9],[9,8]],gold); p([[12,4],[12,13],[5,10],[10,9]],'#ffe5ab'); break;
    case 'tree': r(10,12,4,10,brown); e(7,10,6,5,green); e(16,10,6,6,green); e(12,6,7,5,light); r(11,17,1,5,'#d9ac78'); break;
    case 'turtle': e(11,13,8,6,green); e(20,12,3,3,light); for(const x of [5,14]) { r(x,17,3,3,light); r(x,6,3,3,light); } p([[8,9],[13,9],[16,13],[13,16],[8,16],[5,13]],light); eye(20,10); break;
    case 'leaf': p([[3,21],[4,10],[11,4],[21,2],[20,12],[14,18]],green); l(4,20,18,5,light,2); l(9,15,7,9,light); l(13,11,18,11,light); break;
    case 'lemon': p([[2,15],[4,7],[11,4],[17,5],[22,9],[20,16],[13,20],[6,19]],gold); e(10,10,5,3,'#ffe5a4'); break;
    case 'rainbow': for(const [i,col] of ['#d97982',gold,light,blue,'#a88ab9'].entries()) { e(12,19,11-i*2,14-i*2,col); e(12,19,9-i*2,12-i*2,null); } r(0,20,24,4,null); e(4,19,4,3,white); e(20,19,4,3,white); break;
    case 'ring': e(12,15,7,7,gold); e(12,15,4,4,null); p([[7,5],[10,2],[15,2],[18,5],[12,11]],blue); p([[10,3],[14,3],[12,8]],'#cce9e6'); break;
    case 'egg': e(12,14,7,9,'#e3c9a9'); e(11,12,5,7,white); break;
    case 'insect': l(7,10,4,4,dark); l(16,10,20,4,dark); for(const y of [11,15,19]) { l(7,y,2,y-2,dark); l(17,y,22,y-2,dark); } e(12,15,6,7,green); e(12,7,4,4,light); l(12,10,12,21,dark); eye(9,5); eye(13,5); break;
    case 'juice': r(5,8,14,14,gold); p([[5,8],[9,3],[16,3],[19,8]],'#e4a85b'); l(14,9,16,1,blue,2); e(12,15,4,4,'#df8b50'); e(12,15,2,2,'#ffe2a0'); break;
    case 'jet': p([[11,1],[14,1],[15,10],[23,15],[23,18],[14,15],[14,20],[18,22],[6,22],[10,20],[10,15],[1,18],[1,15],[9,10]],blue); r(11,5,2,8,white); break;
    case 'kite': p([[12,2],[21,10],[12,18],[3,10]],red); p([[12,2],[12,18],[3,10]],gold); l(12,18,15,21,dark); l(15,21,10,23,dark); break;
    case 'key': e(8,8,6,6,gold); e(8,8,3,3,null); l(11,12,20,21,gold,3); r(16,18,5,2,gold); r(18,16,3,2,gold); break;
    case 'kiwi': e(12,12,10,9,brown); e(12,12,8,7,light); e(12,12,3,3,white); for(const [x,y] of [[7,8],[12,6],[17,8],[6,13],[17,13],[9,17],[14,17]])r(x,y,1,2,dark); break;
    case 'octopus': for(const x of [3,8,13,18]) { r(x,13,3,8,red); r(x+1,20,4,2,pink); } e(12,9,8,7,pink); eye(8,9); eye(15,9); r(11,13,3,1,red); break;
    case 'queen': p([[6,21],[9,13],[15,13],[19,21]],red); e(12,10,7,7,brown); e(12,11,4,5,'#edc5a4'); eye(9,10); eye(13,10); p([[6,6],[5,1],[10,4],[12,0],[14,4],[19,1],[18,6]],gold); r(11,4,2,2,red); break;
    case 'quilt': r(3,3,18,18,'#b38da5'); for(let y=4;y<21;y+=5)for(let x=4;x<21;x+=5) { r(x,y,4,4,((x+y)/5)%2?'#d9b7c7':'#e5cf94'); r(x+1,y+1,2,2,white); } break;
    case 'umbrella': l(12,8,12,20,dark,2); l(12,20,8,22,dark,2); l(8,22,6,19,dark,2); p([[2,12],[4,6],[9,3],[15,3],[20,6],[22,12]],red); p([[8,12],[10,4],[14,4],[16,12]],pink); break;
    case 'up': p([[12,2],[22,12],[16,12],[16,22],[8,22],[8,12],[2,12]],blue); r(10,12,2,8,'#b5d5df'); break;
    case 'violin': e(12,15,7,7,brown); e(12,9,5,5,brown); e(5,11,3,3,null); e(19,11,3,3,null); r(11,1,3,13,dark); r(10,16,5,1,gold); l(12,2,12,19,white); l(20,3,19,23,dark); break;
    case 'volcano': p([[2,21],[9,5],[16,5],[23,21]],'#8e8496'); p([[9,5],[16,5],[19,11],[14,9],[12,14],[10,9],[6,12]],red); l(12,4,10,0,gold,2); l(16,3,20,1,red,2); break;
    case 'watermelon': p([[2,5],[22,5],[20,16],[15,21],[9,21],[4,16]],green); p([[4,6],[20,6],[18,15],[14,19],[10,19],[6,15]],white); p([[5,6],[19,6],[17,14],[13,17],[11,17],[7,14]],red); for(const [x,y] of [[8,8],[15,8],[11,12],[15,13]])r(x,y,1,2,ink); break;
    case 'web': for(const [x,y] of [[12,1],[12,23],[1,12],[23,12],[3,3],[21,3],[3,21],[21,21]])l(12,12,x,y,blue); for(const d of [4,8]) { const pts=[[12,12-d],[12+d,12],[12,12+d],[12-d,12],[12,12-d]]; for(let i=0;i<4;i++)l(...pts[i],...pts[i+1],blue); } break;
    case 'box': r(3,7,18,15,brown); r(3,7,18,3,'#dab181'); r(10,7,4,15,gold); l(3,15,8,15,dark); break;
    case 'six': case 'zero': {
      const rows = word === 'six' ? ['01110','11000','11000','11110','11011','11011','01110'] : ['01110','11011','11011','11011','11011','11011','01110'];
      rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')r(5+x*3,2+y*3,3,3,blue);})); break;
    }
    case 'yoyo': l(12,3,9,11,dark); e(10,15,8,7,'#a28bb9'); e(14,15,7,7,red); e(14,15,4,4,gold); e(14,15,2,2,red); break;
    case 'yarn': e(12,12,9,9,'#aa8abb'); for(let i=0;i<4;i++)l(4+i*3,6,6+i*3,19,'#d6b9d7'); l(19,15,21,22,'#aa8abb',2); l(21,22,16,22,'#aa8abb',2); break;
    case 'cloud': e(7,14,6,5,'#cbdde0'); e(13,10,6,6,white); e(19,14,4,5,white); r(5,13,15,5,white); break;
    case 'bee': e(9,7,4,5,'#bfdcde'); e(16,7,4,5,'#dceae1'); e(12,14,9,6,gold); r(9,9,3,10,dark); r(15,9,3,10,dark); eye(4,12); l(4,10,2,6,dark); break;
    case 'mug': e(18,12,5,6,brown); e(18,12,3,4,null); r(3,6,13,14,blue); e(9,6,6,2,white); e(9,6,4,1,dark); r(5,9,2,8,'#b9d4da'); break;
    case 'rose': flower(); break;
    case 'bell': p([[3,18],[6,15],[7,7],[10,5],[14,5],[17,7],[18,15],[21,18]],gold); r(3,18,18,2,brown); r(10,20,4,2,gold); e(12,4,2,2,gold); r(8,8,2,7,'#ffe4a4'); break;
    case 'bolt': p([[6,3],[17,3],[21,7],[17,11],[6,11],[2,7]],'#99aabb'); r(8,5,7,4,ink); r(8,11,7,10,'#aebdc8'); for(let y=12;y<22;y+=3)l(7,y,16,y-1,'#6e839b'); break;
    case 'fire': p([[12,1],[16,8],[19,6],[22,15],[18,22],[6,22],[2,16],[7,6],[8,13]],red); p([[12,9],[17,17],[14,22],[8,20],[8,16]],gold); break;
    case 'gas': r(3,4,12,18,red); r(5,6,8,6,'#c6d8d8'); r(5,14,7,2,white); l(15,8,20,11,ink,2); l(20,11,20,19,ink,2); l(20,19,16,19,ink,2); r(18,7,4,4,dark); break;
    case 'dinosaur': p([[2,18],[6,13],[14,13],[14,5],[17,2],[22,4],[22,8],[18,9],[18,18],[14,21],[6,20]],green); r(7,19,3,4,green); r(15,19,3,4,green); eye(18,4); p([[5,14],[7,10],[9,14],[11,10],[13,14]],light); break;
    case 'helicopter': l(3,3,22,3,ink,2); r(12,3,2,5,ink); e(13,12,8,5,blue); r(14,9,5,4,'#cde6e2'); l(6,12,1,7,blue,3); l(6,20,20,20,ink); l(10,16,9,20,ink); l(17,16,18,20,ink); break;
    case 'rocket': p([[12,1],[17,7],[17,17],[7,17],[7,7]],white); p([[12,1],[17,7],[7,7]],red); p([[7,12],[3,16],[3,21],[8,18]],red); p([[17,12],[21,16],[21,21],[16,18]],red); e(12,11,3,3,blue); e(11,10,1,1,'#c5e2e7'); p([[9,18],[15,18],[12,24]],gold); break;
    case 'robot': r(11,2,2,4,ink); e(12,2,2,2,red); r(4,6,16,13,blue); r(2,9,2,6,gold); r(20,9,2,6,gold); r(6,8,12,7,'#d8e8df'); eye(7,10); eye(15,10); r(8,17,8,2,gold); r(8,20,8,2,ink); break;
    default: known = false;
  }
  // A neutral hand-painted sprig for a future word, never an OS glyph.
  if (!known) flower();
  const art = { grid: g, known };
  WALL_PICTURE_CACHE.set(word, art);
  return art;
}

// Frames use the wall's actual slope. Their front projects one pixel out
// from the wall, with a shaded lower edge, bevel, linen mat and cast shadow.
function drawWallPicture(ctx, W, x, v, word, width = 18, height = 22) {
  const left = x - width / 2, right = x + width / 2;
  const low = v - height / 2, high = v + height / 2;
  const metal = isCaptain(), wood = metal ? '#8194ac' : '#a67552';
  wallRect(ctx, W, left + 1, right + 2, low - 2, high - 1, '#00000022');
  wallRect(ctx, W, left, right + 1, low - 1, high, metal ? '#495b75' : '#654b42');
  // Shift the front along the normal of the wall, leaving the side visible.
  const front = wall({ x: W.P0.x - 1, y: W.P0.y }, { x: W.P1.x - 1, y: W.P1.y });
  wallRect(ctx, front, left, right, low, high, wood);
  wallRect(ctx, front, left, right, high - 1, high, metal ? '#d2dfe8' : '#e7bd83');
  wallRect(ctx, front, left, left + 1, low, high, metal ? '#b3c4d6' : '#c99a65');
  wallRect(ctx, front, left + 2, right - 2, low + 2, high - 2, '#6e5b59');
  wallRect(ctx, front, left + 2.5, right - 2.5, low + 2.5, high - 2.5, '#fff5df');
  const { grid } = wallPictureArt(word);
  const size = Math.min(width - 6, height - 7), step = size / 24;
  const u0 = x - size / 2, v0 = v + size / 2;
  wallRect(ctx, front, u0, u0 + size, v0 - size, v0, '#e3ece4');
  for (let y = 0; y < 24; y++) for (let u = 0; u < 24; u++) {
    const col = grid.get(u, y);
    if (col) wallRect(ctx, front, u0 + u * step, u0 + (u + 1) * step, v0 - (y + 1) * step, v0 - y * step, col);
  }
}

function addWallPicture(sc, W, x, v, word, options = {}) {
  const width = options.width || 18, height = options.height || 22;
  const center = wallPt(W, x, v), slope = (W.P1.y - W.P0.y) / W.len;
  const d = { x: center.x - 1, y: center.y, word, letter: options.letter, width, height, slope };
  const h = height + Math.abs(slope) * width + 6;
  d.object = addObject(sc, { c: -9, r: -9, w: 1, d: 1 },
    { x: center.x - width / 2 - 2, y: center.y - h / 2, w: width + 5, h },
    ctx => drawWallPicture(ctx, W, x, v, word, width, height), { background: true, wallPicture: true });
  sc.decor.push(d);
  return d;
}

function hitWallPicture(d, x, y) {
  // Transform a tap back into wall coordinates; neighbouring frames never
  // take each other's corner taps. The extra room helps small fingers.
  const dx = x - d.x;
  return Math.abs(dx) <= d.width / 2 + 2 && Math.abs(y - d.y - dx * d.slope) <= d.height / 2 + 2;
}

// A continuous woven border around a rug, rather than a border on every
// tile. Matching tiles share an unbroken surface through the middle.
function drawRoomRugEdges(ctx, sc) {
  for (let r = 0; r < sc.D; r++) for (let c = 0; c < sc.W; c++) {
    const t = tileAt(sc, c, r);
    if (t.type !== 'carpet' || !t.edge) continue;
    const k = boxCorners(sc, c, r, 1, 1), m = tileCenter(sc, c, r);
    for (const [dc, dr, A, B] of [[-1,0,k.T,k.L],[0,-1,k.T,k.R],[1,0,k.R,k.B],[0,1,k.L,k.B]]) {
      const n = tileAt(sc, c + dc, r + dr);
      if (n && n.type === 'carpet' && n.color === t.color) continue;
      const inset = (P, f) => ({ x: P.x + (m.x - P.x) * f, y: P.y + (m.y - P.y) * f });
      fillPoly(ctx, [A, B, inset(B,0.17), inset(A,0.17)], shade(t.color || '#ff8fc0', -30));
      fillPoly(ctx, [inset(A,0.06), inset(B,0.06), inset(B,0.11), inset(A,0.11)], '#f9e4bc');
    }
  }
}
