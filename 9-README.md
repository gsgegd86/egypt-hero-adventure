# مغامرة البطل الصغير / Little Hero Adventure (pilot)

Original HTML5 canvas platformer. Plain files only: index.html, game.js, hero.js, art.js, data.js, levels.js, assets/.
No Nintendo assets. Hero, enemies, boss and most backgrounds are drawn in code. Two backgrounds are real photos (Wikimedia Commons, free licences, credited in-game under "المصادر والحقوق" and in CREDITS in data.js).

## Run
- Desktop: open index.html in Chrome (or `python3 -m http.server` in this folder and open http://localhost:8000).
- Phone (Android Chrome): host the folder over HTTPS (Netlify Drop, GitHub Pages, Cloudflare Pages), open the link, menu > "Add to Home screen / Install app". It then runs fullscreen, landscape, offline (sw.js caches files). The PWA install needs HTTPS; it does not work from a local file.
- To wrap as an APK later: Bubblewrap/PWABuilder (TWA) or Capacitor, pointing at the hosted folder.

## Controls
Touch: left, right, jump (قفز), attack (ضرب). Keyboard: arrows/A/D, Up/W/Space, X/J. All keys can be changed in Settings; touch layout can be flipped for left-handed play and resized.

## Add levels / governorates
Edit levels.js. CHAPTERS = governorates, each with `levels` (ASCII rows, 14 tall).
Tiles: # ground, B brick, ? coin block, c coin, e enemy, ^ spikes, S start, F flag, M boss.
New background scene: add a theme in art.js (SCENES + drawScene) or a photo: put a strip in assets/ and add `theme: 'assets/file.jpg'` to PHOTOS in data.js (see tools note below).

## Shop
Coins only (earned in play, no real money): characters, weapons, and looks (hair style/colour, eye colour, glasses). 360-degree viewer (drag to rotate) for characters and weapons.
