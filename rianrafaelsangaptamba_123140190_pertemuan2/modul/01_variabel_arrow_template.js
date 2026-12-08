
const nama = "Rian Tamba";
let semester = 7;

console.log("=== VARIABEL ===");
console.log(`Nama mahasiswa: ${nama}`);
console.log(`Semester: ${semester}`);

semester = 8;

console.log(`Semester berikutnya: ${semester}`);

export const sapa = (nama) => {
    return `Halo, ${nama}! Selamat belajar JavaScript.`;
};

const hitungNilai = (tugas, ujian) => (tugas + ujian) / 2;

console.log("\n=== ARROW FUNCTION ===");
console.log(sapa(nama));
console.log(`Nilai rata-rata: ${hitungNilai(85, 90)}`);

const mataKuliah = "Pemrograman Web";
const nilai = 90;

const informasi = `
Mahasiswa: ${nama}
Mata Kuliah: ${mataKuliah}
Nilai: ${nilai}
Status: ${nilai >= 70 ? "Lulus" : "Tidak Lulus"}
`;

console.log("\n=== TEMPLATE LITERAL ===");
console.log(informasi);