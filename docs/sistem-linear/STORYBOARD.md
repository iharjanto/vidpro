# Storyboard Video Pembelajaran Sistem Linear

Satu episode untuk setiap pertemuan. Audiensnya mahasiswa Teknik Elektro yang sudah mengenal kalkulus, rangkaian dasar, dan persamaan diferensial. Format editorial 16:9, 1920 × 1080, 30 fps, bahasa Indonesia, dengan subtitel. Estimasi **5 menit 30 detik per episode** dipilih untuk video pendamping kuliah. EP08 dan EP16 berisi klinik dengan soal latihan orisinal sebelum asesmen.

## Arahan produksi

- Acuan GitHub: [VidPro WORKFLOW v2.0](../../WORKFLOW.md) dan [config explainer-youtube](../../config/explainer-youtube.json). Tahap storyboard mengikuti pola PLAN. Dokumen seri ini menyimpan rencana editorial, dengan paket per episode disusun ketika episode dipilih untuk produksi.
- Gunakan susunan `SL-EP01` sampai `SL-EP16`. Setiap tabel berisi enam **sekuens**. Gunakan ID sekuens sebagai induk ID shot, misalnya `SL-EP05-S04-01`. Ketika menulis narasi lengkap per shot, targetkan 5–7 detik jika cocok dengan isi. Timecode di sini merupakan estimasi alokasi setiap sekuens. Susun timeline akhir dari pengukuran WAV per shot.
- Tulis narasi seperti sedang menemani mahasiswa membaca grafik. Sebut contoh dan pertanyaan sebelum rumus. Saat pindah grafik, sebut kembali besaran yang sedang dilacak dan hubungkan hasil hitung dengan titik, kurva, atau nilai yang terlihat. Gunakan kalimat aktif dan pendek. Saat naskah produksi berubah, buat ulang VO dan subtitel terkait, lalu ukur durasi dan cek sinkronisasinya di Studio.
- Kolom **Narasi inti** berisi kalimat yang dapat dibacakan dan menjadi jangkar pengembangan naskah. Isi waktu per sekuens dengan proses hitung bertahap, demonstrasi, atau latihan sesuai arahan visual. Di soal latihan, tampilkan pertanyaan dan beri waktu prediksi sebelum jawaban.
- Gunakan grafik dan diagram vektor yang digambar dari model, serta tangkapan layar untuk demonstrasi Simulink. Tampilkan rumus satu langkah per tampilan dan gunakan label beserta satuan pada sumbu. Pertahankan warna masukan, keluaran dan gangguan, disertai label atau pola garis untuk membedakan kurva. Sisakan area bawah untuk subtitel. Musik opsional, berlisensi bila dipakai, dan diredam saat pembahasan.
- Checkpoint seri: storyboard editorial. Data numerik berasal dari contoh model analitik. Grafik, simulasi, naskah VO lengkap, aset, dan preview perlu diproduksi dan diperiksa pada episode yang dipilih. Sebelum merekam, cocokkan prediksi, parameter, kondisi awal, satuan, dan nilai akhir dengan hasil simulasi. Ikuti urutan PLAN, BUILD/Studio, dan persetujuan versi preview sebelum render.

## Daftar episode

| Pertemuan | Episode | CPMK |
|---:|---|---|
| 1 | [Isyarat kontinu dan diskrit](#sl-ep01) | 1 |
| 2 | [Operasi isyarat](#sl-ep02) | 1 |
| 3 | [Sistem dan sifatnya](#sl-ep03) | 1 |
| 4 | [LTI dan respons impuls](#sl-ep04) | 2 |
| 5 | [Konvolusi diskrit](#sl-ep05) | 2 |
| 6 | [Konvolusi kontinu](#sl-ep06) | 2 |
| 7 | [RC dan respons orde satu](#sl-ep07) | 2, 3 |
| 8 | [Klinik UTS](#sl-ep08) | 1, 2 |
| 9 | [Laplace dan fungsi alih](#sl-ep09) | 3 |
| 10 | [Pemodelan RLC dari KVL](#sl-ep10) | 3 |
| 11 | [Pole dan respons waktu RLC](#sl-ep11) | 3 |
| 12 | [Respons frekuensi dan filter](#sl-ep12) | 3, 4 |
| 13 | [Ruang keadaan RLC](#sl-ep13) | 3 |
| 14 | [Tiga implementasi RLC di Simulink](#sl-ep14) | 3, 4 |
| 15 | [Validasi model motor DC](#sl-ep15) | 4 |
| 16 | [Klinik UAS integratif](#sl-ep16) | 3, 4 |

## SL-EP01

### Isyarat kontinu dan diskrit

**Target belajar.** Membaca amplitudo, periode, satuan, dan indeks sampel.

**Aset.** Kurva sinus, stem plot, dan panel empat isyarat dasar. Generate data dari persamaan yang ditampilkan.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP01-S01 | 00:00–00:25 | Pernah lihat gelombang mulus di osiloskop? Begitu datanya disimpan, yang muncul malah deretan angka. Dari mana angka-angka itu datang? | Buka dengan kurva dan titik sampel dari sumber yang sama; beri label waktu dan volt. |
| SL-EP01-S02 | 00:25–01:20 | Di garis biru, kamu bisa membaca tegangan kapan saja. Di grafik sebelahnya, kamu hanya bisa membaca titik yang sempat dicatat. Nomor tiap titik itulah indeks sampel. | Ubah sumbu dari t ke n; pasangkan t=nTs dan pertahankan level amplitudo. |
| SL-EP01-S03 | 01:20–02:25 | Bayangkan gelombangnya berulang dua kali dalam satu detik. Berarti dari satu puncak ke puncak berikutnya, kita menunggu setengah detik. | Tampilkan x(t)=2 sin(4πt) V; ukur puncak 2 V dan periode 0,5 s dengan kursor. |
| SL-EP01-S04 | 02:25–03:35 | Kita catat tegangannya setiap seperdelapan detik. Mulai dari nol volt, lalu kena puncak dua volt, kembali ke nol, dan sampai ke lembah minus dua volt. | Bangun stem plot [0,2,0,−2,0]; sorot satu sampel setiap seperempat periode. |
| SL-EP01-S05 | 03:35–04:50 | Pulsa menyala selama selang waktu tertentu. Impuls satuan pada grafik diskrit cuma punya satu batang di indeks nol. Untuk impuls Dirac pada waktu kontinu, angka satu di dekat panah menunjukkan luasnya. | Bandingkan langkah, pulsa dan impuls dengan panel terpisah; gambar Dirac sebagai panah berlabel luas. |
| SL-EP01-S06 | 04:50–05:30 | Tadi jarak antarsampel seperdelapan detik. Kalau jaraknya kita buat setengah dari itu, berapa sampel yang masuk dalam satu periode? | Jeda, lalu tampilkan 8 sampel per periode; lanjutkan ke operasi waktu. |

## SL-EP02

### Operasi isyarat

**Target belajar.** Memprediksi bentuk sinyal hasil pergeseran, pembalikan, dan penskalaan.

**Aset.** Pulsa acuan, sumbu waktu tetap, dan anotasi titik perubahan.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP02-S01 | 00:00–00:25 | Pulsa ini awalnya menyala dari detik nol sampai detik dua. Kalau di rumusnya t kita ganti dengan t kurang dua, pulsanya muncul lebih cepat atau lebih lambat? | Tampilkan x(t) aktif pada 0 sampai 2 s dan opsi posisi keluaran. |
| SL-EP02-S02 | 00:25–01:20 | Coba kalikan nilainya dengan dua. Pulsa yang tadinya setinggi satu volt sekarang jadi dua volt. Tepi kiri dan kanannya tetap di tempat semula. | Tampilkan x(t), −x(t), 2x(t); overlay garis referensi. |
| SL-EP02-S03 | 01:20–02:25 | Untuk mencari tepi kiri yang baru, lihat kapan t kurang dua bernilai nol. Itu terjadi di detik dua. Jadi pulsa mulai dua detik lebih lambat. | Animasikan x(t−2) dengan titik tepi pindah ke 2 dan 4. |
| SL-EP02-S04 | 02:25–03:35 | Sekarang masukkan dua kali t. Bagian dalam kurung sudah mencapai dua saat t baru satu detik. Pulsa pun selesai dalam separuh waktu. | Bandingkan x(2t) dan x(−t); sorot interval dan orientasi. |
| SL-EP02-S05 | 03:35–04:50 | Kita cari kedua tepinya. Dua kali t kurang empat harus bernilai nol di awal dan dua di akhir. Jadi pulsanya aktif dari detik dua sampai detik tiga. | Tulis 0≤2t−4≤2; buka hasil [2,3] setelah prediksi. |
| SL-EP02-S06 | 04:50–05:30 | Sekarang coba balik waktunya. Pada x dari satu kurang t, ke mana tepi di detik nol dan tepi di detik dua pindah? | Jeda, tampilkan [−1,1]; jelaskan cara memakai titik jangkar untuk pertemuan berikutnya. |

## SL-EP03

### Sistem dan sifatnya

**Target belajar.** Mengklasifikasikan sistem memakai uji atau contoh penyangkal.

**Aset.** Diagram blok dan plot saturasi. Gunakan satu skala yang sama pada kedua panel.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP03-S01 | 00:00–00:25 | Masukkan dua sinyal kecil secara terpisah. Masing-masing lolos. Sekarang jumlahkan dulu, baru masukkan. Kenapa kali ini puncaknya terpotong? | Overlay input dan output saturasi pada ±1 V. |
| SL-EP03-S02 | 00:25–01:20 | Anggap sistem ini sebuah kotak dengan aturan. Sinyal masuk lewat kiri, hasilnya keluar di kanan. Kita bisa mengenali sifat aturannya dari cara hasil itu berubah. | Diagram blok x→T→y; tampilkan sistem penunda dan penguat. |
| SL-EP03-S03 | 01:20–02:25 | Masing-masing masukan besarnya nol koma tujuh lima volt. Kalau dijumlahkan dulu, alat membatasi hasilnya ke satu volt. Kalau diproses satu per satu lalu dijumlahkan, hasilnya satu koma lima volt. Ini contoh sistem yang gagal uji linearitas. | Split screen: Sat(1,5)=1 dan Sat(0,75)+Sat(0,75)=1,5. |
| SL-EP03-S04 | 02:25–03:35 | Coba tunda sinyal sebelum masuk. Lalu, pada percobaan kedua, tunda hasilnya saja. Kalau kedua grafik akhirnya selalu sama, sistemnya invarian waktu. | Uji y[n]=n x[n] dengan impuls dan pergeseran satu sampel. |
| SL-EP03-S05 | 03:35–04:50 | Sekarang lihat sampel mana yang dipakai. Perlu data lama? Perlu data berikutnya? Lalu beri masukan yang nilainya terbatas dan cek apakah hasilnya juga selalu terbatas. | Bandingkan x[n+1] dengan (x[n]+x[n−1])/2 untuk kausalitas, memori dan BIBO. |
| SL-EP03-S06 | 04:50–05:30 | Aturannya sederhana. Ambil satu sampel sebelumnya, lalu kalikan dua. Dari aturan ini, bisakah kamu menjelaskan sifat sistemnya satu per satu? | Jeda; buka alasan tiap sifat dan tandai adanya memori. |

## SL-EP04

### LTI dan respons impuls

**Target belajar.** Merekonstruksi keluaran dari salinan respons impuls.

**Aset.** Stem plot x, h, dua kontribusi, dan y. Jaga warna yang sama saat kontribusi berpindah.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP04-S01 | 00:00–00:25 | Kalau kita tahu respons sistem terhadap satu ketukan, bisakah kita menebak hasilnya saat ada beberapa ketukan? | Tampilkan impuls digital yang memicu deret respons. |
| SL-EP04-S02 | 00:25–01:20 | Mulai saat sistem belum menyimpan energi. Beri satu impuls satuan. Sinyal yang keluar kita sebut respons impuls. | Diagram δ[n] → LTI → h[n]. Plot h[0]=1 dan h[1]=0,5, dengan sampel lain nol. |
| SL-EP04-S03 | 01:20–02:25 | Lihat dua batang pada grafik masukan. Anggap masing-masing batang sebagai satu impuls. Tinggi batang menentukan bobotnya, dan posisi batang menentukan kapan impuls diberikan. | Tulis x[n]=2δ[n]−δ[n−2]; beri warna berbeda pada tiap impuls. |
| SL-EP04-S04 | 02:25–03:35 | Kalau sistemnya invarian waktu, ketukan yang datang belakangan memberi respons yang ikut mundur. Kalau sistemnya linear, kita bisa mengalikan tiap respons sesuai tinggi ketukan lalu menjumlahkannya. | Animasikan 2h[n] dan −h[n−2] pada grid indeks yang sama. |
| SL-EP04-S05 | 03:35–04:50 | Di setiap indeks, lihat berapa nilai dari respons pertama dan respons kedua. Jumlah itu yang kita gambar sebagai keluaran. | Reveal y[0..3]=[2;1;−1;−0,5] dengan penjumlahan vertikal. |
| SL-EP04-S06 | 04:50–05:30 | Sekarang majukan ketukan kedua satu sampel. Di indeks mana kedua respons bertemu setelah digeser? | Tampilkan prediksi dan hasil [2;0;−0,5]; perkenalkan konvolusi. |

## SL-EP05

### Konvolusi diskrit

**Target belajar.** Menghitung konvolusi sekaligus menentukan indeks keluaran.

**Aset.** Grid indeks, tabel produk, serta rekaman layar MATLAB.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP05-S01 | 00:00–00:25 | Sensor hanya melonjak selama satu sampel. Kenapa hasil filternya masih berubah beberapa sampel setelah lonjakan itu? | Tampilkan lonjakan 3 satuan dan tiga keluaran 1 satuan. |
| SL-EP05-S02 | 00:25–01:20 | Untuk menghitung satu batang keluaran, balik deret h, lalu geser ke indeks yang sedang kita hitung. Kalikan batang yang bertemu, kemudian jumlahkan. | Gerakkan h[n−k] di atas grid k; sorot bagian yang bertumpuk. |
| SL-EP05-S03 | 01:20–02:25 | Masukan kita berupa dua sampel berturut-turut. Filternya merata-ratakan tiga sampel. Mari lihat kapan jendela tiga sampel itu mulai mengenai pulsa. | Tampilkan x[0..1]=[3;3], h[0..2]=[1/3;1/3;1/3]. |
| SL-EP05-S04 | 02:25–03:35 | Kita hitung empat posisi. Satu per satu, tandai pasangan yang bertemu dan masukkan jumlah hasil kalinya ke tabel. | Perlihatkan jumlah produk untuk n=0,1,2,3 sehingga y=[1;2;2;1]. |
| SL-EP05-S05 | 03:35–04:50 | Cocokkan keempat nilai dengan hasil MATLAB. Setelah itu, beri indeks pada setiap nilai supaya grafiknya mulai di posisi yang benar. | Screen capture conv([3 3],ones(1,3)/3); beri anotasi panjang 2+3−1. |
| SL-EP05-S06 | 04:50–05:30 | Kalau pulsa mulai satu sampel lebih awal, coba prediksi hasilnya. Apakah tinggi batangnya berubah? Bagaimana dengan posisinya? | Jeda dan tampilkan deret yang sama dengan indeks keluaran −1 sampai 2. |

## SL-EP06

### Konvolusi kontinu

**Target belajar.** Menyusun batas integral berdasarkan tumpang tindih dua pulsa.

**Aset.** Panel overlap dan plot hasil analitik/numerik. Gunakan kisi waktu simetris yang cukup panjang untuk menampilkan nol di kedua sisi.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP06-S01 | 00:00–00:25 | Masukannya dua pulsa berbentuk kotak, tetapi hasil konvolusinya segitiga. Dari mana datangnya sisi yang miring itu? | Animasi dua pulsa dan luas overlap yang membesar lalu mengecil. |
| SL-EP06-S02 | 00:25–01:20 | Bayangkan kita menggeser satu pulsa di atas pulsa yang lain. Waktu t menentukan posisinya. Di setiap posisi, kita hitung luas hasil kali sepanjang sumbu tau. | Tampilkan y(t)=∫x(τ)h(t−τ)dτ; beri label t dan τ dengan warna berbeda. |
| SL-EP06-S03 | 01:20–02:25 | Kedua pulsa tingginya satu dan lebarnya satu detik. Selama keduanya bertumpuk, hasil kalinya satu. Jadi cukup ukur panjang bagian yang bertumpuk. | Geser interval [t−1,t] melewati [0,1]; tandai max dan min batas. |
| SL-EP06-S04 | 02:25–03:35 | Selama detik pertama, daerah yang bertumpuk makin panjang. Di detik satu kedua pulsa bertumpuk penuh. Setelah itu daerahnya menyusut sampai habis. | Buka fungsi potongan: 0 di luar [0,2], t pada [0,1], 2−t pada [1,2]. |
| SL-EP06-S05 | 03:35–04:50 | Untuk mendekati luas dengan komputer, pecah daerahnya menjadi potongan kecil. Kalikan tinggi tiap potongan dengan interval sampelnya, lalu jumlahkan. | Overlay grafik analitik dan conv numerik × Δt; perhalus grid dan amati galat. |
| SL-EP06-S06 | 04:50–05:30 | Kalau pulsa kedua lebarnya dua detik, apa yang terjadi saat pulsa pendek berada seluruhnya di dalam pulsa panjang? | Jeda; tunjukkan trapesium dengan plateau dari 1 sampai 2 s. |

## SL-EP07

### RC dan respons orde satu

**Target belajar.** Memisahkan kontribusi masukan dan tegangan awal serta membaca konstanta waktu.

**Aset.** Skema RC, plot kontribusi kondisi awal dan masukan, serta kursor konstanta waktu.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP07-S01 | 00:00–00:25 | Kita sambungkan dua kapasitor ke sumber yang sama. Yang satu sudah menyimpan tegangan. Dari titik mana masing-masing kurva mulai bergerak? | Tampilkan dua kurva yang menuju 1 V dari 0 dan 0,5 V. |
| SL-EP07-S02 | 00:25–01:20 | Lihat selisih tegangan sumber dan tegangan kapasitor. Selisih itu jatuh pada resistor dan menentukan arus yang mengisi kapasitor. | Gambar RC; turunkan RC dvC/dt+vC=u dengan KVL. |
| SL-EP07-S03 | 01:20–02:25 | Pakai resistor sepuluh kiloohm dan kapasitor seratus mikrofarad. Kalau keduanya dikalikan, konstanta waktunya satu detik. | Tampilkan τ=RC=1 s dan tandai respons zero-state mencapai 0,632 V pada t=τ. |
| SL-EP07-S04 | 02:25–03:35 | Kapasitor yang sudah terisi mulai dari tegangan awalnya. Pengaruh tegangan awal itu makin kecil seiring waktu. | Pisahkan 1−e^(−t) dan vC(0)e^(−t), lalu jumlahkan. |
| SL-EP07-S05 | 03:35–04:50 | Untuk kapasitor yang mulai dari nol, kita bisa hitung respons langkah dengan konvolusi. Coba bandingkan hasilnya dengan kurva dari persamaan RC. | Overlay hasil integral/simulasi; beri label h(t)=e^(−t/τ)/τ untuk t≥0. |
| SL-EP07-S06 | 04:50–05:30 | Kalau kapasitor sudah satu volt dan sumbernya juga satu volt, berapa selisih tegangannya? Kira-kira seperti apa garis pada grafik? | Jeda, tampilkan garis datar 1 V, lalu hubungkan ke analisis Laplace. |

## SL-EP08

### Klinik UTS

**Target belajar.** Mengerjakan soal latihan isyarat, sifat sistem, dan konvolusi dengan alasan.

**Aset.** Tiga kartu latihan dan overlay jawaban. Siapkan jeda prediksi sekitar 8–10 detik pada latihan mandiri.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP08-S01 | 00:00–00:25 | Kita cek tiga soal yang sering bikin jawaban meleset. Siapkan sketsa kecil dan coba jawab sebelum hasilnya muncul. | Buka dengan grafik bergeser, diagram sistem dan tabel indeks. |
| SL-EP08-S02 | 00:25–01:20 | Mulai dari dua sinyal langkah. Yang pertama menyala di detik minus dua. Yang kedua mulai di detik nol dan dikurangkan. Di bagian mana selisihnya masih bernilai satu? | Jeda; gambar pulsa aktif dari −2 sampai 0. |
| SL-EP08-S03 | 01:20–02:25 | Sekarang bayangkan sistem yang menguadratkan masukan. Bandingkan kuadrat dari dua masukan yang dijumlahkan dengan hasil kuadrat masing-masing yang baru dijumlahkan belakangan. | Uji y=x² untuk dua masukan bernilai 1; tampilkan 4 vs 2. |
| SL-EP08-S04 | 02:25–03:35 | Sebelum menghitung konvolusi, cari dulu posisi paling awal dan paling akhir ketika batang masukan dan respons impuls bisa bertemu. | Latihan x[−1..0]=[1;2], h[0..1]=[1;1]; buka y[−1..1]=[1;3;2]. |
| SL-EP08-S05 | 03:35–04:50 | Di luar rentang itu, setiap pasangan punya setidaknya satu nilai nol. Jadi jumlah hasil kalinya juga nol. | Bedah contoh solusi keliru yang melaporkan n=0..2; perbaiki sumbu. |
| SL-EP08-S06 | 04:50–05:30 | Sekarang coba sendiri dengan dua koefisien filter, satu dan minus satu. Hitung keluarannya per indeks dan cek posisi batang pertama. | Jeda lalu tampilkan [1;1;−2] untuk indeks −1 sampai 1; ajak ulangi tanpa melihat solusi. |

## SL-EP09

### Laplace dan fungsi alih

**Target belajar.** Menurunkan G(s), membaca pole, dan mempertahankan suku kondisi awal pada respons total.

**Aset.** Layout persamaan dua panel, bidang s, dan plot respons RC dari episode 07.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP09-S01 | 00:00–00:25 | Transformasi Laplace membuat persamaan turunan lebih mudah diolah. Tapi ke mana perginya tegangan yang sudah tersimpan di kapasitor? | Split screen persamaan RC dan bentuk domain s. |
| SL-EP09-S02 | 00:25–01:20 | Saat turunan tegangan ditransformasikan, hasilnya s kali V, dikurangi tegangan awal. Suku terakhir membawa kondisi kapasitor saat pengamatan dimulai. | Tuliskan L{dvC/dt}=sVC−vC(0); sorot kontribusi itu sendiri. |
| SL-EP09-S03 | 01:20–02:25 | Untuk mencari fungsi alih, mulai dari keadaan awal nol. Setelah disusun ulang, bagi tegangan keluaran dalam domain s dengan tegangan masukannya. | Turunkan G(s)=1/(τs+1); tandai pole −1/τ dan tidak ada zero hingga. |
| SL-EP09-S04 | 02:25–03:35 | Untuk langkah satu volt, masukkan satu per s. Lalu pecah hasilnya menjadi suku-suku yang bisa kita ubah kembali menjadi kurva terhadap waktu. | Bangun VC(s)=1/[s(τs+1)]; cocokkan dengan 1−e^(−t/τ). |
| SL-EP09-S05 | 03:35–04:50 | Kalau kapasitor sudah terisi, tegangan awal menambah satu komponen pada keluaran. Komponen itu meluruh seiring waktu. | Tampilkan τvC(0)/(τs+1); overlay respons awal pada kasus RC EP07. |
| SL-EP09-S06 | 04:50–05:30 | Sekarang gandakan konstanta waktunya. Coba prediksi ke mana pole berpindah, lalu lihat apakah kurvanya mendekati nilai akhir lebih cepat atau lebih lambat. | Reveal pole mendekat nol dan kurva melambat; hubungkan ke RLC. |

## SL-EP10

### Pemodelan RLC dari KVL

**Target belajar.** Menurunkan model orde dua dan membandingkan dua fungsi alih untuk keluaran berbeda.

**Aset.** Skema RLC dengan polaritas dan arah arus, papan persamaan, serta dua grafik keluaran.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP10-S01 | 00:00–00:25 | Kita beri satu rangkaian RLC masukan yang sama. Grafik tegangan kapasitor dan grafik arusnya ternyata berbeda. Mari lihat dari mana bedanya. | Tampilkan skema RLC dan overlay vC serta iL dalam panel bersatuan terpisah. |
| SL-EP10-S02 | 00:25–01:20 | Tandai dulu tegangan sumber dan arah arus. Ikuti arah itu saat menentukan polaritas di resistor, induktor, dan kapasitor. | Highlight u=vR+vL+vC; tulis komponen satu per satu. |
| SL-EP10-S03 | 01:20–02:25 | Ketiga komponen tersusun seri, jadi arusnya sama. Di kapasitor, arus itu sama dengan kapasitansi dikali laju perubahan tegangannya. | Substitusi hingga LCvC''+RCvC'+vC=u. |
| SL-EP10-S04 | 02:25–03:35 | Mulai dari kondisi awal nol. Saat fungsi alih arus dan tegangan kapasitor ditulis, lihat bagian bawah pecahannya. Penyebutnya sama. | Buka Gv=1/(LCs²+RCs+1) dan Gi=Cs/(LCs²+RCs+1); beri label satuan. |
| SL-EP10-S05 | 03:35–04:50 | Beri masukan langkah satu volt. Amati tegangan kapasitor dan arus seri sampai keduanya mendekati nilai akhirnya. | Tampilkan vC→1 V dan iL→0 A; kaitkan dengan kapasitor pada DC. |
| SL-EP10-S06 | 04:50–05:30 | Sekarang lihat pembilang fungsi alih arus. Kenapa nilainya nol saat s sama dengan nol? Hubungkan dengan arus setelah kapasitor selesai terisi. | Jeda, hubungkan pembilang Cs ke pengamatan arus DC. |

## SL-EP11

### Pole dan respons waktu RLC

**Target belajar.** Menghubungkan perubahan R, pole, dan metrik respons langkah.

**Aset.** Gunakan ulang skema RLC. Buat bidang s dan respons langkah dari parameter yang sama, dengan rentang waktu yang memperlihatkan keadaan tunak.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP11-S01 | 00:00–00:25 | Sumbernya satu volt. Tapi lihat, tegangan kapasitor sempat naik lebih tinggi. Kenapa bisa begitu? | Freeze frame kurva overshoot; tampilkan pertukaran energi L dan C. |
| SL-EP11-S02 | 00:25–01:20 | Kita pakai induktor nol koma satu henry dan kapasitor seratus mikrofarad. Selama percobaan, kita hanya mengganti resistornya. | Tampilkan parameter; hitung R kritis = 2√(L/C) ≈ 63,25 Ω. |
| SL-EP11-S03 | 01:20–02:25 | Untuk setiap nilai resistor, cari letak kedua pole. Dari letaknya, coba tebak kurva mana yang akan berosilasi. | Bandingkan 20 Ω, R kritis eksak, dan 100 Ω pada bidang s dengan skala tetap. |
| SL-EP11-S04 | 02:25–03:35 | Sekarang bandingkan grafiknya. Perhatikan dua hal, seberapa tinggi tegangan sempat melewati nilai akhir dan berapa lama sampai kurvanya menetap. | Overlay tiga kurva langkah; tandai tegangan puncak dan pita 2% (0,98–1,02 V). |
| SL-EP11-S05 | 03:35–04:50 | Pada dua puluh ohm, model memperkirakan tegangan puncak sekitar satu koma tiga lima volt. Cocokkan dengan titik tertinggi di grafik. | Cocokkan nilai analitik dari rasio redaman dengan kursor simulasi yang perlu dibuat. |
| SL-EP11-S06 | 04:50–05:30 | Kalau tegangan sama sekali tidak boleh melewati satu volt, pilihan resistor mana yang masih memberi respons paling cepat dari ketiganya? | Jeda; bandingkan waktu tunak dua kurva monoton dengan pita yang sama. |

## SL-EP12

### Respons frekuensi dan filter

**Target belajar.** Menafsirkan besaran, fase, dan kemungkinan resonansi dari Bode.

**Aset.** Grafik Bode dari model matematis, pasangan sinus, dan kursor tersinkron berdasarkan frekuensi.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP12-S01 | 00:00–00:25 | Kita putar frekuensi masukan sambil menjaga amplitudonya tetap. Kenapa keluaran makin kecil pada frekuensi tertentu? | Sweep sinus beramplitudo tetap melalui RC; plot masukan dan keluaran. |
| SL-EP12-S02 | 00:25–01:20 | Tunggu sampai bagian transiennya reda. Pada sistem linear yang invarian waktu dan stabil ini, keluaran tetap berosilasi pada frekuensi masukan. Tinggi dan fasenya bisa berubah. | Tunjukkan penguatan dan pergeseran fase setelah bagian transien. |
| SL-EP12-S03 | 01:20–02:25 | Untuk RC ini, frekuensi potongnya satu dibagi dua pi R C. Tandai titik itu dulu supaya kita punya patokan saat menggeser frekuensi. | Gunakan R=1 kΩ, C=1 µF; tandai sekitar 159 Hz, −3,01 dB dan −45°. |
| SL-EP12-S04 | 02:25–03:35 | Bandingkan grafik pada sepersepuluh frekuensi potong dan sepuluh kali frekuensi potong. Perhatikan perubahan amplitudonya. | Animasi kursor Bode; tampilkan sinus keluaran pada dua kondisi. |
| SL-EP12-S05 | 03:35–04:50 | Sekarang pindah ke RLC. Kalau redamannya cukup rendah, ada rentang frekuensi tempat responsnya mencapai puncak. | Bandingkan R=20 Ω dan R kritis untuk keluaran vC; bedakan frekuensi natural dari lokasi puncak. |
| SL-EP12-S06 | 04:50–05:30 | Kembali ke RC. Jika masukan berpuncak satu volt dan tepat di frekuensi potong, berapa volt tinggi puncak keluarannya? | Reveal sekitar 0,707 V; lanjutkan ke variabel internal. |

## SL-EP13

### Ruang keadaan RLC

**Target belajar.** Menentukan keadaan fisik, matriks A B C D, dan kondisi awal.

**Aset.** Skema RLC, matriks yang tampil bertahap, serta grafik dari dua vektor kondisi awal.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP13-S01 | 00:00–00:25 | Dua kapasitor sekarang sama-sama satu volt. Kalau arus induktornya berbeda, apakah kedua tegangannya nanti masih mengikuti kurva yang sama? | Tampilkan dua model yang berbeda arus induktor awalnya. |
| SL-EP13-S02 | 00:25–01:20 | Di rangkaian ini, model perlu tahu dua nilai untuk memprediksi langkah berikutnya. Yang pertama arus induktor, yang kedua tegangan kapasitor. | Sorot L dan C; tulis x=[iL,vC]ᵀ. |
| SL-EP13-S03 | 01:20–02:25 | Tulis dulu persamaan laju perubahan arus, lalu laju perubahan tegangan. Ambil koefisien tiap variabel dan tempatkan pada baris yang sesuai. | Reveal di/dt=(u−Ri−vC)/L dan dvC/dt=i/C, kemudian bentuk A dan B. |
| SL-EP13-S04 | 02:25–03:35 | Setelah modelnya jadi, kita pilih apa yang mau ditampilkan. Scope bisa menampilkan tegangan saja, atau arus dan tegangan sekaligus. | Untuk vC tampilkan C_out=[0 1], D=0; untuk dua keluaran tampilkan I₂ dan D nol. |
| SL-EP13-S05 | 03:35–04:50 | Matikan masukan dan beri kedua kapasitor tegangan awal yang sama. Ubah hanya arus awal induktor, lalu lihat bagaimana kedua kurva mulai berpisah. | Plot x(0)=[0 A;0,5 V] dan [0,01 A;0,5 V]; sorot kemiringan awal 0 dan 100 V/s. |
| SL-EP13-S06 | 04:50–05:30 | Kalau Scope hanya perlu membaca arus, angka berapa yang kamu taruh di posisi arus dan di posisi tegangan pada matriks keluaran? | Jeda dan buka [1 0]; sambungkan ke blok State-Space. |

## SL-EP14

### Tiga implementasi RLC di Simulink

**Target belajar.** Membangun dan membandingkan tiga realisasi model dengan uji yang setara.

**Aset.** Model Simulink tiga jalur, rekaman layar yang diperbesar pada dialog blok, serta ekspor data keluaran untuk cek numerik.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP14-S01 | 00:00–00:25 | Ini tiga diagram Simulink untuk rangkaian RLC yang sama. Bisakah ketiganya menghasilkan kurva tegangan yang bertumpuk? | Tampilkan tiga jalur paralel menuju satu Scope. |
| SL-EP14-S02 | 00:25–01:20 | Samakan dulu parameter, masukan Step, kondisi awal nol, dan besaran yang masuk ke Scope. Sekarang kita bisa membandingkan ketiga model. | Screen capture pengaturan L=0,1 H, C=100 µF, R=20 Ω, Step 1 V pada t=0. |
| SL-EP14-S03 | 01:20–02:25 | Mulai dari blok Integrator. Untuk tiap variabel keadaan, hitung turunannya dulu. Keluaran integrator memberi nilai variabel itu kembali. | Bangun dua integrator, penjumlahan u−Ri−vC, dan gain 1/L serta 1/C. |
| SL-EP14-S04 | 02:25–03:35 | Di blok Transfer Fcn, masukkan koefisien penyebut mulai dari pangkat s tertinggi, sampai suku konstan. | Sorot numerator [1] dan denominator [L*C R*C 1]. |
| SL-EP14-S05 | 03:35–04:50 | Sekarang masukkan matriks ke blok State-Space. Jalankan ketiga model dan lihat apakah garisnya bertumpuk di Scope. | Tunjukkan C_out=[0 1], D=0; rekam Scope, bandingkan selisih maksimum pada kisi waktu yang sama. |
| SL-EP14-S06 | 04:50–05:30 | Pada model Integrator dan State-Space dengan variabel fisik, atur tegangan awal kapasitor menjadi setengah volt. Bandingkan bagaimana kedua grafik dimulai. | Jeda untuk prediksi; bandingkan Integrator dan State-Space dengan baseline fungsi alih kondisi awal nol. |

## SL-EP15

### Validasi model motor DC

**Target belajar.** Memeriksa model nominal dan skenario gangguan memakai acuan analitik.

**Aset.** Skema motor, model simulasi dengan dua masukan, plot langkah gangguan, dan tabel nilai acuan. Semua parameter adalah contoh simulasi.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP15-S01 | 00:00–00:25 | Tegangan motor kita tahan tetap. Begitu beban bertambah, kecepatannya turun dan arusnya naik. Apa yang menghubungkan keduanya? | Tampilkan input tegangan tetap, step torsi, dan dua panel keluaran. |
| SL-EP15-S02 | 00:25–01:20 | Lihat dua sisi model ini. Arus menghasilkan torsi. Saat motor berputar, kecepatannya juga menentukan tegangan balik yang memengaruhi arus. | Gambar jangkar dan poros; tulis L di/dt=u−Ri−Keω dan J dω/dt=Kti−bω−TL. |
| SL-EP15-S03 | 01:20–02:25 | Sebelum membuka simulasi, cari nilai yang akan dicapai setelah semuanya tenang. Caranya, setel laju perubahan arus dan kecepatan menjadi nol. | Tampilkan u=6 V, R=2 Ω, Ke=Kt=0,1 dalam SI, b=0,01; peroleh baseline ω=20 rad/s, i=2 A. |
| SL-EP15-S04 | 02:25–03:35 | Sekarang tambahkan beban nol koma satu newton meter. Amati apa yang berubah pada grafik arus dan pada grafik kecepatan. | Set L=0,05 H dan J=0,01 kg·m²; jalankan step beban setelah nominal mendekati tunak; target baru 13,33 rad/s dan 2,33 A. |
| SL-EP15-S05 | 03:35–04:50 | Ambil nilai di ujung grafik dan bandingkan dengan hasil hitungan. Kalau kurva masih bergerak, beri simulasi waktu lebih lama sebelum menyimpulkan. | Overlay garis target; tabel berisi hasil simulasi setelah direkam dan galat relatif terhadap target. |
| SL-EP15-S06 | 04:50–05:30 | Pilih motor, rangkaian RLC, atau filter sensor. Buat satu prediksi yang bisa dihitung tangan, lalu gunakan prediksi itu untuk memeriksa modelmu. | Tampilkan format pengumpulan: asumsi, model, dua skenario, grafik, dan interpretasi. |

## SL-EP16

### Klinik UAS integratif

**Target belajar.** Membaca diagram baru, menyusun model, dan memeriksa konsistensi hasil.

**Aset.** Skema RL, dua grafik kandidat, dan kartu pembahasan. Beri jeda sebelum setiap solusi.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP16-S01 | 00:00–00:25 | Simulasi sudah menghasilkan grafik. Dari rangkaian RL ini, apa yang bisa kita hitung untuk mengecek apakah grafik itu benar? | Tampilkan RL seri dengan keluaran tegangan resistor dan dua grafik kandidat. |
| SL-EP16-S02 | 00:25–01:20 | Tandai arus sebagai variabel keadaan. Untuk percobaan pertama, kita juga membaca arus sebagai keluaran. Tulis satuannya sebelum mulai menghitung. | Sorot iL dan y=RiL; tulis Ldi/dt+Ri=u. |
| SL-EP16-S03 | 01:20–02:25 | Mulai dari arus awal nol. Pakai persamaan rangkaian yang sama untuk menulis fungsi alih dan model ruang keadaan. | Reveal G(s)=R/(Ls+R) serta A=−R/L, B=1/L, C=R, D=0. |
| SL-EP16-S04 | 02:25–03:35 | Dengan resistor empat ohm dan induktor dua henry, beri sumber langkah satu volt. Prediksi dari mana kurva arus mulai, seberapa cepat naik, dan di mana akhirnya. | Tandai τ=0,5 s, y(0+)=0 dan y(∞)=1 V; cek y(0,5)≈0,632 V. |
| SL-EP16-S05 | 03:35–04:50 | Sekarang mulai dari arus nol koma satu ampere. Bandingkan titik awal dan nilai akhirnya dengan percobaan tadi. | Tampilkan y(0+)=0,4 V dan y(t)=1−0,6e^(−2t); singkirkan grafik kandidat yang salah dengan alasan numerik. |
| SL-EP16-S06 | 04:50–05:30 | Terakhir, pindahkan pengukuran dari arus ke tegangan induktor. Coba tebak nilai awal dan nilai akhirnya sebelum melihat Scope. | Jeda; tampilkan G(s)=Ls/(Ls+R), respons langkah kondisi awal nol e^(−2t), dan cek nilai awal/akhir. |

