"""Turns every line in src/learn-play/lines.json (and every spoken line of levels 2 to 4) into public/audio/play/<id>.mp3.

Uses Piper (pip install piper-tts) with the public-domain "en_US-ljspeech-high" voice from
https://huggingface.co/rhasspy/piper-voices. Needs ffmpeg. Run from the project root:

    python scripts/learn-audio/generate.py path/to/en_US-ljspeech-high.onnx
"""
import json
import os
import subprocess
import sys
import tempfile
import wave

from piper import PiperVoice, SynthesisConfig

voice = PiperVoice.load(sys.argv[1])
# A little slower than normal speech, so young children can follow.
config = SynthesisConfig(length_scale=1.12)
lines = json.load(open('src/learn-play/lines.json', encoding='utf-8'))
# Levels 2 to 4 keep what is spoken in public/learn/<topic>.play.json (see build-play.js).
for name in sorted(os.listdir('public/learn')):
    if name.endswith('.play.json'):
        play = json.load(open(os.path.join('public/learn', name), encoding='utf-8'))
        for key in play['spoken']:
            lines[key] = play['speech'][key]

with tempfile.TemporaryDirectory() as tmp:
    for name, text in lines.items():
        # A line that already has its audio is left alone. Delete the mp3 to remake it.
        if os.path.exists(f'public/audio/play/{name}.mp3') and '--all' not in sys.argv:
            continue
        wav = os.path.join(tmp, name + '.wav')
        with wave.open(wav, 'wb') as out:
            voice.synthesize_wav(text, out, syn_config=config)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-ac', '1', '-b:a', '32k',
                        f'public/audio/play/{name}.mp3'], check=True)
        print(name)
