# Storyboard Video Pembelajaran Sistem Linear

Satu episode untuk setiap pertemuan. Audiensnya mahasiswa Teknik Elektro yang sudah mengenal kalkulus, rangkaian dasar, dan persamaan diferensial. Format editorial 16:9, 1920 × 1080, 30 fps, bahasa Indonesia, dengan subtitel. Estimasi **5 menit 30 detik per episode** dipilih untuk video pendamping kuliah. EP08 dan EP16 berisi klinik dengan soal latihan orisinal sebelum asesmen.

## Arahan produksi

- Acuan GitHub: [VidPro WORKFLOW v2.0](../../WORKFLOW.md) dan [config explainer-youtube](../../config/explainer-youtube.json). Tahap storyboard mengikuti pola PLAN. Dokumen seri ini menyimpan rencana editorial, dengan paket per episode disusun ketika episode dipilih untuk produksi.
- Gunakan susunan `SL-EP01` sampai `SL-EP16`. Setiap tabel berisi enam **sekuens**. Gunakan ID sekuens sebagai induk ID shot, misalnya `SL-EP05-S04-01`. Ketika menulis narasi lengkap per shot, targetkan 5–7 detik jika cocok dengan isi. Timecode di sini merupakan estimasi alokasi setiap sekuens. Susun timeline akhir dari pengukuran WAV per shot.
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
| SL-EP01-S01 | 00:00–00:25 | Kenapa satu gelombang bisa terlihat berbeda di layar osiloskop dan di file sensor? | Buka dengan kurva dan titik sampel dari sumber yang sama; beri label waktu dan volt. |
| SL-EP01-S02 | 00:25–01:20 | Waktu kontinu bisa mengambil setiap nilai waktu; deret diskrit dibaca pada indeks n. | Ubah sumbu dari t ke n; pasangkan t=nTs dan pertahankan level amplitudo. |
| SL-EP01-S03 | 01:20–02:25 | Ambil sinus 2 hertz. Satu putaran penuh memerlukan setengah detik. | Tampilkan x(t)=2 sin(4πt) V; ukur puncak 2 V dan periode 0,5 s dengan kursor. |
| SL-EP01-S04 | 02:25–03:35 | Dengan interval 0,125 detik, sampel pertamanya nol, dua, nol, minus dua. | Bangun stem plot [0,2,0,−2,0]; sorot satu sampel setiap seperempat periode. |
| SL-EP01-S05 | 03:35–04:50 | Pulsa punya durasi. Impuls satuan diskrit bernilai satu pada indeks nol. Impuls Dirac kontinu ideal dinyatakan dengan luas satu. | Bandingkan langkah, pulsa dan impuls dengan panel terpisah; gambar Dirac sebagai panah berlabel luas. |
| SL-EP01-S06 | 04:50–05:30 | Jika interval sampelnya dibagi dua, berapa sampel per periode? | Jeda, lalu tampilkan 8 sampel per periode; lanjutkan ke operasi waktu. |

## SL-EP02

### Operasi isyarat

**Target belajar.** Memprediksi bentuk sinyal hasil pergeseran, pembalikan, dan penskalaan.

**Aset.** Pulsa acuan, sumbu waktu tetap, dan anotasi titik perubahan.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP02-S01 | 00:00–00:25 | Pulsa ini harus pindah ke mana ketika waktu di dalam persamaannya berubah? | Tampilkan x(t) aktif pada 0 sampai 2 s dan opsi posisi keluaran. |
| SL-EP02-S02 | 00:25–01:20 | Ubah amplitudo dengan mengalikan nilai pada sumbu vertikal. | Tampilkan x(t), −x(t), 2x(t); overlay garis referensi. |
| SL-EP02-S03 | 01:20–02:25 | Untuk menggeser, cari waktu saat argumen mencapai titik perubahan semula. | Animasikan x(t−2) dengan titik tepi pindah ke 2 dan 4. |
| SL-EP02-S04 | 02:25–03:35 | Dua kali waktu membuat pulsa selesai dua kali lebih cepat. | Bandingkan x(2t) dan x(−t); sorot interval dan orientasi. |
| SL-EP02-S05 | 03:35–04:50 | Pada x(2t−4), tepi masuk saat argumen nol dan tepi keluar saat argumen dua. | Tulis 0≤2t−4≤2; buka hasil [2,3] setelah prediksi. |
| SL-EP02-S06 | 04:50–05:30 | Gambarkan x(−t+1) dan tandai kedua tepinya. | Jeda, tampilkan [−1,1]; jelaskan cara memakai titik jangkar untuk pertemuan berikutnya. |

## SL-EP03

### Sistem dan sifatnya

**Target belajar.** Mengklasifikasikan sistem memakai uji atau contoh penyangkal.

**Aset.** Diagram blok dan plot saturasi. Gunakan satu skala yang sama pada kedua panel.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP03-S01 | 00:00–00:25 | Mengapa dua sinyal kecil bisa melewati penguat, tetapi jumlahnya terpotong? | Overlay input dan output saturasi pada ±1 V. |
| SL-EP03-S02 | 00:25–01:20 | Sistem menghubungkan masukan dengan keluaran. Kita akan menguji apa yang berubah jika masukan diubah. | Diagram blok x→T→y; tampilkan sistem penunda dan penguat. |
| SL-EP03-S03 | 01:20–02:25 | Pada saturasi, dua masukan 0,75 dijumlahkan sebelum dan setelah sistem. | Split screen: Sat(1,5)=1 dan Sat(0,75)+Sat(0,75)=1,5. |
| SL-EP03-S04 | 02:25–03:35 | Invariansi waktu berarti menggeser masukan dan menggeser hasil memberi keluaran yang sama. | Uji y[n]=n x[n] dengan impuls dan pergeseran satu sampel. |
| SL-EP03-S05 | 03:35–04:50 | Lihat indeks yang dipakai dan batas amplitudonya. | Bandingkan x[n+1] dengan (x[n]+x[n−1])/2 untuk kausalitas, memori dan BIBO. |
| SL-EP03-S06 | 04:50–05:30 | Apakah y[n]=2x[n−1] linear, invarian waktu, kausal, dan stabil? | Jeda; buka alasan tiap sifat dan tandai adanya memori. |

## SL-EP04

### LTI dan respons impuls

**Target belajar.** Merekonstruksi keluaran dari salinan respons impuls.

**Aset.** Stem plot x, h, dua kontribusi, dan y. Jaga warna yang sama saat kontribusi berpindah.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP04-S01 | 00:00–00:25 | Kalau karakter sistem kita ukur dengan satu ketukan, bisakah kita memprediksi respons untuk beberapa ketukan? | Tampilkan impuls digital yang memicu deret respons. |
| SL-EP04-S02 | 00:25–01:20 | Respons impuls adalah keluaran sistem saat masukannya impuls satuan dan keadaan awalnya nol. | Diagram δ[n] → LTI → h[n]. Plot h[0]=1 dan h[1]=0,5, dengan sampel lain nol. |
| SL-EP04-S03 | 01:20–02:25 | Deret dua sampel bisa kita tulis sebagai dua impuls. | Tulis x[n]=2δ[n]−δ[n−2]; beri warna berbeda pada tiap impuls. |
| SL-EP04-S04 | 02:25–03:35 | Invariansi waktu menggeser respons. Linearitas membuat kita bisa mengalikan dan menjumlahkan salinannya. | Animasikan 2h[n] dan −h[n−2] pada grid indeks yang sama. |
| SL-EP04-S05 | 03:35–04:50 | Jumlahkan kontribusi pada tiap indeks. | Reveal y[0..3]=[2;1;−1;−0,5] dengan penjumlahan vertikal. |
| SL-EP04-S06 | 04:50–05:30 | Apa yang terjadi jika impuls kedua digeser satu sampel lebih awal? | Tampilkan prediksi dan hasil [2;0;−0,5]; perkenalkan konvolusi. |

## SL-EP05

### Konvolusi diskrit

**Target belajar.** Menghitung konvolusi sekaligus menentukan indeks keluaran.

**Aset.** Grid indeks, tabel produk, serta rekaman layar MATLAB.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP05-S01 | 00:00–00:25 | Kenapa lonjakan sensor satu sampel muncul pada beberapa sampel hasil filter? | Tampilkan lonjakan 3 satuan dan tiga keluaran 1 satuan. |
| SL-EP05-S02 | 00:25–01:20 | Balik h, geser ke indeks yang sedang dihitung, lalu kalikan dan jumlahkan. | Gerakkan h[n−k] di atas grid k; sorot bagian yang bertumpuk. |
| SL-EP05-S03 | 01:20–02:25 | Pakai pulsa dua sampel dan filter rata-rata tiga sampel. | Tampilkan x[0..1]=[3;3], h[0..2]=[1/3;1/3;1/3]. |
| SL-EP05-S04 | 02:25–03:35 | Geser empat kali dan isi tabel hasilnya. | Perlihatkan jumlah produk untuk n=0,1,2,3 sehingga y=[1;2;2;1]. |
| SL-EP05-S05 | 03:35–04:50 | Periksa angka dengan MATLAB dan tempatkan kembali indeksnya. | Screen capture conv([3 3],ones(1,3)/3); beri anotasi panjang 2+3−1. |
| SL-EP05-S06 | 04:50–05:30 | Jika pulsa mulai di indeks −1, apakah angkanya berubah? | Jeda dan tampilkan deret yang sama dengan indeks keluaran −1 sampai 2. |

## SL-EP06

### Konvolusi kontinu

**Target belajar.** Menyusun batas integral berdasarkan tumpang tindih dua pulsa.

**Aset.** Panel overlap dan plot hasil analitik/numerik. Gunakan kisi waktu simetris yang cukup panjang untuk menampilkan nol di kedua sisi.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP06-S01 | 00:00–00:25 | Dua pulsa datar bisa menghasilkan segitiga. Dari mana kemiringannya? | Animasi dua pulsa dan luas overlap yang membesar lalu mengecil. |
| SL-EP06-S02 | 00:25–01:20 | Integrasi dilakukan terhadap tau. Waktu t menentukan posisi pulsa kedua. | Tampilkan y(t)=∫x(τ)h(t−τ)dτ; beri label t dan τ dengan warna berbeda. |
| SL-EP06-S03 | 01:20–02:25 | Gunakan dua pulsa beramplitudo satu yang aktif selama satu detik. | Geser interval [t−1,t] melewati [0,1]; tandai max dan min batas. |
| SL-EP06-S04 | 02:25–03:35 | Saat bergeser dari nol ke satu, panjang overlap naik. Setelah satu, panjangnya turun. | Buka fungsi potongan: 0 di luar [0,2], t pada [0,1], 2−t pada [1,2]. |
| SL-EP06-S05 | 03:35–04:50 | Dengan sampel yang rapat, jumlah produk dikalikan interval sampel mendekati integral. | Overlay grafik analitik dan conv numerik × Δt; perhalus grid dan amati galat. |
| SL-EP06-S06 | 04:50–05:30 | Prediksi hasil jika pulsa kedua berdurasi dua detik. | Jeda; tunjukkan trapesium dengan plateau dari 1 sampai 2 s. |

## SL-EP07

### RC dan respons orde satu

**Target belajar.** Memisahkan kontribusi masukan dan tegangan awal serta membaca konstanta waktu.

**Aset.** Skema RC, plot kontribusi kondisi awal dan masukan, serta kursor konstanta waktu.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP07-S01 | 00:00–00:25 | Dua kapasitor diberi tegangan yang sama. Kenapa grafiknya berangkat dari titik berbeda? | Tampilkan dua kurva yang menuju 1 V dari 0 dan 0,5 V. |
| SL-EP07-S02 | 00:25–01:20 | Arus kapasitor ditentukan oleh selisih tegangan sumber dan kapasitor. | Gambar RC; turunkan RC dvC/dt+vC=u dengan KVL. |
| SL-EP07-S03 | 01:20–02:25 | Pilih resistansi sepuluh kiloohm dan kapasitansi seratus mikrofarad. | Tampilkan τ=RC=1 s dan tandai respons zero-state mencapai 0,632 V pada t=τ. |
| SL-EP07-S04 | 02:25–03:35 | Tegangan awal ikut menyumbang respons yang meluruh. | Pisahkan 1−e^(−t) dan vC(0)e^(−t), lalu jumlahkan. |
| SL-EP07-S05 | 03:35–04:50 | Periksa kurva kondisi awal nol melalui konvolusi dengan respons impuls. | Overlay hasil integral/simulasi; beri label h(t)=e^(−t/τ)/τ untuk t≥0. |
| SL-EP07-S06 | 04:50–05:30 | Jika kondisi awalnya satu volt dan masukan satu volt, apa bentuk responsnya? | Jeda, tampilkan garis datar 1 V, lalu hubungkan ke analisis Laplace. |

## SL-EP08

### Klinik UTS

**Target belajar.** Mengerjakan soal latihan isyarat, sifat sistem, dan konvolusi dengan alasan.

**Aset.** Tiga kartu latihan dan overlay jawaban. Siapkan jeda prediksi sekitar 8–10 detik pada latihan mandiri.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP08-S01 | 00:00–00:25 | Tiga kesalahan kecil bisa mengubah jawaban sehalaman. Coba temukan masing-masing. | Buka dengan grafik bergeser, diagram sistem dan tabel indeks. |
| SL-EP08-S02 | 00:25–01:20 | Cari titik jangkar sebelum menggambar u(t+2)−u(t). | Jeda; gambar pulsa aktif dari −2 sampai 0. |
| SL-EP08-S03 | 01:20–02:25 | Apakah kuadrat dari jumlah sama dengan jumlah dari kuadrat? | Uji y=x² untuk dua masukan bernilai 1; tampilkan 4 vs 2. |
| SL-EP08-S04 | 02:25–03:35 | Untuk konvolusi, tentukan rentang sebelum menghitung nilai. | Latihan x[−1..0]=[1;2], h[0..1]=[1;1]; buka y[−1..1]=[1;3;2]. |
| SL-EP08-S05 | 03:35–04:50 | Ketika indeks tidak bertumpuk, produk yang dijumlahkan nol. | Bedah contoh solusi keliru yang melaporkan n=0..2; perbaiki sumbu. |
| SL-EP08-S06 | 04:50–05:30 | Coba soal mandiri dengan h[0..1]=[1;−1]. | Jeda lalu tampilkan [1;1;−2] untuk indeks −1 sampai 1; ajak ulangi tanpa melihat solusi. |

## SL-EP09

### Laplace dan fungsi alih

**Target belajar.** Menurunkan G(s), membaca pole, dan mempertahankan suku kondisi awal pada respons total.

**Aset.** Layout persamaan dua panel, bidang s, dan plot respons RC dari episode 07.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP09-S01 | 00:00–00:25 | Kenapa satu turunan berubah menjadi perkalian dengan s, tetapi masih menyisakan tegangan awal? | Split screen persamaan RC dan bentuk domain s. |
| SL-EP09-S02 | 00:25–01:20 | Turunan menghasilkan sV dikurangi nilai awal. | Tuliskan L{dvC/dt}=sVC−vC(0); sorot kontribusi itu sendiri. |
| SL-EP09-S03 | 01:20–02:25 | Dengan kondisi awal nol, rasio keluaran terhadap masukan menjadi fungsi alih. | Turunkan G(s)=1/(τs+1); tandai pole −1/τ dan tidak ada zero hingga. |
| SL-EP09-S04 | 02:25–03:35 | Masukan langkah satu volt memberi satu per s. Pecahan parsial membawa kita kembali ke grafik. | Bangun VC(s)=1/[s(τs+1)]; cocokkan dengan 1−e^(−t/τ). |
| SL-EP09-S05 | 03:35–04:50 | Tegangan awal memberi satu komponen tambahan di luar G dikali U. | Tampilkan τvC(0)/(τs+1); overlay respons awal pada kasus RC EP07. |
| SL-EP09-S06 | 04:50–05:30 | Apa yang terjadi pada letak pole saat konstanta waktu digandakan? | Reveal pole mendekat nol dan kurva melambat; hubungkan ke RLC. |

## SL-EP10

### Pemodelan RLC dari KVL

**Target belajar.** Menurunkan model orde dua dan membandingkan dua fungsi alih untuk keluaran berbeda.

**Aset.** Skema RLC dengan polaritas dan arah arus, papan persamaan, serta dua grafik keluaran.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP10-S01 | 00:00–00:25 | Satu rangkaian punya dua grafik keluaran yang sangat berbeda. Kok bisa? | Tampilkan skema RLC dan overlay vC serta iL dalam panel bersatuan terpisah. |
| SL-EP10-S02 | 00:25–01:20 | Tentukan tegangan sumber, arah arus, dan polaritas tegangan sebelum menulis persamaan. | Highlight u=vR+vL+vC; tulis komponen satu per satu. |
| SL-EP10-S03 | 01:20–02:25 | Karena arus seri sama, arus induktor juga sama dengan C kali turunan tegangan kapasitor. | Substitusi hingga LCvC''+RCvC'+vC=u. |
| SL-EP10-S04 | 02:25–03:35 | Dengan kondisi awal nol, penyebut yang sama muncul untuk kedua keluaran. | Buka Gv=1/(LCs²+RCs+1) dan Gi=Cs/(LCs²+RCs+1); beri label satuan. |
| SL-EP10-S05 | 03:35–04:50 | Simulasikan langkah satu volt dan lihat bentuk steady-state. | Tampilkan vC→1 V dan iL→0 A; kaitkan dengan kapasitor pada DC. |
| SL-EP10-S06 | 04:50–05:30 | Mengapa Gi memiliki zero di s=0? | Jeda, hubungkan pembilang Cs ke pengamatan arus DC. |

## SL-EP11

### Pole dan respons waktu RLC

**Target belajar.** Menghubungkan perubahan R, pole, dan metrik respons langkah.

**Aset.** Gunakan ulang skema RLC. Buat bidang s dan respons langkah dari parameter yang sama, dengan rentang waktu yang memperlihatkan keadaan tunak.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP11-S01 | 00:00–00:25 | Bagaimana kapasitor bisa sesaat melampaui tegangan sumber satu volt? | Freeze frame kurva overshoot; tampilkan pertukaran energi L dan C. |
| SL-EP11-S02 | 00:25–01:20 | Masukkan L nol koma satu henry dan C seratus mikrofarad. | Tampilkan parameter; hitung R kritis = 2√(L/C) ≈ 63,25 Ω. |
| SL-EP11-S03 | 01:20–02:25 | Prediksi letak pole untuk tiga nilai R. | Bandingkan 20 Ω, R kritis eksak, dan 100 Ω pada bidang s dengan skala tetap. |
| SL-EP11-S04 | 02:25–03:35 | Lihat apa yang terjadi pada overshoot dan laju menuju keadaan tunak. | Overlay tiga kurva langkah; tandai tegangan puncak dan pita 2% (0,98–1,02 V). |
| SL-EP11-S05 | 03:35–04:50 | Untuk R dua puluh ohm, model memprediksi tegangan puncak sekitar satu koma tiga lima volt. | Cocokkan nilai analitik dari rasio redaman dengan kursor simulasi yang perlu dibuat. |
| SL-EP11-S06 | 04:50–05:30 | Pilih di antara tiga R jika overshoot dilarang tetapi respons harus cepat. | Jeda; bandingkan waktu tunak dua kurva monoton dengan pita yang sama. |

## SL-EP12

### Respons frekuensi dan filter

**Target belajar.** Menafsirkan besaran, fase, dan kemungkinan resonansi dari Bode.

**Aset.** Grafik Bode dari model matematis, pasangan sinus, dan kursor tersinkron berdasarkan frekuensi.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP12-S01 | 00:00–00:25 | Mengapa frekuensi berubah, tetapi amplitudo keluaran juga ikut berubah padahal masukannya sama besar? | Sweep sinus beramplitudo tetap melalui RC; plot masukan dan keluaran. |
| SL-EP12-S02 | 00:25–01:20 | Untuk sistem stabil, respons sinus keadaan tunak mempunyai frekuensi yang sama dengan masukan. | Tunjukkan penguatan dan pergeseran fase setelah bagian transien. |
| SL-EP12-S03 | 01:20–02:25 | Pada RC, frekuensi potongnya satu dibagi dua pi RC. | Gunakan R=1 kΩ, C=1 µF; tandai sekitar 159 Hz, −3,01 dB dan −45°. |
| SL-EP12-S04 | 02:25–03:35 | Geser penanda ke satu dekade di bawah dan di atas frekuensi potong. | Animasi kursor Bode; tampilkan sinus keluaran pada dua kondisi. |
| SL-EP12-S05 | 03:35–04:50 | RLC dapat punya puncak pada redaman yang cukup rendah. | Bandingkan R=20 Ω dan R kritis untuk keluaran vC; bedakan frekuensi natural dari lokasi puncak. |
| SL-EP12-S06 | 04:50–05:30 | Di titik potong RC, kalau masukan satu volt puncak, berapa puncak keluarannya? | Reveal sekitar 0,707 V; lanjutkan ke variabel internal. |

## SL-EP13

### Ruang keadaan RLC

**Target belajar.** Menentukan keadaan fisik, matriks A B C D, dan kondisi awal.

**Aset.** Skema RLC, matriks yang tampil bertahap, serta grafik dari dua vektor kondisi awal.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP13-S01 | 00:00–00:25 | Dua rangkaian punya tegangan kapasitor sama sekarang. Apakah masa depannya pasti sama? | Tampilkan dua model yang berbeda arus induktor awalnya. |
| SL-EP13-S02 | 00:25–01:20 | Arus induktor dan tegangan kapasitor menyimpan informasi yang dibutuhkan model. | Sorot L dan C; tulis x=[iL,vC]ᵀ. |
| SL-EP13-S03 | 01:20–02:25 | Tuliskan dua persamaan orde satu, lalu baca koefisiennya baris demi baris. | Reveal di/dt=(u−Ri−vC)/L dan dvC/dt=i/C, kemudian bentuk A dan B. |
| SL-EP13-S04 | 02:25–03:35 | Kita bisa memilih keluaran tegangan saja, atau mengamati arus dan tegangan bersama. | Untuk vC tampilkan C_out=[0 1], D=0; untuk dua keluaran tampilkan I₂ dan D nol. |
| SL-EP13-S05 | 03:35–04:50 | Coba masukan nol dan tegangan awal sama dengan arus awal yang berbeda. | Plot x(0)=[0 A;0,5 V] dan [0,01 A;0,5 V]; sorot kemiringan awal 0 dan 100 V/s. |
| SL-EP13-S06 | 04:50–05:30 | Jika ingin menampilkan arus saja, bagaimana baris matriks keluarannya? | Jeda dan buka [1 0]; sambungkan ke blok State-Space. |

## SL-EP14

### Tiga implementasi RLC di Simulink

**Target belajar.** Membangun dan membandingkan tiga realisasi model dengan uji yang setara.

**Aset.** Model Simulink tiga jalur, rekaman layar yang diperbesar pada dialog blok, serta ekspor data keluaran untuk cek numerik.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP14-S01 | 00:00–00:25 | Bisakah tiga diagram yang berbeda menghasilkan grafik yang sama? | Tampilkan tiga jalur paralel menuju satu Scope. |
| SL-EP14-S02 | 00:25–01:20 | Siapkan parameter, sinyal Step dan keluaran yang sama untuk ketiga jalur. | Screen capture pengaturan L=0,1 H, C=100 µF, R=20 Ω, Step 1 V pada t=0. |
| SL-EP14-S03 | 01:20–02:25 | Dengan blok Integrator, setiap persamaan turunan menjadi satu jalur integrasi. | Bangun dua integrator, penjumlahan u−Ri−vC, dan gain 1/L serta 1/C. |
| SL-EP14-S04 | 02:25–03:35 | Dengan Transfer Fcn, ketik koefisien penyebut dalam urutan pangkat menurun. | Sorot numerator [1] dan denominator [L*C R*C 1]. |
| SL-EP14-S05 | 03:35–04:50 | Masukkan matriks ke State-Space dan plot ketiga keluaran. | Tunjukkan C_out=[0 1], D=0; rekam Scope, bandingkan selisih maksimum pada kisi waktu yang sama. |
| SL-EP14-S06 | 04:50–05:30 | Ubah vC awal menjadi 0,5 volt pada dua realisasi yang menyediakan state awal fisik. | Jeda untuk prediksi; bandingkan Integrator dan State-Space dengan baseline fungsi alih kondisi awal nol. |

## SL-EP15

### Validasi model motor DC

**Target belajar.** Memeriksa model nominal dan skenario gangguan memakai acuan analitik.

**Aset.** Skema motor, model simulasi dengan dua masukan, plot langkah gangguan, dan tabel nilai acuan. Semua parameter adalah contoh simulasi.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP15-S01 | 00:00–00:25 | Tegangan motor tetap. Kenapa kecepatan turun dan arus naik saat beban bertambah? | Tampilkan input tegangan tetap, step torsi, dan dua panel keluaran. |
| SL-EP15-S02 | 00:25–01:20 | Model motor menghubungkan sisi listrik dan sisi mekanik. | Gambar jangkar dan poros; tulis L di/dt=u−Ri−Keω dan J dω/dt=Kti−bω−TL. |
| SL-EP15-S03 | 01:20–02:25 | Sebelum simulasi, hitung dulu keadaan tunak dengan menyetel kedua turunan sama dengan nol. | Tampilkan u=6 V, R=2 Ω, Ke=Kt=0,1 dalam SI, b=0,01; peroleh baseline ω=20 rad/s, i=2 A. |
| SL-EP15-S04 | 02:25–03:35 | Sekarang tambahkan torsi beban nol koma satu newton meter. | Set L=0,05 H dan J=0,01 kg·m²; jalankan step beban setelah nominal mendekati tunak; target baru 13,33 rad/s dan 2,33 A. |
| SL-EP15-S05 | 03:35–04:50 | Bandingkan nilai akhir terhadap acuan dan cek apakah waktu simulasi cukup. | Overlay garis target; tabel berisi hasil simulasi setelah direkam dan galat relatif terhadap target. |
| SL-EP15-S06 | 04:50–05:30 | Terapkan prosedur yang sama pada motor, RLC, atau filter sensor pilihan kelompok. | Tampilkan format pengumpulan: asumsi, model, dua skenario, grafik, dan interpretasi. |

## SL-EP16

### Klinik UAS integratif

**Target belajar.** Membaca diagram baru, menyusun model, dan memeriksa konsistensi hasil.

**Aset.** Skema RL, dua grafik kandidat, dan kartu pembahasan. Beri jeda sebelum setiap solusi.

| Sekuens | Estimasi | Narasi inti | Visual, teks layar, dan gerak |
|---|---|---|---|
| SL-EP16-S01 | 00:00–00:25 | Diberi rangkaian dan grafik, bagaimana cara mengecek apakah output simulasinya benar? | Tampilkan RL seri dengan keluaran tegangan resistor dan dua grafik kandidat. |
| SL-EP16-S02 | 00:25–01:20 | Tentukan variabel internal, keluaran, dan satuan sebelum menghitung. | Sorot iL dan y=RiL; tulis Ldi/dt+Ri=u. |
| SL-EP16-S03 | 01:20–02:25 | Dengan kondisi awal nol, turunkan fungsi alih dan ruang keadaan. | Reveal G(s)=R/(Ls+R) serta A=−R/L, B=1/L, C=R, D=0. |
| SL-EP16-S04 | 02:25–03:35 | Untuk R empat ohm dan L dua henry, perkirakan grafik langkah satu volt. | Tandai τ=0,5 s, y(0+)=0 dan y(∞)=1 V; cek y(0,5)≈0,632 V. |
| SL-EP16-S05 | 03:35–04:50 | Uji kembali ketika arus awalnya nol koma satu ampere. | Tampilkan y(0+)=0,4 V dan y(t)=1−0,6e^(−2t); singkirkan grafik kandidat yang salah dengan alasan numerik. |
| SL-EP16-S06 | 04:50–05:30 | Sekarang gunakan rangkaian yang sama dengan keluaran tegangan induktor. | Jeda; tampilkan G(s)=Ls/(Ls+R), respons langkah kondisi awal nol e^(−2t), dan cek nilai awal/akhir. |

