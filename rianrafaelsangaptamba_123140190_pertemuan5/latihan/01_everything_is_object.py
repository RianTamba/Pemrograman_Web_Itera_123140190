
# Latihan 1: Everything is an Object

# Membuat beberapa objek
angka = 42
pesan = "Praktikum Pemrograman Web ITERA"
daftar_nilai = [85, 90, 78]

# Memeriksa tipe objek
print("=== TIPE DATA OBJEK ===")
print("Tipe angka:", type(angka))
print("Tipe pesan:", type(pesan))
print("Tipe daftar nilai:", type(daftar_nilai))

# Memeriksa atribut __class__
print("\n=== ATRIBUT __class__ ===")
print("Class angka:", angka.__class__)
print("Class pesan:", pesan.__class__)
print("Class daftar nilai:", daftar_nilai.__class__)

# Memanggil method objek
print("\n=== MANIPULASI OBJEK STRING ===")
print("Huruf kapital:", pesan.upper())
print("Hasil split:", pesan.split(" "))

# Fungsi juga merupakan objek
def salam():
    return "Halo dari fungsi!"

print("\n=== FUNGSI SEBAGAI OBJEK ===")
print("Hasil fungsi:", salam())
print("Tipe fungsi:", type(salam))
print("ID fungsi:", hex(id(salam)))