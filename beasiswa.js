/* Syarat beasiswa. Dicocokkan 23 Desember 2026.
   cek: 'resmi' = dibaca dari situs penyelenggara, 'belum' = belum bisa dicocokkan dengan panduan resmi.
   pasti: true hanya kalau tanggal penutupannya sudah diumumkan. */
const NEGARA = {
  au: { n: 'Australia', kota: 'Sydney', bea: ['aas', 'lpdp'] }, uk: { n: 'Inggris', kota: 'London', bea: ['chevening', 'lpdp'] },
  jp: { n: 'Jepang', kota: 'Tokyo', bea: ['mext', 'lpdp'] }, nl: { n: 'Belanda', kota: 'Den Haag', bea: ['lpdp'] }, tr: { n: 'Turki', kota: 'Istanbul', bea: ['ytb', 'lpdp'] },
};
const IJAZAH = ['ijazah', 'Ijazah dan transkrip'];
const BEASISWA = {
  aas: { n: 'Australia Awards', cek: 'resmi', buka: '2027-02-01', tutup: '2027-04-28', pasti: true, info: 'Ditutup pukul 11.00 WIB, untuk kuliah mulai 2028.',
    syarat: { S2: { ipk: 2.9, ielts: 6.0, lain: ['Tinggal di Indonesia dan mendaftar dari Indonesia', 'Bidang studi masuk daftar prioritas'] }, S3: { ipk: 3.0, ielts: 6.5, lain: ['Sudah lulus S2', 'Bekerja di kampus, lembaga riset, pembuat kebijakan, atau instansi sasaran'] } },
    berkas: (j) => [IJAZAH, ['akta', 'Akta kelahiran dan KTP'], ['cv', 'CV berbahasa Inggris'], ['rekom', j === 'S3' ? 'Dua laporan referensi akademik' : 'Dua laporan referensi, minimal satu akademik'], ...(j === 'S3' ? [['dukungan', 'Surat dukungan kampus di Australia']] : [])],
    url: 'https://australiaawardsindonesia.org/content/158/12/general-requirements?sub=true' },
  chevening: { n: 'Chevening', cek: 'resmi', buka: '2027-08-05', tutup: '2027-10-05', pasti: false, info: 'Pendaftaran 2027/2028 sudah ditutup. Putaran berikutnya diperkirakan Agustus sampai Oktober.',
    syarat: { S2: { nilai: 'Tidak ada IPK minimal di halaman syaratnya, tetapi harus memenuhi syarat kampus di Inggris.', lain: ['2.800 jam kerja setelah lulus S1, selama minimal dua tahun', 'Kembali ke Indonesia minimal dua tahun setelah selesai'] } },
    berkas: () => [['kursus', 'Pilih tiga program S2 di Inggris'], ['ijazah', 'Ijazah S1'], ['rekom', 'Dua surat referensi berbahasa Inggris'], ['paspor', 'Identitas berfoto']],
    url: 'https://www.chevening.org/scholarships/who-can-apply/' },
  ytb: { n: 'Türkiye Bursları', cek: 'resmi', buka: '2027-01-10', tutup: '2027-02-20', pasti: false, info: 'Kalender resminya 10 Januari sampai 20 Februari. Pengumuman 2027 belum kami temukan.',
    syarat: { S1: { nilai: 'Nilai akademik minimal 70%, atau 90% untuk kedokteran, kedokteran gigi, dan farmasi.', lain: ['Usia di bawah 21 tahun'] }, S2: { nilai: 'Nilai akademik minimal 75%.', lain: ['Usia di bawah 30 tahun'] }, S3: { nilai: 'Nilai akademik minimal 75%.', lain: ['Usia di bawah 35 tahun'] } },
    berkas: (j) => [['paspor', 'KTP atau paspor yang berlaku'], ['foto', 'Foto dari satu tahun terakhir'], ['ijazah', 'Ijazah atau surat lulus sementara'], ['transkrip', 'Transkrip nilai'], ...(j === 'S3' ? [['proposal', 'Proposal riset dan contoh tulisan ilmiah']] : [])],
    url: 'https://www.turkiyeburslari.gov.tr/applysteps' },
  lpdp: { n: 'LPDP', cek: 'belum', buka: '2027-01-22', tutup: '2027-02-23', pasti: false, info: 'Jadwal 2027 belum kami temukan. Perkiraan ini mengikuti Tahap 1 tahun 2026.',
    syarat: { S2: { ipk: 3.0, ielts: 6.5, lain: ['Kampus tujuan masuk daftar LPDP'] }, S3: { ipk: 3.25, ielts: 6.5, lain: ['Kampus tujuan masuk daftar LPDP'] } },
    berkas: (j) => [IJAZAH, ['rekom', 'Surat rekomendasi yang masih berlaku'], ['pernyataan', 'Surat pernyataan LPDP'], ...(j === 'S3' ? [['proposal', 'Proposal penelitian']] : [])],
    url: 'https://lpdp.kemenkeu.go.id/beasiswa/kebijakan-umum/' },
  mext: { n: 'MEXT', cek: 'belum', buka: '2027-04-15', tutup: '2027-05-15', pasti: false, info: 'Jadwal ini perkiraan kasar. Ikuti pengumuman Kedutaan Besar Jepang.',
    syarat: { S1: { nilai: 'Syarat nilai belum kami cocokkan.', lain: ['Ada ujian tertulis dan wawancara'] }, S2: { nilai: 'Syarat nilai belum kami cocokkan.', lain: ['Punya rencana riset yang jelas'] }, S3: { nilai: 'Syarat nilai belum kami cocokkan.', lain: ['Punya rencana riset yang jelas'] } },
    berkas: (j) => [['formulir', 'Formulir pendaftaran'], IJAZAH, ...(j === 'S1' ? [] : [['riset', 'Bidang studi dan rencana riset']]), ['rekom', 'Surat rekomendasi'], ['sehat', 'Surat keterangan sehat']],
    url: 'https://www.id.emb-japan.go.jp/sch.html' },
};
