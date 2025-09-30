// aplikasi untuk contoh implementasi Job dan Cron job

const https = require('https');

// URL dari API publik untuk mendapatkan kutipan acak
const apiUrl = 'https://api.quotable.io/random';

console.log('Memulai tugas: Mengambil kutipan...');

// Membuat permintaan GET ke API
const req = https.get(apiUrl, (res) => {
  // Jika status code bukan 200 OK, anggap gagal
  if (res.statusCode !== 200) {
    console.error(`Gagal mendapatkan kutipan. Status Code: ${res.statusCode}`);
    // Keluar dengan kode error untuk memberitahu Kubernetes bahwa Pod gagal
    process.exit(1);
  }

  let data = '';
  // Mengumpulkan data response
  res.on('data', (chunk) => {
    data += chunk;
  });

  // Setelah semua data diterima
  res.on('end', () => {
    try {
      const quoteData = JSON.parse(data);
      console.log('\n--- Kutipan Hari Ini ---');
      console.log(`"${quoteData.content}"`);
      console.log(`- ${quoteData.author}`);
      console.log('------------------------\n');
      console.log('Tugas berhasil diselesaikan.');
      // Keluar dengan kode 0 untuk memberitahu Kubernetes bahwa Pod sukses
      process.exit(0);
    } catch (e) {
      console.error('Gagal mem-parsing data JSON:', e.message);
      process.exit(1);
    }
  });
});

// Menangani error pada koneksi
req.on('error', (e) => {
  console.error(`Terjadi error pada permintaan: ${e.message}`);
  process.exit(1);
});