// Indikator bahwa file JS berhasil dimuat
console.log("JavaScript Poliban DigiCraft Studio siap digunakan.");


/* A. LOGIKA UNTUK HALAMAN PRODUK (produk.html) */

// 1. Fungsi Konfirmasi Pemesanan Paket Layanan
function pesananPaket(namaPaket, harga) {
    let Konfirmasi = confirm(
        "Anda memilih paket: " + "(" + harga + ") \n" +
        "Apakah Anda ingin melanjutkan ke halaman formulir kontak?"
    );

    if (Konfirmasi) {
        // Redirect ke halaman kontak jika pengguna menyetujui
        window.location.href = "kotak.html";
    }
}

// 2. Fungsi Simulasi Hitung Estimasi Biaya
function hitungEstimasi () {
    let paketSelect = document.getElementById("pilihan-paket");
    let addonSelect = document.getElementById("layanan-tambahan");
    let hasilText = document.getElementById("hasil-estimasi");

    // Validasi pemilihan paket dasar 
    if (!paketSelect.value) {
        alert("peringatan: silahkan pilih salah satu paket layanan terlebih dahulu!");
        return;
    }
    
    let hargaDasar = parseInt(paketSelect.value);
    let biayaTambahan = parseInt(addonSelect.value);
    let total = hargaDasar + biayaTambahan;

    // Tampilkan hasil ke DOM dengan format Rupiah 
    hasilText.innerText = "Rp " + total.toLocaleString("id-ID");
    hasilText.style.color = "#008080"; // Akses warna Teal Poliban 
}


/* B. LOGIKA UNTUK HALAMAN KONTAK (kotak.html) - DYNAMIC FORN INPUT */

// Hitungan indeks untuk penomoran Link Referensi Baru 
let jumlahlink = 1;

// Fungsi Menambahkan Input Link Referensi Baru
function tambahInputLink() {
    jumlahlink++;

    // 1. Ambil elemen wadah penampungan 
    let container = document.getElementById("wadah-referensi");

    // 2. Buat elemen baris wrapper baru (<div>)
    let divBaru = document.createElement("div");
    divBaru.className = "dynamic-input-row";
    divBaru.id = "referensi-row-" + jumlahlink;

    // 3. Masukkan template HTML untuk inputan baru berserta tombol hapus
    divBaru.innerHTML = `
        <input type="url" name="referensi_link[]" placeholder="https://contoh-website-acuan-${jumlahlink}.com" class="input-dynamic">
        <button type="button" class="btn-hapus" onclick="hapusInputLink('${divBaru.id}')">Hapus</button>
    `;

    // 4. Sisipkan elemen baru ke dalam container DOM
    container.appendChild(divBaru);

    console.log("Input Link Referensi ke-" + jumlahlink + " berhasil ditambahkan.");
} 

// Fungsi Menghapus Baris Inputan Tertentu
function hapusInputLink(rowId) {
    let barisTarget = document.getElementById(rowId);
    if (barisTarget) {
        barisTarget.remove();
        console.log("Element " + rowIId + " berhasil dihapus.");
    }
}