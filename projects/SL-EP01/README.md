# SL-EP01 — Dasar Isyarat Kontinu dan Diskrit

Buka folder hasil ekstraksi, jalankan `npm ci`, lalu `npm run studio -- --port=3151`. Buka komposisi SL-EP01. Spesifikasi: 1920×1080, 30 fps, 7.277 frame (4:02,57), 23 shot. File WAV sudah tersedia di public/audio. Grafik dibuat dari persamaan dan subtitel disegmentasi per kalimat dengan estimasi timing proporsional.

`plan/plan.md` mencatat tujuan belajar, referensi, dan naskah. `plan/content-package.json` adalah snapshot perencanaan. `plan/status.json` mencatat tahap build serta hasil pemeriksaan. Status render mengikuti workflow VidPro.

Di Windows, jika Webpack menolak folder temp dengan karakter tanda seru, gunakan folder temp lokal di dalam proyek untuk proses CLI.
