
# Latihan 2: Perbandingan Procedural dan OOP

# ==========================================
# BAGIAN 1: PEMROGRAMAN PROSEDURAL
# ==========================================

mahasiswa_prosedural = {
    "nama": "Budi Santoso",
    "nim": "121140001",
    "jurusan": "Teknik Informatika",
    "ipk": 3.45
}


def cetak_profil_prosedural(mhs):
    """Menampilkan profil mahasiswa."""
    print("Nama:", mhs["nama"])
    print("NIM:", mhs["nim"])
    print("Jurusan:", mhs["jurusan"])
    print("IPK:", mhs["ipk"])


def perbarui_ipk_prosedural(mhs, ipk_baru):
    """Memperbarui IPK jika nilainya valid."""
    if 0 <= ipk_baru <= 4:
        mhs["ipk"] = ipk_baru
        print("IPK berhasil diperbarui.")
    else:
        print("IPK harus berada antara 0 dan 4.")


# ==========================================
# BAGIAN 2: PEMROGRAMAN BERORIENTASI OBJEK
# ==========================================

class Mahasiswa:
    """Class untuk menyimpan dan mengelola data mahasiswa."""

    def __init__(self, nama, nim, jurusan, ipk):
        self.nama = nama
        self.nim = nim
        self.jurusan = jurusan
        self.ipk = ipk

    def cetak_profil(self):
        """Menampilkan profil mahasiswa."""
        print("Nama:", self.nama)
        print("NIM:", self.nim)
        print("Jurusan:", self.jurusan)
        print("IPK:", self.ipk)

    def update_ipk(self, ipk_baru):
        """Memperbarui IPK jika nilainya valid."""
        if 0 <= ipk_baru <= 4:
            self.ipk = ipk_baru
            print("IPK berhasil diperbarui.")
        else:
            print("IPK harus berada antara 0 dan 4.")


# ==========================================
# EKSEKUSI PROGRAM
# ==========================================

print("\n=== PEMROGRAMAN PROSEDURAL ===")
cetak_profil_prosedural(mahasiswa_prosedural)
perbarui_ipk_prosedural(mahasiswa_prosedural, 3.60)
cetak_profil_prosedural(mahasiswa_prosedural)

print("\n=== PEMROGRAMAN BERORIENTASI OBJEK ===")
mahasiswa_oop = Mahasiswa(
    "Siti Rahma",
    "121140002",
    "Teknik Informatika",
    3.80
)

mahasiswa_oop.cetak_profil()
mahasiswa_oop.update_ipk(3.92)
mahasiswa_oop.cetak_profil()