"""Writes the IPA of every French vocabulary entry into src/content/fr/pron.json, with espeak-ng.

The app turns the IPA into a respelling for Spanish speakers (src/lib/frenchPron.ts), or shows
it as it is when the learner prefers IPA.

Usage:
  npx tsx scripts/export-french-words.ts .speech/fr-words.json
  python scripts/build_french_pron.py .speech/fr-words.json src/content/fr/pron.json

Needs: pip install phonemizer-fork espeakng-loader
"""
import json
import os
import re
import sys
from pathlib import Path

import espeakng_loader
from phonemizer.backend import EspeakBackend
from phonemizer.backend.espeak.wrapper import EspeakWrapper

EspeakWrapper.set_library(espeakng_loader.get_library_path())
os.environ["ESPEAK_DATA_PATH"] = espeakng_loader.get_data_path()


def clean(text: str) -> str:
    """What is actually said: no notes in brackets, "a / b" read as two words."""
    text = re.sub(r"\([^)]*\)", " ", text)
    text = text.replace("…", " ").replace("...", " ")
    text = re.sub(r"\s*/\s*", ", ", text)
    return re.sub(r"\s+", " ", text).strip()


def main() -> None:
    words = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    out = Path(sys.argv[2])
    backend = EspeakBackend("fr-fr", preserve_punctuation=True, with_stress=False, language_switch="remove-flags")
    ipa = backend.phonemize([clean(w) for w in words], strip=True)
    table = {w: re.sub(r"\s+", " ", p).strip() for w, p in zip(words, ipa)}
    out.write_text(json.dumps(table, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")
    print(f"{len(table)} pronunciations → {out}")


if __name__ == "__main__":
    main()
