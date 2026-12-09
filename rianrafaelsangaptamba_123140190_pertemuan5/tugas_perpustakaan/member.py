
# member.py
# Class untuk mengelola anggota perpustakaan


class Member:
    """Class untuk menyimpan data dan aktivitas anggota."""

    def __init__(self, id_anggota, nama):
        self.id_anggota = id_anggota
        self.nama = nama
        self.__daftar_pinjam = []

    def pinjam_item(self, item):
        """Menambahkan item ke daftar pinjaman anggota."""
        if item.is_dipinjam:
            print(f"'{item.judul}' sedang tidak tersedia.")
            return False

        if item.pinjam():
            self.__daftar_pinjam.append(item)
            print(f"{self.nama} berhasil meminjam '{item.judul}'.")
            return True

        return False

    def kembalikan_item(self, item):
        """Mengembalikan item yang dipinjam anggota."""
        if item not in self.__daftar_pinjam:
            print(f"'{item.judul}' tidak ada dalam daftar pinjaman.")
            return False

        if item.kembalikan():
            self.__daftar_pinjam.remove(item)
            print(f"{self.nama} berhasil mengembalikan '{item.judul}'.")
            return True

        return False

    def tampilkan_pinjaman(self):
        """Menampilkan daftar item yang sedang dipinjam."""
        print(f"\n=== DAFTAR PINJAMAN {self.nama.upper()} ===")

        if not self.__daftar_pinjam:
            print("Belum ada koleksi yang dipinjam.")
            return

        for item in self.__daftar_pinjam:
            print(item.get_detail())

    @property
    def jumlah_pinjaman(self):
        """Mengambil jumlah koleksi yang sedang dipinjam."""
        return len(self.__daftar_pinjam)