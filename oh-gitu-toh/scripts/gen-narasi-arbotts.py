"""Generates a video's narration with ArboTTS (https://github.com/ARBO-TEAM/arboTTS), offline on the CPU.

Usage (from the oh-gitu-toh folder, with the Python of the arboTTS venv, see README "Narasi ArboTTS"):
  ../tools/arboTTS/.venv/Scripts/python.exe scripts/gen-narasi-arbotts.py <video> [only-this-line] [--force]

Text:   scripts/narasi/<video>.json   ({"_config": {...}, "01-name": "text", ...})
        _config: {"engine": "arbotts", "tier": "omar", "speaker": "arbo", "speed": 1.0, "tempo": 1.2}
          tier    omar / omar-int8 (male), nina / nina-int8 (female), standard / small (speaker "arbo"),
                  nano, kokoro (any tier of arboTTS that runs locally)
          speed   model speaking rate (VITS length scale, 1 = the voice's own pace)
          tempo   ffmpeg atempo speed-up afterwards (pitch kept, 1 = none)
          noise_scale / noise_w   optional VITS variation (defaults of the tier)
        eleven_v3 tags such as [excited] are dropped: ArboTTS has no emotion tags.
Output: sumber/narasi-raw/<video>/<name>.flac + <name>.json (raw audio and word timings, reused unless --force or
        the text/voice settings changed, so changing `tempo` re-synthesises nothing),
        public/narasi/<video>/<name>.mp3 (after tempo) and
        sumber/narasi-timing/<video>/<name>.json (start of every spoken word in the final file, in seconds).

Word timings: ArboTTS returns no alignment, so they are estimated. Every sentence (and every clause of a long one)
is synthesised on its own, so its start is exact; inside it, silent gaps are matched to the commas, and the time
between anchors is shared out by each word's phoneme count. Expect about +-0.1 s inside a clause.
"""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
import types
from pathlib import Path

import numpy as np
import soundfile as sf

# The arboTTS clone and its downloaded models live in <repo>/tools/ (git-ignored, see README "ArboTTS").
TOOLS = Path(__file__).resolve().parents[2] / "tools"
sys.path.insert(0, str(TOOLS / "arboTTS"))
os.environ.setdefault("ARBOTTS_CACHE_DIR", str(TOOLS / "arbotts-models"))
os.environ.setdefault("HF_HOME", str(TOOLS / "arbotts-models" / "kokoro"))  # the kokoro tier's download folder

# arbotts/__init__.py imports its voice-cloning module, which needs PyTorch; plain TTS does not, so stand in for it.
_clone_stub = types.ModuleType("arbotts.clone")
_clone_stub.AutoClone = _clone_stub.StudioClone = _clone_stub.rewrite_indonesian_phonetics = None
sys.modules.setdefault("arbotts.clone", _clone_stub)

# Importing arbotts writes config/phonemes.json into the working folder: let it write into its own clone instead.
_cwd = os.getcwd()
os.chdir(TOOLS / "arboTTS")
from arbotts import ArboTTS  # noqa: E402
from arbotts.frontend import phonemizer  # noqa: E402
from arbotts.frontend.normalizer import normalize_id_text  # noqa: E402

os.chdir(_cwd)

ROOT = Path(__file__).resolve().parent.parent
FFMPEG = ROOT / "node_modules" / "@remotion" / "compositor-win32-x64-msvc" / "ffmpeg.exe"
VITS_TIERS = ("standard", "small", "omar", "omar-int8", "nina", "nina-int8")
NATIVE_TIERS = ("omar", "omar-int8", "nina", "nina-int8")
CLAUSE_PAUSE = 0.14
SENTENCE_PAUSE = 0.30
MAX_WORDS = 18
COMMA_WEIGHT = 8.0  # a comma's pause counted as this many phoneme ids (about 4 phonemes) when no silent gap is found for it


def clean_word(w: str) -> str:
    return re.sub(r"^[^\w]+|[^\w]+$", "", w, flags=re.UNICODE)


def split_chunks(text: str) -> list[tuple[str, float]]:
    """(chunk, pause after) pairs: sentences, with sentences longer than MAX_WORDS split at their commas."""
    chunks: list[tuple[str, float]] = []
    for sentence in [s.strip() for s in re.split(r"(?<=[.!?])\s+|\n+", text.strip()) if s.strip()]:
        if len(sentence.split()) <= MAX_WORDS:
            chunks.append((sentence, SENTENCE_PAUSE))
            continue
        clauses = [c.strip() for c in re.split(r"(?<=[,;:])\s+", sentence) if c.strip()]
        for i, clause in enumerate(clauses):
            last = i == len(clauses) - 1
            words = clause.split()
            parts = [words[j : j + MAX_WORDS] for j in range(0, len(words), MAX_WORDS)]
            for k, part in enumerate(parts):
                end = last and k == len(parts) - 1
                chunks.append((" ".join(part), SENTENCE_PAUSE if end else CLAUSE_PAUSE))
    return chunks


def active_bounds(audio: np.ndarray, sr: int, threshold_db: float = -45.0) -> tuple[int, int]:
    thresh = 10 ** (threshold_db / 20) * max(float(np.abs(audio).max()), 1e-6)
    idx = np.flatnonzero(np.abs(audio) >= thresh)
    return (int(idx[0]), int(idx[-1]) + 1) if idx.size else (0, len(audio))


def trim(audio: np.ndarray, sr: int, margin_ms: float = 45.0) -> np.ndarray:
    a, b = active_bounds(audio, sr, -55.0)
    m = int(sr * margin_ms / 1000)
    out = audio[max(0, a - m) : min(len(audio), b + m)].astype(np.float32, copy=True)
    n = min(int(sr * 0.008), len(out) // 2)
    if n > 0:
        ramp = 0.5 * (1 - np.cos(np.pi * np.arange(1, n + 1, dtype=np.float32) / n))
        out[:n] *= ramp
        out[-n:] *= ramp[::-1]
    return out


def silent_gaps(audio: np.ndarray, sr: int, lo: int, hi: int, min_ms: float = 70.0) -> list[tuple[int, int]]:
    """Runs of quiet 10 ms frames between lo and hi (samples), longest first."""
    hop = int(sr * 0.01)
    peak = max(float(np.abs(audio).max()), 1e-6)
    frames = [(s, float(np.sqrt(np.mean(audio[s : s + hop] ** 2)))) for s in range(lo, hi - hop, hop)]
    quiet = [rms < peak * 10 ** (-38 / 20) for _, rms in frames]
    gaps, start = [], None
    for (s, _), q in zip(frames + [(hi, 0.0)], quiet + [False]):
        if q and start is None:
            start = s
        elif not q and start is not None:
            if s - start >= sr * min_ms / 1000:
                gaps.append((start, s))
            start = None
    return sorted(gaps, key=lambda g: g[0] - g[1])


class Narrator:
    def __init__(self, cfg: dict):
        self.cfg = cfg
        self.tier = cfg.get("tier", "omar")
        self.speaker = cfg.get("speaker", "arbo")
        self.tts = ArboTTS(tier=self.tier)
        self.sr = self.tts.sampling_rate
        native = self.tier in NATIVE_TIERS
        self.scales = np.asarray(
            [
                cfg.get("noise_scale", (0.45 if "nina" in self.tier else 0.50) if native else 0.667),
                1.0 / max(float(cfg.get("speed", 1.0)), 0.1),
                cfg.get("noise_w", (0.65 if "nina" in self.tier else 0.70) if native else 0.80),
            ],
            dtype=np.float32,
        )
        # Fixed tokens around every sequence (BOS, stress, padding, EOS): what "a" has besides its own phoneme.
        self._base = len(self._ids("a")) - 2 if self.tier in VITS_TIERS else 0

    def _ids(self, text: str) -> np.ndarray:
        return phonemizer.text_to_phoneme_ids(text, self.tts.table, lang="id")

    def weight(self, word: str) -> float:
        if self.tier in VITS_TIERS:
            return max(len(self._ids(word)) - self._base, 1)
        return max(len(clean_word(word)), 1)

    def synth_chunk(self, text: str) -> np.ndarray:
        # Local VITS model directly. The standard tier's other speakers (bimo, arba, ...) are Edge TTS + DSP inside
        # arboTTS, so those go through its own synthesize().
        if self.tier in VITS_TIERS and (self.tier in NATIVE_TIERS or self.speaker == "arbo"):
            inputs = {
                "input": np.asarray([self._ids(text)], dtype=np.int64),
                "input_lengths": np.asarray([len(self._ids(text))], dtype=np.int64),
                "scales": self.scales,
            }
            if self.tts.has_sid:
                spk = self.tts.profiles.get("speakers", {}).get(self.speaker, {})
                inputs["sid"] = np.asarray([spk.get("id", 0)], dtype=np.int64)
            audio = np.asarray(self.tts.session.run(["output"], inputs)[0], dtype=np.float32).squeeze()
        else:
            audio, _ = self.tts.synthesize(text, lang="id", speaker=self.speaker, speed=float(self.cfg.get("speed", 1.0)))
        return trim(np.asarray(audio, dtype=np.float32), self.sr)

    def time_words(self, chunk: str, audio: np.ndarray) -> list[tuple[str, float]]:
        """Estimated start (s, inside the chunk) of every spoken word of the chunk."""
        tokens = chunk.split()
        a, b = active_bounds(audio, self.sr)
        comma_after = [i for i, t in enumerate(tokens[:-1]) if re.search(r"[,;:]$", t)]
        gaps = silent_gaps(audio, self.sr, a, b)
        # Each group of words between commas gets its own [start, end] when every comma has a silent gap.
        groups: list[tuple[list[int], int, int]] = []
        if comma_after and len(gaps) >= len(comma_after):
            cuts = sorted(gaps[: len(comma_after)])
            bounds = [a] + [x for g in cuts for x in g] + [b]
            edges = [-1] + comma_after + [len(tokens) - 1]
            for k in range(len(edges) - 1):
                groups.append((list(range(edges[k] + 1, edges[k + 1] + 1)), bounds[2 * k], bounds[2 * k + 1]))
        else:
            groups.append((list(range(len(tokens))), a, b))
        out: list[tuple[str, float]] = []
        for idx, lo, hi in groups:
            weights = []
            for i in idx:
                w = self.weight(tokens[i])
                if i in comma_after and len(groups) == 1:
                    w += COMMA_WEIGHT
                weights.append(w)
            total, acc = sum(weights), 0.0
            for i, w in zip(idx, weights):
                word = clean_word(tokens[i])
                if word:
                    out.append((word, (lo + (hi - lo) * acc / total) / self.sr))
                acc += w
        return out

    def line(self, text: str) -> tuple[np.ndarray, list[dict]]:
        spoken = re.sub(r"\[[a-z ]+\]\s*", "", text).strip()
        spoken = normalize_id_text(spoken)
        pieces: list[np.ndarray] = []
        words: list[dict] = []
        t = 0
        chunks = split_chunks(spoken)
        for n, (chunk, pause) in enumerate(chunks):
            audio = self.synth_chunk(chunk)
            for word, at in self.time_words(chunk, audio):
                words.append({"word": word, "at": round(t / self.sr + at, 3)})
            pieces.append(audio)
            t += len(audio)
            if n < len(chunks) - 1:
                gap = np.zeros(int(self.sr * pause), dtype=np.float32)
                pieces.append(gap)
                t += len(gap)
        audio = np.concatenate(pieces)
        audio -= float(np.mean(audio))
        peak = float(np.abs(audio).max())
        if peak > 1e-6:
            audio = audio / peak * 0.85
        return audio, words


def main() -> None:
    args = sys.argv[1:]
    force = "--force" in args
    rest = [a for a in args if not a.startswith("--")]
    if not rest:
        sys.exit("Usage: python scripts/gen-narasi-arbotts.py <video> [only-this-line] [--force]")
    video, only = rest[0], (rest[1] if len(rest) > 1 else None)
    data = json.loads((ROOT / "scripts" / "narasi" / f"{video}.json").read_text(encoding="utf-8"))
    cfg = data.get("_config", {})
    if cfg.get("engine") != "arbotts":
        sys.exit(f'scripts/narasi/{video}.json: _config.engine is "{cfg.get("engine")}", expected "arbotts"')
    tempo = float(cfg.get("tempo", 1.0))
    voice_key = {k: cfg.get(k) for k in ("tier", "speaker", "speed", "noise_scale", "noise_w")}
    raw_dir = ROOT / "sumber" / "narasi-raw" / video
    out_dir = ROOT / "public" / "narasi" / video
    timing_dir = ROOT / "sumber" / "narasi-timing" / video
    for d in (raw_dir, out_dir, timing_dir):
        d.mkdir(parents=True, exist_ok=True)

    narrator: Narrator | None = None
    for name, text in data.items():
        if name.startswith("_") or (only and name != only):
            continue
        raw_wav, raw_json = raw_dir / f"{name}.flac", raw_dir / f"{name}.json"
        cached = json.loads(raw_json.read_text(encoding="utf-8")) if raw_json.exists() else None
        if not force and raw_wav.exists() and cached and cached["text"] == text and cached["voice"] == voice_key:
            words = cached["words"]
        else:
            narrator = narrator or Narrator(cfg)
            audio, words = narrator.line(text)
            sf.write(str(raw_wav), audio, narrator.sr, subtype="PCM_16")
            raw_json.write_text(json.dumps({"text": text, "voice": voice_key, "words": words}), encoding="utf-8")
        out = out_dir / f"{name}.mp3"
        subprocess.run(
            [str(FFMPEG), "-y", "-v", "error", "-i", str(raw_wav), "-filter:a", f"atempo={tempo}",
             "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "128k", str(out)],
            check=True,
        )
        final = [{"word": w["word"], "at": round(w["at"] / tempo, 2)} for w in words]
        (timing_dir / f"{name}.json").write_text(json.dumps(final, separators=(",", ":")), encoding="utf-8")
        dur = sf.info(str(raw_wav)).duration / tempo
        print(f"{name}: {len(final)} words, audio {dur:.2f}s")


if __name__ == "__main__":
    main()
