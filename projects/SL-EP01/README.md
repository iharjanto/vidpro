# SL-EP01 — Dasar Isyarat Kontinu dan Diskrit

Spesifikasi: 1920×1080, 30 fps, 7.277 frame (4:02,57), 23 shot. File WAV sudah tersedia di public/audio. Grafik dibuat dari persamaan dan subtitel disegmentasi per kalimat dengan estimasi timing proporsional.

`plan/plan.md` mencatat tujuan belajar, referensi, dan naskah. `plan/content-package.json` adalah snapshot perencanaan. `plan/status.json` mencatat tahap build serta hasil pemeriksaan. Status render mengikuti workflow VidPro.

Di Windows, jika Webpack menolak folder temp dengan karakter tanda seru, gunakan folder temp lokal di dalam proyek untuk proses CLI.

## Remotion Studio

Dari root VidPro, jalankan `npm ci` sekali, lalu `npm run studio -- SL-EP01 --port=3151`. Dari folder episode, gunakan `npm run studio -- --port=3151` setelah instalasi root. Pilih komposisi **SL-EP01**. Dependensi dan registry npm dikonfigurasi di root, sementara Studio memakai folder episode sebagai direktori kerja dan sumber aset.

Jika pernah memasang dependensi per episode, pindahkan folder `node_modules` lama di dalam folder episode sebelum membuka Studio agar resolusi modul memakai instalasi root.

Hitung fingerprint dari root VidPro dengan `python projects/SL-EP01/tools/render_guard.py fingerprint --root . --manifest projects/SL-EP01/preview-inputs.json`.
