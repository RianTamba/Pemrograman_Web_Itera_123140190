# Aplikasi Kasir dan Keranjang Belanja Sederhana (Mini POS)

## Identitas Mahasiswa

- **Nama:** Rian Rafael Sangap Tamba
- **NIM:** 123140190
- **Program Studi:** Teknik Informatika
- **Perguruan Tinggi:** Institut Teknologi Sumatera (ITERA)
- **Mata Kuliah:** Pemrograman Web

## Deskripsi Aplikasi

Mini POS merupakan aplikasi kasir sederhana berbasis web yang digunakan untuk mengelola daftar barang belanja dan menghitung total pembayaran secara otomatis. Aplikasi ini dibuat menggunakan HTML, CSS, dan JavaScript dengan penyimpanan data keranjang menggunakan LocalStorage.

## Teknologi yang Digunakan

- HTML: Membuat struktur halaman aplikasi.
- CSS: Mengatur tampilan dan desain aplikasi.
- JavaScript: Mengatur proses penambahan barang, validasi, perhitungan, dan interaksi pengguna.
- LocalStorage: Menyimpan data keranjang belanja pada browser.

## Cara Menjalankan Aplikasi

1. Unduh atau clone repository ini.
2. Buka folder proyek menggunakan Visual Studio Code.
3. Pastikan ekstensi Live Server sudah terpasang.
4. Buka file `index.html`.
5. Klik kanan pada file tersebut, lalu pilih **Open with Live Server**.
6. Aplikasi akan terbuka melalui browser.

## Fitur Aplikasi

- [x] Input nama barang, harga satuan, dan jumlah barang.
- [x] Validasi input barang.
- [x] Menambahkan barang ke keranjang belanja.
- [x] Menghitung subtotal setiap barang secara otomatis.
- [x] Menghitung total belanja.
- [x] Memberikan diskon otomatis 10% jika subtotal mencapai Rp50.000.
- [x] Menghitung kembalian pembayaran.
- [x] Menampilkan kekurangan jika uang pembayaran belum mencukupi.
- [x] Menghapus barang dari keranjang.
- [x] Menyimpan data keranjang menggunakan LocalStorage.
- [x] Mereset transaksi dan menghapus data keranjang.

## Struktur Folder

```text
pemrograman_web_itera_123140190/
│
├── rianrafaelsangaptamba_123140190_pertemuan1/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── README.md
│   ├── modul/
│   └── screenshots/
│       ├── tampilan-utama.png
│       ├── validasi-input.png
│       └── perhitungan-keranjang.png
```

## Dokumentasi Aplikasi

### 1. Tampilan Utama
![Tampilan Utama](screenshots/Tampilan%20Utama.png)

### 2. Validasi Input
![Validasi Input](screenshots/Validasi%20Input.png)

### 3. Perhitungan dan Keranjang Belanja
![Perhitungan dan Keranjang Belanja](screenshots/Perhitungan%20Keranjang.png)

## Penjelasan Teknis

### 1. Validasi Form

Validasi dilakukan menggunakan JavaScript untuk memastikan nama barang diisi minimal 3 karakter, harga barang minimal Rp500, dan jumlah barang berupa bilangan bulat minimal 1.

### 2. Pengelolaan Keranjang

Data barang disimpan dalam array berbentuk objek. Setiap barang memiliki informasi nama, harga, jumlah, dan ID yang digunakan untuk mengelola data keranjang.

### 3. Perhitungan Pembayaran

Subtotal dihitung dari harga satuan dikalikan jumlah barang. Jika subtotal mencapai Rp50.000, aplikasi memberikan diskon sebesar 10%. Selanjutnya, aplikasi menghitung total akhir, kembalian, atau kekurangan pembayaran.

### 4. Penyimpanan LocalStorage

Data keranjang disimpan menggunakan `localStorage.setItem()` dan `JSON.stringify()`. Data yang tersimpan dibaca kembali menggunakan `localStorage.getItem()` dan `JSON.parse()` sehingga keranjang tidak hilang ketika halaman di-refresh.

### 5. Penghapusan dan Reset Transaksi

Penghapusan barang dilakukan dengan menghapus data dari array keranjang. Sementara itu, reset transaksi mengosongkan keranjang dan menghapus data yang tersimpan pada LocalStorage.

---