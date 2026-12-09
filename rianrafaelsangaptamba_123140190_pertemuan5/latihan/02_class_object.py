
# Latihan 3: Class, Object, Attributes, dan Methods

class Mahasiswa:
    """Class untuk mengelola data mahasiswa."""

    # Class attributes
    universitas = "Institut Teknologi Sumatera"
    prodi = "Teknik Informatika"
    total_mahasiswa_terdaftar = 0

    def __init__(self, nama, nim, ipk=0.0):
        """Constructor untuk membuat objek mahasiswa."""
        self.nama = nama
        self.nim = nim
        self.ipk = ipk
        self.daftar_matkul = []

        Mahasiswa.total_mahasiswa_terdaftar += 1

    def tambah_matkul(self, matkul):
        """Menambahkan mata kuliah ke daftar mahasiswa."""
        self.daftar_matkul.append(matkul)
        print(f"{matkul} berhasil ditambahkan.")

    def update_ipk(self, ipk_baru):
        """Memperbarui IPK mahasiswa."""
        if 0 <= ipk_baru <= 4:
            self.ipk = ipk_baru
            print(f"IPK {self.nama} berhasil diperbarui.")
        else:
            print("IPK harus berada antara 0 dan 4.")

    def evaluasi_status(self):
        """Menentukan status akademik berdasarkan IPK."""
        if self.ipk >= 3.50:
            return "Dengan Pujian"
        elif self.ipk >= 3.00:
            return "Sangat Memuaskan"
        elif self.ipk >= 2.50:
            return "Memuaskan"
        else:
            return "Perlu Perbaikan"

    def __str__(self):
        """Representasi objek dalam bentuk string."""
        return f"{self.nama} ({self.nim}) - IPK: {self.ipk}"

    def __repr__(self):
        """Representasi objek untuk kebutuhan debugging."""
        return (
            f"Mahasiswa(nama='{self.nama}', "
            f"nim='{self.nim}', ipk={self.ipk})"
        )


# Membuat objek mahasiswa
mahasiswa1 = Mahasiswa("Ahmad Fadhil", "121140001", 3.72)
mahasiswa2 = Mahasiswa("Nabila Putri", "121140002", 3.40)

# Menambahkan mata kuliah
mahasiswa1.tambah_matkul("Pemrograman Web")
mahasiswa1.tambah_matkul("Basis Data")

mahasiswa2.tambah_matkul("Struktur Data")
mahasiswa2.tambah_matkul("Pemrograman Berorientasi Objek")

# Menampilkan informasi mahasiswa
print("\n=== DATA MAHASISWA ===")
print(mahasiswa1)
print(mahasiswa2)

# Menampilkan atribut class
print("\n=== ATRIBUT CLASS ===")
print("Universitas:", Mahasiswa.universitas)
print("Program Studi:", Mahasiswa.prodi)
print(
    "Total Mahasiswa:",
    Mahasiswa.total_mahasiswa_terdaftar
)

# Menampilkan daftar mata kuliah
print("\n=== DAFTAR MATA KULIAH ===")
print(mahasiswa1.nama, ":", mahasiswa1.daftar_matkul)
print(mahasiswa2.nama, ":", mahasiswa2.daftar_matkul)

# Evaluasi status akademik
print("\n=== STATUS AKADEMIK ===")
print(mahasiswa1.nama, ":", mahasiswa1.evaluasi_status())
print(mahasiswa2.nama, ":", mahasiswa2.evaluasi_status())

# Mengubah IPK
print("\n=== UPDATE IPK ===")
mahasiswa2.update_ipk(3.60)
print(mahasiswa2)

# Mengubah class attribute
print("\n=== MENGUBAH UNIVERSITAS ===")
Mahasiswa.universitas = "Universitas Indonesia"
print("Universitas terbaru:", mahasiswa1.universitas)

# Menampilkan repr
print("\n=== REPRESENTASI OBJEK ===")
print(repr(mahasiswa1))