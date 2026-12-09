
# library_item.py
# Class dasar dan turunan untuk item perpustakaan

from abc import ABC, abstractmethod


class LibraryItem(ABC):
    """Abstract class sebagai dasar semua koleksi perpustakaan."""

    def __init__(self, id_item, judul, tahun_terbit):
        self._id_item = id_item
        self._judul = judul
        self._tahun_terbit = tahun_terbit
        self._dipinjam = False

    @property
    def id_item(self):
        """Mengambil ID koleksi."""
        return self._id_item

    @property
    def judul(self):
        """Mengambil judul koleksi."""
        return self._judul

    @property
    def tahun_terbit(self):
        """Mengambil tahun terbit."""
        return self._tahun_terbit

    @property
    def is_dipinjam(self):
        """Memeriksa status peminjaman koleksi."""
        return self._dipinjam

    def pinjam(self):
        """Mengubah status koleksi menjadi dipinjam."""
        if self._dipinjam:
            return False

        self._dipinjam = True
        return True

    def kembalikan(self):
        """Mengubah status koleksi menjadi tersedia."""
        if not self._dipinjam:
            return False

        self._dipinjam = False
        return True

    @abstractmethod
    def get_detail(self):
        """Menampilkan detail sesuai jenis koleksi."""
        pass

    @abstractmethod
    def hitung_denda(self, hari_terlambat):
        """Menghitung denda berdasarkan keterlambatan."""
        pass


class Book(LibraryItem):
    """Class untuk koleksi buku."""

    def __init__(
        self, id_item, judul, tahun_terbit,
        penulis, jumlah_halaman
    ):
        super().__init__(id_item, judul, tahun_terbit)
        self.penulis = penulis
        self.jumlah_halaman = jumlah_halaman

    def get_detail(self):
        """Mengembalikan detail buku."""
        status = "Dipinjam" if self.is_dipinjam else "Tersedia"

        return (
            f"[BUKU] ID: {self.id_item} | "
            f"Judul: {self.judul} | "
            f"Penulis: {self.penulis} | "
            f"Tahun: {self.tahun_terbit} | "
            f"Halaman: {self.jumlah_halaman} | "
            f"Status: {status}"
        )

    def hitung_denda(self, hari_terlambat):
        """Denda buku sebesar Rp2.000 per hari."""
        return max(0, hari_terlambat) * 2000


class Magazine(LibraryItem):
    """Class untuk koleksi majalah."""

    def __init__(
        self, id_item, judul, tahun_terbit,
        edisi, bulan_terbit
    ):
        super().__init__(id_item, judul, tahun_terbit)
        self.edisi = edisi
        self.bulan_terbit = bulan_terbit

    def get_detail(self):
        """Mengembalikan detail majalah."""
        status = "Dipinjam" if self.is_dipinjam else "Tersedia"

        return (
            f"[MAJALAH] ID: {self.id_item} | "
            f"Judul: {self.judul} | "
            f"Edisi: {self.edisi} | "
            f"Bulan: {self.bulan_terbit} | "
            f"Tahun: {self.tahun_terbit} | "
            f"Status: {status}"
        )

    def hitung_denda(self, hari_terlambat):
        """Denda majalah sebesar Rp1.000 per hari."""
        return max(0, hari_terlambat) * 1000