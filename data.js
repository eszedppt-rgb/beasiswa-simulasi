/* Bacaan, soal, materi, dan esai ditulis sendiri untuk website ini. */
/* tugas per pemberhentian; auto = dicentang sendiri oleh kegiatan di website */
const HENTI = [
  { id: 'posisi', n: 'Cek posisi', tugas: [['posisi', 'Isi tujuan dan IPK', 1]] },
  { id: 'bahasa', n: 'Bahasa', tugas: [['latihan', 'Kerjakan latihan pertama', 1], ['daftar', 'Daftar tes resmi'], ['skor', 'Capai skor target']] },
  { id: 'berkas', n: 'Berkas', tugas: [] },
  { id: 'esai', n: 'Esai dan wawancara', tugas: [['esai', 'Cek draf esai', 1], ['wawancara', 'Latihan tiga pertanyaan', 1]] },
  { id: 'kirim', n: 'Kirim', tugas: [['kirim', 'Lamaran terkirim']] },
];
/* bacaan dan soal ditulis sendiri untuk simulasi ini */
const LATIHAN = {
  ielts: { n: 'IELTS Reading', bacaan: ['The return of the mangroves', 'For decades, fishing villages along the northern coast watched the sea move closer. Ponds that once held shrimp were swallowed by salt water, and families moved their kitchens inland one room at a time. Concrete walls were built, but the waves dug beneath them and the walls soon cracked.', 'In 2011, a group of residents tried something slower. They placed fences of bamboo and brushwood in the shallows. The fences did not stop the waves; they merely calmed them, so that mud carried by the tide could settle. Within three years the seabed had risen enough for wild mangrove seeds to take root without being planted.', 'The method has limits. Fences must be repaired after every storm season, and where groundwater is pumped heavily the land sinks faster than mud can gather. Even so, several villages now treat repair days as a community event, and crabs have returned to the roots.'],
    soal: [
      ['Ide utama', 'What is the passage mainly about?', ['Why concrete walls are cheap', 'A slow way of rebuilding a coastline', 'How to farm shrimp in salt water', 'The history of village kitchens'], 1, 'Seluruh bacaan mengikuti satu cara: pagar bambu yang perlahan mengembalikan pantai.'],
      ['Detail', 'What did the bamboo fences do?', ['They stopped the waves completely', 'They replaced the mangroves', 'They calmed the waves so mud could settle', 'They held up the concrete walls'], 2, 'Kalimat kuncinya: "they merely calmed them, so that mud ... could settle."'],
      ['Kosakata', 'In paragraph 2, "take root" is closest in meaning to', ['begin to grow', 'be cut down', 'float away', 'be sold'], 0, 'Biji yang "take root" mulai tumbuh dan menancap.'],
      ['Inferensi', 'What can be inferred about villages that pump a lot of groundwater?', ['They have more crabs', 'The fences may not be enough for them', 'They no longer have storms', 'They planted mangroves by hand'], 1, 'Tanahnya turun lebih cepat daripada lumpur terkumpul, jadi pagar saja mungkin tidak cukup.'],
      ['True/False/Not Given', 'The government paid for the bamboo fences.', ['True', 'False', 'Not given'], 2, 'Bacaan hanya menyebut warga yang memulai. Sumber dananya tidak dibahas.'],
    ] },
  toefl: { n: 'TOEFL ITP Structure', soal: [
      ['Subject-verb', 'The number of students applying for scholarships ____ every year.', ['increase', 'increases', 'are increasing', 'have increased'], 1, 'Subjeknya "the number", tunggal, jadi "increases".'],
      ['Klausa', '____ the interview was short, the panel learned a great deal about her.', ['Despite', 'Although', 'Because of', 'However'], 1, '"Although" diikuti klausa. "Despite" harus diikuti kata benda.'],
      ['Paralel', 'The program teaches students to write clearly, to think critically, and ____.', ['speaking with confidence', 'they speak with confidence', 'to speak with confidence', 'confident speech'], 2, 'Bentuknya harus sejajar: to write, to think, to speak.'],
      ['Verba pasif', 'All documents must ____ before the deadline.', ['submit', 'be submitted', 'submitting', 'submitted'], 1, 'Dokumen dikirim oleh orang, jadi pakai pasif setelah "must".'],
      ['Subject-verb', 'Neither the applicant nor her referees ____ aware of the change.', ['was', 'is', 'were', 'has been'], 2, 'Pada "neither ... nor", kata kerja mengikuti subjek terdekat: referees.'],
    ] },
};
const TANYA = [
  ['Ceritakan diri Anda dalam satu menit.', 'Pilih tiga hal saja: latar, satu capaian, dan alasanmu ada di ruangan ini.'],
  ['Mengapa memilih jurusan dan kampus ini?', 'Sebut mata kuliah atau pengajar tertentu, lalu hubungkan dengan rencanamu.'],
  ['Apa kegagalan terbesar Anda?', 'Habiskan sepertiga waktu untuk ceritanya, sisanya untuk apa yang berubah setelah itu.'],
  ['Apa rencana Anda setelah lulus?', 'Mulai dari tahun pertama setelah pulang, bukan dari cita-cita dua puluh tahun lagi.'],
  ['Bagaimana kalau Anda tidak lolos tahun ini?', 'Tunjukkan rencana cadangan yang nyata, dengan bulan dan langkahnya.'],
  ['Masalah apa di Indonesia yang ingin Anda bantu selesaikan?', 'Pilih satu masalah yang pernah kamu lihat sendiri, lalu sebut siapa yang terdampak.'],
  ['Ceritakan saat Anda memimpin orang lain.', 'Memimpin tidak harus punya jabatan. Ceritakan keputusanmu dan akibatnya.'],
  ['Bagaimana Anda menghadapi perbedaan budaya di luar negeri?', 'Beri contoh saat kamu pernah bekerja dengan orang yang sangat berbeda darimu.'],
  ['Mengapa Anda, bukan pelamar lain?', 'Jangan membandingkan diri. Tunjukkan satu hal yang sudah kamu mulai.'],
  ['Apa kritik yang pernah Anda terima?', 'Sebut kritiknya apa adanya, lalu apa yang kamu ubah minggu berikutnya.'],
];
const ESAI = 'Sejak kecil saya bercita-cita memajukan bangsa. Saya ingin kuliah di luar negeri karena kualitas pendidikannya sangat bagus.\n\nSelama dua tahun mengajar di Lombok Utara, saya melihat 14 dari 32 murid kelas tujuh belum lancar membaca. Saya membuat jam baca 20 menit setiap pagi. Setelah satu semester, tinggal 5 murid yang tertinggal.\n\nSetelah lulus, saya akan berkontribusi bagi pendidikan Indonesia.';
const CATAT_ESAI = [
  ['Sejak kecil saya bercita-cita memajukan bangsa.', 'kurang', 'Pembuka ini dipakai banyak pelamar. Mulai dari ruang kelas di Lombok Utara.'],
  ['kualitas pendidikannya sangat bagus', 'kurang', 'Terlalu umum. Sebut program, mata kuliah, atau metode yang kamu butuhkan.'],
  ['14 dari 32 murid kelas tujuh belum lancar membaca', 'baik', 'Kuat: angkanya nyata dan masalahnya langsung terbayang.'],
  ['tinggal 5 murid yang tertinggal', 'baik', 'Hasilnya terukur. Pertahankan.'],
  ['saya akan berkontribusi bagi pendidikan Indonesia', 'kurang', 'Kontribusinya apa, di mana, dan mulai kapan? Tulis langkah tahun pertama.'],
];
const MATERI = [
  ['IELTS Reading', 'True, False, atau Not Given', 'Cari kalimat di bacaan yang membahas hal yang sama. Kalau kalimatnya setuju, jawab True. Kalau berlawanan, False. Kalau topiknya tidak dibahas, Not Given.', 'Bacaan: "The library opened in 1998." Pernyataan: "The library was popular." Jawabannya Not Given, karena popularitasnya tidak disebut.'],
  ['IELTS Writing', 'Empat paragraf untuk Task 2', 'Paragraf pertama berisi posisimu. Dua paragraf berikutnya masing-masing satu alasan dengan satu contoh. Paragraf terakhir menegaskan posisi yang sama.', 'I largely agree that public transport should be free, mainly because it widens access to work.'],
  ['IELTS Speaking', 'Bicara dua menit tanpa kehabisan bahan', 'Pakai satu menit persiapan untuk menulis empat kata: siapa, kapan, apa yang terjadi, dan mengapa penting. Habiskan paling banyak waktu di bagian "mengapa".', 'What stayed with me was not the prize, but how quiet the room became.'],
  ['TOEFL ITP Structure', 'Temukan subjek inti', 'Coret dulu keterangan di antara subjek dan kata kerja. Kata kerja mengikuti subjek inti, bukan kata benda terdekat.', 'The list of required documents is on the website. Subjek intinya "list", jadi memakai "is".'],
  ['TOEFL ITP Structure', 'Although atau despite', '"Although" diikuti subjek dan kata kerja. "Despite" diikuti kata benda atau bentuk -ing.', 'Although it rained, we left. Despite the rain, we left.'],
  ['TOEFL iBT', 'Skala baru 1 sampai 6', 'Sejak 21 Januari 2026, tiap bagian dan nilai akhirnya memakai skala 1 sampai 6 dengan kenaikan setengah. Selama masa peralihan, padanan 0 sampai 120 masih dicantumkan.', 'Kalau beasiswa meminta iBT 80, bandingkan dengan padanan 0 sampai 120 di laporan nilaimu.'],
];
LATIHAN.simulasi = { n: 'Simulasi 10 menit', bacaan: LATIHAN.ielts.bacaan, soal: [...LATIHAN.ielts.soal, ...LATIHAN.toefl.soal], batas: 600 };
const SARAN = { 'Ide utama': 'baca kalimat pertama tiap paragraf, lalu tulis isinya dalam lima kata', 'Detail': 'garis bawahi kalimat bukti sebelum memilih', 'Kosakata': 'tebak arti kata dari kalimat sebelum dan sesudahnya', 'Inferensi': 'pilih jawaban yang paling dekat dengan bacaan, bukan yang paling menarik', 'True/False/Not Given': 'kerjakan 10 soal dan tandai yang tidak punya bukti sebagai Not Given', 'Subject-verb': 'tandai subjek inti di 15 kalimat', 'Klausa': 'bedakan kata penghubung yang diikuti klausa dan kata benda', 'Paralel': 'samakan bentuk kata dalam 10 daftar', 'Verba pasif': 'tanyakan siapa pelakunya sebelum memilih kata kerja' };
