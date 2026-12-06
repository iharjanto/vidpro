# SL-EP03 — Sistem dan sifatnya

**Tujuan.** Mahasiswa dapat menguji superposisi dan invariansi waktu, menunjukkan kausalitas serta memori dari indeks, dan membuktikan atau menyangkal stabilitas BIBO.

**Audiens.** Mahasiswa Teknik Elektro. Format 16:9, 1080p, 30 fps, bahasa Indonesia. Preset explainer-youtube mengikuti seri. Narasi Supertonic-3 lokal M1, kecepatan 0,96, tanpa musik.

**Hook.** Mengapa dua masukan 0,75 V lolos satu per satu, tetapi jumlahnya terpotong saat masuk bersama?

**Materi.** Saturasi ideal didefinisikan sebagai min(1,max(−1,x)) dalam volt. Semua uji indeks menggunakan n bilangan bulat. Penunda x[n−1] menggeser isyarat ke kanan satu sampel. Dua jalur uji invariansi dibandingkan memakai penundaan yang sama. Untuk pembuktian umum dipakai penundaan sembarang k. Rata-rata dua sampel stabil karena jika |x[n]| ≤ M untuk semua n, maka |y[n]| ≤ M. Contoh n x[n] linear, bervariasi terhadap waktu, dan tidak stabil BIBO.

**Visual.** Poin layar di panel kiri sekitar 30 persen, grafik atau aljabar kanan 70 persen, subtitel di pita bawah. Warna biru untuk masukan atau jalur pertama dan kuning untuk keluaran atau jalur kedua. Semua ilustrasi SVG dan perhitungan asli. Titik dan kurva saturasi menggunakan tegangan sebagai satuan kedua sumbu. Stem plot memakai indeks sampel n.

**Latihan.** Tahan pertanyaan delapan detik sesudah narasi, kemudian buka alasan per sifat. CTA: ulangi analisis dengan pemajuan satu sampel sebelum masuk ke respons impuls.

[MIT OpenCourseWare, Signals and Systems Part II](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/13f950129c8ddfd54c7c0d91edfd7d93_MITRES_6_007S11_lec03.pdf) · [Storyboard seri](https://github.com/iharjanto/vidpro/blob/storyboard/sistem-linear/docs/sistem-linear/STORYBOARD.md#sl-ep03)

## Storyboard dan narasi

### SL-EP03-S01-01 · Saturasi

Bayangkan dua masukan, masing-masing nol koma tujuh lima volt. Sendiri-sendiri keduanya lolos. Saat dijumlah sebelum penguat, keluarannya justru berhenti di satu volt.

- Poin layar — Dua masukan kecil, satu puncak terpotong
- Visual — Kurva transfer saturasi berlabel tegangan. Masukan 1,50 V · Keluaran 1,00 V.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S01-02 · Saturasi

Model kita disebut saturasi. Di antara minus satu dan satu volt, keluaran mengikuti masukan. Di luar rentang itu, nilainya berhenti di batas terdekat.

- Poin layar — Batas keluaran ±1 V
- Visual — Kurva transfer saturasi berlabel tegangan. y = sat(x) · Batas −1 V hingga +1 V.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S02-01 · Peta masukan dan keluaran

Sebuah sistem mengubah isyarat masukan menjadi isyarat keluaran. Kita beri nama masukan x, keluaran y, dan aturan pengolahannya T.

- Poin layar — y = T{x}
- Visual — Diagram blok SVG dengan label masukan, proses dan keluaran. x[n] · T · y[n].
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S02-02 · Peta masukan dan keluaran

Penguat ideal dua kali membaca sampel sekarang. Kalau masukannya tiga volt pada indeks nol, keluaran pada indeks yang sama menjadi enam volt.

- Poin layar — Penguat · y[n] = 2x[n]
- Visual — Diagram blok SVG dengan label masukan, proses dan keluaran. x[0] = 3 V · × 2 · y[0] = 6 V.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S02-03 · Peta masukan dan keluaran

Untuk menunda satu sampel, keluaran sekarang mengambil masukan satu langkah sebelumnya. Sampel yang masuk pada indeks nol muncul di keluaran pada indeks satu.

- Poin layar — Penunda · y[n] = x[n−1]
- Visual — Diagram blok SVG dengan label masukan, proses dan keluaran. x[0] · z⁻¹ · y[1].
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S02-04 · Peta masukan dan keluaran

Ada beberapa cara untuk memeriksa aturan pengolahan. Kita akan menggabungkan masukan, menggeser waktu, memeriksa indeks yang dibaca, dan melihat batas keluaran.

- Poin layar — Perubahan yang kita uji
- Visual — Dua panel rumus atau hasil uji dengan label urutan baca. Gabungkan atau geser masukan · Periksa indeks dan amplitudo.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S03-01 · Linearitas

Sistem linear harus menghasilkan hal yang sama jika kita menggabungkan masukan dulu, atau mengolah masing-masing masukan dulu lalu menggabungkan keluarannya. Ini berlaku untuk semua sinyal dan bobot.

- Poin layar — Superposisi
- Visual — Dua panel rumus atau hasil uji dengan label urutan baca. T{a x₁ + b x₂} · a T{x₁} + b T{x₂}.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S03-02 · Linearitas

Ambil dua masukan tetap, masing-masing nol koma tujuh lima volt. Jumlahkan dulu. Satu koma lima volt melewati saturasi dan keluar sebagai satu volt.

- Poin layar — Tambah dulu → 1,00 V
- Visual — Dua panel rumus atau hasil uji dengan label urutan baca. 0,75 + 0,75 = 1,50 V · sat(1,50) = 1,00 V.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S03-03 · Linearitas

Sekarang proses keduanya satu per satu. Masing-masing tetap nol koma tujuh lima volt. Saat hasilnya dijumlah, kita memperoleh satu koma lima volt.

- Poin layar — Proses dulu → 1,50 V
- Visual — Dua panel rumus atau hasil uji dengan label urutan baca. sat(0,75) = 0,75 V · 0,75 + 0,75 = 1,50 V.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S03-04 · Linearitas

Dua jalur kita memberi hasil berbeda. Satu contoh yang melanggar superposisi sudah cukup untuk menyatakan bahwa sistem saturasi ini nonlinear.

- Poin layar — 1,00 ≠ 1,50 → nonlinear
- Visual — Dua panel rumus atau hasil uji dengan label urutan baca. Jumlahkan → saturasi: 1,00 V · Saturasi → jumlahkan: 1,50 V.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S03-05 · Linearitas

Sebaliknya, penguat dua kali bisa kita buktikan linear. Kalikan jumlah berbobot dengan dua. Distribusikan angka dua ke tiap suku, dan hasilnya sama dengan menguatkan masing-masing lebih dulu.

- Poin layar — T{a x₁ + b x₂} = aT{x₁} + bT{x₂}
- Visual — Dua panel rumus atau hasil uji dengan label urutan baca. 2(a x₁ + b x₂) · a(2x₁) + b(2x₂).
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S04-01 · Invariansi waktu

Untuk uji invariansi waktu, gunakan sistem yang sama di dua jalur. Jalur pertama menunda masukan sebelum diproses. Jalur kedua memproses masukan asli, lalu menunda keluarannya.

- Poin layar — Geser 1 sampel, bandingkan dua jalur
- Visual — Dua panel rumus atau hasil uji dengan label urutan baca. T{x[n−1]} · y[n−1], dengan y = T{x}.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S04-02 · Invariansi waktu

Contohnya, keluaran sama dengan n kali x dari n. Pakai impuls satuan di nol. Karena satu-satunya sampel bukan nol ada di indeks nol, hasil perkaliannya nol di semua indeks.

- Poin layar — T{δ[n]} = 0
- Visual — Dua stem plot dengan indeks dan skala tetap. x[n] = δ[n] · y[n] = nδ[n] = 0.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S04-03 · Invariansi waktu

Sekarang geser masukan satu langkah. Nilai satu berada di indeks satu. Saat sistem mengalikan dengan indeks itu, keluarannya justru memiliki satu batang bernilai satu.

- Poin layar — T{δ[n−1]} = δ[n−1]
- Visual — Dua stem plot dengan indeks dan skala tetap. x[n−1] = δ[n−1] · nδ[n−1] = δ[n−1].
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S04-04 · Invariansi waktu

Jika kita menunda keluaran asli, semua sampel tetap nol. Lihat indeks satu. Jalur pertama memberi satu, sedangkan jalur kedua memberi nol. Sistem ini berubah terhadap waktu.

- Poin layar — Geser keluaran nol → tetap nol
- Visual — Dua stem plot dengan indeks dan skala tetap. Tunda masukan → nilai 1 pada n = 1 · Tunda keluaran → nilai 0 pada n = 1.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S04-05 · Invariansi waktu

Perhatikan bahwa mengalikan sinyal dengan indeks masih mengikuti superposisi. Contoh ini linear, tetapi gagal pada uji pergeseran. Kedua sifat memang diuji secara terpisah.

- Poin layar — n·x[n] linear dan berubah terhadap waktu
- Visual — Dua panel rumus atau hasil uji dengan label urutan baca. Superposisi: lulus · Uji pergeseran: gagal.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S05-01 · Kausalitas, memori, dan BIBO

Sistem tanpa memori memakai sampel pada indeks sekarang saja. Penguat dua kali memenuhi syarat itu. Penunda membaca sampel yang lebih lama, jadi punya memori.

- Poin layar — Memori · apakah indeks selain n dipakai?
- Visual — Garis indeks dengan penanda sampel yang dibaca. 2x[n] → tanpa memori · x[n−1] → punya memori.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S05-02 · Kausalitas, memori, dan BIBO

Kausal berarti keluaran sekarang bisa dihitung dari masukan sekarang dan masa lalu. Aturan yang membaca sampel berikutnya membutuhkan nilai yang belum tiba pada pemrosesan waktu nyata.

- Poin layar — x[n+1] → nonkausal
- Visual — Garis indeks dengan penanda sampel yang dibaca. n sekarang · n+1 masa depan.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S05-03 · Kausalitas, memori, dan BIBO

Rata-rata dua sampel ini memakai nilai sekarang dan satu sampel sebelumnya. Kita bisa menghitungnya saat data sekarang tiba. Sampel sebelumnya membuat sistem ini punya memori.

- Poin layar — Rata-rata dua sampel → kausal, punya memori
- Visual — Garis indeks dengan penanda sampel yang dibaca. y[n] = (x[n] + x[n−1])/2 · Baca n dan n−1.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S05-04 · Kausalitas, memori, dan BIBO

Sekarang asumsikan besar masukan dibatasi oleh M di semua indeks. Gunakan pertidaksamaan segitiga untuk rata-rata dua sampel. Masing-masing suku paling besar M, sehingga akhirnya keluaran juga dibatasi M.

- Poin layar — BIBO · masukan terbatas → keluaran terbatas
- Visual — Dua panel rumus atau hasil uji dengan label urutan baca. |x[n]| ≤ M · |y[n]| ≤ (M + M)/2 = M.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S05-05 · Kausalitas, memori, dan BIBO

Bandingkan dengan aturan n kali x dari n. Beri masukan konstan satu. Masukannya terbatas, tetapi besar keluarannya bertambah tanpa batas saat n membesar.

- Poin layar — x[n] = 1 → y[n] = n → tidak BIBO
- Visual — Dua panel rumus atau hasil uji dengan label urutan baca. |x[n]| = 1 · |y[n]| = |n|.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S06-01 · Latihan

Sekarang giliran kamu. Dari aturan dua kali sampel sebelumnya, tentukan linearitas, invariansi waktu, kausalitas, memori, dan stabilitas. Ambil waktu sebentar untuk mencatat alasanmu.

- Poin layar — Klasifikasikan y[n] = 2x[n−1]
- Visual — Dua panel rumus atau hasil uji dengan label urutan baca. Linear? Invarian waktu? · Kausal? Punya memori? Stabil?.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan. Setelah narasi, hitung mundur 8 detik.
- Durasi estimasi — 13 detik ditambah jeda 8 detik.

### SL-EP03-S06-02 · Latihan

Penguatan dan penundaan satu sampel sama-sama mengikuti superposisi. Kalau masukan ditunda sembarang k sampel, keluarannya menjadi dua kali x pada n kurang satu kurang k. Menunda keluaran langsung juga memberi hasil yang sama.

- Poin layar — Linear dan invarian waktu
- Visual — Dua panel rumus atau hasil uji dengan label urutan baca. T{x[n−k]} = 2x[n−1−k] · y[n−k] = 2x[n−k−1].
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S06-03 · Latihan

Sampel yang dipakai berasal dari masa lalu. Jadi sistemnya kausal dan punya memori. Kalau besar masukan dibatasi M, besar keluaran dibatasi dua M. Maka sistem ini BIBO stabil.

- Poin layar — Kausal · bermemori · BIBO stabil
- Visual — Dua panel rumus atau hasil uji dengan label urutan baca. Baca n−1 · |y[n]| ≤ 2M.
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

### SL-EP03-S06-04 · Latihan

Tulis satu alasan untuk tiap sifat, lalu coba ubah penundanya menjadi satu sampel lebih awal. Pertemuan berikutnya, kita akan memakai linearitas dan invariansi waktu untuk memahami respons sistem terhadap impuls.

- Poin layar — Pertemuan 4 · respons impuls LTI
- Visual — Diagram blok SVG dengan label masukan, proses dan keluaran. δ[n] · LTI · h[n].
- Gerak — Sorot poin utama, lalu tampilkan panel atau penanda sesuai urutan penjelasan. Pertahankan grafik dan satuan saat hasil dibandingkan.
- Durasi estimasi — 13 detik.

