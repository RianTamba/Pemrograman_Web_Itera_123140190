
# MyBookShelf - Perpustakaan Pribadi

MyBookShelf adalah aplikasi web sederhana untuk mencatat dan mengelola koleksi buku pribadi. Aplikasi ini dibuat menggunakan React sebagai tugas praktikum Pemrograman Web ITERA Pertemuan 3.

## Fitur Aplikasi

- Menambahkan buku baru.
- Mengedit informasi buku.
- Menghapus buku.
- Mengatur status buku (Milik Saya, Sedang Dibaca, dan Ingin Dibeli).
- Mencari buku berdasarkan judul atau nama penulis.
- Memfilter buku berdasarkan status.
- Menampilkan statistik koleksi buku.
- Menyimpan data menggunakan localStorage.
- Validasi form untuk memastikan judul dan nama penulis tidak kosong.

## Teknologi yang Digunakan

- React
- Vite
- JavaScript ES6+
- React Router DOM
- Context API
- React Hooks
- PropTypes
- CSS
- Vitest
- React Testing Library
- localStorage

## Cara Instalasi dan Menjalankan Aplikasi

1. Clone repository:

   ```bash
   git clone https://github.com/RianTamba/Pemrograman_Web_Itera_123140190.git
   ```

2. Masuk ke folder proyek:

   ```bash
   cd Pemrograman_Web_Itera_123140190/rianrafaelsangaptamba_123140190_pertemuan3
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Jalankan aplikasi:

   ```bash
   npm run dev
   ```

5. Buka alamat yang muncul di terminal, biasanya:

   ```text
   http://localhost:5173
   ```

## Pengujian

Pengujian dilakukan menggunakan Vitest dan React Testing Library.

Jalankan perintah:

```bash
npm test
```

Hasil pengujian:
- BookForm Component: 3 test berhasil.
- BookFilter Component: 2 test berhasil.
- Total: 5 test berhasil.

## Fitur React yang Diterapkan

- **useState:** Mengelola state form, pencarian, filter, dan data buku.
- **useEffect:** Menyimpan perubahan data buku ke localStorage melalui custom hook.
- **Context API:** Membagikan data buku ke berbagai komponen.
- **React Router:** Mengatur navigasi halaman Beranda, Statistik, dan Not Found.
- **Custom Hooks:** Menggunakan useLocalStorage dan useBookStats.
- **PropTypes:** Memvalidasi tipe props pada komponen.
- **Reusable Components:** Membagi tampilan menjadi beberapa komponen agar kode lebih terstruktur.

## Screenshot Aplikasi

### 1. Halaman Beranda
![Halaman Beranda](screenshots/01-beranda.png)

### 2. Form Tambah Buku
![Form Tambah Buku](screenshots/02-form-tambah.png)

### 3. Validasi Form
![Validasi Form](screenshots/03-validasi.png)

### 4. Halaman Statistik
![Halaman Statistik](screenshots/04-statistik.png)

### 5. Hasil Pengujian
![Hasil Pengujian](screenshots/05-testing.png)

## Identitas

- Nama: Rian Rafael Sangap Tamba
- NIM: 123140190
- Program Studi: Teknik Informatika
- Institut: Institut Teknologi Sumatera (ITERA)
- Mata Kuliah: Pemrograman Web