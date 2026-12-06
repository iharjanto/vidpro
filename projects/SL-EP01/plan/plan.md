# SL-EP01 — Dasar Isyarat Kontinu dan Diskrit

**Tujuan.** Baca amplitudo dan periode dari grafik, ubah waktu fisik menjadi indeks sampel, dan bedakan langkah, pulsa, sinus, eksponensial, serta kedua notasi impuls.

**Audiens.** Mahasiswa Teknik Elektro, pertemuan pertama Sistem Linear.

**Alur.** Osiloskop dan deret data → domain waktu → sinus 2 Hz → sampling → isyarat dasar → latihan. Format 1920×1080 pada 30 fps. Musik tidak dipakai. Semua grafik menggunakan data contoh analitik.

**Pengecekan.** (T=0,5\) s dan (T_s=0,125\) s menghasilkan empat sampel per periode. Sampel indeks nol hingga empat adalah 0, 2, 0, −2, 0 V. Saat (T_s=0,0625\) s, ada delapan sampel per periode. Untuk latihan (T_s=0,25\) s, tiga sampel awal semuanya nol pada fase yang dipilih.

**Aset.** Grafik SVG internal, naskah asli, dan WAV narasi Supertonic-3 M1. Pertanyaan kuis menyisakan enam detik untuk prediksi sebelum jawaban.

**Referensi.** [MIT OpenCourseWare, Signals and Systems](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/pages/readings/). [Storyboard seri](https://github.com/iharjanto/vidpro/blob/storyboard/sistem-linear/docs/sistem-linear/STORYBOARD.md#sl-ep01).

## Narasi dan rancangan visual

### S01 — Satu tegangan, dua tampilan

Pernah melihat gelombang yang mulus di osiloskop, tetapi saat datanya dibuka, yang muncul hanya deretan angka?

Visual: Kurva tegangan dari persamaan sinus. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 8 detik.

### S02 — Kurva dan sampel

Kedua tampilan ini bisa berasal dari tegangan sensor yang sama. Cara kita memilih titik waktu menentukan bentuk datanya.

Visual: Kurva sinus dan batang sampel. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 9 detik.

### S03 — Apa yang dibawa isyarat?

Isyarat membawa informasi tentang suatu besaran. Di contoh kita, informasinya adalah tegangan sensor yang berubah terhadap waktu.

Visual: Kurva tegangan dari persamaan sinus. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 8 detik.

### S04 — Waktu kontinu

Pada model waktu kontinu, kita bisa menanyakan nilai tegangan pada setiap waktu. Termasuk waktu di antara dua tanda pada sumbu.

Visual: Kurva tegangan dari persamaan sinus. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 10 detik.

### S05 — Waktu diskrit

Pada deret waktu diskrit, kita membaca nilai pada indeks bulat. Nol untuk sampel pertama, satu untuk sampel berikutnya, dan seterusnya.

Visual: Kurva sinus dan batang sampel. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 10 detik.

### S06 — t = n × Ts

Jika interval sampel kita sebut T S, waktu sampel ke n sama dengan n dikali T S. Indeks n sendiri tidak bersatuan.

Visual: Kurva sinus dan batang sampel. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 10 detik.

### S07 — Sampel dan amplitudo

Mengambil sampel memilih waktu pengamatan. Sampelnya tetap bisa memiliki amplitudo pecahan, misalnya satu koma empat volt.

Visual: Kurva sinus dan batang sampel. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 8 detik.

### S08 — Sinus 2 Hz

Sekarang kita gunakan satu contoh. Tegangan berbentuk sinus, dengan amplitudo dua volt dan frekuensi dua hertz.

Visual: Kurva tegangan dari persamaan sinus. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 8 detik.

### S09 — Amplitudo 2 V

Lihat sumbu vertikal. Gelombang bergerak dari minus dua sampai plus dua volt. Jarak dari garis tengah ke puncak adalah dua volt.

Visual: Kurva tegangan dari persamaan sinus. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 10 detik.

### S10 — Periode 0,5 s

Frekuensi dua hertz berarti dua putaran setiap detik. Maka satu putaran memerlukan setengah detik. Ukur dari satu titik ke titik yang fasenya sama.

Visual: Kurva sinus dengan penanda satu siklus. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 11 detik.

### S11 — n = 0

Ambil satu sampel setiap nol koma satu dua lima detik. Kita mulai di waktu nol. Tegangan pertamanya nol volt.

Visual: Kurva dan pengungkapan sampel satu demi satu. Gerak: Tampilkan sampel baru pada setiap shot. Estimasi awal 9 detik.

### S12 — n = 1

Pada sampel berikutnya, waktu sudah berjalan seperempat periode. Titiknya berada tepat di puncak, dua volt.

Visual: Kurva dan pengungkapan sampel satu demi satu. Gerak: Tampilkan sampel baru pada setiap shot. Estimasi awal 7 detik.

### S13 — n = 2

Setelah setengah periode, gelombang melintasi garis tengah lagi. Jadi sampel ketiga kembali bernilai nol.

Visual: Kurva dan pengungkapan sampel satu demi satu. Gerak: Tampilkan sampel baru pada setiap shot. Estimasi awal 7 detik.

### S14 — n = 3

Setelah tiga perempat periode, sampel berada di lembah gelombang. Nilainya minus dua volt.

Visual: Kurva dan pengungkapan sampel satu demi satu. Gerak: Tampilkan sampel baru pada setiap shot. Estimasi awal 7 detik.

### S15 — x[n] = 0, 2, 0, −2, 0

Pada akhir periode, nilainya kembali nol. Tanda batang menunjukkan nilai tiap sampel. Sampel terakhir juga menjadi titik awal siklus berikutnya.

Visual: Kurva sinus dan batang sampel. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 10 detik.

### S16 — Isyarat langkah

Isyarat langkah berpindah dari nol ke satu lalu tetap di satu. Bentuk ini bisa mewakili perubahan masukan saat sakelar diaktifkan.

Visual: Grafik langkah. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 10 detik.

### S17 — Pulsa persegi

Pulsa persegi naik selama selang tertentu, lalu turun lagi. Karena itu, kita bisa membaca lebar pulsanya dari jarak antara tepi naik dan tepi turun.

Visual: Grafik pulsa persegi. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 11 detik.

### S18 — Impuls satuan diskrit δ[n]

Pada impuls satuan diskrit, hanya sampel di indeks nol yang bernilai satu. Sampel di indeks yang lain bernilai nol.

Visual: Stem plot impuls diskrit. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 9 detik.

### S19 — Impuls Dirac δ(t)

Untuk waktu kontinu, impuls Dirac adalah model ideal dengan luas satu. Panah di nol menandai letaknya, dan angka satu menyatakan luasnya.

Visual: Notasi panah dan label luas. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 10 detik.

### S20 — Eksponensial meluruh

Kurva eksponensial meluruh cepat pada awalnya, lalu mendekati nol lebih pelan. Bentuk seperti ini akan muncul kembali saat kita membahas kapasitor.

Visual: Kurva eksponensial. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 10 detik.

### S21 — Berapa sampel per periode?

Sekarang coba prediksi. Periodenya tetap setengah detik. Kalau interval sampel kita bagi dua, berapa banyak sampel dalam satu periode?

Visual: Grafik sinus dan kartu prediksi. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 9 detik.

### S22 — 8 sampel per periode

Jawabannya delapan. Setengah detik dibagi nol koma nol enam dua lima detik sama dengan delapan. Hitung indeks nol sampai tujuh dalam satu periode.

Visual: Grid sampling lebih rapat. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 11 detik.

### S23 — Coba sendiri: Ts = 0,25 s

Sebagai latihan, gunakan interval seperempat detik dan tulis tiga nilai pertama. Bandingkan deretnya dengan gelombang asal. Di pertemuan berikutnya, kita akan menggeser dan membalik isyarat.

Visual: Grid sampling lebih rapat. Gerak: Tampilkan grafik dan label secara bertahap. Estimasi awal 12 detik.
