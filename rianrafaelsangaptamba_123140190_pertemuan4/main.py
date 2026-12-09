
"""
Program utama untuk menggunakan modul math_operations.
"""

# Import menggunakan dua gaya yang berbeda
import math_operations

from math_operations import (
    celsius_ke_fahrenheit,
    celsius_ke_kelvin
)


def main():
    """
    Menjalankan contoh operasi matematika dan konversi suhu.
    """

    # Data contoh
    sisi = 5
    panjang = 10
    lebar = 4
    jari_jari = 7
    suhu = 30

    # Operasi persegi
    print("=== OPERASI BANGUN DATAR ===")
    print("\n1. Persegi")
    print(f"Sisi: {sisi}")
    print(f"Luas: {math_operations.luas_persegi(sisi)}")
    print(f"Keliling: {math_operations.keliling_persegi(sisi)}")

    # Operasi persegi panjang
    print("\n2. Persegi Panjang")
    print(f"Panjang: {panjang}")
    print(f"Lebar: {lebar}")
    print(
        f"Luas: "
        f"{math_operations.luas_persegi_panjang(panjang, lebar)}"
    )
    print(
        f"Keliling: "
        f"{math_operations.keliling_persegi_panjang(panjang, lebar)}"
    )

    # Operasi lingkaran
    print("\n3. Lingkaran")
    print(f"Jari-jari: {jari_jari}")
    print(f"Nilai PI: {math_operations.PI}")
    print(
        f"Luas: "
        f"{math_operations.luas_lingkaran(jari_jari):.2f}"
    )
    print(
        f"Keliling: "
        f"{math_operations.keliling_lingkaran(jari_jari):.2f}"
    )

    # Konversi suhu
    print("\n=== KONVERSI SUHU ===")
    print(f"Suhu Celsius: {suhu}°C")
    print(
        f"Fahrenheit: "
        f"{celsius_ke_fahrenheit(suhu):.2f}°F"
    )
    print(
        f"Kelvin: "
        f"{celsius_ke_kelvin(suhu):.2f} K"
    )


if __name__ == "__main__":
    main()