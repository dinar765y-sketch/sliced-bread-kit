# 02_sliced_bread — "The sliced bread bet" (50.5 s, estimated timing)
Script: `script.txt` (12 beats). Timing is ESTIMATED (`timeline.ts` from `estimate_timeline.py`, 3.4 words/s) until a voice exists:
`python3 src/engine/tools/timeline.py script.txt words.json <voice.wav> timeline.ts` and set `AUDIO.voice` in `set.tsx`.

## Run (on your own computer)
1. `npm install`
2. `npm run gates:bread`   (logic + framing hard gates — nothing is rendered while one fails)
3. Mac: double-click `render.command`, pick `02_sliced_bread`. Any OS: set `VIDEO=02_sliced_bread` (and `REMOTION_LOOK=lite|full`), then
   `npx remotion render src/index.ts Preview out/bread_lite.mp4`
4. Look at the WHOLE video as contact sheets (every ~0.5 s) before calling a version done. Keep every version (v1, v2, v3…).

## Not yet verified (written without a render)
Type-check and gates were NOT run (no node_modules / network where this was written). Expect a few compile or framing fixes on the first run.
Things to eyeball first: the bakery interior is the grocery shell (shop sign says GROCERY outside); slicer/loaf/flame scale; the "july" board;
camera distance for prop shots (`prop:slicer`, `prop:loaf`, `prop:pile`); that no whip edit lands mid-word.
