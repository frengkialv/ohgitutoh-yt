# Oh Gitu Toh! (YouTube Shorts channel)

Explainer Shorts in Indonesian, made with Remotion in `oh-gitu-toh/`. Channel branding (banner, icons) lives in `channel-branding/`.

## Rules for every new video

1. **Channel logo on every frame.** Wrap the video's main composition with `withWatermark(...)` from `oh-gitu-toh/src/shared/logo.tsx` in its `Compositions.tsx`, for example `const XDenganLogo = withWatermark(X);`.
   - Never wrap the scene compositions.
   - The logo sits top-centre, so keep scene content clear of the top ~150px.
   - Don't put it at the bottom: the Shorts UI covers that area.
2. **Narration voice: ElevenLabs "Liam".** Run `node scripts/gen-narasi-elevenlabs.cjs <video>`. The `_config` block in `scripts/narasi/<video>.json` is:
   ```json
   {"engine": "elevenlabs", "voice_id": "TX3LPaxmHKxFdv7VOQHJ", "voice_name": "Liam (premade)", "model_id": "eleven_v3", "language_code": "id", "tempo": 1.3}
   ```
   - The key is `ELEVENLABS_API_KEY` in `oh-gitu-toh/.env`. Never print it or commit it.
   - Write numbers out as words.
   - Use eleven_v3 tags such as `[curious]` and `[excited]` sparingly.
   - YouTube title and description must not mention AI: no "(suara: 11.ai)", no "ElevenLabs"/"elevenlabs.io" credit, no "AI" wording. The owner decided this on 2026-12-08.
3. **The opening always ends with "Yuk, kita cari tahu!"**, exactly this phrase.
   - Narration: end `01-pembuka` with `[excited] Yuk, kita cari tahu!`.
   - Screen: show it as the last chip of the Pembuka scene, timed to the word "Yuk".

## How a video is built

- **Shorts format:** 1080×1920, 30 fps. Each video has its own folder `src/<video>/` with:
  - `theme.ts`, `illustrations.tsx`, `scenes/*.tsx`, the main `<Video>.tsx` (a TransitionSeries with 15-frame fades), `Compositions.tsx` and `Thumbnail.tsx`.
  - Its registration in `src/Root.tsx`.
- **Scene length:** 0.3s lead + narration + 0.6s tail. The last scene holds about 1.5s longer for the mascot's "Oh, gitu toh!". Word timings are in `sumber/narasi-timing/<video>/`.
- **Scene timing:** times are in seconds, from those word timings + 0.3. Use the helpers in `src/shared/anim.ts` (`appear`, `pop`, `progress`).
- **Sound effects:** pure-Node synthesis in `scripts/sfx-<video>.mjs`, using `scripts/lib/dsp.mjs`. Files go to `public/sfx/`.
- **Render:** `npx remotion render <Id> out/<video>.mp4`.
  - Make the upload copy with the ffmpeg in `node_modules/@remotion/compositor-win32-x64-msvc/`, using `-c:v libx264 -crf 22 -preset slow -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart`.
  - The Claude in Chrome file upload takes at most 10 MB, so the upload copy must stay under it. If it is larger, re-encode with `-crf 24`.
  - Render the thumbnail with `npx remotion still <Prefix>-Thumbnail out/thumbnail-<video>.png`.
- **YouTube text:** title and description go in `youtube/<video>.txt`. For health topics, add a "not a substitute for a doctor" note.
- **README:** update `oh-gitu-toh/README.md` (video table, scene prefixes, thumbnails, SFX command) for every new video.
