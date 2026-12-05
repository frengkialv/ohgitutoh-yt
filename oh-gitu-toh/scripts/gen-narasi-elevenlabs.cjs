// Generates a video's narration with ElevenLabs (text-to-speech with timestamps).
//
// Usage (from the oh-gitu-toh folder):
//   node scripts/gen-narasi-elevenlabs.cjs <video> [only-this-line] [--force]
// Text:   scripts/narasi/<video>.json   ({"_config": {...}, "01-name": "text", ...})
//         _config: voice_id, model_id (e.g. eleven_v3), language_code (e.g. "id"), tempo (playback speed-up, 1 = none)
//         eleven_v3 understands emotion tags such as [excited] or [curious]; they are not spoken and are left out of
//         the word timings.
// Key:    ELEVENLABS_API_KEY in the project's .env (never printed).
// Output: sumber/narasi-raw/<video>/<name>.mp3 + <name>.json (raw audio and alignment, reused unless --force, so
//         changing `tempo` costs no credits), public/narasi/<video>/<name>.mp3 (after tempo) and
//         sumber/narasi-timing/<video>/<name>.json (start of every spoken word in the final file, in seconds).
const path = require('path');
const fs = require('fs');
const {execFileSync} = require('child_process');

const args = process.argv.slice(2);
const force = args.includes('--force');
const [video, only] = args.filter((a) => !a.startsWith('--'));
if (!video) {
  console.error('Usage: node scripts/gen-narasi-elevenlabs.cjs <video> [only-this-line] [--force]');
  process.exit(1);
}
const root = path.join(__dirname, '..');
const ffmpeg = path.join(root, 'node_modules', '@remotion', 'compositor-win32-x64-msvc', 'ffmpeg.exe');
const env = fs.readFileSync(path.join(root, '.env'), 'utf8');
const key = (env.match(/^ELEVENLABS_API_KEY=\s*"?([^"\r\n]+)/m) || [])[1]?.trim();
if (!key) throw new Error('ELEVENLABS_API_KEY missing in .env');

const all = JSON.parse(fs.readFileSync(path.join(__dirname, 'narasi', `${video}.json`), 'utf8'));
const cfg = all._config;
const lines = Object.entries(all).filter(([k]) => !k.startsWith('_'));
const tempo = cfg.tempo || 1;
const rawDir = path.join(root, 'sumber', 'narasi-raw', video);
const outDir = path.join(root, 'public', 'narasi', video);
const timingDir = path.join(root, 'sumber', 'narasi-timing', video);
for (const d of [rawDir, outDir, timingDir]) fs.mkdirSync(d, {recursive: true});

const synth = async (text) => {
  const body = {text, model_id: cfg.model_id};
  if (cfg.language_code) body.language_code = cfg.language_code;
  if (cfg.voice_settings) body.voice_settings = cfg.voice_settings;
  if (cfg.seed !== undefined) body.seed = cfg.seed;
  for (let attempt = 1; ; attempt++) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${cfg.voice_id}/with-timestamps?output_format=mp3_44100_128`, {
      method: 'POST',
      headers: {'xi-api-key': key, 'Content-Type': 'application/json'},
      body: JSON.stringify(body),
    });
    if (r.ok) return r.json();
    const msg = (await r.text()).slice(0, 300);
    if (attempt >= 4 || r.status < 500) throw new Error(`ElevenLabs ${r.status}: ${msg}`);
    await new Promise((res) => setTimeout(res, 1500 * attempt));
  }
};

// Spoken words with their start time, skipping [tags] and whitespace.
const wordsFrom = ({characters, character_start_times_seconds: starts}) => {
  const words = [];
  let inTag = false;
  let cur = null;
  characters.forEach((ch, i) => {
    if (ch === '[') inTag = true;
    if (inTag || /\s/.test(ch)) {
      if (cur) words.push(cur);
      cur = null;
      if (ch === ']') inTag = false;
      return;
    }
    if (!cur) cur = {word: '', at: starts[i]};
    cur.word += ch;
  });
  if (cur) words.push(cur);
  return words
    .map((w) => ({word: w.word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''), at: w.at}))
    .filter((w) => w.word);
};

(async () => {
  for (const [name, text] of lines) {
    if (only && name !== only) continue;
    const rawMp3 = path.join(rawDir, `${name}.mp3`);
    const rawJson = path.join(rawDir, `${name}.json`);
    let data;
    if (!force && fs.existsSync(rawMp3) && fs.existsSync(rawJson) && JSON.parse(fs.readFileSync(rawJson, 'utf8')).text === text) {
      data = JSON.parse(fs.readFileSync(rawJson, 'utf8'));
    } else {
      const res = await synth(text);
      fs.writeFileSync(rawMp3, Buffer.from(res.audio_base64, 'base64'));
      data = {text, voice_id: cfg.voice_id, model_id: cfg.model_id, alignment: res.alignment};
      fs.writeFileSync(rawJson, JSON.stringify(data));
    }
    const out = path.join(outDir, `${name}.mp3`);
    execFileSync(ffmpeg, ['-y', '-v', 'error', '-i', rawMp3, '-filter:a', `atempo=${tempo}`, '-c:a', 'libmp3lame', '-b:a', '128k', out]);
    const words = wordsFrom(data.alignment).map((w) => ({word: w.word, at: Math.round((w.at / tempo) * 100) / 100}));
    fs.writeFileSync(path.join(timingDir, `${name}.json`), JSON.stringify(words));
    const end = data.alignment.character_end_times_seconds.slice(-1)[0] / tempo;
    console.log(`${name}: ${words.length} words, speech ends ${end.toFixed(2)}s`);
  }
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
