# THE SPARK — promo (Remotion), 30s cut (15s cut = set S=1 in src/theme.ts)

Vertical 1080×1920, 60 fps, 30 s, H.264 + AAC. Final render: `../the-spark-promo-30s.mp4` (earlier 15 s cut: `../the-spark-promo-15s.mp4`).

The timeline is written in design units; `S` in `src/theme.ts` stretches all holds and pacing (S=2 → 30 s) while every spring keeps its real-time snap. The time column below is for the 15 s cut — double it for 30 s.

## Concept — "ניצוץ אחד מארגן את כל המשפחה"
One flame (THE SPARK) is the thread through the whole film:
| time | scene | what happens |
|---|---|---|
| 0–1.8s | Hook | The planner's three real questions slam in on the beat over the site's family-window loop: באיזה ערב? / מה מביאים? / מי מגיע? A spark lights up beneath them. |
| 1.8–3.4s | Answer | The spark opens (iris) into the planner's paper world: "מתכננים את מסיבת החנוכה במקום אחד." |
| 3.4–8.5s | Planner | One card, rebuilt from the live site UI, pushes RTL through 3 features: choosing nights (families vote), food list (families choose what to bring), WhatsApp invite + organizer board. |
| 8.5–11.8s | Game | The card collapses into the spark, which drops into the dark city: the site's flashlight game, 8 hidden candles, 8/8, the city lights up. |
| 11.8–13.4s | Logo | THE SPARK reveal, "בואו נדליק ביחד", domain. |
| 13.4–15s | Credit | The only part in MIRI's own brand (ink / ivory / fuchsia): WEBSITE BY MIRI, services, mirideutsch.com, It's a Wrap sticker. |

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
