# PixelTown 🏰

윤아 공주의 소리 마을: a quarter-view (isometric) pixel-art town where a
young child practises English phonics as a princess. The look is inspired by
HD-2D games such as Octopath Traveler, made brighter and more princess-like.

## Play

Open `index.html` in a browser. No build step or server is needed.
It works best on a tablet in landscape. To serve it on a local network:

```sh
npx http-server -p 8080 .
```

## Illustrated book pilot

**The Lion and the Mouse** has eight original watercolor-style illustrations
and an illustrated cover. **The Little Red Hen** has eight comic-style scenes
with bold outlines, vivid colours and expressive characters, plus its own cover.
**The Three Little Pigs** has eight minimal ink sketches with thin imperfect
black lines and partial colouring that leaves roughly half of each form white.
**The Ugly Duckling** has eight tactile cut-paper collage scenes, with gentle
seasonal colours and a white-swan ending used for the cover.
**The Gingerbread Man** has eight textured crayon and oil-pastel scenes, with
the oven escape used for its cover.
**Goldilocks and the Three Bears** has eight warm gouache scenes with distinct
large, medium and small objects. **The Boy Who Cried Wolf** has eight coloured-pencil
and woodcut-style scenes that distinguish the false alarms from the real wolf.
**The Tortoise and the Hare** has eight risograph-style scenes with coral, teal
and yellow ink textures, contrasting Hare’s overconfidence and panic with
Tortoise’s steady determination and joy.
**The Ant and the Grasshopper** has eight needle-felted wool diorama scenes,
contrasting summer play and winter hunger with warm expressions of kindness.
**The Town Mouse and the Country Mouse** has eight soft pastel-pencil scenes,
with consistent country-cottage and town dining-room settings and expressive
contrasts between excitement, fear and relief. These ten original story books
retain their existing sentences, recorded narration, page order and questions.

Five additional classics use original English retellings aimed at ages 6–7,
with three comprehension questions answered by the text in each book:

| Book | Pages | Illustration style |
| --- | ---: | --- |
| The Crow and the Pitcher | 10 | Scratchboard engraving with selective watercolor |
| The North Wind and the Sun | 10 | Luminous stained-glass mosaic |
| The Three Billy Goats Gruff | 12 | Scandinavian embroidered fabric applique |
| The Elves and the Shoemaker | 12 | Hand-carved wooden puppet diorama |
| Jack and the Beanstalk | 12 | Painted animated-adventure storybook |

Source editions are [Aesop's Fables](https://www.gutenberg.org/ebooks/53103),
[East of the Sun and West of the Moon](https://www.gutenberg.org/ebooks/30973),
[Grimms' Fairy Tales](https://www.gutenberg.org/ebooks/2591), and
[English Fairy Tales](https://www.gutenberg.org/ebooks/7439). These are newly
written adaptations, with non-graphic endings for the troll and giant.
Each new book records its source URL and reading age in `js/books.js`.
New narration lines are listed in `tools/tts-phrases.json`; until recorded by
the existing Polly workflow, they use the speech server/device voice fallback.

The reader places art beside the sentences on wide screens and above them on
portrait screens, and keeps emoji as a fallback if an image fails to load.

Assets are local WebP files in `img/books/`, with one folder per illustrated book, so
reading does not depend on an external image service. `artwork.json` in each
folder records the built-in imagegen prompts and the shared character references.
The existing texts are simple retellings of traditional tales. No
third-party modern book text or artwork was copied into this pilot. A public-domain
Aesop edition for future reference is [The Aesop for Children (1919), Library of Congress](https://www.loc.gov/item/19014083/).

Eight more tales have 65 original illustrated pages for listeners aged 5–7,
with one or two short sentences a page and three questions each. They are
The Fox and the Grapes, The Dog and His Bone, The Princess and the Pea, The
Enormous Turnip, Stone Soup, The Magic Porridge Pot (9 pages), The Town
Musicians and The Frog Prince (8 pages each). Their styles range from pastel
and paper collage to folk art, watercolor and ink. Each book keeps consistent
characters across its pages, uses its first illustration as the cover, and
provides Korean and English picture descriptions. Local `page-NN.webp` files
and the generation notes live in each book's `img/books/` folder.

Ten princess tales follow, retold in original simple English from the classic
public-domain stories (no film scripts, songs or film-only characters), with
eight pages and three questions each: Cinderella, Snow White, Sleeping Beauty,
The Little Mermaid, Rapunzel, Beauty and the Beast, Aladdin, Mulan (from the
old ballad), The Snow Queen and The Twelve Dancing Princesses. Endings are
gentle for a five-year-old. Each tale is illustrated in its own original style
(no film-studio looks or film-only costumes): Cinderella in pen-and-ink with
rose and silver watercolor, Snow White in folk-art gouache, Sleeping Beauty in
illuminated-manuscript gouache with gold skies, The Little Mermaid in glowing
underwater acrylic, Rapunzel in chalky fresco-colored gouache, Beauty and the
Beast in candlelit oil paint, Aladdin in Persian-miniature gouache, Mulan in
Chinese ink and wash, The Snow Queen in Nordic folk-art gouache and The Twelve
Dancing Princesses in soft pastel on midnight-blue paper.
`img/books/<id>/artwork.json` holds the source tale, style, character
reference and per-page prompts. Story paragraphs leave room
for Baloo's painted glyphs in both layouts, so a page that fits never shows a
tiny scrollbar.

Run `node tools/check-book-art.js` for image loading, page navigation, quizzes,
responsive layout, emoji-only custom books, and the
missing-image fallback in both editions and languages.

The first eight **Books I can read** titles also have 42 original illustrated pages,
with lithograph, graphic, clay, watercolor/ink, tissue-paper, crayon, woodblock
and digital-painting styles. Word tiles, narration and completion rewards are
unchanged. Each title’s local asset folder includes its imagegen prompts.
Eight more (The Bag, The Tan Van, The Fox in the Box, Gus on the Bus, The
Ring, The Ship in the Bath, Fred the Crab, The Tent) have 46 new illustrated
pages, with gouache, colored-pencil, cut-paper, screen-print, watercolor,
crayon and oil-pastel styles. All 16 newly illustrated books retain their
sentences, recorded speech, page order and rewards; emoji pictures remain
the fallback if an image cannot load.

## Interface languages

Use `/Phonics/en/` or `/Phonics/ko/` for an explicit language URL (or `/en/`
and `/ko/` when hosted at the domain root). The path overrides saved and query
preferences; switching language on these pages navigates to the other locale.
`node tools/stamp.js` regenerates both static locale entrypoints.


Choose **한국어** or **English** on the login screen. The choice is saved on
this device, independently of accounts and learning progress. Changing it
reloads the login screen so scene labels and interface text use the same
language. `?language=en` or `?language=ko` overrides the saved choice.

- `js/locales/ko.js` and `js/locales/en.js` contain the UI messages, with
  matching keys. They are ordinary scripts so opening `index.html` directly
  still works without a server or build step.
- `js/i18n.js` loads the preference and provides `I18n.t(key, ...values)`.
  Numbered placeholders such as `{0}` let translations reorder names and
  numbers. HTML templates keep their markup in the locale files too.
- Static HTML uses `data-i18n`, `data-i18n-title`,
  `data-i18n-placeholder`, or `data-i18n-aria-label` with a message key.
- Put new display text in both locale files instead of adding Korean text
  to JavaScript or HTML. English phonics words, stories and spoken lesson
  lines remain learning content in their existing data tables; player-entered
  names are preserved.

Run `node tools/check-i18n.js` to check keys, placeholders and source coverage.
Run `node tools/check-i18n-browser.js` to verify language selection and gameplay.
Run `UI_LANGUAGE=en node tools/smoke.js` to exercise the English scenes, and
`UI_LANGUAGE=en node tools/check-visual.js` to check their layout.
`AUDIT_LANGUAGE=en TTS_STRICT=0 node tools/check-tts.js` traverses both editions,
with and without Halloween, using saved Korean profiles. It checks transient
DOM text, accessible labels and canvas text across every connected scene,
dialogs, rewards, books, mini-games and secondary panels for leftover Korean.
The language picker's native Korean option and editable user input are preserved.
Custom names in this audit use live speech fallback rather than requiring recordings.

## How it works

- **Start screen**: type the hero's name and pick a title (공주 princess,
  왕자 prince, 여왕 queen, 왕 king, 기사 knight, 요정 fairy, 마법사 wizard, 탐험가
  explorer, 선장 captain). A Korean name is turned into Latin letters for the
  English voice (윤아 → Yuna); fix the spelling by hand if it sounds wrong and
  tap 🔊 to hear it. Villagers then greet her as "Prince Seoyeon" and so on.
  Princes and kings are boys; princesses, queens and fairies are girls; for
  a knight, wizard, explorer or captain pick 👧 여자 or 👦 남자.
- **Boy hero**: a boy has short hair and his own clothes instead of
  dresses, each drawn in pixels in any of the colours: a knight's tunic, a
  prince coat, a king's robe, a suit with a white shirt and red tie, steel
  armour with a tabard, a sailor suit, a hanbok (jeogori and baji), an
  explorer's vest and shorts, a starry wizard robe, and the Fairy
  Village's leaf tunic. On his head a prince circlet, king crown, feather
  hat, knight's helmet, pirate hat, wizard hat, explorer's sun helmet,
  baseball cap or gat; in his hand a sword, sceptre, star sword, shield,
  bow, wizard's staff, telescope or flag; on his back a knight's red cape
  or the forest's dragon wings. Presents, the shop and the wardrobe only
  offer things that suit the hero (`girl` / `boy` on an item in
  `js/data.js`); colours, crowns, capes, hair colours, treasures, unicorns
  and fairies suit both. Each look remembers its own outfit.
- **Every title its own character** (the princess edition): each title has
  its own body, starting look and things to wear, so a queen, a knight and a
  fairy are told apart at a glance. The princess is as she was (ball gown,
  tiara, long hair) with heart, rose and rainbow gowns, a cone hat with a
  veil and a glass slipper; the prince a doublet with puffed breeches, a
  red sash and a short royal cape; the queen an ermine capelet, swept-up
  hair, a gown with a train and a tall crown; the king a jolly beard, an
  ermine collar, a round tummy and a coronation robe; the knight round steel
  pauldrons, a tabard with a gold cross and a plumed helmet; the fairy a
  pixie cut, pointed ears, little wings and petal dresses; the wizard a
  starry robe with bell sleeves (a witch's hat and broom, or a white beard,
  star hat and staff); the explorer a khaki shirt with pockets, shorts,
  boots, freckles and a backpack; the captain a navy coat with epaulettes,
  a sailor collar and a captain's cap. Each has at least 8 outfits, 8 head
  things, 7 hand things, 6 back things and 6 hairstyles of its own (in all
  about 350: a frog prince suit, a queen's corgi, a king's paper birthday
  crown, a knight's baby dragon, a fairy's bee dress, a wizard's kitten hat,
  an explorer's snorkel mask, a captain's diving helmet...), some given in
  the Forest, the Unicorn Village and the Fairy Village and some sold in
  the shop; the old
  boy's robe, armour, wizard and explorer clothes and the sailor suit went
  to the king, the knight, the wizard, the explorer and the captain. A
  save from before plays on in the title's new starting clothes (the
  princess's are unchanged), with everything collected kept. Code in
  `js/heroes.js` (how a kit is made, in its header) and
  `js/heroes/<title>.js`; the names are `heroes.<title>.<thing>` in
  `js/locales`.

- The town is 40 x 40 tiles and the camera follows the princess. Tap the
  ground to walk there.
- **Castle**: the princess's home at the top of town. Tap it to walk to the
  gate and go inside the throne room, where the king, the queen and a maid live.
  The staircase in the back-right corner climbs to the **second floor**: the
  royal library, a balcony looking over the town, a golden harp and the
  treasure corner. The royal librarian and the court harpist ask town
  questions there. Tap the stairs (or the ⬆️ / ⬇️ at their foot) to go up or
  down.
- **Houses**: there are twelve letter houses (A B C D F G H M N P S T). Tap a
  house to walk in. Each house's resident asks words that start with that
  house's letter, and the wall shows the letter and its pictures.
- **Villagers** (♪ bubble): tap one to talk and they ask a question with
  answers **1, 2, 3**. Town folk mix four kinds: pick the word you hear,
  pick the letter a word starts with, find the word that rhymes, or find
  the picture that starts like a word ("Which one starts like… cat?",
  `sameStart`: cow). House residents ask for the picture that starts with
  their house's letter instead of the letter question, and their words
  start with it (`LETTER_WORDS_MORE` adds more of them). `sameStart` adds
  nothing to a medal. Once she has got every question of a house right (its
  medal), its host asks nothing more and sends her on: "You know all my C
  words! There are no more questions here. How about the B house?", the
  nearest house with new words, its letter shown big (`LINES.houseDone`,
  `houseNext` in `js/game.js`); once every house is done, the hosts ask on
  as usual. The cards wait (dimmed, the 🔊 glowing) until
  the word has been said. Someone she has already talked to that day skips
  the chat and just asks.
- **A wrong answer** never sends her away. The picked card shakes, turns
  grey and shows its picture; she hears what she picked and a hint for that
  kind of question ("cap… Listen. cat", "M says mmm. Listen. cat", "dog…
  Listen to the end. cat"), and tries again with the cards that are left.
  Right then: praise, a star and the word's sticker, but no pip on the gift
  meter (presents are for getting it right the first time, and never
  something she already has). A second miss,
  or a miss with only the right card left, shows the answer: it glows with a
  👆, the word is sounded out ("/c/ /a/ /t/… cat!") and she taps it to finish
  (no star). That question comes back later from the same person, with new
  cards in a new order; their bubble shows a gold **!** once it is ready.
  The flow is `choose` → `missed` → `hint` / `showAnswer` → `finishShown`
  in `js/game.js`; each builder in `js/quiz.js` gives its `teach`, `picked`
  and `model` lines. Letters she can't tell apart yet (a/e, e/i, f/p, l/r,
  b/p, d/t, m/n… in `HARD_PAIRS`) and c with k never share a question, and
  picture-only cards leave out pictures with another name (`WEAK_PICTURES`).
- **No repeats**: a person never asks the same kind of question twice in a
  row, and the last answers of each kind (up to 24, at most half of what that
  kind can ask at her tier) are kept out of new questions (saved with the
  game). The mix lives in `QUIZ_TYPES` and the builders in `js/quiz.js`.
- **Difficulty that follows her**: every kind of question has tiers, easiest
  first (`TIERS` in `js/data.js`): fewer cards with pictures and letters far
  apart at first, then more cards, text only, words that differ in one sound,
  and only at the top tier the sounds a Korean ear finds hard (a/e, f/p, l/r,
  m/n...). Each kind keeps her own tier (`state.skill`, saved, shared by both
  editions): up as soon as her first 3 first tries at a tier are all right
  (an easy tier is soon passed), else after 5 of the last 6 (so she settles
  where she gets most right), down after 2 misses in a row; after a miss the next one is a tier easier,
  and every 6th question is from the tier below unless her last 8 of that
  kind were all right (`SKILL`). Each place caps the tier (`TIER_BAND`).
- **Skipping what she knows**: a kind she has mastered at a place (at the
  highest tier it asks there, her last 5 right) is asked only now and then
  (a fifth of the time); once she has mastered every kind of a place, its
  people ask the next village's questions instead (`NEXT_STAGE`: the town
  and the letter houses the forest's, the forest the Unicorn Village's, the
  Unicorn Village and the cave the fairies', the fairies the Monster
  Village's, the Monster Village the Cloud Village's), at her tier there, capped like that village, and in the
  asker's own voice. A letter house keeps asking its own kinds until its
  questions (its medal) are all solved too. A miss brings a kind back as
  usual (`nextKind` in `js/quiz.js`; `node tools/check-levels.js` checks
  all of this). Reaching a new best tier shows
  "⭐ 레벨 업!" with a fanfare (no message going down). Spelling goes 3
  letters with the first given (4 tiles) → 3 letters, 5 tiles → sh, ck, ll as
  one tile (fish, duck, bell) → 4-letter blends (frog, milk) → 5 letters
  (plant, truck) → two syllables (rab·bit), the last only when a parent
  turns it on. A save from before tiers starts each kind from its answers
  so far, below its hardest tier. The words come from the bank in
  `js/data.js` (`CVC_A1`, `CVC_A2`, `CCVC`, `CVCC`, `LONG`, `DIGRAPH`,
  `MINIMAL_SETS`, `RHYME_SETS`, `SENTENCES_L1`/`_L2`); `ALIAS` lists other
  names for pictures so a wrong card is never right by her name for it, and
  `WEAK_PICTURES` keeps pictures with another name off picture-only cards.
- **Sound blending in small steps**: blending (hear /c/ /a/ /t/, pick the
  🐱) starts with two easier steps before the three-sound words (the first
  two tiers of `TIERS.blend`, each with a `step` that builds its own kind
  of question):
  1. One sound (`oneSound`): she hears one pure sound (/s/, never "suh")
     and picks the picture that starts with it, from two cards, then three.
     Each of 24 letters (no x, whose /ks/ starts no word, and no q, which
     is always qu, two sounds) has pictures she names for sure (`ONE_SOUND`
     in `js/data.js`). She passes this step by knowing all 24 letters, not
     by a run of right answers: a letter is known once she has got it right
     on the first try twice and her latest try at it was right
     (`LETTER_MASTERY`). Most questions are letters she doesn't know yet,
     four at a time in `LETTER_ORDER` (s a t i p n first), a letter she
     missed comes back two questions later, and now and then one she knows
     comes back for review. Her letters (`state.skill.letters`) are shared
     by both editions and merged letter by letter across tablets.
  2. Two sounds (`twoSounds`): "/b/ … E" and the 🐝; a long vowel is said by
     its letter name, like the Monster Village's (`TWO_SOUNDS`: bee, key,
     pie, car, ear, egg, ice, eight).
  Then come the three-sound words as before. The two steps are kept apart
  from the blend tier in the save (`state.skill.blendFirst`, `FIRST_STEPS`
  in `js/progress.js`), so a child who was blending before keeps her level
  and a tab still on an older version reads and moves the blend tier as it
  always did; `Quiz.skill('blend')` puts the two together, and each place's
  cap (`TIER_BAND`) is counted after the steps. A child who has played
  blending before starts past them. The parent panel has a row for each
  step (the one-sound row shows the letters she knows), and − / + on
  소리 합치기 moves her through them (+ past one sound needs no letters).
- **The sound magic (`js/blend-magic.js`)**: a five-second show of putting
  sounds together. Each sound pops up in a bubble and is said; 🐢 says
  them slowly (stretched where a sound can be held: sss-uuu-nnn), 🐇 (🚀 for
  the robot) says them fast, and ✨ (💥) pops the bubbles into the picture
  and the word, with sparkles. A step she leaves alone plays by itself, it
  moves on timers with the sound off, and ✖ skips it. It shows the first
  time she reaches two sounds (bee) and three sounds (sun), once each
  (`MAGIC_INTRO`, kept in `state.guide.magic`), and as the answer after a
  second miss on a blend question, in a dialog and in the Unicorn
  Village's game, before she taps the glowing card; at one sound it is
  short (its bubble and ✨). While it shows the game is busy, a tap outside
  does nothing and the parent panel pauses it.
- **Long vowels (the Monster Village's questions)**: the next step after
  short vowels and blends, where the vowel says its own name: a magic e
  (cake, kite, bone, cube), the vowel teams ee and ea (bee, leaf), ai and ay
  (rain, tray), oa and ow (boat, snow), igh (light) and ie (pie), and ar,
  which says the name of R (star). Everyone in the Monster Village and its
  tower (`level: 6`, the place `monster`) asks four kinds of them
  (`QUIZ_TYPES.monster`), each with its own tiers and skill (`TIERS`,
  `TIER_BAND.monster`), so they never move her short vowel tiers:
  - hear "/k/ … A … /k/" and pick the picture (`longBlend`): the pure sounds
    around the vowel and the vowel as the narrator's own letter name, never
    "/k/ /a/ /k/ /e/";
  - read the word and pick its picture (`longRead`), the letters that make
    the vowel say its name coloured at the first tiers (c**a**k**e**,
    r**ai**n);
  - hear a word and find it among written words, no pictures (`longWord`),
    with its short twin beside it at the top tier (kit, kite; cot, coat);
  - rhymes among long vowel words (`longRhyme`), with a card that ends the
    same after a short vowel (kite, bat), then one that says the same vowel
    (cake, rain).
  Tiers go from two cards far apart (another first sound and another
  vowel) to three that start alike, then blends (snake, tree, star), then one
  card that shares all but one sound (boat: goat, or the short bat). After a
  miss the narrator gives the rule where it helps ("Magic e makes the A say
  its name!", "O A says O!"); a hint never says the word she has to find.
  Two words she hears the same (road, rode) or that differ only in a sound
  she can't tell apart yet (peach, beach; tree, three) never share a
  question. The words are `LONG_VOWELS` (by spelling, with each word's
  sounds: c-A-k), `LONG_TWINS` and `LONG_RHYMES` in `js/data.js`.
- **Solved questions and review**: every question has a stable id
  (`rhyme:cat`, `sentence:The {} says moo.`) and each kind has a pool of all
  its ids at the tiers the parent's settings allow (`reviewPool(kind, npc)`;
  house pools are per letter). Answers are saved in `history` (tries,
  right, wrong, last time). Questions she has already got right are not
  asked again until the whole pool is done; a miss stays a miss even if
  the retry is right. Then that kind switches to review (a 복습 tag on the
  dialog), which favours the ones she missed and the ones not seen for a
  while.
- **Parent panel (⚙️, top right)**: asks for the login password (0000
  without an account) and shows stars, coins, fairy dust and answers, a
  bar per question kind (right / missed / not tried, out of the pool) with
  the first-try accuracy, her tier ("단계 2 / 4", with − and + to set it),
  her best tier and her last ten first tries, the most-missed questions,
  the last 7 days, first-try accuracy per first letter, and a setting for
  two-syllable spelling words. The game is paused while it is open: she
  stops walking, nobody talks, and timers wait until it closes. Without a
  connection the password is checked against a copy kept on the tablet at
  login (PBKDF2, WebCrypto); otherwise it says the internet is not
  connected, or to try again later. Code in `js/parent.js`.
- **Parent settings** (설정, at the bottom of the parent panel):
  - 놀이 시간 off / 15 / 20 / 30 minutes a day. Once it is reached, at the
    next quiet moment (no dialog, present, shop or game open) the town goes
    to sleep: it dims, stars twinkle and the narrator says "Time to rest!
    See you tomorrow." Only the parent password (🔑 부모님) wakes it, for
    another full stretch; a reload doesn't.
  - 그림 힌트: pictures on the word cards (easier); they start on for a new
    player. With them off, the child has to read the first letter. This
    used to be the 🖼️ button in the HUD.
  - 🔊 소리 버튼: hide the child's mute button (the sound comes back on).
  - 배경 음악: the background music on (the default) or off.
  - 두 음절 철자: let the top spelling tier use two-syllable words.
  Settings are shared by both editions (그림 힌트 is per edition); each
  change is stamped on its own, so when two tablets' saves are put together
  the newest change to each setting wins and a change to one never reverts
  another. The panel shows the account's newest copy when it opens.
  The play-time clock, the limit and the sleep screen are in `js/guide.js`.
- **Presents and the gift meter**: 🎁 ●●○ next to the stars fills a pip
  for every answer right the first time (not in the cave, which pays
  coins); the third opens a present from whoever she answered last. There
  are about a hundred things to collect for each look (16 dress colours,
  8 dresses or 10 boy outfits, 8 hair colours, hats and crowns, things to
  hold, wings and capes, unicorns, fairies, and 26 treasures for the
  treasure shelf: a shell, a kite, a toy piano, a golden key…). A present
  is picked by kind first (so colours don't crowd out the rest), then at
  random among the things of that kind she doesn't have that suit the
  hero. A unicorn gives itself and a fairy villager her favourite fairy
  first; a village's own treasures (`forest`, `unicorn`, `fairy` on an
  item) come before anything else there and only from there. When the
  villager's own one is hers already, it is something else new; a present
  is never something she has. Once nobody there has anything new left, a
  full meter gives a pack of three stickers she hasn't found yet instead
  (fairy dust or batteries once the album is full). The child sees "now"
  and "after" side by side (on foot, unless the present is a unicorn) and
  chooses to wear it now or put it in her wardrobe; a treasure shows on
  its own, with one button that puts it on the shelf.
- **Sticker album (📒)**: every right answer, first try or after a hint,
  puts the question's word in the album as a sticker (its picture and the
  word, first letter in colour). A new one flies from the card into 📒,
  whose dot counts the ones not seen yet. The album opens from 📒 at the top
  right or from the desk with the open book in her room: a page per first
  letter with big letter tabs, stickers she has in colour (shining gold once
  she has got that word three times), the others as grey "?" shapes. Tapping
  a sticker says its word, and "cat starts with C." once that is recorded.
  The words come from the word lists in `js/data.js`, so new words show up by
  themselves. The X page includes illustrated xylophone and X-ray stickers,
  available in sticker packs with recorded word audio. These alphabet words
  stay out of sound-matching questions: xylophone begins with /z/.
  The robot edition calls it a word chip book. Code in
  `js/album.js`.
- **Next gate and medals**: the star counter shows the next gate that is
  still shut, "⭐ 7/10 🌲" over a bar (from 820 px down just the picture and
  the bar), and goes back to plain stars when every gate is open. When a
  gate's stars are reached, once the dialog and any present have closed,
  there is a short party (fireworks, "The Starlight Forest is open!") and a
  sparkle trail on the ground leads to that gate for a minute and a half. A
  letter house gets a medal when every question about its letter (its words,
  the pictures that start with it) has been answered right once; a village
  when every question of its kinds has. Medals show as a ⭐ on the house sign
  and on the album's 🏅 page with how far each one is.
- **Cheers**: three answers right the first time in a row and the asker says
  "Three in a row!" instead of the usual praise, with a burst of sparkles;
  five, "Five in a row! Super star!", then a cheer every five. A miss starts
  the count again without a word. No celebration gives stars, each lasts
  about two seconds, and a tap anywhere ends it.
- **Wardrobe**: every present is kept. In the throne room, the 🎀 door on
  the right leads to the princess's own room. Tap the wardrobe or the mirror
  to change clothes freely. A row of picture tabs (she can't read yet) has
  one tab per kind: 👗 dresses (👕 a boy's clothes), 🎨 colours, 💇 hair,
  ✂️ hairstyles (the princess edition; one she hasn't had says it is cut at
  the hair salon in town), 👑 head, 🪄 hand (🗡️), 🦋 wings and capes (🦸), 🧚 fairy friends,
  🦄 unicorns and 💎 the treasure shelf. Each thing is a picture: her
  wearing it (the whole of her for clothes and colours, her head for hats
  and hair), or the thing itself (what she holds, wings and capes, the
  unicorn, the fairy, the treasure). Things not hers yet are a grey shape
  with a ❓ and tapping one goes "nope"; a treasure hops when tapped. Over
  the pictures, the tab's name and how many of them she has; the mirror
  still shows her outfit, and the last present sparkles (✨) on its tab,
  which the wardrobe opens on. In the robot edition the workbench has the
  same tabs for heads, bodies, arms, legs, paint, backpacks, cars, buddies
  and treasures, the part tabs showing the robot's own parts. Code in
  `renderWardrobe` and `itemPicture` in `js/game.js`; the tabs are
  `WARDROBE`.
- **Starlight Forest (level 2)**: a gate at the south end of the main road
  opens at 10 stars. The forest folk (★ bubble) ask harder questions: four
  words that share the first letter (hug / hut / hat / hen), the missing
  middle sound (c ? t), the missing last sound (ca ?), reading a word with
  no voice and picking its picture, hearing a word's sounds one by one
  ("/s/ … /u/ … /n/") and picking its picture, rhymes, and the one of three
  (four at the top) that doesn't rhyme (`oddRhyme`, not in its medal). Only the forest
  (and the villages past it) gives out its treasures: fairy wings, a
  starlight cape, a night-sky dress, the star sword and dragon wings for a
  boy, a glowing mushroom and an acorn. Word families live in
  `WORD_FAMILIES` in `js/data.js`.
- **Unicorn Village (level 3)**: a gate at the south end of the forest path
  opens at 20 stars (`UNICORN_STARS`). The unicorns and their friends (♥ bubble) ask sentence
  questions: hear "The cow says moo." and pick *cow* from words that sound
  alike, or hear "I eat a red, hmm hmm." and pick the word that makes sense.
  Sentences live in `SENTENCES_L1`, `SENTENCES_L2` (easier) and `SENTENCES`
  in `js/data.js`.
- **Unicorns**: presents in the Unicorn Village (a full gift meter) are its
  eight unicorns and its treasures first (a unicorn horn, a rainbow cape, a
  rainbow marble and a unicorn plush). Tap 🦄 (top right) or the waiting unicorn to ride, which is
  faster than walking. She gets off at the door of a house or the castle and
  the unicorn waits outside. Pick which unicorn to ride in the wardrobe.
- **Crystal Cave (level 4)**: a rocky hill on the Unicorn Village's west
  edge, by its rainbow loop, opens at 25 stars (`DUNGEON_STARS`). Cute monsters (◆ bubble:
  slimes, a bat, a ghost, a baby dragon, a mushroom) ask the same sentence
  questions as the Unicorn Village. A right answer catches the monster: it
  goes poof and drops 1–3 🪙 coins instead of a star and a present. Caught
  monsters come back after a minute or when she walks in again. Monsters
  live in `DUNGEON_NPCS` in `js/data.js`.
- **Monster magic** (princess edition): the monsters float or bounce and
  blink while they wait, and she steps back a tile to face the one she
  talks to. After a wrong answer and its hint, the dialog steps aside: the
  monster wobbles while sparkles gather, hops and sends its magic at her (the
  slimes a bubble or a heart, the bat a moon, the ghost and the baby dragon
  a star, the mushroom a glowing bubble); a soap bubble pops up around her
  and the magic bursts into hearts on it, never hurting her. It is short,
  so a miss is never the fun part, then the same question comes back.
  After a right answer (once the praise and the answer have been said) the
  monster tries one last spell, her bubble catches it, and her golden star
  flies back with a rainbow tail: the monster giggles in a ring of hearts,
  twirls and goes poof. While the dialog is aside the game stays busy, as
  in the robot's cave fight; ✕ during the praise skips the magic, and the
  monster still goes poof and pays. Sounds are the game's own effects; no
  new lines are said. Code in `js/cave-magic.js` (`MONSTER_MAGIC` sets each
  monster's magic and colours).
- **Her own monsters**: twelve little monsters she drew herself (looks
  `kidmon1` to `kidmon12`): 뾰족모자 몬스터, 방긋 여우귀 몬스터, 줄무늬
  고양이 몬스터, 뾰족탑 날개 몬스터, 요술고리 토끼 몬스터, 배에 입 달린
  몬스터, 외눈 초록뿔 몬스터, 이빨 애벌레 몬스터, 파란 날개 고양이 몬스터,
  삐죽머리 빨강 몬스터, 입이 많이 달린 몬스터 and 몸통이 긴 뱀 몬스터. Each
  lives in one place, with room round it: three on each floor of the Monster
  Tower, the rest out in the Monster Village. Each is pixel art of her
  drawing, in its own pastel with the outline in what she drew it with (her
  dark teal marker, or `ink`: her brown pencil, red crayon), and in both
  editions they bob, blink and now and then wave (an arm, wings or a tail)
  while they wait, their ♪ a little higher over a tall hat or ears (and over
  the head of a long one); a tap anywhere on one talks to it. Talking to one
  shows her drawing where the portrait goes, as a little taped photo with
  "직접 그린 몬스터" under it; a tap shows it big and any tap closes it.
  `python tools/kid-drawings.py SRC_DIR` makes photos of new drawings into
  `img/monsters/kidmonN.jpg` (cropped to the drawing, the table and the
  paper white, at most 480 px). Code and art in `js/kid-monsters.js`
  (`KID_MONSTERS`; `kidMonsterArt` is the one place a monster's art is
  looked up, for a drawing a parent uploads later).
- **Starlight Shop**: the golden cottage on the forest's cross path. Tap it
  or the shopkeeper (🪙 bubble) to buy anything she doesn't own yet with
  coins, including a few shop-only treasures (crystal dress, silver hair,
  gem headband, firefly lantern, marked ✨). It has the wardrobe's picture
  tabs (only the kinds with something left to buy) and pictures with
  prices; the mirror shows her with the one picked on (a treasure on its
  own). Prices are in `shopPrice()` in `js/game.js` (treasures 3 coins, a
  village's 5), or `price` on an item.
- **Math village**: the free 🔢 gateway on the upper-right side of town leads
  to a shopping village in both editions. Cookie Bakery has counting 1–10,
  11–20 and 21–30 with ten-cookie trays; Scoop & Smile has single-digit
  addition/subtraction within ten; Shape Workshop has shape names, matching,
  side counts and patterns. The toy shop compares prices shown as coins.
  Each visit gives one random question from that shop, avoiding the previous
  question type when another is available. There are no topic tabs. A picture
  hint and an explained answer after two misses help her practice. Three
  first-try successes move to a harder level; two misses ease it. Correct
  answers use the existing stars and gift meter and make the shop's little
  customer celebrate. Completing 3, 6 and 9 different math questions collects
  a car, bear and robot on the toy shelf (history `completed: 1`, merged by max).
  The Number Train station has counting by twos and missing carriage numbers.
  Its free ride button (or tapping the train) takes her once around the village;
  she returns to the entry platform, or gets off early with the button/Escape.
  The railway pauses with the parent panel and play limit. Reduced-motion
  mode parks the ambient train, while explicitly requested rides still work.
  Math history/levels save and appear in the parent panel. Prompts/hints
  follow the interface language; hosts greet and read questions, hints and
  answers in English, like the other villages. 🔊 repeats the question and
  💡 explains a picture hint. Speech waits before unlocking answer cards;
  muting still lets her answer immediately.
  Data, question bank, shop art, shop actions and train are in `js/math-*.js`.
  `tools/check-math.js` checks every answer, activities, train trips, rewards,
  persistence and phone layouts. Math speech is cached as 77 local AAC clips
  in `audio/math/`, made by `python3 tools/record-math.py` using the existing
  speech service’s Polly neural voices. Its manifest keeps the source, text,
  voice, duration and file hashes. Existing generative phonics recordings
  stay in `audio/tts/` and take priority for phrases already recorded.
  `node tools/check-math-audio.js` checks every file and real offline playback.
- **Default town square**: the fountain faces a pedestrian shopping square
  below the castle. Pink hair salon (scissors), lavender nail salon (polish
  bottle), and gold clothes/gifts shop (dress) share low shopfronts, striped
  awnings and display windows. The rooftop scissors, polish bottle and dress
  are native-density pixel art, with solid outlines, material highlights and
  thick framed boards. Tap a building, shop sign or keeper to visit.
  The clothes shop uses the existing coin inventory and village unlock rules;
  the forest shop remains available. `js/town-market.js` holds shop lots/art.
  Twelve alphabet homes (A–L) sit around the central town's outer streets. The
  other fourteen (M–Z) live in one unlocked Riverside neighborhood, reached
  through a gateway above-left of the castle. Its sign shows the neighborhood
  name only. The homes use 2×2 footprints and are drawn at 2/3 of the old size.
  Central homes have warm flower-garden colors; Riverside has an animated
  brook, wooden bridges and windmills.
  The two empty plots form a riverside park: tap the swing to start its
  gently settling motion, explore the slide and sandbox, and visit the
  picnic blanket, basket, benches and apple trees. Butterflies drift through
  the garden; a duck family swims along the brook and fish occasionally jump.
  The dock's fisherman also offers the existing phonics fishing game.
  `js/riverside-park.js` draws this scenery with the game's native pixel art.
  House IDs and existing learning progress stay stable; entering/exiting returns to the proper
  neighborhood. Robot Town keeps its twelve workshops, staggered so tall roofs
  clear the HQ and one another, with short lanes connecting their doors.
  Unicorn homes, Car Village shops and the town station also leave gaps
  between their visible silhouettes, including rooftops and signs.
  `js/neighborhoods.js` draws the districts; `HOUSE_LETTERS` supplies all 26
  displays without changing the existing main quiz curriculum. Added homes
  use picture-word lessons and existing narrator clips, including X-ending
  words such as fox/box/six. The original residents retain their lessons.
  Town villagers are placed in clear spaces using sprite-pixel occlusion checks,
  with gaps between people and clear door/gate arrival tiles.
- **Hair salon** (the princess edition): the pink shopfront with the striped
  awning and large scissors sign on the square in front of the castle
  (💇 미용실). Tap it or the hairdresser (✂️ bubble) to change her hair for
  stars: a ✂️ tab of hairstyles (long, bob, pigtails, ponytail, bun,
  braids, curls for a girl; short, spiky, curls, shaggy for a boy) at 5
  stars and a 🎨 tab of hair colours at 3 (`SALON_PRICE` in `js/data.js`).
  One she has had before is free (✓). The mirror shows her with the one
  picked; ✂️ pays and puts it on, and the card stays open for another go.
  Stars spent here leave the ⭐ count, but the gates, signs, goals and the
  next-gate meter count every star she has ever earned (`starsEarned()`,
  `Progress.earned`), so nothing she opened shuts again; the meter shows
  "⭐ 3 · 13/15" once the two differ, and the parent screen shows both.
  Hairstyles are never presents nor in the shop. Code in `js/salon.js`,
  the hair art in `HAIR_STYLE_ART` in `js/sprites.js`.
- **Nail salon** (the princess edition, all titles/looks): the lavender shopfront
  with its polish-bottle sign on the fountain square, at `NAIL_AT` in `js/nails.js`.
  Tap the building or nail artist to open two large interactive hands. Choose a
  finger anywhere along its body or nail in the hand drawing; a soft lavender
  glow behind the whole finger marks the selection without tinting its skin. Then tap an owned polish, nail sticker
  or ring to apply it immediately. Owned supplies have a mint background; locked
  supplies have a lavender background and a lock badge.
  Unowned supplies show a lock and their star price; tapping opens a purchase
  confirmation with the item, price and chosen finger. Only confirming spends
  stars and applies the item. Cancel, Escape, closing the salon or an account
  refresh cancels the purchase. Insufficient stars leave the design and balance
  intact. Basic polish costs 3 stars, stickers 2, rings 5. Special finishes cost
  more: glitter 8, rainbow/confetti 10, holographic/mermaid 12, crystal 14, galaxy 15.
  Bottle swatches and actual nails share the same clipped finish artwork.
  Previously purchased glitter remains owned after the price change.
  Clear polish, soft pink and removing stickers/rings are free. Purchased
  supplies stay owned and can be used again on any finger without more stars.
  The original five save keys remain the left hand; `right-` keys store the
  right hand, which starts clear when upgrading an older save.
  Polish, stickers and rings are separate layers. There is no bulk application
  or separate apply button. Owned selections and confirmed purchases save
  immediately. Designs and supplies persist in `nails`, independently of
  the character's outfit: the world sprite never changes. Account sync joins
  owned supplies and keeps the latest design for each finger; spent stars
  follow the usual counters, so previously opened gates stay open.
  `tools/check-nails.js` checks purchases, persistence/sync, unchanged hero,
  keyboard input, English/Korean and eight screen sizes, including large and
  ultrawide monitors. Desktop layouts use the window width for the hands while
  the tool column stays bounded. Hand and item artwork
  are native SVG so nails can be selected and decorated directly.
- **Halloween** (both editions, 1 to 31 October every year by the tablet's
  clock, `HALLOWEEN_DAYS`; put away on 1 November): every village is dressed up. In front
  of each house stands something big, as people dress up their gardens: a
  stack of jack-o'-lanterns, a big ghost or a spider (twice the size, like
  garden inflatables), a skeleton, a witch at her cauldron, a coffin with
  eyes peeping out, a scarecrow or tombstones; each house has lights down
  its roof's edges, a witch who flew into its roof (or a cat, a spider or a
  lantern on top) and bats and a cobweb on its walls. Glowing
  jack-o'-lanterns, tombstones, black cats, cauldrons, pumpkins, hay bales
  and candy pails stand beside the roads; every one says its word when
  tapped ("pumpkin!", "skeleton!", "witch!", "coffin!", "spider!", "pot!"...).
  Little ghosts float about (tap one: "ghost!"), bats loop over the sky and
  now and then a witch flies across on her broom, strings of lights hang
  between the lamp posts across the roads, leaves and sweets lie on the
  ground, it is dusk and the music turns spooky (its own tunes for the
  town, the villages, the caves and the rooms, `HW_TUNES`). The little
  games play as before in a Halloween look: a night sky with a moon, bats,
  cobwebs and lanterns; ghost fish in the pond (the robot's crane lifts
  pumpkins), pumpkins to hop on, bats carrying the letter bubbles in a
  pumpkin frame, sweet-coloured chests, crystals and eggs, and Halloween
  names and pictures (유령 물고기 낚시, 호박 점프 놀이, 박쥐 글자 놀이,
  사탕 상자 놀이...);
  the rooms get a garland and a cobweb with a spider, and a lantern by the
  wall; the villagers wear witch hats, pumpkin hats, cat ears or a bat band
  (the royals keep their crowns, the robots their own heads), and the game
  starts with "Happy Halloween, Princess Yuna!". The login and start
  screens show "🎃 Happy Halloween! 👻" under the game's name (tap it to
  hear it) over a dusk sky, with bats, pumpkins, a ghost and cobwebs
  floating behind, never in the way of a tap. It is only laid on top:
  `js/halloween.js` dresses each scene once it is built (beside the roads,
  never on one, nor near a door, gate or the water, and never on a tile
  whose loss would cut anything off), and the scene builders and data are
  not changed, so outside those days every village is exactly as it was.
  Opening the game once with `?halloween=0` in the address turns it off on
  that tablet for good, `?halloween=1` shows it on any day for that visit
  (it isn't kept, so no tablet stays dressed up after Halloween), and
  `?halloween=auto` goes back to the dates. The smoke and reach checks run
  both ways, the visual and voice checks with it on, the other flows
  without it, and `ONLY=halloween node tools/check-flows.js` checks it.
- **Christmas** (both editions, 26 November to 31 December every year by the tablet's
  clock, `CHRISTMAS_DAYS`; put away on 1 January, and never on at the same
  time as Halloween): snow lies on the ground, on every roof and on the tops
  of the trees, fences and lamps, and snowflakes fall. In front of each house
  stands something big: a Christmas tree with a star, a snowman, a reindeer
  with a red nose, a pile of presents, a gingerbread man or a penguin (the
  trees, snowmen, presents, gingerbread men and penguins twice the size, like
  garden inflatables); each house has lights down its roof's edges, Santa's
  boots sticking out of its roof (or a gold star or a bell on top) and a
  wreath on its wall. In the town square the fountain makes way for a big
  Christmas tree (both editions) with snow on its branches, a gold garland,
  baubles, twinkling lights, a shining star and presents underneath (tap it:
  "Christmas tree!"), with big candy canes at its four corners; the town has
  more of everything than the other villages, snow on the square too and
  heavier snowfall (`xmTownTree`). Little trees, snowmen, presents, candy canes, sleds and
  penguins stand beside the roads and say their word when tapped ("tree!",
  "snowman!", "present!", "reindeer!", "gingerbread!"...). Red, green and
  gold lights hang between the lamp posts, and every 28 seconds Santa flies
  across the sky in his sleigh (tap him: "Ho, ho, ho! Merry Christmas!").
  The villagers wear Santa hats, elf hats or reindeer antlers (the royals
  keep their crowns), the rooms get a green garland with baubles, a wreath, a
  little tree and a present, the caves get snow, the music plays carols
  (Jingle Bells in town, Deck the Halls in the villages, Silent Night in the
  caves, We Wish You a Merry Christmas in the rooms, `XM_TUNES`), the little
  games have snow falling, and the game starts with "Merry Christmas,
  Princess Yuna!". The login and start screens show "🎄 Merry Christmas! 🎅"
  under the game's name (tap it to hear it) over a winter sky, with
  snowflakes, trees, a snowman, a present and a flying sleigh behind.
  **Christmas presents** (`XMAS_ITEMS`, marked `christmas`): while it is
  Christmas, a present from anyone is a Christmas thing more often than not
  (`XMAS_SHARE`, 60%) while she still lacks one. The princess edition has a
  Santa hat, reindeer antlers and a candy cane (worn by every title's
  character), Santa red for her dress, and six treasures for the shelf (a
  little Christmas tree, a snowman, a stocking, a gingerbread cookie, a
  reindeer toy and a present); the robot has a Santa head, a reindeer head
  with a red nose light, Santa red paint and six treasures (a little tree, a
  snowman, Santa's sleigh, a present, a jingle bell and a Christmas star).
  They are never sold in the shop. After Christmas the ones she got stay
  hers to wear; the ones she didn't are out of sight in the wardrobe (and
  not counted in "gifts collected") until next Christmas (`xmasShown`).
  Like Halloween it is only laid on top (`js/christmas.js` dresses each scene
  once it is built and borrows Halloween's placing helpers). Opening the game
  once with `?christmas=0` turns it off on that tablet for good,
  `?christmas=1` shows it on any day for that visit, and `?christmas=auto`
  goes back to the dates. The smoke and reach checks run with it on too, the
  other checks turn it off, and `ONLY=christmas node tools/check-flows.js`
  checks it.
- **Christmas play** (`js/christmas-play.js`, both editions, only while it is
  Christmas). **Santa** (look `santa`, his own sprite and deep voice,
  `VOICES.santa`) stands by the town tree with **Rudolph** (twice the size of
  the garden reindeer) and asks town questions like any villager. Rudolph
  has lost his red nose and Santa's presents fell out of the sleigh: the
  nose and five gold presents (`XM_HUNT`) lie round the town, sparkling,
  apart from each other. Each one found is cheered and counted
  (🎁 3/5 · 🔴 1/1); with all six found Santa says thank you and gives his
  own treasure (`santaGift`: a Santa doll, the captain's Rudolph robot),
  which nobody else gives, once a Christmas, and Rudolph's nose shines.
  In the town square a heap of snow becomes a snowman in three taps, and
  outdoors a **sled** waits at the top of five clear tiles: tapped, she
  walks to it and rides down ("Wheee!"), and the next time back up. She
  leaves **footprints** in the snow (the sled two lines), which fade.
  **Her room** (the captain's room too) gets her own tree, dressed with the
  Christmas decorations her answers give her (below); an **Advent calendar** with 24 doors, one to open a
  day ("Door 3! Snow!", `ADVENT_WORDS`, 3 coins); and a **fireplace**: she
  hangs her stocking, and the next day Santa has put a present in it (or 5
  coins when there is nothing new). Only her own room gets these
  (`sc.herRoom`); the castle, the letter houses and the village homes get
  a small tree and presents like every other inside. Her room (10 x 10
  tiles in both editions) keeps a fixed place for each Christmas thing
  (`HER_ROOM_XMAS` in `js/world.js`): the tree in the back corner, the
  brick fireplace (drawn in 3D like the other furniture, with the pictures
  over it) and the sweets table on the right wall, the decoration shelf and
  the Advent calendar (hung on the wall) on the left one, the low console
  for lights free on the floor; the vanity's mirror stays clear of the window
  (`HER_ROOM_WINDOW`). In the **evening** (17:00 to 6:00 on
  the tablet's clock, `xmNightNow`; `?night=1` or `?night=0` for a visit)
  the villages turn dark blue, house windows light up and the northern
  lights wave across the top. The math village's train is a red and green
  **Christmas train** with snowy roofs, a wreath, lights and presents.
  The train is drawn in whole pixels with a dark outline like the rest of
  the town (`js/math-train.js`): its cars stand on whole-pixel positions,
  because the view canvas smooths images, and she rides at her own size.
  **Christmas decorations** (`js/christmas-decor.js`): at Christmas every
  right answer (`christmasRight`, from `answeredRight`) gives a decoration
  she doesn't have yet, up to `XD_PER_DAY` = 8 a day: a card with its
  picture and name pops up from the card she tapped. There are five kinds
  of ten (`XMAS_DECOR` in `js/data.js`: ornaments, toys, sweets, lights,
  decorations; four of the toys are each edition's own: doll, rocking
  horse, unicorn and music box, or robot, rocket, race car and dinosaur),
  drawn in code with an outline (`XD_ART`). In her room the ornaments hang
  on her tree and the toys pile up at its foot (`xdTree`), the sweets
  stand on a table with a cake stand, the lights on a low console with a
  tabletop and an open lower shelf (they glow, more in the evening) and
  the rest on a shelf (`xdRoom`, at the
  places `HER_ROOM_XMAS` keeps for them). The decoration cabinet has three
  open compartments: recessed rear panels, visible inner side walls and
  shelf floors, and thick front edges. Collected decorations stand inside
  each opening with room between them; an empty shelf still shows its depth.
  Top-row pieces are vertically centered by their rendered height, with
  small display risers beneath the shorter decorations.
  Small Christmas trees and the town square tree have rounded branch tiers
  with elliptical lower edges, shaded undersides and wrapping garlands
  (`fxFirTier`); their ornaments and collection rules stay the same.
  Tapping the tree or a stand opens the **decoration
  box** (`xdOpen`): a tab per kind, the ten things in colour once she has
  them (tap one to hear its English word, recorded like the Advent
  words) and grey until then. They are saved in `xmas.orn` as
  `year:d:id:day`; ornaments an older version hung (`year:xxxx`) become
  her first ornaments.
  What she has done is `xmas` in the save (per edition): lists of strings
  only (`found`, `done`, `orn`, `advent`, `hung`, `got`), so two copies join
  as sets and older versions keep it. The coins for a door or a stocking
  are counted once per day across tablets (keyed like the daily chest).
  `ONLY=christmasPlay node tools/check-flows.js` checks it all.
- **Fairy Village (level 5)**: a gate on the Unicorn Village's east edge, at
  the end of a branch of its rainbow road, opens at 30 stars (`FAIRY_STARS`).
  A child who has already spelled there (a `spell` answer in her history)
  keeps it open at its old 15 (`FAIRY_STARS_BEFORE`, `villageStars` in
  `js/train.js`). Giant flowers and toadstools, teacup
  and tulip cottages and a lily pond. The fairies (✨ bubble) ask spelling
  questions: hear "cat", see 🐱 and three blanks, and tap the letter tiles
  c, a, t in order (each tap says the letter's sound; a keyboard works too).
  Every tile is checked as it goes in: a right letter stays, green; a wrong
  one shakes and hops back while the word is said again slowly. Two wrong
  tiles for the same blank make the right tile glow. The words are the
  game's own short words where every letter says its sound (`spell` in
  `js/quiz.js`). Between spelling questions the fairies also ask the
  easier reading and sound-blending ones.
- **Monster Village (level 6)**: a gate on the Fairy Village's east edge
  opens at 40 stars (`MONSTER_STARS`), the same village in both editions.
  Lavender grass at dusk, glowing mushrooms, crystals and lanterns. Out in
  the village, six of the monsters the child drew herself (🖍️ bubble,
  `MONSTER_NPCS`) ask the next step after short vowels: long vowels, the
  ones that say their name (`QUIZ_TYPES.monster`). In the middle stands the
  Monster Tower, with a monster's face (round-window eyes, the doorway for a
  mouth). Inside, three of them live on the ground floor (`TOWER_NPCS`);
  stairs in its back corner (⬆️ 2층) go up to the second floor
  (`TOWER2_NPCS`), a playroom with her pictures pinned up, where three more
  live, and down again from the stairwell in its front corner. Talking to
  any of them shows her drawing in the dialog. Each is pixel art from a
  drawing, kept in one place (`KID_MONSTERS` in `js/kid-monsters.js`) so a
  parent's own drawings can replace them later. Built in
  `js/monster-village.js`.
- **Cloud Village (level 7)**: a gate at the west end of the Monster
  Village opens at 50 stars (`CLOUD_STARS`), the same village in both
  editions: cloud underfoot, a rainbow over its square, a moon, stars and
  cloud puffs to tap. Its five people (☁️ bubble, `CLOUD_NPCS`: the town's
  kinds of people, or the robots with the same voices) ask the next step
  after long vowels: letters that team up for a sound of their own, oo
  (moon, and the short one of book), ou and ow (cloud, cow), oi and oy
  (coin, boy), or (fork), er, ir and ur (her, bird, nurse), and the pairs
  th and wh (`SOUND_TEAMS` in `js/data.js`, `QUIZ_TYPES.cloud`):
  - read the word, its team coloured at the first tiers, and pick its
    picture (`teamRead`);
  - hear a word and find it written, no pictures (`teamWord`), with a card
    that starts the same at the top tier (boy, bird);
  - hear a word and pick the letters missing from it (`teamFill`: cl ? d,
    with ou, ee, or). The other cards are teams that say another sound:
    never ow beside ou, oy beside oi, or er, ir and ur together, which she
    would hear the same, and never letters that would spell a rude word.
  The first tiers ask only oo, ou, ow, oi, oy and or (`first`). The word in
  `teamWord` and `teamFill` is the narrator's, so every asker shares one
  recording. After a miss the narrator names the team and a word she knows
  it from ("O U, like in house!", `LINES.teamLike`), never the word she has
  to find nor one on a card. Once she has mastered the Monster Village's
  long vowels, its monsters ask these too (`NEXT_STAGE.monster`). Built in
  `js/word-villages.js`.
- **The village road and the train**: walking, the villages come one after
  another in the order their questions get harder: town → Starlight Forest
  (south gate) → Unicorn Village (the forest's south gate; the Crystal Cave
  beside it) → Fairy Village (the unicorns' east gate) → Monster Village
  (the fairies' east gate) → Cloud Village. The free places (the riverside,
  the math village and the Word Camp) open off the town. The 🚉 station east
  of the castle (the HQ in the captain edition), at the east end of the railway
  with a path to the upper town street and a train parked on
  rails behind it, and a 🚉 stop near where she comes into each village go
  anywhere on the line: tap one, she walks to its front and a card shows
  every place, the one she is in marked and the ones still shut grey with
  🔒⭐ and the stars they need (a tap says so). A pick plays a short ride, a
  little train puffing past hills, and she gets off at that place's stop.
  The stop goes on a free tile near the way in that leaves every door, gate
  and villager reachable (`trainDress`). When a gate opens, its sparkle
  trail leads to the station if the gate isn't in that scene. All in
  `js/train.js`; the lines are `LINES.trainHello` and `LINES.trainGo`.
- **Word Camp (sight words)**: a gate at the east end of town's upper road,
  open from the start in both editions, leads to a campsite: three tents
  round a campfire, logs and pines. Its four campers (⛺ bubble,
  `SIGHT_NPCS`, with their `place` so they give presents as the town's
  people do) ask the little words every book is full of, most of which
  can't be sounded out (the, said, was, you), in three sets, the most
  common first (`CAMP_WORDS`, `QUIZ_TYPES.sight`):
  - hear a word and find it written (`sightHear`); shown after a second
    miss, it is spelled, not sounded out ("T, H, E… the!");
  - hear a sentence and pick the word missing from it (`sightFill`, one
    sentence a word in `CAMP_SENTENCES`; the blank is never the first word,
    but for I, so no card needs a capital).
  The other cards never rhyme with the answer (he, she, we, me) below the
  top tier, where one looks as much like it as can be (this, that). Words
  and sentences are the narrator's. A sight word is no sticker, and neither
  is a written-only team word. The parent panel has a row for each of the
  five new kinds, and each village has its medal.
- **Fairy friends**: presents in the Fairy Village (a full gift meter) are
  its six little fairies and its treasures first (a petal dress, a leaf
  tunic for a boy, butterfly wings, a fairy teapot and a tulip; each fairy
  villager offers her own fairy first). Her fairy
  flies above her head and trails after her, also while riding; pick one
  in the wardrobe. Every answer right the first time there also gives 2–4 ✨ fairy dust,
  shown next to the stars.
- **A friend that grows**: in her room, tap the fairy friend flying over
  her (a ring round it shows how far it is to the next stage, and a ✨
  bubble when she has dust), or the ✨ chip at the front of the fairy tab in
  the wardrobe. A card shows the friend big; every tap on it (or on the ✨
  jar) feeds it one dust. At 10, 25 and 45 dust (`FRIEND_STAGES`) it grows:
  a brighter glow, then a crown, then a little loop-the-loop dance, each
  with a short celebration (tap to skip) and a line. A grown friend
  sparkles now and then wherever she goes; tapped outside her room it
  twirls. Nothing is ever taken away. In the robot edition batteries charge
  the helper buddy, which gets an antenna. Code in `js/friend.js`.
- **Fishing at the pond**: the fisherman (낚시 아저씨) has a 🎣 낚시 놀이
  button in his dialog, a 🎣 bubble floats over the town pond, and tapping
  the pond starts it too. Four fish with pictures swim by and he says
  "Catch the fish that starts with /m/!" with the letter's pure sound (the
  letter is shown at the top; 🔊 or the letter says it again). The fish
  can be caught once the sound has been said. A wrong fish swims away and
  she hears its word and the sound again; after two misses the right fish
  glows. A catch is reeled into the bucket and the narrator says "moon
  starts with M.". Five fish pay 3 🪙 coins (`FISHING`). Letters she can't
  tell apart (`HARD_PAIRS`) never swim together. On the first round a
  finger taps on each fish in turn until she tries one. In the robot
  edition the fishing robot works a 🧲 magnet crane that lifts boxes into
  a truck. Code in `js/minigame.js`.
- **A little game in each village**: one villager in each village has a
  button in their dialog with the village's picture (🌲 버섯 점프 놀이, 🧚
  글자 요정 놀이, 🦄 유니콘 달리기, 💎 보물 상자 놀이). Each is five rounds of
  that village's own skill, three pictures to pick from (four letters to
  spell), and pays the fishing game's coins (`VILLAGE_GAMES` in
  `js/data.js`):
  - Starlight Forest, from the mushroom grandpa: "Which one rhymes with…
    cat?" and she hops onto the mushroom with the 🎩 (rhyme).
  - Fairy Village, from the petal fairy: she hears "cat" and taps c, a, t
    in order on the bubbles little fairies carry; each says its sound and
    the right one flies up into the next slot (spell, three-letter words;
    the first letter given at her first tier).
  - Unicorn Village, from the ranch girl: she hears /c/ /a/ /t/ and taps
    the unicorn whose cloud shows the 🐱, which gallops off (blend). At
    one sound the letter is at the top (Ss) and she hears /s/; her first
    tries count towards the letters she knows (a missed letter comes back
    two rounds on), and the end card shows all 24, the ones she knows lit
    and a new one sparkling with its sound; all 24 lit is a party, and two
    sounds open. Two misses show the sound magic as the answer.
  - Crystal Cave, from the baby dragon: "cat" is written at the top and
    nobody says it; she opens the treasure chest with the 🐱 (read).
  In the robot edition: Dinosaur Village's triceratops has eggs that hatch
  baby dinos, Drone Village's doctor has drones carrying letter boxes, Car
  Village's mechanic has cars that race over the finish line, and the
  Villain Cave's Can Bot has crystals to free. Every round is a question
  from `js/quiz.js` of that kind, at her tier for it (capped like the
  village asks it), so the hint after a miss ("dog… Listen to the end.
  cat") and the answer shown after two are the questions' own, and the
  rhyme pictures are ones she can name for sure. The narrator says what to
  do once at the start ("Hop on the mushroom that rhymes!") and a finger
  taps on each picture in turn until she tries one; everything else said
  was recorded already. The answers don't move her tier, give no stars and
  aren't kept in her history. Like fishing, the card keeps the game busy
  and the music down, never opens once today's play time is used up, and
  ends with 🔁 / 👋. The games share one framework in `js/minigame.js`
  (rounds, hints, the finger, coins and the card); each brings its
  questions and pictures (`js/village-games.js`).
- **First steps**: a new player sees a bouncing 👆 on the nearest villager
  until she first taps one, and once more after her first present. After
  about 20 seconds with no tap (and nothing open) the nearest villager hops
  and calls "Princess Yuna, over here!", at most once a minute and three
  times in a row. Code in `js/guide.js`.
- **Today's adventures and the treasure chest**: a little chest at the top
  right (three dots under it) opens a card with three illustrated task rows for
  the day, one of each kind: answering (⭐ ●●●●● stars, 🎁 a full gift
  meter, 📒 new stickers, ✨ fairy dust), playing (🎮 rounds won in the
  little games, fishing or a village's, 📖 a book read to her or one she
  reads herself, her own friend fed once) and going somewhere (🏠 a letter
  house, or a village by its picture). Only what she can do is picked:
  nothing behind a shut gate, no feeding without a friend. Each row shows
  what to do, where to do it and a numeric progress count.
  What she does that day fills the dots;
  a finished quest gets a tick and a chime once she is free, and when all
  three are done the chest glows ("All done! Open the treasure chest!").
  Tapping it opens it (about 2 seconds, a tap skips) and 5 🪙 coins
  (`QUEST_CHEST`) fly into the purse, once a day (counted under the day's
  own entry, `chest:<day>` in `earned`, so opening it on two tablets
  before they sync pays once). Tapping a task reads its full goal and
  instructions in English; visible
  text follows the language setting. Instructions for both editions are cached
  in `audio/quests/` with `python3 tools/record-math.py --lesson quests`.
  The chest shows its five-coin reward before it is opened. A day she doesn't
  play changes nothing: no streak, nothing lost. The robot edition has missions, boxes, batteries and a blue chest.
  The quests are `QUESTS` in `js/data.js`; code in `js/quest.js`.
- **Royal library (castle 2nd floor)**: the two bookcases offer independent
  reading and listening, labeled “I can read” and “Story time.” Tap the listening
  bookcase, or the librarian's
  "📖 책 읽어주세요" button, for thirty-three fairy tales and fables
  retold in simple English (8–12 illustrated pages each). The reader reads each sentence aloud and highlights it,
  turning pages on its own (⏸ pauses, ◀ ▶ turn pages, tap a sentence to hear
  it). After the last page come three questions; each right answer pays
  🪙 1 coin, but only the first time that question is answered right, so
  re-reading is free but can't farm coins. A wrong answer gets a second try,
  then the answer is shown. Books live in `BOOKS` in `js/books.js`; the
  reader is `js/library.js`. Each bookcase shows only its own books and
  completion count; “Read another book” returns to the same collection.
  The captain edition's HQ library uses the same arrangement.
- **I can read! (the library's reading bookcase, ✏️ 내가 읽는 책)**: twenty-one
  little books she reads herself, 4–6 pages of one short sentence under a
  big picture. Every word is one she can sound out at the book's level, or
  one of twelve sight words (`SIGHT_WORDS`: the, a, I, is, to, see, go, no,
  my, we, said, you). Level 1 is short a (The Cat, I Can!, The Bag, The
  Tan Van), 2 any short vowel (The Big Pig, The Bug in the Cup, The Fox in
  the Box, Gus on the Bus, Ten Beds), 3 sh, ch, th, ck, ll, ss, ng (The
  Fish Wish, Chuck the Duck, The Ring, The Ship in the Bath, The Long Nap),
  4 blends (Jump, Frog, Jump!, The Best Gift, Fred the Crab, The Tent, The
  Red Dress, Kim Can Swim, The Frog in the Well). Every book is
  illustrated (prompts in `img/books/<id>/artwork.json`), including the
  five princess books: a pea under ten beds in needle-felted wool, a long
  castle nap in pencil and watercolor on lavender paper, a magic red dress
  in marker and watercolor, a mermaid's rescue in naive seaside acrylic and
  a frog fetching a ring as a linocut print. Each word is a big tile: a tap says the whole word, the
  narrator's "cat!" (a sight word as it is, "the"), the tile and its word
  lit while it does; never letter by letter, as she sounds it out herself.
  ▶ reads the page slowly, but only shows once she has tapped every word
  on it, or after 8 seconds, so she tries first; ➡ turns the page. The end
  is a short party (a tap ends it), ⭐ 1 star the first time she reads that
  book to the end (never again for it), and a ✓ on its cover; every time
  counts for today's 📖 quest, and the star for the ⭐ one. All reading levels are open from the start. The robot
  edition's HQ library calls it a reading mission (🚀). The parent panel
  lists which ones she has read. Books live in `DECODABLE_BOOKS` in
  `js/books.js`, with the rule for what each level can sound out
  (`decodeLevel`). A word she would sound out wrong is not one of them:
  an s that says /z/ (has, his, as) or a voiced th (then, this, that),
  since the sounds she learns are the /s/ of bus and the /th/ of tooth.
  `node tools/check-books.js` (also run by `tools/quiz-test.js`) checks
  every word against it, the rule against the word bank in `js/data.js`,
  that every sound in it is one the game teaches, and that every picture
  is an emoji an older iPad has (Unicode 13 or before).
  The reading bookcase also offers all thirty-three tales as **Stories I
  can read**, for fifty-four independent books in total (`SELF_BOOKS`).
  `SELF_STORY_BOOKS` derives these versions from `BOOKS`, keeping every
  sentence and its original picture. Each page shows one sentence, starts
  silently, and only turns when the child taps ➡. Tapping the sentence
  plays its existing narration as help; ▶ offers the same help after the
  tap or eight seconds. Finishing pays one star once and counts for the
  reading quest. Its `self:<id>` log is separate from the listening book's
  completion and quiz coins; both appear in their own shelf counts, and
  the parent panel lists all fifty-four independent books. The original
  listening versions still narrate, turn pages and offer their quizzes.
- **Village homes**: every home in the villages opens too: the forest's
  mushroom houses, the unicorn homes and stable, and the fairies' teacup
  and tulip cottages (🍄 🦄 🫖 🌷 over their doors). Tap one to walk to its
  door and knock; inside, its resident says hello and asks that village's
  questions. The mat inside leads back out to the same door. Homes live in
  `VILLAGE_HOMES` and their hellos in `HOME_HELLO` (`js/data.js`), the rooms
  in `HOME_THEMES` (`js/world.js`). In the robot edition the Car Village's
  garage, fire station, car wash, gas station and car homes, the dino egg
  huts and the drone hangars and labs open the same way (`captainHomes` in
  `js/captain-town.js`).
- **Touch and hear**: tap anything else (a tree, the fountain, a bed, a
  picture on the wall) and it wiggles or sparkles while the narrator says
  its English word, shown big with the first letter in colour. Pictures in
  a letter house say "apple starts with A." and the poster says its letter.
  Every part of a gate or the cave (arch, posts, sign, padlock, mat) goes
  through it, or says how many stars it needs. Taps never give stars or
  coins. Code in `js/touch.js`; words not in the word lists are in
  `PROP_WORDS`.
- **Closing a card with a tap outside it**: a tap on the town around a
  card she only looks at, or on the counters at the top, closes it the way
  its 👋 does: the sticker album, today's adventures, the library's shelf,
  the wardrobe, the shop, the feeding card (over the wardrobe it closes
  first) and the fishing game's end card. A question, a present, a book
  being read, the fishing game itself, the sleeping town and anything
  under the parent panel stay until she uses them. A tap while the chest
  opens, stickers fly in or her friend celebrates only ends that, so she
  sees the coins land; the next one closes the card. The tap that closes a
  card does nothing else: she doesn't walk, nobody under it is tapped and
  no button of a card under it is pressed; the buttons at the top (📒, the
  chest, 🔊, ⚙️) keep their own job. `OUTSIDE_CARDS` in `js/game.js`.
- **Background music**: a short, calm loop in a major key for each kind of
  place: the town and the castle, the forest, the fairy village, the unicorn
  village, the cave, and inside a house or her room. Each is eight bars of
  a melody over a broken chord and a bass, made on the spot with Web Audio
  (no audio files); every third time round the melody rests. The princess
  hears a music box, the robot edition a little chiptune band a tone higher.
  It is soft (about 14 dB under the voices), and whenever anything is said
  it drops to an eighth within a fraction of a second, then comes back
  slowly (over two or three seconds) once the voice has stopped; while a
  question, a book or a little game is open it stays down the whole
  time. Sound effects play over it. A new place crossfades to its tune in
  about a second. It starts with ▶ (after the first tap, which iOS needs
  before a page may make sound) and is silent while 🔊 is off, the parent
  panel is open, the page is hidden or the town is asleep, or when a parent
  turns it off. Notes are scheduled ahead on the audio clock (a lookahead
  timer, never the frame loop), at most three at once (six in a
  crossfade). The tunes are `MUSIC_TUNES` and the sounds `MUSIC_TIMBRES`
  in `js/music.js`.
- 🖼️ picture hints on the answer cards (easier) are a parent setting now
  (above); they start on for a new player.

The name, title and look (girl or boy), stars, coins, fairy dust, the outfit (and the one last worn as each title and look, `looks`: `girl` the princess's, `boy` the prince's, else `queen`, `king`, `fairy` or `knight-girl` and so on; `kits: 1` once the save is from a version with a character per title), the presents she has (`owned`: a list per wardrobe slot, the treasure shelf's in `treasure`; an older version keeps names it doesn't know in its lists, drops a slot it doesn't know, and the next save from this one puts it back, since two saves' lists are joined), recent words, the question history, her level per kind of question (`skill`), the reading log (`books`: `{ [bookId]: { read, quizRight, got } }`, where `got` lists the questions already paid, and `{ ['self:' + id]: { read, last } }` for the books she reads herself), the hint setting (`pictures`, with `stamps: { pictures: { v, at } }` once a parent changed it), the sticker album (`stickers`: `{ [word]: { e, n, at, new } }`), the medals (`medals`: `{ 'house:C' or 'village:forest': when }`), the gift meter's pips (`gifts`), the dust fed to each fairy friend (`friends`), the parent settings (`settings`: `{ playLimit, hideMute, twoSyllables, music, at, stamps }`, `music: false` when a parent turned the background music off, `stamps: { [setting]: { v, at } }` the value a parent set and when, `at` the newest of those, for older versions), the first-steps pointer (`guide`), today's play time (`playtime`) and today's quests (`quests`: `{ day, picks, got: { [device]: { [quest]: n } }, chest }`; two tablets' saves take the later day, and on the same day add up their counts and keep the chest open if either opened it) are saved in the browser.

- **Accounts**: before the start screen, 로그인 / 회원가입 asks only for an id
  (3–20 lowercase letters, digits or _) and a password (6 or more
  characters; accounts made before with 4 or 5 keep working). Signed in,
  the whole save is kept on the server as well, so another tablet that
  logs into the same account gets the same progress.
  Two tablets can play at once, say one the princess and one the captain
  edition: when one saves after the other, the two saves are put together
  in place, without a reload (`js/progress.js`). Answers, presents and books
  are joined, and stars, coins and fairy dust are counted per device
  (`earned` / `spent` in the save, which is marked `fmt: 2`), so both
  tablets' stars add up; stars spent at the hair salon are `spent` too, so
  the stars earned (what the gates count) stay right across tablets (two
  tablets that spent the same stars before syncing leave 0, and what puts
  the total back to 0 is kept apart under `~` + device, never as earned). The
  save keeps the plain totals and any fields a
  newer version added, so an older version of the game can still read it.
  Totals uploaded by an older version (no `fmt`) are taken as a floor
  under one "old client" entry, never added on top of the per-device
  counts they already include (`node tools/check-merge.js`). The outfit
  and name come from the tablet playing that edition, or else from the
  copy saved on the newer server version. The tablet stays signed in, and
  the game keeps working offline and uploads again later (one upload at a
  time). "계정 없이 할래요" plays with the browser-only save; 🔑 로그인 /
  로그아웃 is at the top right of the start screen. Logging in on a tablet that was played as a guest adds that
  progress to the account (its stars count on top of the account's) and
  says so in a short note ("이 기기의 별 42개를 계정에 합쳤어요"); a copy of
  the tablet's old save stays in its browser as `pixeltown-v2-backup-<time>`
  (the last three).
  The account password is also the parent password (`Account.verify` in
  `js/account.js`); without an account it is `0000`.

## Customizing

Content lives in `js/data.js`: the default name and the titles (`TITLES`), the letters and words,
the wardrobe options, the villagers and the house positions.

### Voices and lines

What people say comes from `LINES` and `PERSONA` in `js/data.js`. Every line
is pre-recorded with Amazon Polly's generative voices into `audio/tts/`: one
voice per kind of villager (`tts` in `VOICES`, which `VOICES` in
`tools/polly-build.py` maps to a Polly voice) and a narrator (Ruth) for
answers, letter names, letter sounds and the library's books. People who
share a Polly voice are told apart by `lift` in `VOICES`: their chit-chat
plays a little faster and higher (or slower and deeper). Questions, quiz
words and letter sounds always play exactly as recorded.

How a clip is made (`tools/polly-build.py`, `tools/clipaudio.py`):

- A lone word is said as a short sentence ("Cat."), so its pitch falls and
  nothing comes before it. A word starting with b, d, g or j loses any long
  hum before its burst (which sounded like "uh-bear"), and so do the letter
  names B, D, G and J.
- A letter on its own ("H" on the sticker book's tabs) is said from
  phonemes; if that fails the checks, the fix step says its name as a word
  ("Aitch."), then the bare letter.
- Every clip is high-passed at 70 Hz and trimmed, then gets its voice's gain
  (`tools/polly-gains.json`, set towards -20 LUFS by the normalise step) and
  a peak limiter.
- Pure letter sounds: a "/m/" line is the narrator's /m/ cut from its own
  recording of a word (`tools/letter-sounds.json`: m from "ham", s from "bus"
  and so on): continuants held about half a second with no vowel, short
  vowels 0.4 s, p/t/k the burst and its breath up to the vowel's voice
  (drawn out to 130 ms), b/d/g the voice before the burst, the burst and its
  release (about 100-110 ms), ch, j and q about 180-200 ms, w and y their
  steady start held 190 ms, never a vowel ("b", not "buh"). How each kind is
  cut (`KINDS` in `tools/clipaudio.py`) is part of its clips' ids, so a new
  cut re-cuts the sounds and re-makes the lines built from them. In "M says mmm." the
  speaker says "M says" and the narrator's /m/ follows. The automatic checks
  only catch a cut in the wrong place, so listen to them all on
  `tools/letter-sounds.html` (open it from the repository or the site).
- A clip's id (its file name) covers the voice, the text, the processing and
  the gain, so any change gives new URLs. Clips of the deployed build
  (`main`) are kept one more release for tabs that are still open.

Recording runs in GitHub Actions (`.github/workflows/polly.yml`, with the
AWS keys in the repository's secrets). After changing lines, words or the
default name, change `tools/polly-run.json` on a branch and push, e.g.
`{ "mode": "all", "run": 8, "check": "changed", "fix": true }`. The workflow
lists every line (`node tools/tts-phrases.js`), records the new ones, checks
every clip, records failing lines again and commits the clips to the
branch; `"normalise": true` then evens out the voices' loudness, and
`"mode": "check"` or `"normalise"` re-checks or re-levels without recording.

The checks:

- `tools/clip-check.py` (acoustic, no model) writes `tools/clip-check.json`:
  silent clips, a lone word said twice, a clip far longer or shorter than the
  same line in other voices, a late start (a hum or "uh" before a word), a
  lone word rising like a question, long gaps, true peaks over -1 dBTP, and
  a lone letter name over 900 ms ("H" said as "h-i-h").
- `tools/voice-check.py` listens with Whisper as a second opinion, failing a
  clip only where the acoustic measures agree (`tools/voice-check.json`). A
  lone letter must be heard as the letter or its name ("H", "aitch").
- The fix step records failing lines again in another way (wrapped in a
  sentence, then after "Listen." with that cut off), never with another
  engine, and keeps the first that passes.
- `python tools/check-recordings.py` is the gate before deploying: every
  line has a clip, every clip was made on its voice's engine, and both
  reports were made for this very `audio/tts/index.js` with nothing failing.

To record without the workflow (AWS keys in the environment, plus
`pip install boto3 numpy` and ffmpeg):

```sh
node tools/tts-phrases.js                # lists every line the game can say
python tools/polly-build.py --mode all   # then: --mode fix, --mode normalise
python tools/clip-check.py
python tools/letter-sounds.py --sheet sheet.png   # try the letter-sound cutter (Pillow)
python tools/letter-sounds.py --built --sheet sheet.png   # spectrograms of the recorded sounds
python tools/test-voices.py --plan       # checks of the cutter and the letter rules (no AWS),
                                         # and what the next workflow run would record
```

`tools/tts-build.py` can still record everything with the open-source
[Kokoro](https://github.com/thewh1teagle/kokoro-onnx) model as an offline fallback.

Lines that are not recorded, such as a name typed on the start screen, come
from the live speech server when `TTS_SERVER` is set, otherwise from the
device's own voice.

## Before deploying

`node tools/smoke.js` (needs the `playwright` package) checks that no two
scripts define the same global and that every scene (village homes too)
builds without errors, for both a girl and a boy hero and the robot, and
that every door can be reached and leads back out where it was; and that
everything in the wardrobe that suits the hero draws walking, riding, in a
portrait and as its wardrobe picture, and shows on the hero (a thing that
looked the same as the next one in its slot would fail), for every title.
It also checks that the text of every sign, bubble and wall picture stays
inside its box, both as Chromium draws it and when text is measured and
centred the way Safari on an iPad did (the text starting at the middle of
its box), and that no script sizes a box with `measureText` or draws text in
a box by hand.
`node tools/check-heroes.js` checks each title's character: its kit, its
starting clothes, enough things of its own in each slot (some given in each
village), each changing how it looks, drawing on a unicorn and named in
both languages, and its body and starting look at least 12% unlike every
other title's (`TITLE=queen` for one; `node tools/hero-gallery.js queen
out.png` draws all of hers on one sheet).
`python tools/check-recordings.py` checks the recordings (see above).

`node tools/check-visual.js` checks both editions at iPad sizes
(1024 x 768, 1180 x 820, 768 x 1024, 1024 x 700 with Safari's toolbars) and
on a phone held sideways (844 x 390): no villager hidden behind a building,
every word fits its answer card, the person talking stays visible above the
dialog, the buttons a child taps are big enough (64 px), ▶ and the guest
button show without scrolling, the HUD stays on one row with every counter
and button showing, the sticker album and a celebration fit the screen
with every word fitting its sticker, today's adventures show readable goals and progress
without scrolling, every page of the books she reads herself fits its
word tiles in two rows at most, every little game (the pond's and each
village's) fits the screen with its top row on one line, its buttons and
every picture or letter to tap in every round at least 64 px (52 on the
phone), and its pictures big enough to see (the Unicorn game's end card
with her 24 letters in two rows at most), the sound magic on screen under
the HUD with its buttons big enough and its bubbles, picture and word
inside the card, and the wardrobe and the shop
fit on every tab for a girl, a boy and the robot (the picture tabs on one
row, tabs and pictures 64 px or 52 on the phone, every picture inside its
tile, a row of them showing, the mirror and the buttons on screen). On a
phone held upright (390 x 844, 375 x 667, 360 x 640) every word tile of
her books and the end card's buttons are on the page and take a tap; on a
very small one (320 x 568) the page may scroll, as long as each comes into
reach.

Korean interface text uses locally bundled Pretendard, with medium-weight
body text and bold buttons/headings. English learning text keeps Baloo 2,
also bundled locally; mixed Korean/English labels use the same Korean
fallback in the DOM and canvas. Both variable fonts and their OFL licenses
are in `fonts/`, so the interface needs no external font service.
Story paragraphs, illustrated or with emoji pictures, leave vertical space
for the font's painted glyphs, avoiding unnecessary scrollbars on otherwise
fitting text.

Text in a box on the canvas (house and room signs, the bubbles over
villagers, the library's shelf hints, the cave's speech bubbles, the 🎣
bubble) is drawn by `drawLabel` in `js/label.js`. It draws the
text off screen once, scans the painted pixels (`labelInk`, cached per text
and cleared when a web font loads) and sizes the box around them, then draws
the text left-aligned from that measured start. Sizing a box with
`measureText` and drawing the text with `textAlign = 'center'` came apart on
an iPad, where Safari measures and centres a line mixing a colour emoji,
Korean and Latin letters differently from how it paints it.

Wall pictures in every alphabet house, village home and personal room are
original pixel paintings (`js/interior-art.js`), with a recessed mat, beveled
wood or metal frame, thickness and cast shadow projected along the wall.
They render behind furniture and characters, with wall-shaped touch targets;
tapping still speaks the original word or letter lesson. Alphabet lettering
is also rasterized onto the poster plane. No emoji font draws these pictures.
Shared furniture has quilt seams, raised pillows, recessed book shelves with
bound spines, leaf veins and shaded pots; rugs have a continuous woven border.
At Christmas the northern lights stay behind scenery, window lights do not
paint flat rectangles over buildings, and gentler bloom preserves the art.

The HD-2D finish (tilt-shift, bloom and vignette) is drawn in the canvas
under the signs and bubbles. On a slow tablet it turns itself down; add
`?fx=2` (all), `?fx=1` (no tilt-shift) or `?fx=0` (none) to the address to
fix the level.

The other checks, all run by
`.github/workflows/ci.yml` on every push and pull request:

- `node tools/check-interior-art.js`: picture coverage, wall projection and the
  original touch lessons in both editions at both canvas densities.
- `node tools/check-merge.js`: the save merge rules (no browser).
- `ROUNDS=30 node tools/quiz-test.js`: thousands of questions from every
  asker, under an empty, a finished and a mixed history (the Monster
  Village's from whoever the scenes put there, or a stand-in until they are
  in); first it runs `tools/check-books.js` (every word of her own books
  readable at its level).
- `node tools/check-tts.js`: every recording has its file, and nothing the
  game says while playing both editions (every little game too) lacks a
  recording.
- `node tools/check-reach.js`: every villager, door and way out can be
  walked to, also with the ride parked.
- `node tools/check-buildings.js`: building footprints and opaque roof/wall
  pixels stay separate in every village, in both editions and all three seasons;
  includes shops, tents, the fuel canopy and train stations/stops. Nearby
  permanent villagers in the town and unicorn/car village must remain visible too.
- `node tools/check-flows.js`: the parent panel pauses the game, its
  password messages, a broken save, the first tap after ▶, today's
  adventures played through in both editions (picked, ticked, the chest
  paying once, kept over a reload, new ones the next day) and at their
  edges (a pick she can no longer do swapped when the account's copy
  comes in, a card left open overnight, a chest an older tab says is
  shut), the robot's cave fight and the Crystal Cave monsters' magic with
  the parent panel over them, reading one
  of her own books to the end (a tapped word said whole, a star once, a
  locked one stays locked), a tap outside each card in both editions at
  the iPad sizes and on a phone held sideways, with a finger and the mouse
  (it closes the ones she only looks at and never a question, a present or
  a book being read, the game is free afterwards, she doesn't walk and
  nothing under it is pressed),
  every little game in both editions with real taps (its button only in
  its host's dialog, what to do said and the finger on the first round, a
  hint after a miss and the answer after two, five rounds won paying the
  coins once and counting for the quest, busy and the music down until it
  closes, nothing past the play limit, the questions at her tier with no
  tier moved, every line said listed for recording),
  presents for a girl, a boy and the robot (every villager gives until
  nobody has anything new: never a repeat, also from a villager whose own
  unicorn or fairy is hers, never something that doesn't suit the hero, a
  village's treasures only from there, and the count full at the end),
  and the background music in both editions (it starts only after the
  first tap, ducks under a line and for a whole question, follows 🔊, the
  parent panel and its setting, a hidden page and the sleeping town, and
  plays nothing and breaks nothing without Web Audio), and the monsters
  she drew in both editions (each one draws, its dialog shows her drawing
  inside the dialog and off the cards at every size, anyone else's shows
  the portrait, and closing hides it), and blending's first steps in both
  editions (one sound passed only by knowing every letter, the sound magic
  once per step and after a second miss, busy, outside taps, the parent
  panel, ✖, the play limit, and the letters on the Unicorn game's end
  card).
- `node tools/check-sync.js`: tablets on one account against a local
  server (needs Python with `fastapi` and `uvicorn`), among them the
  day's chest opened on two tablets before they sync (it pays once), also
  next to the deployed game (`origin/main`: it loads a save with new clothes
  and treasures without an error, the treasure shelf it drops comes back,
  and a child who played blending there keeps her level here, past the new
  first steps, while it moves blending in its own count) and the first
  release (`eee606ec`); with
  `SYNC_SERVER_REF=origin/main` against the server still deployed.
- `pytest server`: the server, on SQLite or the Postgres at `DATABASE_URL`.

Lines not recorded yet are listed; one the game actually says without a
recording only fails with `TTS_STRICT=1` (CI sets it on `main`).

The game is served from `main`, so stamp a build before merging there:
`node tools/stamp.js`, then commit `index.html` and `version.json` (CI on
`main` runs `node tools/check-build.js`, which fails on an unstamped `dev`
build). Open tabs then see the new version.

### Live speech server (optional)

`server/` is a small web service that speaks any line with Kokoro (or
Amazon Polly). To run it on [Railway](https://railway.app):

1. New Project → Deploy from GitHub repo → pick this repository.
2. In the service's Settings, set **Root Directory** to `server`. Railway
   builds the `Dockerfile` there. Give it about 1 GB of memory.
3. Settings → Networking → Generate Domain, then open it: it should show
   `{"ok":true,...}`.
4. Put that address in `TTS_SERVER` in `js/data.js`, for example
   `const TTS_SERVER = 'https://pixeltown-tts.up.railway.app';`, and push.

Optional variables: `ALLOWED_ORIGINS` lists the sites that may call it
(comma separated, or `*`; by default the game's site
`https://dongwookim-ml.github.io` and `localhost` / `127.0.0.1` on any port,
so opening `index.html` as a file needs `ALLOWED_ORIGINS=*` to use the
accounts), and `ENGINE=polly` with `AWS_ACCESS_KEY_ID`,
`AWS_SECRET_ACCESS_KEY` and `AWS_REGION` uses Amazon Polly instead.

`/tts` takes only the game's voices (`POLLY_VOICES`), about 60 lines a
minute per address, makes at most two lines at a time in its own threads
(so the accounts stay quick; more than 8 waiting get a 503 and the game
uses the device's voice) and caches 50 MB of them. Request bodies over
1 MB are refused before they are read. Wrong passwords: 10 per id from one
address, then 429 for that address; from many addresses an id's logins
only slow down (doubling waits up to a minute), and the parent panel's
check is never held up by someone else's tries.

### Accounts on Railway

The same `server/` keeps the accounts (`/auth/signup`, `/auth/login`,
`/auth/verify`, `/save`). Its disk is wiped on every deploy, so give it a
database once:

1. In the Railway project: **+ New** → **Database** → **PostgreSQL**.
2. Open the phonics service → **Variables** → **New Variable**, name
   `DATABASE_URL`, value `${{Postgres.DATABASE_URL}}` (a reference
   variable; Railway fills in the address).
3. Redeploy the service. The home page should now show `"db":"postgres"`.

Pushing to `main` redeploys the server, and the accounts stay in Postgres.
The last 20 saves of each account are kept in the `save_history` table, to
roll back by hand, for example
`SELECT updated, length(data) FROM save_history WHERE user_id = 'yuna' ORDER BY updated DESC;`
then `UPDATE saves SET data = (SELECT data FROM save_history WHERE user_id = 'yuna' AND updated = …), updated = <now in ms> WHERE user_id = 'yuna';`.
A tab still running an older version of the game (its saves have no
`fmt`) gets one 409 once the stored save is `fmt: 2`, so it reloads into
the new version; at most once every 10 minutes, so a tab still served the
old files never keeps reloading. `pytest server` tests it all (SQLite, or
the Postgres at `DATABASE_URL`).
Without `DATABASE_URL` the server uses SQLite at `$DATA_DIR/pixeltown.db`
(default `./data`), which is fine locally or with a Railway Volume mounted
at `DATA_DIR`. The game talks to the server at `TTS_SERVER`.

To run it locally without the speech model (it loads on the first `/tts`):

```sh
cd server && pip install -r requirements.txt
uvicorn app:app --port 8000
```

### Your own recordings

Browser speech voices pronounce isolated sounds unevenly. To use your own
recordings, set `USE_RECORDINGS = true` and add files such as:

```
audio/letters/b.mp3   "buh"
audio/words/bus.mp3   "bus"
```

These win over the Polly recordings; any missing file falls back to them.

## Files

- `js/data.js`: content and settings
- `js/account.js`: login / sign-up and the server save
- `js/progress.js`: putting two copies of the save together (account sync)
- `js/interior-art.js`: wall paintings, dimensional frames, wall lettering and rug borders
- `js/sprites.js`: pixel-art drawing (tiles, cottages, castle, furniture, characters, and the hero's clothes, hats, things to hold, wings and capes for a girl and a boy)
- `js/world.js`: town and room layouts, pathfinding
- `js/touch.js`: what things on the map do and say when tapped
- `js/audio.js`: speech and sound effects
- `js/music.js`: the background music, its tunes and how it ducks under speech
- `js/books.js`: the library's story books and their questions
- `js/library.js`: the book list, the reader and the book quiz
- `js/friend.js`: feeding the fairy friend (helper buddy) and how it grows
- `js/minigame.js`: the little games' rounds, hints, coins and card, and the fishing (magnet crane) game at the pond
- `js/village-games.js`: the game in each village (rhyme, spell, blend, read) in both editions, and the letters on the Unicorn game's end card
- `js/blend-magic.js`: the sound magic, a little show of blending (bubbles, 🐢 slow, 🐇 fast, ✨ pop)
- `js/heroes.js`: every title its own character (princess edition): how a hero kit is made and drawn; `js/heroes/<title>.js` each title's body and things to wear
- `js/salon.js`: the hair salon in town (princess edition): hairstyles and hair colours for stars
- `js/halloween.js`: Halloween, laid over every village and room from 1 to 31 October (`?halloween=0/1`)
- `js/christmas.js`: Christmas, laid over every village and room from 26 November to 31 December, and the Christmas presents (`?christmas=0/1`)
- `js/christmas-play.js`: Santa, Rudolph and the present hunt, her room's tree, Advent calendar and stocking, snow play and Christmas evenings (`?night=0/1`)
- `js/guide.js`: first-steps pointer, idle nudge, play-time limit and sleep
- `js/quest.js`: today's adventures (missions) and the treasure chest
- `js/game.js`: game loop, camera, input, dialogs, presents, the wardrobe and the shop (tabs and pictures)
- `js/album.js`: the sticker album, the gift and next-gate meters, medals, cheers and their celebrations
- `js/cave-magic.js`: the Crystal Cave monsters' idle moves and their magic, and hers (princess edition)
- `js/monster-village.js`: the Monster Village, its tower and the gate to it in the Fairy Village (both editions)
- `js/word-villages.js`: the Cloud Village (letter teams) and the Word Camp (sight words), with the gates to them (both editions)
- `js/train.js`: the train station in town, a stop in each village, the train card and the ride (both editions); `villageStars`, the stars each village needs
- `js/kid-monsters.js`: the monsters she drew herself: their pixel art, voices and hellos, how they move, and her drawing in their dialog
- `img/monsters/`: photos of her drawings, made by `tools/kid-drawings.py`
