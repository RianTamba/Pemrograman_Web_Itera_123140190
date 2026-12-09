
# Latihan 7: Abstract Class dan Interface

from abc import ABC, abstractmethod
import math


# ==========================================
# ABSTRACT CLASS SHAPE
# ==========================================

class Shape(ABC):
    """Abstract class untuk berbagai bentuk geometri."""

    @abstractmethod
    def luas(self):
        """Menghitung luas bangun."""
        pass

    @abstractmethod
    def keliling(self):
        """Menghitung keliling bangun."""
        pass

    def cetak_laporan(self):
        """Menampilkan laporan luas dan keliling."""
        print(f"Luas: {self.luas():.2f}")
        print(f"Keliling: {self.keliling():.2f}")


class PersegiPanjang(Shape):
    """Class untuk menghitung persegi panjang."""

    def __init__(self, panjang, lebar):
        self.panjang = panjang
        self.lebar = lebar

    def luas(self):
        return self.panjang * self.lebar

    def keliling(self):
        return 2 * (self.panjang + self.lebar)


class Lingkaran(Shape):
    """Class untuk menghitung lingkaran."""

    def __init__(self, jari_jari):
        self.jari_jari = jari_jari

    def luas(self):
        return math.pi * self.jari_jari ** 2

    def keliling(self):
        return 2 * math.pi * self.jari_jari


# ==========================================
# ABSTRACT CLASS DATABASE CONNECTOR
# ==========================================

class DatabaseConnector(ABC):
    """Abstract class sebagai kontrak koneksi database."""

    @property
    @abstractmethod
    def driver_name(self):
        """Nama driver database."""
        pass

    @abstractmethod
    def connect(self):
        """Menghubungkan ke database."""
        pass

    @abstractmethod
    def execute_query(self, query):
        """Menjalankan query database."""
        pass

    @abstractmethod
    def disconnect(self):
        """Memutuskan koneksi database."""
        pass


class PostgreSQLConnector(DatabaseConnector):
    """Implementasi konektor database PostgreSQL sederhana."""

    @property
    def driver_name(self):
        return "PostgreSQL"

    def connect(self):
        print(f"Berhasil terhubung ke database {self.driver_name}.")

    def execute_query(self, query):
        print(f"Menjalankan query: {query}")
        print("Query berhasil dijalankan.")

    def disconnect(self):
        print("Koneksi database berhasil diputus.")


# ==========================================
# CONTOH CLASS ABSTRAK YANG TIDAK LENGKAP
# ==========================================

class SegitigaCacat(Shape):
    """Contoh subclass yang belum mengimplementasikan method abstrak."""

    def luas(self):
        return 0


# ==========================================
# EKSEKUSI PROGRAM
# ==========================================

print("=== PENGUJIAN ABSTRACT CLASS SHAPE ===")

persegi = PersegiPanjang(10, 5)
lingkaran = Lingkaran(7)

print("\nPersegi Panjang:")
persegi.cetak_laporan()

print("\nLingkaran:")
lingkaran.cetak_laporan()

# Menguji abstract class
print("\n=== PENGUJIAN ABSTRACT CLASS ===")

try:
    bentuk = Shape()
except TypeError as error:
    print("Shape tidak dapat dibuat:", error)

try:
    segitiga = SegitigaCacat()
except TypeError as error:
    print("SegitigaCacat tidak dapat dibuat:", error)

# Menguji database connector
print("\n=== PENGUJIAN DATABASE CONNECTOR ===")

database = PostgreSQLConnector()
print("Driver:", database.driver_name)

database.connect()
database.execute_query("SELECT * FROM mahasiswa")
database.disconnect()