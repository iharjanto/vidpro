import json, math, re, shutil, wave
from pathlib import Path

root = Path(__file__).resolve().parents[1]
wav_dir = root / 'episodes/sl-ep01/content-package/voiceover/supertonic-3'
cues = json.loads((root/'src/cues.json').read_text(encoding='utf-8-sig'))
metadata = json.loads((wav_dir/'metadata.json').read_text(encoding='utf-8-sig'))
assert len(cues) == len(metadata['scenes']) == 23
audio = root/'public/audio'
audio.mkdir(exist_ok=True)
for index, (cue, scene) in enumerate(zip(cues, metadata['scenes']), 1):
    source = wav_dir/scene['file']
    shutil.copyfile(source, audio/source.name)
    with wave.open(str(source)) as stream:
        duration = stream.getnframes()/stream.getframerate()
        assert abs(scene['duration_seconds']-duration)<0.001
    num_frames = math.ceil(duration*30)
    parts = re.findall(r'[^.!?]+[.!?]?', scene['parts'][0]['text'])
    parts = [part.strip() for part in parts]
    total = sum(map(len,parts))
    offset = 0
    captions = []
    for part in parts:
        start = round(num_frames*offset/total)
        offset += len(part)
        end = round(num_frames*offset/total)
        captions.append(dict(start=start,end=end,text=part))
    cue.update(file=source.name,frames=num_frames+(180 if index==21 else 0),captions=captions)
(root/'src/timeline.json').write_text(json.dumps(cues,ensure_ascii=False,indent=2),encoding='utf-8')
print(sum(cue['frames'] for cue in cues), 'frames at 30 fps')
