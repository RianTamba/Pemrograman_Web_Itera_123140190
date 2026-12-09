
# Latihan 5: Encapsulation (Enkapsulasi)

class RekeningBank:
    """Class untuk mengelola rekening bank."""

    def __init__(self, nomor_rekening, pemilik, saldo_awal, pin):
        self.nomor_rekening = nomor_rekening
        self._pemilik = pemilik
        self.__saldo = saldo_awal
        self.__pin = pin
        self._riwayat_transaksi = []

    @property
    def saldo(self):
        """Mengambil nilai saldo rekening."""
        return self.__saldo

    @saldo.setter
    def saldo(self, nilai):
        """Mengubah saldo dengan validasi."""
        if isinstance(nilai, (int, float)) and nilai >= 0:
            self.__saldo = nilai
        else:
            raise ValueError("Saldo harus berupa angka dan tidak boleh negatif.")

    def setor(self, jumlah):
        """Menambahkan uang ke rekening."""
        if jumlah <= 0:
            print("Jumlah setoran harus lebih dari 0.")
            return

        self.saldo = self.__saldo + jumlah
        self._riwayat_transaksi.append(f"Setor: +Rp{jumlah:,.0f}")
        print(f"Setoran berhasil: Rp{jumlah:,.0f}")

    def tarik(self, jumlah, pin):
        """Menarik uang dengan verifikasi PIN."""
        if pin != self.__pin:
            print("PIN salah!")
            return

        if jumlah <= 0:
            print("Jumlah penarikan harus lebih dari 0.")
            return

        if jumlah > self.__saldo:
            print("Saldo tidak mencukupi.")
            return

        self.saldo = self.__saldo - jumlah
        self._riwayat_transaksi.append(f"Tarik: -Rp{jumlah:,.0f}")
        print(f"Penarikan berhasil: Rp{jumlah:,.0f}")

    def cetak_mutasi(self):
        """Menampilkan riwayat transaksi rekening."""
        print("\n=== MUTASI REKENING ===")
        print("Nomor Rekening:", self.nomor_rekening)
        print("Pemilik:", self._pemilik)
        print("Saldo Saat Ini: Rp{:,.0f}".format(self.__saldo))

        if not self._riwayat_transaksi:
            print("Belum ada transaksi.")
        else:
            for transaksi in self._riwayat_transaksi:
                print("-", transaksi)


# Membuat objek rekening
rek = RekeningBank(
    "1234567890",
    "Rian Tamba",
    1000000,
    "123456"
)

# Mengakses atribut
print("=== INFORMASI REKENING ===")
print("Nomor Rekening:", rek.nomor_rekening)
print("Pemilik:", rek._pemilik)
print("Saldo:", rek.saldo)

# Melakukan transaksi
print("\n=== TRANSAKSI ===")
rek.setor(500000)
rek.tarik(200000, "123456")
rek.tarik(100000, "000000")

# Menguji property setter
print("\n=== PENGUJIAN PROPERTY ===")
try:
    rek.saldo = -500000
except ValueError as error:
    print("Error:", error)

# Menguji akses atribut private
print("\n=== PENGUJIAN ENKAPSULASI ===")
try:
    print(rek.__saldo)
except AttributeError:
    print("Atribut __saldo tidak dapat diakses secara langsung.")

# Name mangling (hanya untuk demonstrasi)
print("Saldo melalui name mangling:", rek._RekeningBank__saldo)

# Menampilkan mutasi
rek.cetak_mutasi()