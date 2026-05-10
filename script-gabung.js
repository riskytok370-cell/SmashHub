document.getElementById('formPendaftaran').addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah reload halaman

    const nama = document.getElementById('nama').value;
    const btn = this.querySelector('button');
    const notif = document.getElementById('notif');

    // Animasi tombol loading
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Memproses...';

    // Simulasi pengiriman data
    setTimeout(() => {
        notif.innerHTML = `
            <div class="alert alert-success border-0 shadow-sm animate__animated animate__fadeIn">
                <i class="bi bi-check-circle-fill me-2"></i> 
                Halo <strong>${nama}</strong>! Pendaftaran berhasil dikirim. Kami akan menghubungi Anda via WhatsApp.
            </div>
        `;
        
        // Reset Form
        this.reset();
        btn.disabled = false;
        btn.innerHTML = 'DAFTAR SEKARANG';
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
       
       
