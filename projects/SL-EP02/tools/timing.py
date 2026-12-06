import json
import math
import re
import wave
from pathlib import Path
import soundfile as sf

root = Path(__file__).resolve().parents[1]
source = root / "episodes/sl-ep02/content-package/voiceover/supertonic-3"
package = json.loads((root / "content-package.json").read_text(encoding="utf-8"))
fps = package["config"]["fps"]
pauses = {20: 6, 27: 8}
timeline = []
for index, scene in enumerate(package["scenes"], 1):
    wav = source / f"S{index:02}.wav"
    name = f"S{index:02}.flac"
    output = root / "public/audio" / name
    with wave.open(str(wav), "rb") as audio:
        duration = audio.getnframes() / audio.getframerate()
        assert duration > 0 and audio.getnchannels() == 1
    samples, rate = sf.read(wav, dtype="int16")
    sf.write(output, samples, rate, subtype="PCM_16")
    verified, verified_rate = sf.read(output, dtype="int16")
    assert rate == verified_rate and (samples == verified).all()
    speech = math.ceil(duration * fps)
    parts = [part.strip() for part in re.findall(r"[^.!?]+[.!?]?", scene["narration"]) if part.strip()]
    weight = sum(map(len, parts))
    offset = 0
    captions = []
    for part in parts:
        start = round(speech * offset / weight)
        offset += len(part)
        captions.append({"start": start, "end": round(speech * offset / weight), "text": part})
    tail = pauses[index] * fps if index in pauses else max(0, math.ceil(scene["estimated_duration_seconds"] * fps) - speech)
    timeline.append({"id": scene["id"], "point": scene["on_screen_text"], "file": name,
                     "speech": speech, "frames": speech + tail, "quiz": index in pauses, "captions": captions})

(root / "src/timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"{len(timeline)} shots, {sum(shot['frames'] for shot in timeline)} frames")
