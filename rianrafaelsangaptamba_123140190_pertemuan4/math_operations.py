
"""
Modul untuk operasi matematika dan konversi suhu.
"""

# Konstanta PI
PI = 3.14159


def luas_persegi(sisi):
    """
    Menghitung luas persegi.

    Args:
        sisi (float): Panjang sisi persegi.

    Returns:
        float: Hasil luas persegi.
    """
    return sisi * sisi


def keliling_persegi(sisi):
    """
    Menghitung keliling persegi.

    Args:
        sisi (float): Panjang sisi persegi.

    Returns:
        float: Hasil keliling persegi.
    """
    return 4 * sisi


def luas_persegi_panjang(panjang, lebar):
    """
    Menghitung luas persegi panjang.

    Args:
        panjang (float): Panjang persegi panjang.
        lebar (float): Lebar persegi panjang.

    Returns:
        float: Hasil luas persegi panjang.
    """
    return panjang * lebar


def keliling_persegi_panjang(panjang, lebar):
    """
    Menghitung keliling persegi panjang.

    Args:
        panjang (float): Panjang persegi panjang.
        lebar (float): Lebar persegi panjang.

    Returns:
        float: Hasil keliling persegi panjang.
    """
    return 2 * (panjang + lebar)


def luas_lingkaran(jari_jari):
    """
    Menghitung luas lingkaran.

    Args:
        jari_jari (float): Jari-jari lingkaran.

    Returns:
        float: Hasil luas lingkaran.
    """
    return PI * jari_jari * jari_jari


def keliling_lingkaran(jari_jari):
    """
    Menghitung keliling lingkaran.

    Args:
        jari_jari (float): Jari-jari lingkaran.

    Returns:
        float: Hasil keliling lingkaran.
    """
    return 2 * PI * jari_jari


def celsius_ke_fahrenheit(celsius):
    """
    Mengubah suhu Celsius menjadi Fahrenheit.

    Args:
        celsius (float): Suhu dalam Celsius.

    Returns:
        float: Suhu dalam Fahrenheit.
    """
    return (celsius * 9 / 5) + 32


def celsius_ke_kelvin(celsius):
    """
    Mengubah suhu Celsius menjadi Kelvin.

    Args:
        celsius (float): Suhu dalam Celsius.

    Returns:
        float: Suhu dalam Kelvin.
    """
    return celsius + 273.15