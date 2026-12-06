## S01

Bayangkan dua masukan, masing-masing nol koma tujuh lima volt. Sendiri-sendiri keduanya lolos. Saat dijumlah sebelum penguat, keluarannya justru berhenti di satu volt.

## S02

Model kita disebut saturasi. Di antara minus satu dan satu volt, keluaran mengikuti masukan. Di luar rentang itu, nilainya berhenti di batas terdekat.

## S03

Sebuah sistem mengubah isyarat masukan menjadi isyarat keluaran. Kita beri nama masukan x, keluaran y, dan aturan pengolahannya T.

## S04

Penguat ideal dua kali membaca sampel sekarang. Kalau masukannya tiga volt pada indeks nol, keluaran pada indeks yang sama menjadi enam volt.

## S05

Untuk menunda satu sampel, keluaran sekarang mengambil masukan satu langkah sebelumnya. Sampel yang masuk pada indeks nol muncul di keluaran pada indeks satu.

## S06

Ada beberapa cara untuk memeriksa aturan pengolahan. Kita akan menggabungkan masukan, menggeser waktu, memeriksa indeks yang dibaca, dan melihat batas keluaran.

## S07

Sistem linear harus menghasilkan hal yang sama jika kita menggabungkan masukan dulu, atau mengolah masing-masing masukan dulu lalu menggabungkan keluarannya. Ini berlaku untuk semua sinyal dan bobot.

## S08

Ambil dua masukan tetap, masing-masing nol koma tujuh lima volt. Jumlahkan dulu. Satu koma lima volt melewati saturasi dan keluar sebagai satu volt.

## S09

Sekarang proses keduanya satu per satu. Masing-masing tetap nol koma tujuh lima volt. Saat hasilnya dijumlah, kita memperoleh satu koma lima volt.

## S10

Dua jalur kita memberi hasil berbeda. Satu contoh yang melanggar superposisi sudah cukup untuk menyatakan bahwa sistem saturasi ini nonlinear.

## S11

Sebaliknya, penguat dua kali bisa kita buktikan linear. Kalikan jumlah berbobot dengan dua. Distribusikan angka dua ke tiap suku, dan hasilnya sama dengan menguatkan masing-masing lebih dulu.

## S12

Untuk uji invariansi waktu, gunakan sistem yang sama di dua jalur. Jalur pertama menunda masukan sebelum diproses. Jalur kedua memproses masukan asli, lalu menunda keluarannya.

## S13

Contohnya, keluaran sama dengan n kali x dari n. Pakai impuls satuan di nol. Karena satu-satunya sampel bukan nol ada di indeks nol, hasil perkaliannya nol di semua indeks.

## S14

Sekarang geser masukan satu langkah. Nilai satu berada di indeks satu. Saat sistem mengalikan dengan indeks itu, keluarannya justru memiliki satu batang bernilai satu.

## S15

Jika kita menunda keluaran asli, semua sampel tetap nol. Lihat indeks satu. Jalur pertama memberi satu, sedangkan jalur kedua memberi nol. Sistem ini berubah terhadap waktu.

## S16

Perhatikan bahwa mengalikan sinyal dengan indeks masih mengikuti superposisi. Contoh ini linear, tetapi gagal pada uji pergeseran. Kedua sifat memang diuji secara terpisah.

## S17

Sistem tanpa memori memakai sampel pada indeks sekarang saja. Penguat dua kali memenuhi syarat itu. Penunda membaca sampel yang lebih lama, jadi punya memori.

## S18

Kausal berarti keluaran sekarang bisa dihitung dari masukan sekarang dan masa lalu. Aturan yang membaca sampel berikutnya membutuhkan nilai yang belum tiba pada pemrosesan waktu nyata.

## S19

Rata-rata dua sampel ini memakai nilai sekarang dan satu sampel sebelumnya. Kita bisa menghitungnya saat data sekarang tiba. Sampel sebelumnya membuat sistem ini punya memori.

## S20

Sekarang asumsikan besar masukan dibatasi oleh M di semua indeks. Gunakan pertidaksamaan segitiga untuk rata-rata dua sampel. Masing-masing suku paling besar M, sehingga akhirnya keluaran juga dibatasi M.

## S21

Bandingkan dengan aturan n kali x dari n. Beri masukan konstan satu. Masukannya terbatas, tetapi besar keluarannya bertambah tanpa batas saat n membesar.

## S22

Sekarang giliran kamu. Dari aturan dua kali sampel sebelumnya, tentukan linearitas, invariansi waktu, kausalitas, memori, dan stabilitas. Ambil waktu sebentar untuk mencatat alasanmu.

## S23

Penguatan dan penundaan satu sampel sama-sama mengikuti superposisi. Kalau masukan ditunda sembarang k sampel, keluarannya menjadi dua kali x pada n kurang satu kurang k. Menunda keluaran langsung juga memberi hasil yang sama.

## S24

Sampel yang dipakai berasal dari masa lalu. Jadi sistemnya kausal dan punya memori. Kalau besar masukan dibatasi M, besar keluaran dibatasi dua M. Maka sistem ini BIBO stabil.

## S25

Tulis satu alasan untuk tiap sifat, lalu coba ubah penundanya menjadi satu sampel lebih awal. Pertemuan berikutnya, kita akan memakai linearitas dan invariansi waktu untuk memahami respons sistem terhadap impuls.
