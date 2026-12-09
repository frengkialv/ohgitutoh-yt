#!/usr/bin/env bash
# Installs ArboTTS (https://github.com/ARBO-TEAM/arboTTS) for scripts/gen-narasi-arbotts.py, all inside <repo>/tools/
# (git-ignored): the arboTTS clone, its Python 3.12 venv and the downloaded models. Needs `uv`
# (winget install astral-sh.uv). Run from anywhere in Git Bash: bash oh-gitu-toh/scripts/setup-arbotts.sh
set -euo pipefail

COMMIT=bd040aff9e76b358766254bd0ddff4b77bf02ead   # the arboTTS version the generator was written and tested against
TOOLS="$(cd "$(dirname "$0")/../.." && (pwd -W 2>/dev/null || pwd))/tools"   # pwd -W: the C:/... form Python reads
UV="$(command -v uv || ls /c/Users/*/AppData/Local/Microsoft/WinGet/Packages/astral-sh.uv*/uv.exe 2>/dev/null | head -1)"
[ -n "$UV" ] || { echo "uv not found: winget install astral-sh.uv"; exit 1; }

mkdir -p "$TOOLS"
cd "$TOOLS"
[ -d arboTTS ] || git clone https://github.com/ARBO-TEAM/arboTTS.git
git -C arboTTS fetch -q origin "$COMMIT" 2>/dev/null || true
git -C arboTTS checkout -q "$COMMIT"

# Only the runtime dependencies: `pip install -e .` stalls on Windows, and the voice-cloning extras need PyTorch,
# which the generator does not use (it stubs arbotts.clone).
[ -x arboTTS/.venv/Scripts/python.exe ] || "$UV" venv --python 3.12 arboTTS/.venv
"$UV" pip install --python arboTTS/.venv/Scripts/python.exe \
  "numpy>=1.24.0" "soundfile>=0.12.0" "onnxruntime>=1.17.0" "phonemizer>=3.2.1" "espeakng-loader>=0.1.0" \
  "scipy>=1.10.0" "librosa>=0.10.0" "edge-tts>=6.1.0" "huggingface-hub>=0.20.0"

# Models of the local VITS tiers (omar, nina, standard); nano is bundled, kokoro downloads on first use.
mkdir -p arbotts-models
cd arboTTS
ARBOTTS_CACHE_DIR="$TOOLS/arbotts-models" .venv/Scripts/python.exe -c "
import sys, types
m = types.ModuleType('arbotts.clone'); m.AutoClone = m.StudioClone = m.rewrite_indonesian_phonetics = None
sys.modules['arbotts.clone'] = m
from arbotts.downloader import download_model
for tier in ['omar', 'omar-int8', 'nina', 'nina-int8', 'standard']:
    download_model('$TOOLS/arbotts-models', tier=tier)
"
echo "ArboTTS ready: $TOOLS"
