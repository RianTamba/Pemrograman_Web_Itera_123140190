
// Mengambil elemen HTML
const formBarang = document.getElementById("formBarang");
const namaBarang = document.getElementById("namaBarang");
const hargaBarang = document.getElementById("hargaBarang");
const qtyBarang = document.getElementById("qtyBarang");

const tabelKeranjang = document.getElementById("tabelKeranjang");
const uangBayar = document.getElementById("uangBayar");

// Variabel untuk menyimpan daftar keranjang
let keranjang = JSON.parse(localStorage.getItem("keranjangMiniPOS")) || [];

// Format angka menjadi Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

// Menyimpan keranjang ke localStorage
function simpanKeranjang() {
    localStorage.setItem("keranjangMiniPOS", JSON.stringify(keranjang));
}

// Validasi form barang
function validateForm() {
    let valid = true;

    const nama = namaBarang.value.trim();
    const harga = Number(hargaBarang.value);
    const qty = Number(qtyBarang.value);

    document.getElementById("errorNama").textContent = "";
    document.getElementById("errorHarga").textContent = "";
    document.getElementById("errorQty").textContent = "";

    if (nama.length < 3) {
        document.getElementById("errorNama").textContent =
            "Nama barang minimal 3 karakter.";
        valid = false;
    }

    if (
        hargaBarang.value.trim() === "" ||
        !Number.isFinite(harga) ||
        harga < 500
    ) {
        document.getElementById("errorHarga").textContent =
            "Harga barang minimal Rp500.";
        valid = false;
    }

    if (
        qtyBarang.value.trim() === "" ||
        !Number.isInteger(qty) ||
        qty < 1
    ) {
        document.getElementById("errorQty").textContent =
            "Jumlah harus berupa angka bulat minimal 1.";
        valid = false;
    }

    return valid;
}

// Menambahkan barang ke keranjang
formBarang.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    const barang = {
        id: Date.now() + Math.random(),
        nama: namaBarang.value.trim(),
        harga: Number(hargaBarang.value),
        qty: Number(qtyBarang.value)
    };

    keranjang.push(barang);

    simpanKeranjang();
    renderCart();

    // Mengosongkan form setelah berhasil
    formBarang.reset();

    document.getElementById("errorNama").textContent = "";
    document.getElementById("errorHarga").textContent = "";
    document.getElementById("errorQty").textContent = "";
});

// Menampilkan keranjang ke tabel
function renderCart() {
    tabelKeranjang.innerHTML = "";

    if (keranjang.length === 0) {
        tabelKeranjang.innerHTML = `
            <tr>
                <td colspan="6" class="empty">
                    Belum ada barang di keranjang.
                </td>
            </tr>
        `;
    } else {
        keranjang.forEach(function(barang, index) {
            const subtotal = barang.harga * barang.qty;

            tabelKeranjang.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${escapeHTML(barang.nama)}</td>
                    <td>${formatRupiah(barang.harga)}</td>
                    <td>${barang.qty}</td>
                    <td>${formatRupiah(subtotal)}</td>
                    <td>
                        <button
                            class="btn-delete"
                            onclick="deleteItem(${index})">
                            Hapus
                        </button>
                    </td>
                </tr>
            `;
        });
    }

    document.getElementById("jumlahItem").textContent =
        keranjang.length + " Item";

    calculateTotal();
}

// Mencegah nama barang menjadi HTML
function escapeHTML(teks) {
    return teks.replace(/[&<>"']/g, function(karakter) {
        const karakterHTML = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return karakterHTML[karakter];
    });
}

// Menghapus barang berdasarkan index
function deleteItem(index) {
    keranjang.splice(index, 1);

    simpanKeranjang();
    renderCart();
}

// Menghitung total dan diskon
function calculateTotal() {
    const subtotal = keranjang.reduce(function(total, barang) {
        return total + (barang.harga * barang.qty);
    }, 0);

    // Diskon 10% jika total minimal Rp50.000
    let diskon = 0;

    if (subtotal >= 50000) {
        diskon = subtotal * 0.10;
    }

    const totalAkhir = subtotal - diskon;

    document.getElementById("subtotal").textContent =
        formatRupiah(subtotal);

    document.getElementById("diskon").textContent =
        "- " + formatRupiah(diskon);

    document.getElementById("totalAkhir").textContent =
        formatRupiah(totalAkhir);

    calculateChange(totalAkhir);
}

// Menghitung kembalian
function calculateChange(totalAkhir) {
    const bayar = uangBayar.value.trim() === ""
        ? 0
        : Number(uangBayar.value);

    const kembalian = bayar - totalAkhir;

    const hasil = document.getElementById("kembalian");
    const status = document.getElementById("statusPembayaran");
    const label = document.getElementById("labelKembalian");

    if (keranjang.length === 0) {
        hasil.textContent = formatRupiah(0);
        label.textContent = "Kembalian";
        status.textContent = "Keranjang masih kosong.";
    } else if (uangBayar.value.trim() === "") {
        hasil.textContent = formatRupiah(0);
        label.textContent = "Kembalian";
        status.textContent = "Silakan masukkan uang pembayaran.";
    } else if (!Number.isFinite(bayar) || bayar < 0) {
        hasil.textContent = formatRupiah(0);
        label.textContent = "Kembalian";
        status.textContent = "Masukkan nominal pembayaran yang valid.";
    } else if (kembalian < 0) {
        hasil.textContent = formatRupiah(Math.abs(kembalian));
        label.textContent = "Kekurangan Pembayaran";
        status.textContent = "Uang belum mencukupi.";
    } else {
        hasil.textContent = formatRupiah(kembalian);
        label.textContent = "Kembalian";
        status.textContent = "Pembayaran mencukupi.";
    }
}

// Menghitung ulang saat uang bayar diubah
uangBayar.addEventListener("input", function() {
    const subtotal = keranjang.reduce(function(total, barang) {
        return total + (barang.harga * barang.qty);
    }, 0);

    const diskon = subtotal >= 50000 ? subtotal * 0.10 : 0;
    const totalAkhir = subtotal - diskon;

    calculateChange(totalAkhir);
});

// Memulai transaksi baru
document.getElementById("btnTransaksiBaru")
    .addEventListener("click", function() {

        if (!confirm("Yakin ingin mengosongkan seluruh keranjang?")) {
            return;
        }

        keranjang = [];

        localStorage.removeItem("keranjangMiniPOS");

        uangBayar.value = "";

        renderCart();
    });

// Memuat data saat halaman pertama kali dibuka
renderCart();