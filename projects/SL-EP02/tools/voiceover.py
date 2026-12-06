"""Generate local Supertonic-3 voiceover from content-package Markdown."""
from __future__ import annotations
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import sys
import tempfile
import wave

ROOT = Path(__file__).resolve().parent.parent
HEADING = re.compile(r'^## (S\d+)[ \t]*$', re.M)
DIRECTIVE = re.compile(r'^\[(emotion|speed|voice|sfx):\s*([^\]]+)\]\s*$', re.I)
EMOTIONS = {'neutral', 'sedih', 'seru', 'excited', 'tenang', 'marah', 'takut'}
TAGS = {'laugh', 'breath', 'sigh'}

def parse_narration(text):
    matches = list(HEADING.finditer(text))
    if not matches:
        raise ValueError('Tidak ada heading scene. Gunakan ## S01, ## S02, dan seterusnya.')
    scenes = []
    for index, match in enumerate(matches):
        scene_id = match.group(1)
        if any(s['id'] == scene_id for s in scenes):
            raise ValueError(f'ID scene duplikat: {scene_id}')
        body = text[match.end():matches[index + 1].start() if index + 1 < len(matches) else len(text)]
        settings = {'emotion': 'neutral', 'voice': None, 'speed': None}
        parts, lines = [], []
        def flush():
            if lines:
                value = ' '.join(lines).strip()
                if value:
                    if '[' in value or ']' in value:
                        raise ValueError(f'{scene_id}: placeholder atau directive tidak dikenal: {value}')
                    unknown = set(re.findall(r'<([^<>]+)>', value)) - TAGS
                    if unknown:
                        raise ValueError(f'{scene_id}: tag belum didukung: {", ".join(sorted(unknown))}. Gunakan file SFX untuk tangis/batuk.')
                    parts.append({'kind': 'speech', 'text': value, **settings})
                lines.clear()
        for raw in body.splitlines():
            line = raw.strip()
            if not line:
                flush()
                continue
            directive = DIRECTIVE.fullmatch(line)
            if directive:
                flush()
                kind, value = directive.group(1).lower(), directive.group(2).strip()
                if kind == 'sfx':
                    if Path(value).is_absolute() or '..' in Path(value).parts or not value.lower().endswith('.wav'):
                        raise ValueError(f'{scene_id}: SFX harus path WAV relatif di assets/sfx tanpa ..')
                    parts.append({'kind': 'sfx', 'path': value})
                elif kind == 'emotion':
                    value = value.lower()
                    if value not in EMOTIONS: raise ValueError(f'{scene_id}: emosi tidak dikenal: {value}')
                    settings[kind] = value
                elif kind == 'voice':
                    value = value.upper()
                    if not re.fullmatch(r'[MF][1-5]', value): raise ValueError(f'{scene_id}: suara harus M1-M5 atau F1-F5')
                    settings[kind] = value
                else:
                    try: speed = float(value)
                    except ValueError: raise ValueError(f'{scene_id}: speed harus angka') from None
                    if not 0.5 <= speed <= 2: raise ValueError(f'{scene_id}: speed harus antara 0.5 dan 2.0')
                    settings[kind] = speed
            else:
                if line.startswith('#'): raise ValueError(f'{scene_id}: heading tidak dikenali: {line}')
                lines.append(line)
        flush()
        if not any(p['kind'] == 'speech' for p in parts): raise ValueError(f'{scene_id}: tidak ada narasi.')
        scenes.append({'id': scene_id, 'parts': parts})
    return scenes

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('episode', help='ID episode, contoh ep003')
    ap.add_argument('--model-dir', type=Path, default=Path.home() / '.cache' / 'supertonic3')
    ap.add_argument('--voice', choices=[f'{sex}{n}' for sex in 'MF' for n in range(1, 6)])
    ap.add_argument('--speed', type=float)
    ap.add_argument('--steps', type=int, default=8)
    ap.add_argument('--check', action='store_true', help='Validasi naskah dan aset tanpa memuat model atau membuat audio')
    args = ap.parse_args()
    if not re.fullmatch(r'[a-z][a-z0-9-]*', args.episode): ap.error('ID episode tidak valid')
    package = ROOT / 'episodes' / args.episode / 'content-package'
    if (package / 'config.json').exists():
        from workflow_config import load_config
        config = load_config(package)
        if args.voice is None: args.voice = config['narration']['voice']
        if args.speed is None: args.speed = config['narration']['speed']
    if args.voice is None: args.voice = 'M1'
    if args.speed is None: args.speed = 0.96
    if not 0.5 <= args.speed <= 2 or not 1 <= args.steps <= 100: ap.error('speed harus 0.5–2.0 dan steps 1–100')
    source = package / '05-NARASI.md'
    scenes = parse_narration(source.read_text(encoding='utf-8'))
    sfx_root = (package / 'assets' / 'sfx').resolve()
    for scene in scenes:
        for part in scene['parts']:
            if part['kind'] == 'sfx':
                path = (sfx_root / part['path']).resolve()
                if sfx_root not in path.parents or not path.is_file(): raise ValueError(f'SFX tidak ditemukan di assets/sfx: {part["path"]}')
    print(f'Naskah valid: {len(scenes)} scene. Label emosi adalah arahan produksi; tidak mengubah model secara otomatis.')
    if args.check: return
    model = args.model_dir.expanduser().resolve()
    if not (model / 'onnx').is_dir() or not (model / 'voice_styles').is_dir(): raise ValueError(f'Model tidak ditemukan atau tidak lengkap: {model}')
    out = package / 'voiceover' / 'supertonic-3'
    if out.exists(): raise FileExistsError(f'Output sudah ada: {out}. Pindahkan/arsipkan sebelum membuat ulang.')
    try:
        import numpy as np
        import soundfile as sf
        import supertonic
        from supertonic import TTS
    except ImportError as exc:
        raise RuntimeError('Dependensi belum tersedia. Ikuti README-VOICEOVER.md untuk membuat environment Python.') from exc
    tts = TTS(model='supertonic-3', model_dir=model, auto_download=False, intra_op_num_threads=3, inter_op_num_threads=1)
    records = []
    out.parent.mkdir(parents=True, exist_ok=True)
    # A private staging directory prevents partially generated files from looking complete.
    with tempfile.TemporaryDirectory(prefix='.voiceover-', dir=out.parent) as temp:
        temp_path = Path(temp)
        for scene in scenes:
            chunks, part_records, cursor = [], [], 0
            for part in scene['parts']:
                if part['kind'] == 'speech':
                    voice = part['voice'] or args.voice
                    speed = part['speed'] if part['speed'] is not None else args.speed
                    seed = int(hashlib.sha256(json.dumps([voice, speed, args.steps, part['text']], ensure_ascii=False).encode()).hexdigest()[:8], 16)
                    np.random.seed(seed)
                    wav, duration = tts.synthesize(part['text'], lang='id', voice_style=tts.get_voice_style(voice_name=voice), total_steps=args.steps, speed=speed)
                    arr = np.asarray(wav).reshape(-1)
                    # The SDK concatenates chunks with internal padding: preserve all samples for multi-chunk text.
                    if not np.isfinite(arr).all() or not np.any(np.abs(arr) > 1e-5): raise ValueError(f'{scene["id"]}: audio kosong/tidak valid')
                    detail = {**part, 'voice': voice, 'speed': speed, 'seed': seed, 'model_estimate_seconds': float(np.asarray(duration).reshape(-1)[0])}
                else:
                    path = (sfx_root / part['path']).resolve()
                    arr, rate = sf.read(str(path), dtype='float32', always_2d=True)
                    if rate != tts.sample_rate: raise ValueError(f'{path.name}: sample rate {rate}, harus {tts.sample_rate} Hz; konversi dulu.')
                    arr = arr.mean(axis=1)
                    if not len(arr) or not np.isfinite(arr).all(): raise ValueError(f'{path.name}: audio kosong/tidak valid')
                    detail = dict(part)
                start = cursor
                cursor += len(arr)
                chunks.append(arr)
                part_records.append({**detail, 'start_seconds': start / tts.sample_rate, 'duration_seconds': len(arr) / tts.sample_rate})
            audio = np.concatenate(chunks)
            filename = scene['id'] + '.wav'
            sf.write(str(temp_path / filename), audio, tts.sample_rate, subtype='PCM_16')
            with wave.open(str(temp_path / filename), 'rb') as wav_file:
                actual_duration = wav_file.getnframes() / wav_file.getframerate()
            records.append({'scene': scene['id'], 'file': filename, 'duration_seconds': actual_duration, 'parts': part_records})
            print(f'{scene["id"]}: {actual_duration:.2f} detik', flush=True)
        metadata = {'provider': 'Supertonic-3 local', 'package_version': supertonic.__version__, 'model_dir': str(model), 'language': 'id', 'sample_rate': tts.sample_rate, 'steps': args.steps, 'narration_sha256': hashlib.sha256(source.read_bytes()).hexdigest(), 'scenes': records, 'note': 'Durasi diukur dari WAV. Label emosi tidak mengendalikan ekspresi model; tinjau audio secara manual.'}
        (temp_path / 'metadata.json').write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        os.rename(temp_path, out)
    print(f'Selesai: {out}')

if __name__ == '__main__':
    try: main()
    except (OSError, ValueError, RuntimeError) as exc:
        print(f'Error: {exc}', file=sys.stderr)
        sys.exit(1)
