## S01

Dua sinyal ini masing-masing nol koma tujuh lima volt. Kalau masuk satu per satu, keduanya lolos. Begitu kita jumlahkan dulu, alatnya cuma mengeluarkan satu volt. Kenapa urutannya bisa mengubah hasil?

## S02

Aturan alat ini disebut saturasi. Selama masukan berada antara minus satu dan satu volt, keluaran mengikutinya. Di luar rentang itu keluaran tertahan di batas terdekat.

## S03

Tadi kita lihat alat yang membatasi tegangan. Sekarang beri nama bagiannya. X adalah sinyal masuk, T adalah aturan pengolahan, dan Y adalah hasilnya. Diagram ini akan kita pakai untuk membaca sistem lain.

## S04

Sebagai pembanding, lihat penguat ideal. Aturannya mengalikan tiap sampel dengan dua. Jika sampel nol masuk dengan tiga volt, keluaran pada indeks yang sama menjadi enam volt.

## S05

Penguatan mengubah tinggi sampel. Penundaan mengubah kapan sampel muncul. Pada penunda satu sampel, nilai yang masuk di indeks nol baru muncul di keluaran indeks satu.

## S06

Kita mulai dengan menjumlahkan sinyal untuk menguji linearitas. Setelah itu, kita geser sinyal dalam waktu. Lalu kita lihat sampel mana yang dibaca sistem, dan seberapa besar keluarannya bisa tumbuh.

## S07

Untuk uji linearitas, bayangkan dua jalur. Di jalur pertama, atur bobot tiap masukan, jumlahkan, lalu proses hasilnya. Di jalur kedua, proses masukan satu per satu, lalu beri bobot yang sama dan jumlahkan keluarannya. Kalau sistem linear, kedua jalur selalu bertemu di hasil yang sama.

## S08

Kembali ke saturasi. Dua masukan awal masing-masing nol koma tujuh lima volt. Di jalur pertama, jumlahkan dulu menjadi satu koma lima volt. Karena batas alat satu volt, jalur ini menghasilkan satu volt.

## S09

Di jalur kedua, proses dua masukan tadi secara terpisah. Masing-masing masih di bawah batas, jadi tetap nol koma tujuh lima volt. Jumlahkan kedua hasil dan kita mendapat satu koma lima volt.

## S10

Bandingkan kedua jalur. Jika masukan dijumlahkan dulu, hasilnya satu volt. Jika masing-masing diproses dulu, jumlah hasilnya satu koma lima volt. Dua hasil berbeda berarti sistem saturasi gagal uji linearitas.

## S11

Sebagai pembanding, penguat ideal dua kali memberi hasil yang sama di kedua jalur. Angka dua bisa dikalikan setelah penjumlahan, atau didistribusikan ke setiap suku. Ini berlaku untuk semua masukan dan bobot.

## S12

Sekarang kita uji perubahan waktu. Kalau masukan ditunda, apakah keluaran hanya ikut tertunda dengan bentuk yang sama? Untuk menjawabnya, bandingkan menunda masukan dengan menunda keluaran.

## S13

Kali ini aturannya mengalikan nilai sampel dengan nomor indeksnya. Sebelum menggeser apa pun, beri impuls satuan di indeks nol. Tingginya satu. Karena dikali nomor indeks nol, keluarannya menjadi nol di semua indeks.

## S14

Jalur pertama, tunda masukan dulu. Impuls pindah ke indeks satu. Setelah diproses, batang satu dikalikan nomor indeks satu. Keluaran tetap memiliki batang satu tepat di sana.

## S15

Jalur kedua, proses masukan asli dulu. Hasilnya nol di semua indeks. Menunda keluaran nol tetap memberi nol. Di indeks satu kedua jalur berbeda. Sistem ini gagal uji invariansi waktu.

## S16

Sistem ini masih linear karena perkalian oleh indeks mengikuti aturan penjumlahan berbobot. Namun hasil uji pergeseran tadi berbeda. Jadi, sebuah sistem bisa linear dan sekaligus berubah terhadap waktu.

## S17

Berikutnya, baca indeks yang dipakai. Penguat dua kali cukup melihat sampel sekarang, jadi tanpa memori. Penunda melihat sampel sebelumnya, jadi punya memori.

## S18

Untuk kausalitas, pertanyaannya adalah apakah keluaran sekarang membutuhkan sampel masa depan. Jika aturan membaca indeks berikutnya, kita harus menunggu data yang belum tiba. Sistem itu nonkausal.

## S19

Rata rata dua sampel membaca nilai sekarang dan nilai sebelumnya. Ada sampel lama, jadi sistem punya memori. Kedua sampel sudah tersedia, jadi sistem juga kausal.

## S20

Sekarang pakai rata-rata dua sampel tadi untuk mengecek stabilitas. Kalau besar setiap masukan paling tinggi M, besar rata-ratanya juga paling tinggi M. Itulah maksud stabilitas BIBO. Masukan yang terbatas memberi keluaran yang terbatas.

## S21

Bandingkan dengan sistem yang mengalikan sampel dengan indeks. Beri masukan yang nilainya satu di semua indeks. Masukannya terbatas, tetapi nilai mutlak keluarannya bisa terus membesar. Sistem itu gagal uji stabilitas BIBO.

## S22

Sekarang gabungkan semua uji pada satu sistem. Aturannya mengambil sampel sebelumnya lalu mengalikannya dengan dua. Tentukan apakah sistem linear, invarian waktu, kausal, punya memori, dan stabil. Coba tulis alasannya.

## S23

Untuk linearitas, coba jumlahkan dua sinyal. Menunda dan mengalikan tiap sinyal dulu memberi hasil yang sama seperti menjumlahkan dulu. Untuk invariansi waktu, coba geser masukan sebanyak K sampel. Jadi total gesernya K ditambah satu, sama seperti kalau kita menggeser hasilnya belakangan.

## S24

Untuk tiga sifat terakhir, sistem membaca sampel sebelumnya, jadi kausal dan punya memori. Jika besar masukan dibatasi M, besar keluaran dibatasi dua M. Karena itu sistem ini stabil BIBO.

## S25

Kalau menemui aturan sistem baru, uji satu sifat dulu. Lihat apa yang terjadi saat masukan dijumlahkan atau digeser, lalu cek sampel yang dibaca dan batas keluarannya. Berikutnya kita pakai dua sifat pertama untuk memahami respons terhadap impuls.
