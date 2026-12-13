#!/usr/bin/env python3
"""Synchronize Pompeii Remotion scene timings to the locally generated narration WAVs.

Run from the repository root:
  python3 sync-pompeii-timing.py

The script expects 27 numbered normalized section WAV files (and ignores silence.wav) in
remotion-composer/public/audio/normalized/. It uses ffprobe to measure them,
adds the 0.7-second inter-section pauses used in the narration master, and
updates the existing startSeconds/endSeconds values in pompeii-data.ts.
"""
from pathlib import Path
import json, re, subprocess, sys

ROOT = Path(__file__).resolve().parent
AUDIO_DIR = ROOT / "remotion-composer/public/audio/normalized"
DATA_FILE = ROOT / "remotion-composer/src/pompeii-data.ts"
SCRIPT_FILE = ROOT / "projects/pompeii-documentary/artifacts/script.json"
PAUSE = 0.7

def natural_key(path):
    return [int(x) if x.isdigit() else x.lower() for x in re.split(r"(\d+)", path.stem)]

def duration(path):
    result = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        check=True, capture_output=True, text=True
    )
    return float(result.stdout.strip())

def main():
    if not AUDIO_DIR.exists():
        sys.exit(f"Missing audio folder: {AUDIO_DIR}")
    files = sorted((p for p in AUDIO_DIR.glob("*.wav") if re.match(r"^\d{2}-", p.name)), key=natural_key)
    sections = json.loads(SCRIPT_FILE.read_text(encoding="utf-8"))["sections"]
    if len(files) != len(sections):
        names = "\n".join(p.name for p in files)
        sys.exit(f"Expected {len(sections)} section WAVs, found {len(files)}. Files:\n{names}")
    if len(sections) != 27:
        sys.exit(f"Expected 27 script sections, found {len(sections)}")

    cursor = 0.0
    timings = {}
    for i, (section, wav) in enumerate(zip(sections, files)):
        length = duration(wav)
        start, end = cursor, cursor + length
        timings[section["id"]] = (start, end)
        cursor = end + (PAUSE if i < len(sections)-1 else 0.0)

    source = DATA_FILE.read_text(encoding="utf-8")
    # Scene objects in the TypeScript array end with a comma after the closing brace.
    # Match each complete object independently, then update its timing fields.
    pattern = re.compile(r'(?ms)^  \\{\\n.*?^  \\},?$')
    seen = set()
    def replace_scene(match):
        block = match.group(0)
        id_match = re.search(r'"id":\\s*"([^"]+)"', block)
        if not id_match:
            return block
        scene_id = id_match.group(1)
        if scene_id not in timings:
            return block
        start, end = timings[scene_id]
        block = re.sub(r'"startSeconds":\\s*[0-9.]+', f'"startSeconds": {start:.6f}', block, count=1)
        block = re.sub(r'"endSeconds":\\s*[0-9.]+', f'"endSeconds": {end:.6f}', block, count=1)
        seen.add(scene_id)
        return block
    updated = pattern.sub(replace_scene, source)
    if len(seen) != len(sections):
        missing = sorted(set(timings) - seen)
        sys.exit(f"Only matched {len(seen)} scene blocks; missing: {missing}. Refusing to write partial timings.")
    updated = re.sub(r'export const POMPEII_DURATION_SECONDS = [0-9.]+;',
                     f'export const POMPEII_DURATION_SECONDS = {cursor:.6f};', updated)
    DATA_FILE.write_text(updated, encoding="utf-8")
    print(f"Updated {len(sections)} scenes.")
    print(f"Video duration: {cursor:.3f} seconds ({int(cursor//60)}:{cursor%60:05.2f})")
    print(f"Measured section audio total: {sum(end-start for start,end in timings.values()):.3f} seconds")
    print(f"Inter-section pauses: {(len(sections)-1)*PAUSE:.1f} seconds")
    print(f"Updated: {DATA_FILE.relative_to(ROOT)}")

if __name__ == "__main__":
    main()
