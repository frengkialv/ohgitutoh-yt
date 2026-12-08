// Generates a video's narration with the channel's voice:
// Microsoft Edge TTS "id-ID-GadisNeural" at rate -6%, then sped up 1.5× with
// ffmpeg atempo (pitch preserved).
//
// Usage (from the oh-gitu-toh folder):
//   node scripts/gen-narasi.cjs <video> <dir-containing-node_modules/msedge-tts> [ffmpeg-path] [only-this-line]
// Text:   scripts/narasi/<video>.json   ({"01-name": "text", ...})
// Output: sumber/narasi-raw/<video>/*.mp3 (normal speed), public/narasi/<video>/*.mp3 (1.5×) and
//         sumber/narasi-timing/<video>/*.json (start time of every word in the 1.5× file, in seconds).
const path = require('path');
const fs = require('fs');
const {execFileSync} = require('child_process');

const [video, ttsDir, ffmpegArg, only] = process.argv.slice(2);
if (!video || !ttsDir) {
  console.error('Usage: node scripts/gen-narasi.cjs <video> <tts-dir> [ffmpeg] [only-this-line]');
  process.exit(1);
}
const ffmpeg = ffmpegArg || 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe';
const {MsEdgeTTS, OUTPUT_FORMAT} = require(path.join(ttsDir, 'node_modules', 'msedge-tts'));

const SPEED = 1.5;
// Optional: NARASI_VOICE=id-ID-ArdiNeural (male) as a fallback when ElevenLabs is out of credits.
const VOICE = process.env.NARASI_VOICE || 'id-ID-GadisNeural';
const root = path.join(__dirname, '..');
const lines = JSON.parse(fs.readFileSync(path.join(__dirname, 'narasi', `${video}.json`), 'utf8'));
const rawDir = path.join(root, 'sumber', 'narasi-raw', video);
const outDir = path.join(root, 'public', 'narasi', video);
const timingDir = path.join(root, 'sumber', 'narasi-timing', video);

(async () => {
  fs.mkdirSync(rawDir, {recursive: true});
  fs.mkdirSync(outDir, {recursive: true});
  fs.mkdirSync(timingDir, {recursive: true});
  for (const [name, rawText] of Object.entries(lines)) {
    if (name.startsWith('_') || (only && name !== only)) continue;
    // eleven_v3 audio tags such as [excited] are not spoken by Edge TTS: drop them.
    const text = rawText.replace(/\[[a-z ]+\]\s*/g, '');
    const tts = new MsEdgeTTS();
    await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, {wordBoundaryEnabled: true});
    const tmp = fs.mkdtempSync(path.join(rawDir, '.tmp-'));
    const {audioFilePath, metadataFilePath} = await tts.toFile(tmp, text, {rate: '-6%'});
    // Offsets are in 100ns ticks of the normal-speed audio; divide by SPEED for the 1.5× file.
    const words = JSON.parse(fs.readFileSync(metadataFilePath, 'utf8'))
      .Metadata.filter((m) => m.Type === 'WordBoundary')
      .map((m) => ({word: m.Data.text.Text, at: Math.round((m.Data.Offset / 1e7 / SPEED) * 100) / 100}));
    fs.writeFileSync(path.join(timingDir, `${name}.json`), JSON.stringify(words) + '\n');
    const raw = path.join(rawDir, `${name}.mp3`);
    fs.renameSync(audioFilePath, raw);
    fs.rmSync(tmp, {recursive: true, force: true});
    tts.close();
    execFileSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', '-i', raw, '-filter:a', `atempo=${SPEED}`, '-b:a', '192k', path.join(outDir, `${name}.mp3`)]);
    console.log('ok', name, words.map((w) => `${w.word}@${w.at}`).join(' '));
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
