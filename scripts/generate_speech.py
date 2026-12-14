"""Records every sentence in texts.json with the Kokoro-82M voices (Apache-2.0).

English sentences use the main voice. French sentences carry "lang": "f" and Kokoro's French
voice (ff_siwis), whose pronunciation comes from espeak-ng. Blu's lines carry their own "voice", "speed" and "pitch"
(semitones up; raising the pitch also shortens the clip, which is why Blu is recorded slower).

Usage: python scripts/generate_speech.py .speech/texts.json public/speech

Files already in the output folder are kept, so a cached run only records new sentences.
Files for sentences that are no longer in the course are deleted.
"""
import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro import KPipeline

VOICE = "af_heart"  # natural American English voice
SAMPLE_RATE = 24000


def raise_pitch(audio: np.ndarray, semitones: float) -> np.ndarray:
    """Plays the clip faster by 2^(semitones/12): higher pitch and brighter tone, like a cartoon.

    Band-limited resampling in the frequency domain, so it adds no aliasing.
    """
    if not semitones:
        return audio
    factor = 2 ** (semitones / 12)
    n = len(audio)
    m = max(1, int(round(n / factor)))
    spectrum = np.fft.rfft(audio)
    out = np.fft.irfft(spectrum[: m // 2 + 1], m) * (m / n)
    return out.astype(np.float32)


def main() -> None:
    texts_path, out_dir = Path(sys.argv[1]), Path(sys.argv[2])
    out_dir.mkdir(parents=True, exist_ok=True)
    items = json.loads(texts_path.read_text(encoding="utf-8"))
    wanted = {f"{it['key']}.ogg" for it in items}

    for stale in out_dir.glob("*.ogg"):
        if stale.name not in wanted:
            stale.unlink()

    todo = [it for it in items if not (out_dir / f"{it['key']}.ogg").exists()]
    print(f"{len(items)} sentences, {len(todo)} to record", flush=True)
    if not todo:
        return

    pipelines: dict[str, KPipeline] = {}
    for n, it in enumerate(todo, 1):
        lang = it.get("lang", "a")
        if lang not in pipelines:
            pipelines[lang] = KPipeline(lang_code=lang, repo_id="hexgrad/Kokoro-82M")
        pipeline = pipelines[lang]
        chunks = []
        for _, _, audio in pipeline(it["text"], voice=it.get("voice", VOICE), speed=it.get("speed", 1.0)):
            if audio is None:
                continue
            if hasattr(audio, "detach"):
                audio = audio.detach().cpu().numpy()
            chunks.append(np.asarray(audio, dtype=np.float32).reshape(-1))
        if not chunks:
            print(f"  no audio for: {it['text']!r}", flush=True)
            continue
        audio = raise_pitch(np.concatenate(chunks), float(it.get("pitch", 0)))
        peak = float(np.max(np.abs(audio))) if audio.size else 0.0
        if peak > 0.99:
            audio = audio * (0.99 / peak)
        pad = np.zeros(int(0.08 * SAMPLE_RATE), dtype=np.float32)  # short silence at both ends
        audio = np.concatenate([pad, audio, pad])
        sf.write(out_dir / f"{it['key']}.ogg", audio, SAMPLE_RATE, format="OGG", subtype="OPUS")
        if n % 100 == 0 or n == len(todo):
            print(f"  {n}/{len(todo)}", flush=True)

    missing = [it["text"] for it in items if not (out_dir / f"{it['key']}.ogg").exists()]
    if missing:
        print(f"{len(missing)} sentences have no audio, e.g. {missing[:5]}")
        sys.exit(1)


if __name__ == "__main__":
    main()
