// 1. Variabel dan Kondisional
document.getElementById("btnKondisi").addEventListener("click", function () {
    const nilai = 85;
    let grade;

    if (nilai >= 90) {
        grade = "A";
    } else if (nilai >= 80) {
        grade = "B";
    } else if (nilai >= 70) {
        grade = "C";
    } else {
        grade = "D";
    }

    const status = nilai >= 70 ? "Lulus" : "Tidak Lulus";

    document.getElementById("hasilKondisi").innerHTML = `
        Nilai: ${nilai}<br>
        Grade: ${grade}<br>
        Status: ${status}
    `;
});


// 2. Loop dan Fungsi
document.getElementById("btnLoop").addEventListener("click", function () {
    const nilaiSiswa = [85, 92, 78, 90, 88];
    let total = 0;
    let daftar = "";

    for (let i = 0; i < nilaiSiswa.length; i++) {
        total += nilaiSiswa[i];
        daftar += `<li>Siswa ${i + 1}: ${nilaiSiswa[i]}</li>`;
    }

    function hitungRataRata(total, jumlah) {
        return (total / jumlah).toFixed(2);
    }

    document.getElementById("hasilLoop").innerHTML = `
        <ul>${daftar}</ul>
        <p>Rata-rata: ${hitungRataRata(total, nilaiSiswa.length)}</p>
    `;
});


// 3. Kalkulator Sederhana
function hitungKalkulator(angka1, angka2, operasi) {
    switch (operasi) {
        case "tambah":
            return angka1 + angka2;
        case "kurang":
            return angka1 - angka2;
        case "kali":
            return angka1 * angka2;
        case "bagi":
            return angka2 === 0
                ? "Tidak bisa dibagi dengan nol"
                : angka1 / angka2;
        default:
            return "Operasi tidak valid";
    }
}

document.querySelectorAll("[data-operasi]").forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        const angka1 = parseFloat(document.getElementById("angka1").value);
        const angka2 = parseFloat(document.getElementById("angka2").value);
        const operasi = tombol.dataset.operasi;

        if (isNaN(angka1) || isNaN(angka2)) {
            document.getElementById("hasilKalkulator").textContent =
                "Masukkan kedua angka terlebih dahulu.";
            return;
        }

        const hasil = hitungKalkulator(angka1, angka2, operasi);

        document.getElementById("hasilKalkulator").textContent =
            "Hasil: " + hasil;
    });
});


// 4. Array dan Object
document.getElementById("btnArray").addEventListener("click", function () {
    const mahasiswa = [
        {
            nama: "Andi",
            jurusan: "Informatika",
            nilai: 85
        },
        {
            nama: "Budi",
            jurusan: "Informatika",
            nilai: 90
        },
        {
            nama: "Citra",
            jurusan: "Informatika",
            nilai: 78
        }
    ];

    const mahasiswaLulus = mahasiswa.filter(function (data) {
        return data.nilai >= 80;
    });

    let hasil = "<ul>";

    mahasiswaLulus.forEach(function (data) {
        hasil += `
            <li>
                ${data.nama} - ${data.jurusan} - Nilai: ${data.nilai}
            </li>
        `;
    });

    hasil += "</ul>";

    document.getElementById("hasilArray").innerHTML = hasil;
});


// 5. Manipulasi DOM
let jumlahItem = 0;

document.getElementById("btnTambah").addEventListener("click", function () {
    jumlahItem++;

    const item = document.createElement("div");
    item.textContent = "Item " + jumlahItem;
    item.className = "item-dom";

    document.getElementById("hasilDOM").appendChild(item);
});

document.getElementById("btnHapus").addEventListener("click", function () {
    const hasilDOM = document.getElementById("hasilDOM");

    if (hasilDOM.lastElementChild) {
        hasilDOM.removeChild(hasilDOM.lastElementChild);
        jumlahItem--;
    }
});


// 6. Fetch API dan Async/Await
document.getElementById("btnFetch").addEventListener("click", async function () {
    const hasilAPI = document.getElementById("hasilAPI");

    hasilAPI.textContent = "Mengambil data...";

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        if (!response.ok) {
            throw new Error("Gagal mengambil data dari server");
        }

        const data = await response.json();

        hasilAPI.innerHTML = "<h3>Daftar Post:</h3>";

        data.slice(0, 5).forEach(function (post) {
            hasilAPI.innerHTML += `
                <div class="post">
                    <strong>${post.title}</strong>
                    <p>${post.body}</p>
                </div>
            `;
        });

    } catch (error) {
        hasilAPI.textContent = "Terjadi kesalahan: " + error.message;
    }
});


// 7. Validasi Form dan LocalStorage
let daftarTugas = JSON.parse(
    localStorage.getItem("daftarTugasPraktikum")
) || [];

function tampilkanTugas() {
    const daftar = document.getElementById("daftarTugas");

    daftar.innerHTML = "";

    daftarTugas.forEach(function (tugas, index) {
        const item = document.createElement("li");

        item.textContent = tugas + " ";

        const tombolHapus = document.createElement("button");
        tombolHapus.textContent = "Hapus";

        tombolHapus.addEventListener("click", function () {
            daftarTugas.splice(index, 1);

            localStorage.setItem(
                "daftarTugasPraktikum",
                JSON.stringify(daftarTugas)
            );

            tampilkanTugas();
        });

        item.appendChild(tombolHapus);
        daftar.appendChild(item);
    });
}

document.getElementById("btnSimpan").addEventListener("click", function () {
    const input = document.getElementById("namaTugas");
    const pesan = document.getElementById("pesanValidasi");
    const nama = input.value.trim();

    if (nama.length < 3) {
        pesan.textContent = "Nama tugas minimal 3 karakter.";
        return;
    }

    daftarTugas.push(nama);

    localStorage.setItem(
        "daftarTugasPraktikum",
        JSON.stringify(daftarTugas)
    );

    pesan.textContent = "Tugas berhasil disimpan.";
    input.value = "";

    tampilkanTugas();
});

// Menampilkan data yang sudah tersimpan
tampilkanTugas();