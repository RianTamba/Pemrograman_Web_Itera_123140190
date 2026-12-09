
"""
Program untuk menghitung nilai akhir dan grade mahasiswa.
"""

# Data mahasiswa dalam bentuk list berisi dictionary
mahasiswa = [
    {
        "nama": "Andi",
        "nim": "123140101",
        "nilai_uts": 80,
        "nilai_uas": 85,
        "nilai_tugas": 90
    },
    {
        "nama": "Budi",
        "nim": "123140102",
        "nilai_uts": 70,
        "nilai_uas": 75,
        "nilai_tugas": 80
    },
    {
        "nama": "Citra",
        "nim": "123140103",
        "nilai_uts": 90,
        "nilai_uas": 95,
        "nilai_tugas": 85
    },
    {
        "nama": "Dina",
        "nim": "123140104",
        "nilai_uts": 60,
        "nilai_uas": 65,
        "nilai_tugas": 70
    },
    {
        "nama": "Eko",
        "nim": "123140105",
        "nilai_uts": 45,
        "nilai_uas": 50,
        "nilai_tugas": 55
    }
]

# Menghitung nilai akhir dan menentukan grade
for data in mahasiswa:
    nilai_akhir = (
        0.30 * data["nilai_uts"]
        + 0.40 * data["nilai_uas"]
        + 0.30 * data["nilai_tugas"]
    )

    if nilai_akhir >= 80:
        grade = "A"
    elif nilai_akhir >= 70:
        grade = "B"
    elif nilai_akhir >= 60:
        grade = "C"
    elif nilai_akhir >= 50:
        grade = "D"
    else:
        grade = "E"

    data["nilai_akhir"] = nilai_akhir
    data["grade"] = grade

# Menampilkan tabel nilai mahasiswa
print("\n=== DAFTAR NILAI MAHASISWA ===")
print("-" * 65)
print(
    f"{'Nama':<12} {'NIM':<12} "
    f"{'Nilai Akhir':<15} {'Grade':<10}"
)
print("-" * 65)

for data in mahasiswa:
    print(
        f"{data['nama']:<12} "
        f"{data['nim']:<12} "
        f"{data['nilai_akhir']:<15.2f} "
        f"{data['grade']:<10}"
    )

print("-" * 65)

# Mencari mahasiswa dengan nilai tertinggi dan terendah
nilai_tertinggi = max(mahasiswa, key=lambda data: data["nilai_akhir"])
nilai_terendah = min(mahasiswa, key=lambda data: data["nilai_akhir"])

print("\n=== HASIL NILAI ===")
print(
    f"Nilai tertinggi: {nilai_tertinggi['nama']} "
    f"({nilai_tertinggi['nilai_akhir']:.2f})"
)
print(
    f"Nilai terendah: {nilai_terendah['nama']} "
    f"({nilai_terendah['nilai_akhir']:.2f})"
)