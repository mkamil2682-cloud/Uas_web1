// Validasi sederhana untuk memastikan semua input diisi sebelum submit.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('transaksiForm');
  if (!form) return;

  const nama = document.getElementById('nama');
  const jumlah = document.getElementById('jumlah');
  const kategori = document.getElementById('kategori');

  const errNama = document.getElementById('err-nama');
  const errJumlah = document.getElementById('err-jumlah');
  const errKategori = document.getElementById('err-kategori');

  form.addEventListener('submit', (e) => {
    let valid = true;

    // Reset pesan error
    [errNama, errJumlah, errKategori].forEach(el => el.textContent = '');

    // Validasi Nama
    if (!nama.value.trim()) {
      errNama.textContent = 'Nama transaksi wajib diisi.';
      valid = false;
    }

    // Validasi Jumlah
    const jml = Number(jumlah.value);
    if (!jumlah.value.trim()) {
      errJumlah.textContent = 'Jumlah wajib diisi.';
      valid = false;
    } else if (isNaN(jml) || jml < 1) {
      errJumlah.textContent = 'Jumlah harus angka minimal 1.';
      valid = false;
    }

    // Validasi Kategori
    if (!kategori.value.trim()) {
      errKategori.textContent = 'Kategori wajib dipilih.';
      valid = false;
    }

    if (!valid) {
      e.preventDefault();
      return;
    }

    // Simulasi submit: tambahkan baris ke tabel
    e.preventDefault();
    const tbody = document.getElementById('transaksiTableBody');
    if (tbody) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${nama.value.trim()}</td>
        <td>${jml}</td>
        <td>${kategori.value.trim()}</td>
      `;
      tbody.appendChild(tr);

      // Reset form
      form.reset();
      alert('Transaksi berhasil disimpan (simulasi).');
    }
  });
});