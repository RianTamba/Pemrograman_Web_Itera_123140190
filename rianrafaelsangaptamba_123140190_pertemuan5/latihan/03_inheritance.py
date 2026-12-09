
# Latihan 4: Inheritance (Pewarisan)

# Class induk
class Kendaraan:
    """Class dasar untuk semua jenis kendaraan."""

    def __init__(self, merek, model, tahun):
        self.merek = merek
        self.model = model
        self.tahun = tahun
        self.odometer = 0

    def deskripsi(self):
        """Menampilkan informasi kendaraan."""
        return f"{self.merek} {self.model} ({self.tahun})"

    def tambah_jarak(self, jarak):
        """Menambahkan jarak tempuh kendaraan."""
        if jarak > 0:
            self.odometer += jarak
            print(f"Jarak bertambah {jarak} km.")
        else:
            print("Jarak harus lebih dari 0.")

    def klakson(self):
        """Membunyikan klakson kendaraan."""
        print("Kendaraan berbunyi: Tin Tin!")


# Class turunan Mobil
class Mobil(Kendaraan):
    """Class untuk kendaraan jenis mobil."""

    def __init__(self, merek, model, tahun, jumlah_pintu, kapasitas_tangki):
        super().__init__(merek, model, tahun)
        self.jumlah_pintu = jumlah_pintu
        self.kapasitas_tangki = kapasitas_tangki
        self.sisa_bensin = kapasitas_tangki * 0.5

    def deskripsi(self):
        """Override deskripsi dari class induk."""
        return (
            f"Mobil {self.merek} {self.model}, "
            f"{self.tahun}, {self.jumlah_pintu} pintu"
        )

    def klakson(self):
        """Override suara klakson mobil."""
        print("Mobil berbunyi: Telolet!")

    def isi_bensin(self, liter):
        """Mengisi bensin sesuai kapasitas tangki."""
        if liter <= 0:
            print("Jumlah bensin harus lebih dari 0.")
        elif self.sisa_bensin + liter > self.kapasitas_tangki:
            print("Kapasitas tangki bensin akan meluap!")
        else:
            self.sisa_bensin += liter
            print(f"Bensin berhasil ditambahkan {liter} liter.")


# Class turunan Motor
class Motor(Kendaraan):
    """Class untuk kendaraan jenis motor."""

    def __init__(self, merek, model, tahun, jenis_motor):
        super().__init__(merek, model, tahun)
        self.jenis_motor = jenis_motor

    def deskripsi(self):
        """Override deskripsi dari class induk."""
        return (
            f"Motor {self.merek} {self.model}, "
            f"{self.tahun}, jenis {self.jenis_motor}"
        )

    def klakson(self):
        """Override suara klakson motor."""
        print("Motor berbunyi: Beep Beep!")


# Class untuk komponen baterai
class KomponenBaterai:
    """Class tambahan untuk kendaraan listrik."""

    def __init__(self, kapasitas_baterai):
        self.kapasitas_baterai = kapasitas_baterai
        self.level_baterai = 100

    def isi_daya(self, persen):
        """Menambahkan daya baterai."""
        if persen <= 0:
            print("Jumlah pengisian harus lebih dari 0.")
        elif self.level_baterai + persen > 100:
            print("Baterai sudah hampir penuh.")
        else:
            self.level_baterai += persen
            print(f"Baterai berhasil diisi. Level: {self.level_baterai}%")

    def gunakan_daya(self, persen):
        """Mengurangi daya baterai."""
        if 0 < persen <= self.level_baterai:
            self.level_baterai -= persen
            print(f"Sisa baterai: {self.level_baterai}%")
        else:
            print("Level baterai tidak mencukupi.")


# Multiple Inheritance
class MobilListrik(Mobil, KomponenBaterai):
    """Mobil listrik mewarisi Mobil dan KomponenBaterai."""

    def __init__(
        self,
        merek,
        model,
        tahun,
        jumlah_pintu,
        kapasitas_tangki,
        kapasitas_baterai
    ):
        Mobil.__init__(
            self, merek, model, tahun,
            jumlah_pintu, kapasitas_tangki
        )
        KomponenBaterai.__init__(self, kapasitas_baterai)

    def deskripsi(self):
        """Menampilkan informasi mobil listrik."""
        return (
            f"Mobil Listrik {self.merek} {self.model}, "
            f"{self.tahun}, baterai {self.kapasitas_baterai} kWh"
        )


# Membuat objek
avanza = Mobil("Toyota", "Avanza", 2022, 4, 45)
cbr = Motor("Honda", "CBR150R", 2023, "Sport")
ioniq = MobilListrik("Hyundai", "Ioniq 5", 2024, 4, 0, 72.6)

# Menampilkan deskripsi
print("=== DESKRIPSI KENDARAAN ===")
print(avanza.deskripsi())
print(cbr.deskripsi())
print(ioniq.deskripsi())

# Menguji polymorphism
print("\n=== POLYMORPHISM ===")
daftar_kendaraan = [avanza, cbr, ioniq]

for kendaraan in daftar_kendaraan:
    print(kendaraan.deskripsi())
    kendaraan.klakson()

# Menguji method khusus mobil
print("\n=== FITUR MOBIL ===")
avanza.isi_bensin(15)
print("Sisa bensin:", avanza.sisa_bensin, "liter")

# Menguji method khusus motor
print("\n=== FITUR MOTOR ===")
cbr.tambah_jarak(150)
print("Odometer:", cbr.odometer, "km")

# Menguji fitur mobil listrik
print("\n=== FITUR MOBIL LISTRIK ===")
ioniq.gunakan_daya(20)
ioniq.isi_daya(10)

# Menguji hubungan inheritance
print("\n=== CEK INHERITANCE ===")
print("ioniq adalah Mobil:", isinstance(ioniq, Mobil))
print("ioniq adalah Kendaraan:", isinstance(ioniq, Kendaraan))
print("Mobil adalah turunan Kendaraan:", issubclass(Mobil, Kendaraan))

# Menampilkan Method Resolution Order
print("\n=== METHOD RESOLUTION ORDER ===")
for kelas in MobilListrik.__mro__:
    print(kelas.__name__)