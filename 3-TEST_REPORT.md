# Test report

## Dec 11 2026 — الإسكندرية + مطروح، أخطار جديدة، وحش في كل مرحلة، أسلحة نار، شاشة بداية جديدة

Headless Chrome 157, window 800x448, served over http://127.0.0.1:8123.

**تحميل نظيف:** كل السكربتات بتحمّل من غير أخطاء (`window.__errs` فاضي، ولا console.error)، 10 محافظات × 5 مراحل = 50 مرحلة، كل صف 14 صف وكل الصفوف بنفس الطول، كل مرحلة فيها `S` و`F` واحد بس.

**الوحش في كل مرحلة:** `loadLevel` بتأكد إن فيه وحش دايمًا — 50/50 مرحلة عندها وحش، ودمه بيزيد مع التقدّم (11 → 72). آخر مرحلة في المحافظة بتاخد وحش المحافظة نفسه (كورنيش = أخطبوط، صحراء مطروح = عقرب)، والمراحل اللي قبلها حرّاس بأشكال مختلفة. ساحة الوحش بتتنضف تلقائيًا من الأعداء والأخطار.

**قتل الوحش:** بوت بيضرب باستمرار (مدفع الجحيم) جنب حارس قلعة قايتباي: 47 دم نزلوا لصفر، `boss.dead = true`، وبعدها العلم هو اللي بينهي المرحلة (`اذهب إلى العلم!`). الوحش بيلحق البطل فعلاً (x 113 → 119 في ثانيتين) وبيقف عند 0 px منه.

**الأخطار الجديدة بتأذي فعلاً:** الوقوف على نافورة النار وهي بتنفث: القلوب 3 → 2. الصخور المتساقطة بتتنشّط لما البطل يعدّي تحتها (`st: idle → shake → fall → gone → idle`). المنشار بيمشي على الصف اللي البطل فيه.

**البوت بيلعب المراحل:** بوت بيلعب بـ 6 تحديثات في التيك ومش بيموت (قلوب ثابتة) وبضرب الوحش:
| المحافظة | النتيجة |
|---|---|
| الإسكندرية | 1، 3، 5 وصلوا العلم (123/124) والوحش اتضرب؛ 2 و4 البوت اتحبس عند فجوة/عدو |
| مطروح | 1، 3، 4 وصلوا العلم؛ 2 البوت مات في فجوة |

البوت مش بيدجّ (ما بيعرفش يتوقّت القفزة بعد حقل أشواك)، فالمحطات دي حد أدنى للصعوبة مش دليل إن المرحلة مستحيلة. اتظبطت أرضية مرحلة 2 في المحافظتين (الأشواك اتبعدت عن الفجوة) بعد الاختبار.

**اللقطات (اتفحصت بالعين):** شاشة البداية الجديدة، الخريطة (الإسكندرية ومطروح مفتوحين)، قائمة مراحل الإسكندرية ومطروح، نافورة النار شغالة، المنشار، الصخرة وهي بتقع، حارس وسط المرحلة، وحش عروس البحر (أخطبوط)، عقرب الصحراء، شاشة الأسلحة (8 أسلحة بمعاينة متحركة)، 360° لمدفع الحمم وقوس العنقاء، الشعلة وهي بتضرب، الإعدادات والصوت.

**الصوت:** الصوت بقى 4 درجات (كتم/هادي/عادي/عالي) وبيأثر على الموسيقى والمؤثرات. الموسيقى بتبدأ من 0 وبتطلع بالتدريج وسقفها 0.45. مش متأكد من الإحساس على هاتف حقيقي (مش متجرب على أندرويد).

**لسه متجربش:** هاتف أندرويد حقيقي (اللمس، التثبيت، الصوت)، iOS Safari، والتشغيل أوفلاين بعد التحديث ده (الملفات الجديدة اتضافت لقائمة الكاش بس محتاجة تجربة واحدة على النت).

## Dec 6 2026 — فصل الغربية + تشغيل من غير نت

## Dec 6 2026 — فصل الغربية + تشغيل من غير نت

Headless Chrome 157, window 1000x520, game served over http://127.0.0.1 (secure context so the service worker runs).

**Level geometry (bot that ignores damage):** every level of both chapters is completable from `S` to `F`, including both boss fights (boss killed, flag reached).

| level | result |
|---|---|
| كفر الشيخ: فوّة / دسوق / بلطيم / كفر الشيخ / بحيرة البرلس | win, win, win, win, boss win |
| الغربية: طنطا / سمنود / كفر الزيات / المحلة الكبرى / نيل الغربية | win, win, win, win, boss win |

**Skill bot (3 hearts, sword, 12 tries per level):** clears فوّة، دسوق، كفر الشيخ. It dies on بلطيم (unchanged level) and on the Gharbia levels, which are denser in enemies. The bot cannot dodge, so these are lower bounds on difficulty, not proof that a level is unbeatable.

**Offline (the important one):** loaded the game online, let the service worker precache (24 files in `hero-gharbia-2026-12-06`), then cut the network with CDP `Network.emulateNetworkConditions offline:true` and reloaded:
- page loaded from cache, `navigator.onLine === false`
- all 19 checked files returned 200 from the cache
- all 10 background photos decoded (naturalWidth > 0)
- game runs and the hero moves (x 69 -> 298 with the right key held)

**Visual check:** screenshots inspected for menu (install button), map (الغربية unlocked after finishing كفر الشيخ), level list (5 levels, difficulty labels), each new level (real photo + its own enemy), the textile boss with its HP bar, the credits screen (10 photos, two columns) and the offline badge in play.

**Not tested:** a real Android phone (touch feel, install prompt, audio), iOS Safari.

## Dec 3 2026 (first version)
- Syntax/load: all scripts load with no console errors; menu, levels, shop (2 tabs), settings, 360 viewer, credits, play screens rendered and inspected as screenshots.
- Playability bot: Stick: L1-L4 win, L5 boss not beaten (18 HP, 1 dmg). Sword: L1-L4 win, L5 boss win (12 tries).
- Found and fixed: flag could be jumped over; spikes right before gaps made level 3 too tight; boss was too aggressive; '?' glyph was mirrored in RTL.
- Ambient audio (birds, water, street traffic, crowd) from CC0/public-domain Wikimedia Commons files, mixed per scene, mute toggle in Settings.
