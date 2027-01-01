#!/bin/bash
# One-time per machine: voice model and 3D library
set -e; cd "$(dirname "$0")"; mkdir -p tts
python3 -c "import kokoro_onnx,soundfile,scipy" 2>/dev/null || pip install --break-system-packages -q kokoro-onnx soundfile scipy
U=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -f tts/$f.ok ] || { curl -fsSL --retry 5 -C - -o tts/$f $U/$f && touch tts/$f.ok; }; done
[ -d node_modules/three ] || npm i --no-save three@0.160 >/dev/null 2>&1
fc-list | grep -qi montserrat || echo "WARNING: Montserrat font missing"
echo ready
