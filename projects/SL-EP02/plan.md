# SL-EP02 — Operasi Isyarat

**Tujuan belajar.** Mahasiswa dapat membedakan operasi amplitudo dari operasi waktu, memetakan tepi isyarat, dan menggambar hasil transformasi tunggal maupun gabungan.

**Audiens dan format.** Mahasiswa Teknik Elektro. Video pendamping kuliah berbahasa Indonesia, 1920×1080, 30 fps, subtitel di area bawah. Target editorial 5:30. Timeline akan dihitung ulang dari durasi WAV. Dua jeda prediksi masing-masing 6 dan 8 detik berada setelah pertanyaan dan sebelum pengungkapan hasil.

**Konfigurasi.** Paket `explainer-youtube` mengikuti storyboard seri, dengan grafik teknis vektor dan Supertonic-3 M1 untuk kontinuitas SL-EP01. Musik tidak digunakan. Acuan VidPro v2.3 pada commit `1a31ac3da3ea5a5e7d5a4d6c15d265948c93b4b3`.

**Model.** Pulsa sintetis 1 V untuk 0 ≤ t ≤ 2 s, nol di luar interval. Nilai tepat pada tepi mengikuti definisi tertutup. Garis vertikal pada plot menunjukkan transisi. Untuk tanjakan, r(t) = (1 V/s)t dalam interval tersebut. Contoh diskrit memakai impuls satuan di n=0. Indeks n tak berdimensi, durasi geser dinyatakan dalam jumlah sampel. Transformasi x(at+b) memakai a tak berdimensi dan b dalam detik untuk t dalam detik. Tepi dihitung lewat t=(τ−b)/a lalu diurutkan. Koefisien negatif membalik orientasi.

**Grafik dan aset.** Gunakan pola plot dari SL-EP01 jika kompatibel. Plot dibangkitkan dari persamaan dan titik jangkar, dengan warna acuan biru, hasil kuning, sumbu waktu tetap sekitar −3 hingga 5 s, tegangan sekitar −1,5 hingga 2,5 V, dan label pada kedua kurva. Untuk stem plot indeks dan diagram sistem dipakai komponen tersendiri. Gunakan SVG orisinal dan narasi orisinal, tanpa aset visual eksternal. Hak penggunaan VO dan aset aktual diverifikasi pada BUILD sebelum distribusi.

**Tata letak.** Poin tiap shot muncul di panel sekitar 30% lebar efektif dan grafik sekitar 70%. Gunakan anotasi dekat kurva saat sesuai, sisakan pita subtitel. Ikon SVG berlabel muncul pada diagram sistem penutup untuk menjelaskan aliran masukan dan keluaran. Tahan poin yang relevan setelah sorotan.

**CTA.** Terapkan peta jangkar pada isyarat tanjakan dan gunakan hasilnya untuk masuk ke pembahasan sifat sistem pada Pertemuan 3.

**Referensi.** [Storyboard seri](https://github.com/iharjanto/vidpro/blob/storyboard/sistem-linear/docs/sistem-linear/STORYBOARD.md#sl-ep02) · [MIT OCW, Signals and Systems, Lecture 2](https://mitocw.ups.edu.ec/resources/res-6-007-signals-and-systems-spring-2011/video-lectures/lecture-2-signals-and-systems-part-i/).

## Naskah dan storyboard per shot

### SL-EP02-S01 — Hook dan pulsa acuan

#### SL-EP02-S01-01 · 0–11 s

Pulsa sensor ini aktif dari nol sampai dua detik. Kalau di rumusnya muncul t dikurangi dua, ke mana pulsa ini pindah?

- **Poin layar** — 2 detik, ke arah mana?
- **Visual** — Pulsa [0,2] s dan dua kandidat posisi, tanpa jawaban.
- **Gerak dan cue** — Pada «ke mana», tampilkan dua panah arah.

#### SL-EP02-S01-02 · 11–23 s

Pertemuan lalu kita membaca grafik sinyal. Kali ini kita ubah grafiknya. Untuk tahu hasilnya, kita akan melacak titik tempat sinyal berubah.

- **Poin layar** — Tepi pulsa = titik jangkar
- **Visual** — Pulsa acuan pada sumbu tetap.
- **Gerak dan cue** — Pada «tempat sinyal berubah», tandai dua tepi.

### SL-EP02-S02 — Operasi amplitudo

#### SL-EP02-S02-01 · 23–34 s

Kita mulai dari pulsa satu volt. Di dalam interval nol sampai dua detik, grafiknya datar. Di luar interval itu, nilainya nol.

- **Poin layar** — Tinggi 1 V · lebar 2 s
- **Visual** — Grafik x(t) dengan garis ukur waktu dan tegangan.
- **Gerak dan cue** — Pada «satu volt» buka garis ukur vertikal, lalu tampilkan lebar.

#### SL-EP02-S02-02 · 34–44 s

Kalau seluruh sinyal kita kalikan dua, satu volt menjadi dua volt. Pilih satu titik di tengah pulsa, lalu lihat ke mana titik itu naik.

- **Poin layar** — 2x(t) → 2 V
- **Visual** — Overlay, titik pada t=1 s berpindah dari 1 ke 2 V.
- **Gerak dan cue** — Pada «dua volt», animasikan penanda vertikal.

#### SL-EP02-S02-03 · 44–54 s

Kalau dikali minus satu, titik satu volt turun ke minus satu volt pada waktu yang sama. Bayangkan sumbu waktu sebagai cerminnya.

- **Poin layar** — −x(t) → −1 V
- **Visual** — Overlay x(t) dan −x(t), sumbu horizontal sebagai cermin.
- **Gerak dan cue** — Pada «cerminnya», sorot sumbu t dan tampilkan pulsa negatif.

#### SL-EP02-S02-04 · 54–63 s

Bandingkan ketiganya. Tingginya bisa positif atau negatif, tetapi semua pulsa mulai dan berakhir pada waktu yang sama.

- **Poin layar** — Tepi tetap 0 s dan 2 s
- **Visual** — Tiga grafik kecil dengan skala sama dan garis vertikal sejajar.
- **Gerak dan cue** — Pada «waktu yang sama», sambungkan kedua tepi antar grafik.

#### SL-EP02-S02-05 · 63–73 s

Kalau angka pengali berada di luar fungsi, kita ubah nilai vertikal pada setiap waktu. Nanti kita lihat apa yang terjadi jika angkanya masuk ke dalam kurung.

- **Poin layar** — Di luar kurung → kalikan nilai
- **Visual** — Papan rumus dengan pengali di luar kurung dan plot acuan tetap.
- **Gerak dan cue** — Pada «di luar fungsi», garis bawahi pengali dan sorot sumbu V.

### SL-EP02-S03 — Pergeseran waktu

#### SL-EP02-S03-01 · 73–84 s

Sekarang kembali ke pertanyaan awal. Pulsa mulai ketika waktu yang dibaca oleh fungsi mencapai nol. Untuk t dikurangi dua, kapan itu terjadi?

- **Poin layar** — x(t−2) · mulai saat t−2=0
- **Visual** — Rumus dan kursor waktu yang dapat menunjukkan t dan t−2.
- **Gerak dan cue** — Pada «mencapai nol», sorot angka nol pada argumen.

#### SL-EP02-S03-02 · 84–94 s

Kalau t sama dengan dua detik, isi kurungnya nol. Jadi tepi awal yang dulu berada di nol sekarang berada di dua detik.

- **Poin layar** — t−2=0 → t=2 s
- **Visual** — Peta jangkar 0→2 disertai overlay.
- **Gerak dan cue** — Pada «dua detik», tampilkan titik tujuan dan label.

#### SL-EP02-S03-03 · 94–104 s

Tepi yang satunya masuk saat isi kurung mencapai dua. Tambah dua pada kedua ruas. Kita dapat waktu empat detik.

- **Poin layar** — t−2=2 → t=4 s
- **Visual** — Peta jangkar 2→4 dan manipulasi aljabar satu langkah.
- **Gerak dan cue** — Pada «empat detik», buka label tepi kedua.

#### SL-EP02-S03-04 · 104–114 s

Tarik garis datar di antara kedua tepi baru. Sekarang kelihatan bahwa kita memperoleh pulsa yang sama, mundur dua detik pada garis waktu, sehingga muncul lebih lambat.

- **Poin layar** — x(t−2) aktif pada [2,4] s
- **Visual** — Pulsa acuan tipis, hasil di kanan, panah bertanda +2 s.
- **Gerak dan cue** — Pada «lebih lambat», tahan kedua grafik dan panah.

#### SL-EP02-S03-05 · 114–123 s

Coba ganti jadi t ditambah dua. Saat t minus dua, isi kurungnya sudah nol. Pulsa pun mulai dua detik lebih awal dan berakhir di nol.

- **Poin layar** — x(t+2) aktif pada [−2,0] s
- **Visual** — Overlay dengan panah pergeseran kiri dan dua jangkar.
- **Gerak dan cue** — Pada «lebih awal», tampilkan hasil pada sisi kiri.

#### SL-EP02-S03-06 · 123–132 s

Prinsipnya sama untuk sinyal diskrit. Kalau penanda semula muncul di indeks nol, pada x dari n dikurangi dua penandanya muncul di indeks dua. Satuannya sampel.

- **Poin layar** — x[n−2] → terlambat 2 sampel
- **Visual** — Stem plot impuls diskrit asli dan hasil.
- **Gerak dan cue** — Pada «indeks dua», tampilkan batang hasil tanpa menggeser kisi.

### SL-EP02-S04 — Penskalaan dan pembalikan

#### SL-EP02-S04-01 · 132–143 s

Apa yang terjadi kalau waktu di dalam kurung dikali dua? Kita cari lagi dua waktu ketika isi kurung sama dengan nol dan dua.

- **Poin layar** — x(2t) · 2t=0 dan 2t=2
- **Visual** — Overlay acuan dan papan 2t dengan dua persamaan jangkar.
- **Gerak dan cue** — Pada «nol dan dua», aktifkan kedua penanda acuan.

#### SL-EP02-S04-02 · 143–154 s

Tepi pertama tetap di nol. Tepi kedua sekarang berada di satu detik, sebab dua kali satu sama dengan dua. Jadi lebar pulsa tinggal satu detik.

- **Poin layar** — x(2t) aktif pada [0,1] s
- **Visual** — Peta dua jangkar dan perbandingan lebar.
- **Gerak dan cue** — Pada «satu detik», sorot ujung dan beri garis ukur lebar.

#### SL-EP02-S04-03 · 154–164 s

Kalau argumennya t dibagi dua, fungsi mencapai waktu dua ketika t sudah empat detik. Lebar pulsa menjadi dua kali lipat, dan tingginya tetap satu volt.

- **Poin layar** — x(t/2) aktif pada [0,4] s
- **Visual** — Pulsa acuan dan hasil regang dengan garis ukur.
- **Gerak dan cue** — Pada «empat detik», buka jangkar akhir dan tahan.

#### SL-EP02-S04-04 · 164–175 s

Untuk membalik waktu, kita cari kapan minus t bernilai nol dan kapan minus t bernilai dua. Tepi di nol tetap. Tepi di dua pindah ke minus dua.

- **Poin layar** — x(−t) · 0→0 dan 2→−2
- **Visual** — Sumbu vertikal t=0 sebagai garis cermin.
- **Gerak dan cue** — Pada «minus dua», hubungkan jangkar 2 ke −2.

#### SL-EP02-S04-05 · 175–186 s

Pada pulsa persegi, pembalikan arah sulit terlihat. Coba gunakan tanjakan. Bagian tertinggi yang semula di kanan sekarang muncul di kiri, lalu grafik turun menuju nol.

- **Poin layar** — Ujung akhir menjadi ujung awal
- **Visual** — Inset dua ramp 0–2 s dan −2–0 s dengan titik puncak 2 V.
- **Gerak dan cue** — Pada «tanjakan», buka inset. Pada «di kiri», sorot puncak hasil.

#### SL-EP02-S04-06 · 186–196 s

Cek dua hal sebelum menggambar. Berapa jarak antara tepi baru? Lalu, apakah urutan titik berubah? Dengan dua cek ini, kita bisa membaca skala dan arah waktu.

- **Poin layar** — Di dalam kurung → petakan waktu
- **Visual** — Dua kartu kecil, contoh perapatan dan pembalikan.
- **Gerak dan cue** — Pada «jarak» tampilkan kurung ukur, lalu panah orientasi.

### SL-EP02-S05 — Transformasi gabungan

#### SL-EP02-S05-01 · 196–211 s

Sekarang coba gabungkan dua operasi. Pulsa asal aktif saat argumennya berada dari nol sampai dua. Kalau argumennya dua t dikurangi empat, di mana pulsa aktif?

- **Poin layar** — x(2t−4) · prediksi kedua tepi
- **Visual** — Rumus dan grafik acuan tanpa hasil.
- **Gerak dan cue** — Setelah audio, tahan 6 detik dengan hitung mundur.

#### SL-EP02-S05-02 · 211–222 s

Tulis syarat aktif dalam satu baris. Nol kurang dari atau sama dengan dua t dikurangi empat, dan dua t dikurangi empat kurang dari atau sama dengan dua.

- **Poin layar** — 0 ≤ 2t−4 ≤ 2
- **Visual** — Papan tiga ruas, argumen ditandai dengan warna aksen.
- **Gerak dan cue** — Pada «satu baris», tampilkan seluruh pertidaksamaan.

#### SL-EP02-S05-03 · 222–232 s

Tambahkan empat ke ketiga ruas. Nol menjadi empat, dua t dikurangi empat menjadi dua t, dan dua menjadi enam.

- **Poin layar** — 4 ≤ 2t ≤ 6
- **Visual** — Aljabar bertahap di samping garis bilangan.
- **Gerak dan cue** — Pada «ketiga ruas», tampilkan +4 serentak di tiap ruas.

#### SL-EP02-S05-04 · 232–242 s

Bagi semuanya dengan dua. Kita dapat batas dua dan tiga. Karena pembaginya positif, arah kedua tanda pertidaksamaan tetap.

- **Poin layar** — 2 ≤ t ≤ 3
- **Visual** — Papan aljabar dan dua garis penanda pada grafik.
- **Gerak dan cue** — Pada «dua dan tiga», buka label waktu, lalu warna hasil.

#### SL-EP02-S05-05 · 242–254 s

Pulsa kini aktif dari dua sampai tiga detik. Kita bisa cek ujungnya. Jika t dua, argumennya nol. Jika t tiga, argumennya dua.

- **Poin layar** — [2,3] s · lebar 1 s
- **Visual** — Plot dan tabel ringkas t→2t−4 yang terhubung ke kursor.
- **Gerak dan cue** — Pada setiap substitusi, pindahkan kursor ke tepi yang disebut.

#### SL-EP02-S05-06 · 254–266 s

Faktorkan dua, lalu baca hasilnya. Kalau kita mulai dari grafik asli, rapatkan lebih dulu dengan x dari dua t, kemudian geser hasil rapatan dua detik ke kanan.

- **Poin layar** — 2t−4 = 2(t−2)
- **Visual** — Tiga kurva sejajar x(t), x(2t), x(2(t−2)).
- **Gerak dan cue** — Pada «rapatkan» tampilkan baris kedua, lalu geser ke baris ketiga.

#### SL-EP02-S05-07 · 266–278 s

Untuk x dari a t ditambah b, ambil waktu lama yang ingin kamu lacak. Kurangi b, lalu bagi dengan a. Rumus ini berlaku saat a tidak nol.

- **Poin layar** — t_baru = (τ−b)/a
- **Visual** — Peta τ→t dengan a dan b berlabel serta unit.
- **Gerak dan cue** — Pada «bagi dengan a», lengkapi persamaan dan tahan.

### SL-EP02-S06 — Latihan dan rangkuman

#### SL-EP02-S06-01 · 278–293 s

Giliran kamu. Tulis waktu baru untuk dua tepi dari pulsa awal. Lalu tandai tepi mana yang muncul lebih dulu setelah dibalik.

- **Poin layar** — x(−t+1) · tepinya di mana?
- **Visual** — Pulsa acuan dan slot jawaban kosong.
- **Gerak dan cue** — Setelah audio, tahan 8 detik dengan hitung mundur.

#### SL-EP02-S06-02 · 293–306 s

Jika isi kurung nol, t sama dengan satu. Jika isi kurung dua, t sama dengan minus satu. Jadi tepi asal dua detik sekarang muncul lebih dulu.

- **Poin layar** — 0→1 s · 2→−1 s
- **Visual** — Peta jangkar silang dan dua penanda waktu.
- **Gerak dan cue** — Pada masing-masing jawaban, sorot pasangan jangkar terkait.

#### SL-EP02-S06-03 · 306–318 s

Urutkan posisi baru dari kiri ke kanan. Hasilnya aktif dari minus satu sampai satu detik. Tingginya tetap satu volt karena pengalinya satu.

- **Poin layar** — x(−t+1) aktif pada [−1,1] s
- **Visual** — Pulsa final dan garis ukur tegangan.
- **Gerak dan cue** — Pada «minus satu sampai satu», warnai interval dan buka garis ukur.

#### SL-EP02-S06-04 · 318–330 s

Sebelum menggambar, pilih titik perubahan, hitung posisi baru, lalu susun kembali grafiknya. Coba metode yang sama pada sinyal tanjakan. Di pertemuan berikutnya kita akan menguji sifat sistem yang mengolah sinyal ini.

- **Poin layar** — Ambil jangkar · petakan · gambar
- **Visual** — Tiga langkah ringkas dengan thumbnail ramp dan blok x→sistem→y.
- **Gerak dan cue** — Buka langkah mengikuti narasi. Pada «sifat sistem», tampilkan diagram blok berlabel.

