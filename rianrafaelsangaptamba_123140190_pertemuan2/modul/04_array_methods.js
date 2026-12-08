
const daftarTugas = [
    { nama: "Membuat HTML", nilai: 90, selesai: true },
    { nama: "Membuat CSS", nilai: 85, selesai: true },
    { nama: "Membuat JavaScript", nilai: 95, selesai: false },
    { nama: "Membuat README", nilai: 80, selesai: false }
];

console.log("=== DAFTAR TUGAS ===");
console.log(daftarTugas);

const namaTugas = daftarTugas.map(
    (tugas) => tugas.nama
);

console.log("\n=== MAP ===");
console.log(namaTugas);

const tugasSelesai = daftarTugas.filter(
    (tugas) => tugas.selesai
);

console.log("\n=== FILTER ===");
console.log(tugasSelesai);

const tugasJavaScript = daftarTugas.find(
    (tugas) => tugas.nama === "Membuat JavaScript"
);

console.log("\n=== FIND ===");
console.log(tugasJavaScript);

const totalNilai = daftarTugas.reduce(
    (total, tugas) => total + tugas.nilai,
    0
);

const rataRata = totalNilai / daftarTugas.length;

console.log("\n=== REDUCE ===");
console.log(`Total nilai: ${totalNilai}`);
console.log(`Rata-rata nilai: ${rataRata}`);

const adaTugasBelumSelesai = daftarTugas.some(
    (tugas) => !tugas.selesai
);

const semuaTugasSelesai = daftarTugas.every(
    (tugas) => tugas.selesai
);

console.log("\n=== SOME DAN EVERY ===");
console.log(`Ada tugas belum selesai: ${adaTugasBelumSelesai}`);
console.log(`Semua tugas selesai: ${semuaTugasSelesai}`);