# SL-EP03 — Sistem dan sifatnya

Video pendamping Sistem Linear Pertemuan 3. Materi dimulai dari saturasi penguat, lalu menguji linearitas, invariansi waktu, kausalitas, memori, dan stabilitas BIBO. Latihan penutup memakai penunda dengan penguatan dua.

Proyek memakai 1920 × 1080 pada 30 fps dan menyertakan narasi Supertonic-3 M1 dalam FLAC lossless. Subtitel dibagi per kalimat dengan perkiraan waktu proporsional, sedangkan panjang shot mengikuti durasi audio terukur.

- `plan.md` memuat materi, tujuan, storyboard dan narasi.
- `content-package.json` mencatat konfigurasi dan data shot.
- `status.json` mencatat pemeriksaan dan keadaan preview.
- `preview-inputs.json` mencantumkan input untuk fingerprint VidPro.

## Remotion Studio

Dari root VidPro, jalankan `npm ci` sekali, lalu `npm run studio -- SL-EP03 --port=3153`. Dari folder episode, gunakan `npm run studio -- --port=3153` setelah instalasi root. Pilih komposisi **SL-EP03**. Dependensi dan registry npm dikonfigurasi di root, sementara Studio memakai folder episode sebagai direktori kerja dan sumber aset.

Jika pernah memasang dependensi per episode, pindahkan folder `node_modules` lama di dalam folder episode sebelum membuka Studio agar resolusi modul memakai instalasi root.

Hitung fingerprint dari root VidPro dengan `python projects/SL-EP03/tools/render_guard.py fingerprint --root . --manifest projects/SL-EP03/preview-inputs.json`.
