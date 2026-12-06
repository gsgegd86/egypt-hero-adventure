# Test report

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
