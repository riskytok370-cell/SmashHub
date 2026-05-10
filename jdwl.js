// Data Jadwal
const dataJadwal = [
    { hari: "Senin", jam: "08:00 - 10:00", kegiatan: "Rapat Koordinasi", tipe: "Kerja" },
    { hari: "Senin", jam: "13:00 - 15:00", kegiatan: "Belajar JavaScript", tipe: "Edukasi" },
    { hari: "Selasa", jam: "09:00 - 11:00", kegiatan: "Gym & Olahraga", tipe: "Kesehatan" },
    { hari: "Rabu", jam: "10:00 - 12:00", kegiatan: "Client Meeting", tipe: "Kerja" },
    { hari: "Kamis", jam: "14:00 - 16:00", kegiatan: "Workshop UI/UX", tipe: "Edukasi" },
    { hari: "Jumat", jam: "08:00 - 09:00", kegiatan: "Evaluasi Mingguan", tipe: "Kerja" },
    { hari: "Jumat", jam: "16:00 - 17:00", kegiatan: "Beres-beres Meja", tipe: "Lainnya" }
];

const grid = document.getElementById('schedule-grid');

function tampilkanJadwal(filter = 'semua') {
    grid.innerHTML = ''; // Kosongkan grid

    const filteredData = filter === 'semua' 
        ? dataJadwal 
        : dataJadwal.filter(item => item.hari === filter);

    if (filteredData.length === 0) {
        grid.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">Tidak ada jadwal untuk hari ini.</p>';
        return;
    }

    filteredData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <span class="day-tag">${item.hari}</span>
            <div class="time">${item.jam}</div>
            <h3>${item.kegiatan}</h3>
            <p style="color: #64748b; font-size: 0.9rem;">Kategori: ${item.tipe}</p>
        `;
        grid.appendChild(card);
    });
}

function filterJadwal(hari) {
    // Update tombol aktif
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if(btn.innerText === hari || (hari === 'semua' && btn.innerText === 'Semua')) {
            btn.classList.add('active');
        }
    });

    tampilkanJadwal(hari);
}

// Inisialisasi awal
document.addEventListener('DOMContentLoaded', () => tampilkanJadwal('semua'));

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
       
       