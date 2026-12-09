
# main.py
# Program utama Sistem Manajemen Perpustakaan

from library_item import Book, Magazine
from member import Member
from library import Library


def main():
    """Menjalankan aplikasi Sistem Manajemen Perpustakaan."""

    # Membuat objek perpustakaan
    perpustakaan = Library("Perpustakaan ITERA")

    # Membuat objek buku
    buku1 = Book(
        "B001",
        "Pemrograman Python",
        2023,
        "Budi Raharjo",
        350
    )

    buku2 = Book(
        "B002",
        "Dasar-Dasar Pemrograman",
        2022,
        "Abdul Kadir",
        280
    )

    buku3 = Book(
        "B003",
        "Belajar Basis Data",
        2024,
        "Rosa A.S.",
        320
    )

    # Membuat objek majalah
    majalah1 = Magazine(
        "M001",
        "Teknologi Informasi",
        2024,
        "Edisi 15",
        "Januari"
    )

    majalah2 = Magazine(
        "M002",
        "Digital Lifestyle",
        2025,
        "Edisi 20",
        "Maret"
    )

    # Menambahkan koleksi ke perpustakaan
    print("=== MENAMBAHKAN KOLEKSI ===")

    perpustakaan.tambah_item(buku1)
    perpustakaan.tambah_item(buku2)
    perpustakaan.tambah_item(buku3)
    perpustakaan.tambah_item(majalah1)
    perpustakaan.tambah_item(majalah2)

    print("\nTotal koleksi:", perpustakaan.jumlah_koleksi)

    # Menampilkan seluruh koleksi yang tersedia
    perpustakaan.tampilkan_koleksi_tersedia()

    # Membuat anggota perpustakaan
    anggota1 = Member("A001", "Rian Tamba")

    print("\n=== DATA ANGGOTA ===")
    print("ID Anggota:", anggota1.id_anggota)
    print("Nama:", anggota1.nama)

    # Melakukan peminjaman
    print("\n=== PROSES PEMINJAMAN ===")

    perpustakaan.pinjam_item("B001", anggota1)
    perpustakaan.pinjam_item("M001", anggota1)

    # Mencoba meminjam item yang sudah dipinjam
    print("\n=== PENGUJIAN PEMINJAMAN ===")
    perpustakaan.pinjam_item("B001", anggota1)

    # Menampilkan daftar pinjaman
    anggota1.tampilkan_pinjaman()
    print("Jumlah pinjaman:", anggota1.jumlah_pinjaman)

    # Menampilkan koleksi yang masih tersedia
    perpustakaan.tampilkan_koleksi_tersedia()

    # Mencari koleksi
    print("\n=== PENCARIAN KOLEKSI ===")
    perpustakaan.cari_item("Python")
    perpustakaan.cari_item("M002")
    perpustakaan.cari_item("Buku Tidak Ada")

    # Mengembalikan koleksi
    print("\n=== PROSES PENGEMBALIAN ===")
    perpustakaan.kembalikan_item("B001", anggota1)

    # Menampilkan kondisi setelah pengembalian
    anggota1.tampilkan_pinjaman()
    perpustakaan.tampilkan_koleksi_tersedia()

    # Menguji perhitungan denda
    print("\n=== PENGUJIAN DENDA ===")
    print(
        "Denda keterlambatan buku 3 hari: "
        f"Rp{buku1.hitung_denda(3):,.0f}"
    )

    print(
        "Denda keterlambatan majalah 3 hari: "
        f"Rp{majalah1.hitung_denda(3):,.0f}"
    )

    print("\n=== PROGRAM SELESAI ===")


if __name__ == "__main__":
    main()