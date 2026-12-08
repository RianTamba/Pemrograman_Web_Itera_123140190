
const mataKuliah = [
    "Pemrograman Web",
    "Basis Data",
    "Kecerdasan Buatan"
];

const [matkulPertama, matkulKedua, matkulKetiga] = mataKuliah;

console.log("=== ARRAY DESTRUCTURING ===");
console.log(matkulPertama);
console.log(matkulKedua);
console.log(matkulKetiga);

const mahasiswa = {
    nama: "Rian Tamba",
    nim: "123140190",
    jurusan: "Teknik Informatika"
};

const { nama, nim, jurusan } = mahasiswa;

console.log("\n=== OBJECT DESTRUCTURING ===");
console.log(`Nama: ${nama}`);
console.log(`NIM: ${nim}`);
console.log(`Jurusan: ${jurusan}`);

const [pertama, ...mataKuliahLain] = mataKuliah;

console.log("\n=== REST OPERATOR ===");
console.log(`Mata kuliah pertama: ${pertama}`);
console.log("Mata kuliah lainnya:", mataKuliahLain);

const tugasAwal = ["Membuat HTML", "Membuat CSS"];

const tugasBaru = [
    ...tugasAwal,
    "Membuat JavaScript"
];

console.log("\n=== SPREAD OPERATOR ===");
console.log("Daftar tugas:", tugasBaru);

const mahasiswaBaru = {
    ...mahasiswa,
    semester: 7
};

console.log("Data mahasiswa:", mahasiswaBaru);