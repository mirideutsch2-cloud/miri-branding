# THE SPARK — promo (Remotion), 32s cut

Vertical 1080×1920, 60 fps, 32 s, H.264 + AAC. Final render: `../the-spark-promo-32s.mp4` (earlier cuts: `../the-spark-promo-30s.mp4`, `../the-spark-promo-15s.mp4`).

The timeline is written in design units; `S` in `src/theme.ts` stretches all holds and pacing (S=2) while every spring keeps its real-time snap. One design unit = 1/30 s at S=2.

## Concept — "ניצוץ אחד מארגן את כל המשפחה"
One flame (THE SPARK) is the thread through the whole film:
| time (32s cut) | scene | what happens |
|---|---|---|
| 0–5.7s | Hook | Haim's canon: a specific pain in text + picture inside 3 s. "47 הודעות בקבוצה של המשפחה" is on screen from frame 0; the family chat fills one message per beat while the unread counter climbs to 47, then (held ~2 s): "ועדיין אף אחד לא יודע מי מביא את הסופגניות?" The bubbles collapse into a spark. |
| 5.7–8.7s | Answer | The spark opens into the planner's paper world: "מתכננים את המסיבה · תאריך. אוכל. אורחים. · הכול במקום אחד." |
| 8.7–19.3s | Planner | One card (tab: מסיבת חנוכה משפחתית · חנוכה אצל משפחת כהן), rebuilt from the live UI, pushes RTL through choosing nights, the food list, WhatsApp invite + organizer board. |
| 19.2–26.8s | Game | The card collapses into the spark. Bridge title gives the context: "וגם משחק חנוכה — מצאו את הנרות והדליקו את העיר". Three finds in a magnifier ("נמצא נר N מתוך 8"), five quick ones, then the lit city spreads out from the last candle. |
| 26.5–29.3s | Logo | Satisfaction — closes the hook's loop: "בלי 47 הודעות בקבוצה." then THE SPARK reveal, "בואו נדליק ביחד", domain. |
| 29–32s | Credit | The only part in MIRI's own brand: WEBSITE BY MIRI, services, mirideutsch.com, It's a Wrap sticker. |

All copy is taken from the site (app.js / live UI). Numbers on the organizer board are demo UI values.

## Run
```
npm i
# put Nostela-VF.woff2, Sprinter-VF.woff2, PompeiNarrow-VF.woff2 in public/fonts/ (not in git — licensed)
npm run studio      # edit / preview
npm run render      # → out/the-spark-32s.mp4
node scripts/stills.mjs /tmp/stills 0,120,300   # review stills
python3 sfx/make_soundtrack.py music.mp3 out.wav  # rebuild music bed + SFX
```
`--browser-executable` in package.json points at the container's Chromium headless shell; remove it on a normal machine.

## Audio
Music: 120 BPM track generated for this project (Higgsfield / ElevenLabs Music). SFX are synthesized in `sfx/make_soundtrack.py` (no third-party samples). Music is extended to 32 s by repeating two bars (8–12 s) on the beat grid. Mix normalized to −14 LUFS.

## Files
- `src/scenes/*` — Hook, Answer, Planner, Game, Logo, Credit
- `src/kit.tsx` — springs, masked text reveal, flame, finger, fit-to-width text
- `src/theme.ts` — site tokens (app.css) + MIRI brand book tokens, font loading
- `public/` — site artwork, candle sprites, video loops, MIRI logo/sticker, soundtrack

## Feed reel — the live site on a phone (`SiteReel`)

A screen recording of the real site (the-spark-inky.vercel.app), used like a user: the intro opens, the planner is filled in (party name, organizer, nights, time, menu, activities, invite), then the game (8 candles) and the city lighting up. The phone mockup has a moving camera (push-ins on each tap, tilt), a finger indicator, captions with site copy, then the same logo + MIRI credit ending.

How the screen track is made (`scripts/capture_site.js` → `scripts/build_screen.py`):
- Playwright drives the site at 430×932 @2x. The page's clock, timers, CSS animations and videos are slowed to 1/6 so 2× screenshots can be taken fast enough; the capture is then re-timed back to real speed (~60 fps, full sharpness).
- `build_screen.py` cuts the session into sections, speeds them up ×1.45–1.7, writes `public/video/screen.mp4` and `src/reel/screen.json` (taps, scrolls, cuts, sections in reel seconds) that drive the camera, finger, captions and SFX.

```bash
NODE_PATH=$(npm root -g) node scripts/capture_site.js /tmp/cap      # ~5 min (slowed capture)
python3 scripts/build_screen.py /tmp/cap
python3 sfx/make_reel_audio.py <m2.mp3> /tmp/reel_raw.wav && ffmpeg -i /tmp/reel_raw.wav -af loudnorm=I=-14:TP=-1.5:LRA=9 public/audio/reel.wav
npx remotion render src/index.ts SiteReel out/the-spark-site-reel.mp4 --codec=h264 --crf=16
```
