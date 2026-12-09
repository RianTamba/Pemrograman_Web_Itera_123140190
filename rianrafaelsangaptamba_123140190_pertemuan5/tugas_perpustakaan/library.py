
# library.py
# Class untuk mengelola koleksi perpustakaan


class Library:
    """Class untuk mengelola seluruh koleksi perpustakaan."""

    def __init__(self, nama_perpustakaan):
        self.nama_perpustakaan = nama_perpustakaan
        self.__koleksi = []

    def tambah_item(self, item):
        """Menambahkan koleksi baru ke perpustakaan."""
        for koleksi in self.__koleksi:
            if koleksi.id_item == item.id_item:
                print(f"ID {item.id_item} sudah digunakan.")
                return False

        self.__koleksi.append(item)
        print(f"'{item.judul}' berhasil ditambahkan.")
        return True

    def tampilkan_koleksi_tersedia(self):
        """Menampilkan seluruh koleksi yang tersedia."""
        print(f"\n=== KOLEKSI TERSEDIA: {self.nama_perpustakaan} ===")

        tersedia = [
            item for item in self.__koleksi
            if not item.is_dipinjam
        ]

        if not tersedia:
            print("Tidak ada koleksi yang tersedia.")
            return

        for item in tersedia:
            print(item.get_detail())

    def cari_item(self, kata_kunci):
        """Mencari koleksi berdasarkan ID atau judul."""
        kata_kunci = str(kata_kunci).lower()

        hasil = [
            item for item in self.__koleksi
            if kata_kunci == item.id_item.lower()
            or kata_kunci in item.judul.lower()
        ]

        print(f"\n=== HASIL PENCARIAN: {kata_kunci} ===")

        if not hasil:
            print("Koleksi tidak ditemukan.")
            return []

        for item in hasil:
            print(item.get_detail())

        return hasil

    def pinjam_item(self, id_item, member):
        """Memproses peminjaman berdasarkan ID koleksi."""
        item = self.__cari_berdasarkan_id(id_item)

        if item is None:
            print("Koleksi tidak ditemukan.")
            return False

        return member.pinjam_item(item)

    def kembalikan_item(self, id_item, member):
        """Memproses pengembalian berdasarkan ID koleksi."""
        item = self.__cari_berdasarkan_id(id_item)

        if item is None:
            print("Koleksi tidak ditemukan.")
            return False

        return member.kembalikan_item(item)

    def __cari_berdasarkan_id(self, id_item):
        """Mencari objek koleksi berdasarkan ID."""
        for item in self.__koleksi:
            if item.id_item.lower() == str(id_item).lower():
                return item

        return None

    @property
    def jumlah_koleksi(self):
        """Mengambil jumlah seluruh koleksi."""
        return len(self.__koleksi)