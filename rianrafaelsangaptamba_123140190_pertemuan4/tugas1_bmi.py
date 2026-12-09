
"""
Program untuk menghitung BMI (Body Mass Index).
"""

# Meminta input berat badan dan tinggi badan
berat_badan = float(input("Masukkan berat badan (kg): "))
tinggi_badan = float(input("Masukkan tinggi badan (m): "))

# Menghitung BMI
if tinggi_badan <= 0 or berat_badan <= 0:
    print("Berat badan dan tinggi badan harus lebih dari 0.")
else:
    bmi = berat_badan / (tinggi_badan * tinggi_badan)

    # Menentukan kategori BMI
    if bmi < 18.5:
        kategori = "Berat badan kurang"
    elif bmi < 25:
        kategori = "Berat badan normal"
    elif bmi < 30:
        kategori = "Berat badan berlebih"
    else:
        kategori = "Obesitas"

    # Menampilkan hasil
    print("\n=== HASIL PERHITUNGAN BMI ===")
    print(f"BMI: {bmi:.2f}")
    print(f"Kategori: {kategori}")