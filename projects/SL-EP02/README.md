# SL-EP02 — Operasi Isyarat

Video pendamping Sistem Linear Pertemuan 2 untuk mahasiswa Teknik Elektro. Tiga puluh shot membahas operasi amplitudo, pergeseran, penskalaan, pembalikan, transformasi gabungan, dan latihan prediksi.

Jalankan `npm ci` lalu `npm run studio -- --port=3152` dan pilih komposisi **SL-EP02**. Format 1920 × 1080 pada 30 fps. Narasi Supertonic-3 lokal M1 (bahasa Indonesia, kecepatan 0,96) sudah disertakan sebagai FLAC lossless. Durasi audio diukur dari WAV, sedangkan batas waktu per kalimat pada subtitel merupakan estimasi proporsional.

`content-package.json` dan `plan.md` memuat rencana produksi. `status.json` mencatat hasil pemeriksaan. Grafik SVG dihitung dari model analitik dan memakai koordinat serta satuan yang konsisten. Jeda latihan muncul setelah pertanyaan selama 6 dan 8 detik.

## Remotion Studio

Dari root VidPro, jalankan `npm ci` sekali, lalu `npm run studio -- SL-EP02 --port=3152`. Dari folder episode, gunakan `npm run studio -- --port=3152` setelah instalasi root. Pilih komposisi **SL-EP02**. Dependensi dan registry npm dikonfigurasi di root, sementara Studio memakai folder episode sebagai direktori kerja dan sumber aset.

Jika pernah memasang dependensi per episode, pindahkan folder `node_modules` lama di dalam folder episode sebelum membuka Studio agar resolusi modul memakai instalasi root.

Hitung fingerprint dari root VidPro dengan `python projects/SL-EP02/tools/render_guard.py fingerprint --root . --manifest projects/SL-EP02/preview-inputs.json`.
