
# Latihan 6: Polymorphism (Polimorfisme)

# Class induk metode pembayaran
class MetodePembayaran:
    """Class dasar untuk metode pembayaran."""

    def bayar(self, jumlah):
        """Method pembayaran yang harus diimplementasikan."""
        raise NotImplementedError(
            "Subclass harus mengimplementasikan method bayar()."
        )


# Pembayaran melalui transfer bank
class TransferBank(MetodePembayaran):
    """Class untuk pembayaran melalui transfer bank."""

    def bayar(self, jumlah):
        print(f"Pembayaran Rp{jumlah:,.0f} melalui Transfer Bank berhasil.")


# Pembayaran melalui e-wallet
class EWallet(MetodePembayaran):
    """Class untuk pembayaran melalui dompet digital."""

    def bayar(self, jumlah):
        print(f"Pembayaran Rp{jumlah:,.0f} melalui E-Wallet berhasil.")


# Duck Typing: tidak mewarisi MetodePembayaran
class CryptoPayment:
    """Class pembayaran menggunakan cryptocurrency."""

    def bayar(self, jumlah):
        print(f"Pembayaran Rp{jumlah:,.0f} melalui Crypto berhasil.")


def proses_checkout_pesanan(metode, jumlah):
    """Memproses pembayaran menggunakan metode yang dipilih."""
    print("\nMemproses pembayaran...")
    metode.bayar(jumlah)


# ==========================================
# OPERATOR OVERLOADING
# ==========================================

class Dompet:
    """Class untuk menyimpan saldo dompet."""

    def __init__(self, saldo):
        self.saldo = saldo

    def __add__(self, dompet_lain):
        """Menjumlahkan saldo dua dompet."""
        return Dompet(self.saldo + dompet_lain.saldo)

    def __eq__(self, dompet_lain):
        """Membandingkan saldo dua dompet."""
        return self.saldo == dompet_lain.saldo

    def __str__(self):
        """Menampilkan saldo dompet."""
        return f"Saldo Dompet: Rp{self.saldo:,.0f}"


# ==========================================
# EKSEKUSI PROGRAM
# ==========================================

print("=== POLYMORPHISM METODE PEMBAYARAN ===")

transfer = TransferBank()
ewallet = EWallet()
crypto = CryptoPayment()

proses_checkout_pesanan(transfer, 150000)
proses_checkout_pesanan(ewallet, 250000)
proses_checkout_pesanan(crypto, 500000)

# Menguji operator overloading
print("\n=== OPERATOR OVERLOADING ===")

dompet1 = Dompet(100000)
dompet2 = Dompet(150000)
dompet3 = Dompet(100000)

print("Dompet 1:", dompet1)
print("Dompet 2:", dompet2)

dompet_gabungan = dompet1 + dompet2
print("Dompet Gabungan:", dompet_gabungan)

print("Dompet 1 == Dompet 2:", dompet1 == dompet2)
print("Dompet 1 == Dompet 3:", dompet1 == dompet3)