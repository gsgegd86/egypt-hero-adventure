# Test report (headless Chrome, 11:48 EET Dec 3 2026)
- Syntax/load: all scripts load with no console errors; menu, levels, shop (2 tabs), settings, 360 viewer, credits, play screens rendered and inspected as screenshots (see /screenshots).
- Playability bot (test.html?mode=bot&wp=...): a simple bot with randomized timing tries each level up to 60 times.
  Stick:  L1 WIN (1 try), L2 WIN (1), L3 WIN (2), L4 WIN (24), L5 boss: not beaten (boss HP 18, stick does 1 dmg; intended to push buying the sword).
  Sword:  L1 WIN (1), L2 WIN (1), L3 WIN (4), L4 WIN (15), L5 boss WIN (12 tries).
  The bot is much worse than a person (it cannot dodge), so these are upper bounds on difficulty.
- Found and fixed: flag could be jumped over; spikes right before gaps made level 3 too tight (moved gap); boss was too aggressive (slower jumps/shots, 18 HP, knockback on hit); '?' glyph was mirrored in RTL.
- Real-device checks NOT done: touch feel on Android, performance on low-end phones, installing the PWA over HTTPS, audio. Fullscreen/landscape lock use standard APIs but were not run on a phone.
- Not done yet: ambient city sounds, real photos for Fuwwah/Baltim/Kafr El Sheikh city levels (candidates found on Commons), more governorates.

## Update 11:55 (stage 1)
- Real photos now on all 5 levels (see in-game credits and data.js CREDITS). Bot still clears levels 1-5 (sword).
- Ambient audio (birds, water, street traffic, crowd) from CC0/public-domain Wikimedia Commons files, mixed per scene, mute toggle in Settings. These are generic recordings, not Egyptian-specific ones (none found with a free licence). Audio playback is untested (headless run has no sound output).
