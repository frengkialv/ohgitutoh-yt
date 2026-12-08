# Oh Gitu Toh!: video Shorts

All of the channel's videos live in one Remotion project. Each video has its own folder under `src/` and
its own folder in Remotion Studio.

| Video | Code | Main composition | Output |
|---|---|---|---|
| Cara Kerja AC | `src/cara-kerja-ac/` | `CaraKerjaAC` | `out/cara-kerja-ac.mp4` |
| Kopi Luwak | `src/kopi-luwak/` | `KopiLuwakShorts` (also `KopiLuwak` 16:9) | `out/kopi-luwak-shorts-sfx.mp4` |
| Coca-Cola | `src/coca-cola/` | `CocaCola` | `out/coca-cola.mp4` |
| Pesawat | `src/pesawat/` | `Pesawat` | `out/pesawat.mp4` |
| Pisang | `src/pisang/` | `Pisang` | `out/pisang.mp4` |
| Mesin motor | `src/mesin-motor/` | `MesinMotor` | `out/mesin-motor.mp4` |
| Perbatasan Papua | `src/perbatasan-papua/` | `PerbatasanPapua` | `out/perbatasan-papua.mp4` |
| Belek (kotoran mata) | `src/belek/` | `Belek` | `out/belek.mp4` |
| Tol layang (Sosrobahu) | `src/tol-layang/` | `TolLayang` | `out/tol-layang.mp4` |
| Kenapa tol berkelok (microsleep) | `src/tol-berkelok/` | `TolBerkelok` | `out/tol-berkelok.mp4` |
| Lemak keluar lewat mana | `src/lemak-hilang/` | `LemakHilang` | `out/lemak-hilang.mp4` |
| Tower crane memanjat | `src/crane-memanjat/` | `CraneMemanjat` | `out/crane-memanjat.mp4` |
| Ingus hilang setelah minum obat | `src/ingus-hilang/` | `IngusHilang` | `out/ingus-hilang.mp4` |
| Apa yang terjadi di tubuh saat kena HIV | `src/hiv/` | `Hiv` | `out/hiv.mp4` |

Scene compositions carry the video's prefix (`AC-…`, `Kopi-…`, `Coca-…`, `Pesawat-…`, `Pisang-…`, `Motor-…`, `Papua-…`, `Belek-…`, `Tol-…`, `Kelok-…`, `Lemak-…`, `Crane-…`, `Ingus-…`, `Hiv-…`) because composition ids must be unique.
Thumbnails are the `AC-Thumbnail`, `Kopi-Thumbnail`, `Coca-Thumbnail`, `Pesawat-Thumbnail`, `Pisang-Thumbnail`, `Motor-Thumbnail`, `Papua-Thumbnail`, `Belek-Thumbnail`, `Tol-Thumbnail`, `Kelok-Thumbnail`, `Lemak-Thumbnail`, `Crane-Thumbnail`, `Ingus-Thumbnail` and `Hiv-Thumbnail` stills.
Every finished video carries the channel logo at the top (`src/shared/logo.tsx`, `withWatermark`). The logo is also exported as transparent PNGs: `npx remotion still Logo out/logo-ohgitutoh.png` (dark badge) and `npx remotion still Logo-Polos out/logo-ohgitutoh-polos.png` (no badge).

## Folders

- `src/shared/`: the "Si Bohlam" mascot, animation helpers (`appear`, `pop`, `progress`) and the Poppins/Nunito fonts.
- `public/narasi/<video>/`: narration after speed-up (1.5× for Edge TTS, the `tempo` in `_config` for ElevenLabs); the version the videos use.
- `public/sfx/`: all sound effects, shared by every video.
- `sumber/`: narration at normal speed and per-word timings. These files are not bundled into renders.
- `scripts/`: the narration and SFX generators.
- `youtube/`: title, description and hashtags for each video.

## Commands

Prefix Node 22 first: `export PATH="$HOME/.nvm/versions/node/v22.23.5/bin:$PATH"`.

```bash
npm run dev                                       # Remotion Studio
npx remotion render CocaCola out/coca-cola.mp4     # render a video
npx remotion still AC-Thumbnail out/thumbnail-ac.png

# Narration: text in scripts/narasi/<video>.json, voice Edge TTS id-ID-GadisNeural (-6%), then 1.5×.
# Also writes sumber/narasi-timing/<video>/*.json (when each word starts) for timing the animations.
# Another Edge voice: NARASI_VOICE=id-ID-ArdiNeural (male; used for hiv when the ElevenLabs quota ran out). [tags] are dropped.
node scripts/gen-narasi.cjs coca-cola <folder containing node_modules/msedge-tts> [ffmpeg] [only-this-line]
# Or with ElevenLabs (voice, model and tempo in the "_config" block of scripts/narasi/<video>.json;
# key ELEVENLABS_API_KEY in .env). Raw audio is cached, so re-running after a tempo change costs no credits.
node scripts/gen-narasi-elevenlabs.cjs mesin-motor [only-this-line] [--force]

# Sound effects (pure Node, original):
node scripts/sfx-coca-cola.mjs
node scripts/sfx-pesawat.mjs
node scripts/sfx-pisang.mjs
node scripts/sfx-mesin-motor.mjs
node scripts/sfx-perbatasan-papua.mjs
node scripts/sfx-belek.mjs
node scripts/sfx-tol-layang.mjs
node scripts/sfx-tol-berkelok.mjs
node scripts/sfx-lemak-hilang.mjs
node scripts/sfx-crane-memanjat.mjs
node scripts/sfx-ingus-hilang.mjs
node scripts/sfx-hiv.mjs
```
