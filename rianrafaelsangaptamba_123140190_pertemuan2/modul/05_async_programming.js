
import { sapa } from "./01_variabel_arrow_template.js";

console.log(sapa("Rian"));

const ambilDataMahasiswa = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const mahasiswa = {
                nama: "Rian Tamba",
                jurusan: "Teknik Informatika"
            };

            resolve(mahasiswa);
        }, 1000);
    });
};

console.log("\n=== PROMISE ===");

ambilDataMahasiswa()
    .then((data) => {
        console.log("Data berhasil diterima:", data);
    })
    .catch((error) => {
        console.error("Terjadi kesalahan:", error);
    });

const tampilkanDataMahasiswa = async () => {
    try {
        const data = await ambilDataMahasiswa();

        console.log("\n=== ASYNC/AWAIT ===");
        console.log(`Nama: ${data.nama}`);
        console.log(`Jurusan: ${data.jurusan}`);
    } catch (error) {
        console.error("Gagal mengambil data:", error);
    }
};

tampilkanDataMahasiswa();

const ambilKutipan = async () => {
    try {
        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );

        if (!response.ok) {
            throw new Error("Gagal mengambil kutipan.");
        }

        const data = await response.json();
        const { quote, author } = data;

        console.log("\n=== DATA DARI API ===");
        console.log(`Kutipan: ${quote}`);
        console.log(`Penulis: ${author}`);
    } catch (error) {
        console.error("Terjadi kesalahan:", error);
    }
};

ambilKutipan();