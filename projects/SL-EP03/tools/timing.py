"""Build the Studio timeline from measured Supertonic-3 audio."""
import json
import math
import re
from pathlib import Path

import soundfile as sf

root = Path(__file__).resolve().parents[1]
package = json.loads((root / "content-package.json").read_text(encoding="utf-8"))
source = root / "episodes/sl-ep03/content-package/voiceover/supertonic-3"
fps = package["config"]["fps"]
timeline = []
for index, shot in enumerate(package["scenes"], 1):
    basename = f"S{index:02}"
    samples, rate = sf.read(source / f"{basename}.wav", dtype="int16")
    assert rate == 44100 and samples.ndim == 1 and samples.any()
    name = f"{basename}.flac"
    output = root / "public/audio" / name
    sf.write(output, samples, rate, subtype="PCM_16")
    verified, verified_rate = sf.read(output, dtype="int16")
    assert rate == verified_rate and (samples == verified).all()
    speech = math.ceil(len(samples) * fps / rate)
    parts = re.findall(r"[^.!?]+[.!?]?", shot["narration"])
    parts = [part.strip() for part in parts if part.strip()]
    weight = sum(map(len, parts))
    offset = 0
    captions = []
    for part in parts:
        start = round(speech * offset / weight)
        offset += len(part)
        captions.append(dict(start=start, end=round(speech * offset / weight), text=part))
    hold = shot.get("pause", 0) * fps
    timeline.append({
        "file": name, "speech": speech, "frames": speech + hold + (0 if hold else 8),
        "captions": captions,
    })

(root / "src/timeline.json").write_text(
    json.dumps(timeline, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
)
print(f"{len(timeline)} shots, {sum(shot['frames'] for shot in timeline)} frames")
