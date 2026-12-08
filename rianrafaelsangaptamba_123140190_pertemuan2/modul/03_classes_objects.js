
class Mahasiswa {
    constructor(nama, nim, jurusan) {
        this.nama = nama;
        this.nim = nim;
        this.jurusan = jurusan;
    }

    tampilkanData() {
        return `
Nama: ${this.nama}
NIM: ${this.nim}
Jurusan: ${this.jurusan}
`;
    }

    belajar(mataKuliah) {
        return `${this.nama} sedang belajar ${mataKuliah}.`;
    }
}

const mahasiswa1 = new Mahasiswa(
    "Rian Tamba",
    "123140190",
    "Teknik Informatika"
);

const mahasiswa2 = new Mahasiswa(
    "Andi",
    "123140191",
    "Teknik Informatika"
);

console.log("=== DATA MAHASISWA ===");
console.log(mahasiswa1.tampilkanData());
console.log(mahasiswa2.tampilkanData());

console.log("=== AKTIVITAS MAHASISWA ===");
console.log(mahasiswa1.belajar("Pemrograman Web"));

const tugas = {
    nama: "Membuat Personal Dashboard",
    mataKuliah: "Pemrograman Web",
    status: "Belum Selesai"
};

console.log("\n=== OBJECT TUGAS ===");
console.log(tugas);
console.log(`Nama tugas: ${tugas.nama}`);
console.log(`Status: ${tugas.status}`);