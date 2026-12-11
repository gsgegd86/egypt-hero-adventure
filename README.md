# مغامرة البطل الصغير / Little Hero Adventure

Original HTML5 canvas platformer about Egypt's governorates. Plain files only: index.html, game.js, hero.js, art.js, data.js, levels.js, sw.js, manifest.json + images and sounds.
No Nintendo assets. Hero, enemies, bosses and most backgrounds are drawn in code. Level backgrounds are real photos (Wikimedia Commons, free licences, credited in-game under "المصادر والحقوق" and in CREDITS in data.js).

## Chapters (10 محافظات — 50 مرحلة)
1. **كفر الشيخ** — فوّة، دسوق، بلطيم، كفر الشيخ، بحيرة البرلس.
2. **الغربية** — طنطا، سمنود، كفر الزيات، المحلة الكبرى، نيل الغربية.
3. **الدقهلية** — المنصورة، طلخا، ميت غمر، بلقاس، نيل المنصورة.
4. **دمياط** — دمياط، رأس البر، فارسكور، كفر سعد، نيل دمياط.
5. **الشرقية** — الزقازيق، بلبيس، العاشر من رمضان، صان الحجر، طريق الشرقية.
6. **المنوفية** — شبين الكوم، السادات، قرية المنوفية، بحر شبين، نيل المنوفية.
7. **القليوبية** — بنها، شبرا الخيمة، الخانكة، القناطر الخيرية، نيل القليوبية.
8. **البحيرة** — دمنهور، كفر الدوار، رشيد، وادي النطرون، بحيرة إدكو.
9. **الإسكندرية** — محطة الرمل، قلعة قايتباي، مكتبة الإسكندرية، المنتزه، كورنيش الإسكندرية.
10. **مطروح** — مرسى مطروح، شاطئ عجيبة، سيدي عبد الرحمن، سيوة، صحراء مطروح.

The map unlocks one governorate after another: finish a chapter (beat its boss and reach the flag) and the next one opens.

## وحش في آخر كل مرحلة
مش بس آخر مرحلة في المحافظة: كل مرحلة بتخلص بساحة وحش. الوحش بيتقّوى مع كل مرحلة — دمه بيزيد (`11 + ci*4 + li*4`)، سرعته بتزيد، وشكله بيتغير (10 أشكال). آخر مرحلة في كل محافظة بيبقى فيها وحش المحافظة نفسه (اسمه من `bossName`)، وباقي المراحل "حارس <اسم المرحلة>".
- لتعطيل الوحش في مرحلة معينة: مش محتاج — لو حابب وحش أقوى/أضعف حط `bossHp` و`bossSpd` في المرحلة، والقيمة المكتوبة بتغلب الحساب.
- الوحش بيقفش لما دمه يوصل النص (enraged): أسرع وبيضرب أكتر.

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
Tiles: `#` ground, `B` brick, `?` coin block, `c` coin, `e` enemy, `^` spikes, `S` start, `F` flag, `M` boss (optional — كل مرحلة بياخد وحش تلقائي لو مفيش `M`).
**الأخطار الجديدة:** `!` نافورة نار (بتنفث كل ~3.5 ثانية وبتنوّر قبلها)، `x` منشار دوار بيمشي يمين وشمال، `V` صخرة معلقة بتقع لما تقرب منها وبعدها بترجع بعد ~3 ثواني.
لو عايز تحط خطر: حطه في الصف اللي البطل بيمشي فيه (الصف 11 في المراحل العادية) — `!` و`x` على الأرض، و`V` في أي صف فوق. ساحة الوحش بتتنضف تلقائيًا من الأخطار والأعداء.
Chapter fields: `kmScale` (size of the "km left" counter), `enemyBase` (which enemy art the chapter starts at: 0 كفر الشيخ، 5 الغربية، 10 الدقهلية، 15 دمياط، 20 الشرقية، 25 القليوبية، 30 المنوفية، 35 البحيرة، 40 الإسكندرية، 45 مطروح — كل فصل 5 أشكال أعداء), `bossKind` (0..9: بحيرة، نسيج، تمساح، قرش، ثور، قرموط، جاموس، كابوريا، أخطبوط، عقرب), `bossName`, `diff` (difficulty labels in the level list).
Level fields: `boss:true` for the chapter's final level, `bossHp`, `bossSpd` (optional overrides).
New background scene: add a theme in art.js (SCENES + drawScene) or a photo: put a strip in the repo root and add `theme: 'bg_file.jpg'` to PHOTOS in data.js, plus its credit in CREDITS.

## Shop
Coins only (earned in play, no real money): characters, weapons, and looks (hair style/colour, eye colour, glasses). 360-degree viewer (drag to rotate) for characters and weapons.

**أسلحة النار** (كلها بتضرب نار وليها معاينة متحركة في المتجر بتوريك شكل الطلقة قبل ما تشتري):

| السلاح | السعر | النوع | الضرر | ملاحظة |
|---|---|---|---|---|
| كرة النار | 350 | بعيد | 2 | أول سلاح نار |
| شعلة النار | 450 | لهب | 1 | لهب قصير المدى بيضرب بسرعة (cd 9) |
| مدفع الحمم | 650 | بعيد | 4 | انفجار بيأذي اللي حوالين الطلقة (splash 46) |
| قوس العنقاء | 900 | بعيد | 3 | بيعدّي في عدوين (pierce 2) |
| مدفع الجحيم | 1200 | بعيد | 6 | انفجار كبير (splash 64) + بيعدّي عدو واحد |

عشان تضيف سلاح نار: زوّد عنصر في `WEAPONS` في data.js بـ `fire:true`، ولو `kind:'ranged'` ممكن تحط `splash` (نصف قطر الانفجار) و`pierce` (عدد الأعداء اللي بيعديهم). شكل السلاح نفسه بيتحط في `drawWeapon360` في art.js، وأثر الطلقة في `drawWeaponPreview`.

## الصوت
`save.vol` من 0 لـ 3 (كتم / هادي / عادي / عالي) من الإعدادات، وبيأثر على الموسيقى والأصوات كلها. الموسيقى بتبدأ من صفر وبتطلع بالتدريج، والسقف 0.45 عشان ما تتفاجئش بصوت عالي.

## خلفية 2.5D
`drawScene` بترسم 3 طبقات: بعيد (جبال باهتة، parallax 0.07)، الوسط (صورة المكان الحقيقية، 0.22)، وقريب (نبات في الأطراف، 0.62). `dayLight` بتحط ضوء دافي/بارد حسب `light` في SCENES لكل مشهد (day / dawn / dusk). و`contactShadow` بترسم ظل تحت كل جسم بيصغر كل ما يبعد عن الأرض.

## معاملات للتجربة (للمطور)
`?nosw=1` بدون service worker، `?unlock=all` يفتح كل المحافظات، `?coins=2000`، `?wp=inferno` سلاح جاهز، `?chapter=8&lv=1` مرحلة معينة، `?at=50` ينقل البطل لعمود معين، `?screen=shop|map|settings|levels|view`، `?vol=0`. واللعبة بتسيب `window.__g` عشان تقدر تجرب من الـ console.
