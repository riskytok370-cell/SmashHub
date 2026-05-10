/**

 * @param {string} category - Kategori yang dipilih (all, open, junior, internal)
 * @param {object} event - Objek event untuk mengatur status aktif tombol
 */
function filterSelection(category, event) {
    const items = document.getElementsByClassName("filter-item");
    const buttons = document.querySelectorAll(".btn-outline-primary");

    
    for (let i = 0; i < items.length; i++) {
        if (category === "all") {
            items[i].classList.remove("d-none");
        } else {
            if (items[i].classList.contains(category)) {
                items[i].classList.remove("d-none");
            } else {
                items[i].classList.add("d-none");
            }
        }
    }

   
    buttons.forEach(btn => {
        btn.classList.remove("active");
    });
    
   
    if (event) {
        event.currentTarget.classList.add("active");
    }
}


//JADWAL


// Mengambil referensi elemen dari DOM
const formJadwal = document.getElementById('jadwalForm');
const tabelBody = document.getElementById('tabelBody');

// Event Listener saat form dikirim (submit)
formJadwal.addEventListener('submit', function(event) {
    // Mencegah halaman refresh
    event.preventDefault();

    // Mengambil nilai dari inputan
    const hari = document.getElementById('hari').value;
    const jam = document.getElementById('jam').value;
    const materi = document.getElementById('materi').value;

    // Menjalankan fungsi tambah baris
    tambahBarisKeTabel(hari, jam, materi);

    // Reset form setelah simpan
    formJadwal.reset();
});

// Fungsi untuk membuat elemen baris baru di tabel
function tambahBarisKeTabel(hari, jam, materi) {
    const row = document.createElement('tr');

    row.innerHTML = `
        <td>${hari}</td>
        <td>${jam}</td>
        <td>${materi}</td>
        <td>
            <button class="btn btn-sm btn-outline-danger" onclick="hapusBaris(this)">
                Hapus
            </button>
        </td>
    `;

    tabelBody.appendChild(row);
}

// Fungsi untuk menghapus baris
function hapusBaris(tombol) {
    // Menghapus elemen TR (induk dari TD, induk dari Tombol)
    const baris = tombol.closest('tr');
    baris.remove();
}



// daftar//
document.getElementById('lombaForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nama = document.getElementById('nama').value;
    const msgDiv = document.getElementById('responseMessage');
    
    // Animasi sederhana
    msgDiv.innerHTML = `<div class="alert alert-info">Memproses pendaftaran...</div>`;
    
    setTimeout(() => {
        msgDiv.innerHTML = `
            <div class="alert alert-success">
                Selamat <strong>${nama}</strong>! Pendaftaran Anda berhasil dikirim. 
                Panitia akan menghubungi melalui WhatsApp.
            </div>`;
        this.reset();
    }, 2000);
});


//wa

    function hubungiWA() {
        const nomor = "6285846948205"; 
        
        // 2. Pesan otomatis (opsional)
        const pesan = "Halo SmashHub! Saya ingin tanya tentang pendaftaran komunitas.";
        
        // 3. Gabungkan menjadi link (encodeURIComponent agar spasi terbaca sebagai kode)
        const url = "https://wa.me/" + 6285846948205 + "?text=" + encodeURIComponent(pesan);
        
        // 4. Buka di tab baru
            window.open(url, "_blank")
    
    }
       
       
