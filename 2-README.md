# مغامرة البطل الصغير / Little Hero Adventure

Original HTML5 canvas platformer about Egypt's governorates. Plain files only: index.html, game.js, hero.js, art.js, data.js, levels.js, sw.js, manifest.json + images and sounds.
No Nintendo assets. Hero, enemies, bosses and most backgrounds are drawn in code. Level backgrounds are real photos (Wikimedia Commons, free licences, credited in-game under "المصادر والحقوق" and in CREDITS in data.js).

## Chapters
1. **كفر الشيخ** — فوّة، دسوق، بلطيم، كفر الشيخ، بحيرة البرلس (الوحش).
2. **الغربية** — طنطا، سمنود، كفر الزيات، المحلة الكبرى، نيل الغربية (وحش النسيج).
The map unlocks one governorate after another: finish a chapter (beat its boss and reach the flag) and the next one opens.

## Run
- Desktop: open index.html in Chrome (or `python3 -m http.server` in this folder and open http://localhost:8000).
- Phone (Android Chrome): the game is hosted over HTTPS (GitHub Pages). Open the link, then menu > "تثبيت اللعبة على الهاتف" (or Chrome's Install app). It runs fullscreen, landscape, and **offline**.
- To wrap as an APK later: Bubblewrap/PWABuilder (TWA) or Capacitor, pointing at the hosted folder.

## Offline (PWA)
- `sw.js` precaches every file the game needs (scripts, images, sounds) into a versioned cache (`hero-<VERSION>`).
- **After changing any game file, bump `VERSION` in sw.js** — the new service worker then re-downloads everything and deletes the old cache.
- `manifest.json` makes it installable; the menu shows an install button when the browser offers one.
- The game shows an "أوفلاين" badge at the bottom when there is no connection.

## Controls
Touch: left, right, jump (قفز), attack (ضرب). Keyboard: arrows/A/D, Up/W/Space, X/J. All keys can be changed in Settings; touch layout can be flipped for left-handed play and resized.

## Add levels / governorates
Edit levels.js. CHAPTERS = governorates, each with `levels` (ASCII rows, 14 tall, all rows the same length).
Tiles: `#` ground, `B` brick, `?` coin block, `c` coin, `e` enemy, `^` spikes, `S` start, `F` flag, `M` boss.
Chapter fields: `kmScale` (size of the "km left" counter), `enemyBase` (which enemy art the chapter starts at, 0 = Kafr El-Sheikh set, 5 = Gharbia set), `bossKind` (0 = lake monster, 1 = textile monster), `bossName`, `diff` (difficulty labels in the level list).
Level fields: `boss:true`, `bossHp`, `bossSpd` for boss levels.
New background scene: add a theme in art.js (SCENES + drawScene) or a photo: put a strip in the repo root and add `theme: 'bg_file.jpg'` to PHOTOS in data.js, plus its credit in CREDITS.

## Shop
Coins only (earned in play, no real money): characters, weapons, and looks (hair style/colour, eye colour, glasses). 360-degree viewer (drag to rotate) for characters and weapons.
