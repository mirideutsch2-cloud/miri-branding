# THE SPARK — promo (Remotion), 30s cut (15s cut = set S=1 in src/theme.ts)

Vertical 1080×1920, 60 fps, 30 s, H.264 + AAC. Final render: `../the-spark-promo-30s.mp4` (earlier 15 s cut: `../the-spark-promo-15s.mp4`).

The timeline is written in design units; `S` in `src/theme.ts` stretches all holds and pacing (S=2 → 30 s) while every spring keeps its real-time snap. The time column below is for the 15 s cut — double it for 30 s.

## Concept — "ניצוץ אחד מארגן את כל המשפחה"
One flame (THE SPARK) is the thread through the whole film:
| time (30s cut) | scene | what happens |
|---|---|---|
| 0–3.7s | Hook | Haim's canon: a specific pain in text + picture inside 3 s. A family group chat floods with questions, the unread counter climbs to 47, then: "ועדיין אף אחד לא יודע מי מביא את הסופגניות?" The bubbles collapse into a spark. |
| 3.7–6.7s | Answer | The spark opens into the planner's paper world: "מתכננים את המסיבה · תאריך. אוכל. אורחים. · הכול במקום אחד." |
| 6.7–17.3s | Planner | One card (tab: מסיבת חנוכה משפחתית · חנוכה אצל משפחת כהן), rebuilt from the live UI, pushes RTL through choosing nights, the food list, WhatsApp invite + organizer board. |
| 17.2–24.8s | Game | The card collapses into the spark. Bridge title gives the context: "וגם משחק חנוכה — מצאו את הנרות והדליקו את העיר". Three finds in a magnifier ("נמצא נר N מתוך 8"), five quick ones, then the lit city spreads out from the last candle. |
| 24.5–27.3s | Logo | Satisfaction — closes the hook's loop: "בלי 47 הודעות בקבוצה." then THE SPARK reveal, "בואו נדליק ביחד", domain. |
| 27–30s | Credit | The only part in MIRI's own brand: WEBSITE BY MIRI, services, mirideutsch.com, It's a Wrap sticker. |

All copy is taken from the site (app.js / live UI). Numbers on the organizer board are demo UI values.

## Run
```
npm i
# put Nostela-VF.woff2, Sprinter-VF.woff2, PompeiNarrow-VF.woff2 in public/fonts/ (not in git — licensed)
npm run studio      # edit / preview
npm run render      # → out/the-spark-30s.mp4
node scripts/stills.mjs /tmp/stills 0,120,300   # review stills
python3 sfx/make_soundtrack.py music.mp3 out.wav  # rebuild music bed + SFX
```
`--browser-executable` in package.json points at the container's Chromium headless shell; remove it on a normal machine.

## Audio
Music: 120 BPM track generated for this project (Higgsfield / ElevenLabs Music). SFX are synthesized in `sfx/make_soundtrack.py` (no third-party samples). Mix normalized to −14 LUFS.

## Files
- `src/scenes/*` — Hook, Answer, Planner, Game, Logo, Credit
- `src/kit.tsx` — springs, masked text reveal, flame, finger, fit-to-width text
- `src/theme.ts` — site tokens (app.css) + MIRI brand book tokens, font loading
- `public/` — site artwork, candle sprites, video loops, MIRI logo/sticker, soundtrack
