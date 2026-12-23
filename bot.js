/* BOT: menjawab dari data rute pengguna dan aturan di bawah. Bukan AI, jadi tidak perlu server atau biaya pemakaian. */
const tebal = (t) => `<b>${t}</b>`, tombol = (n, h) => `<a class="btn tipis kecil" href="#/${h}">${n}</a>`;
const daftar = (l) => `<ul class="lain">${l.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const belum = (id) => { const h = henti().find((x) => x.id === id); return h.tugas.filter((t) => !S.cek[t[0]]).map((t) => t[1]); };
const TOPIK = ['Mulai dari mana?', 'Beasiswa apa yang buka?', 'Peluang saya bagaimana?', 'Apa kelemahan saya?', 'Bantu esai saya', 'Latih wawancara', 'Berkas apa yang kurang?', 'Saya minder'];
function fokus() {
  const T = tenggat(), kurang = belum('berkas');
  if (T.hari < 90 && !S.cek.skor) return `Waktumu ${T.hari} hari, jadi pastikan dulu soal skor bahasa. Kalau belum punya, pesan tes minggu ini atau bidik putaran berikutnya.`;
  if (!S.cek.latihan) return 'Langkah paling berguna hari ini: kerjakan satu latihan, supaya kita tahu titik awalmu.';
  if (!S.cek.daftar && !S.cek.skor) return 'Titik awalmu sudah kelihatan. Sekarang pilih tanggal tes resmi, karena jadwal lain mengikuti tanggal itu.';
  if (kurang.length) return `Mulai urus berkas dari yang bergantung pada orang lain. Yang masih kosong: ${kurang[0].toLowerCase()}.`;
  if (!S.cek.esai) return 'Berkasmu sudah lengkap. Sekarang waktunya draf esai pertama, jelek pun tidak apa-apa.';
  if (!S.cek.wawancara) return 'Tinggal wawancara. Latih tiga pertanyaan dengan suara keras.';
  return S.cek.kirim ? 'Lamaranmu sudah terkirim. Simpan semua berkas dan tetap berlatih wawancara.' : 'Semua sudah siap. Baca ulang sekali lagi, lalu kirim sebelum hari terakhir.';
}
const sapa = () => `Halo${S.nama ? ', ' + es(S.nama) : ''}. Tujuanmu ${tebal(BEASISWA[S.bea].n + ' ' + S.jenjang)} di ${NEGARA[S.negara].n}, dan waktunya ${tebal(tenggat().hari + ' hari')} lagi${tenggat().pasti ? '' : ' menurut perkiraan'}.<br><br>${fokus()}<br><br>Mau mulai dari mana?`;
const polaLemah = () => Object.entries(S.pola).map(([k, [a, n]]) => [k, a, n]).sort((a, b) => b[1] / b[2] - a[1] / a[2]);
const LANGKAH_ESAI = ['Kita susun pembukanya bersama. Pertama, ceritakan satu kejadian yang membuatmu peduli pada bidang ini. Sebut tempatnya.', 'Bagus, itu bahan utamanya. Lalu, apa yang kamu lakukan waktu itu, dan apa hasilnya? Kalau ada angka, tulis.', 'Terakhir: apa yang belum bisa kamu lakukan tanpa kuliah ini?'];
const umpan = (t) => { const l = [A.jawab, A.detik]; A.jawab = t; A.detik = 0; const h = nilaiJawab(); [A.jawab, A.detik] = l; return h; };
function jawabBot(t) {
  const s = t.toLowerCase(), b = BEASISWA[S.bea], y = syarat(), T = tenggat(), ada = (r) => r.test(s);
  if (ada(/^(batal|berhenti|stop|sudah dulu)\b/) && C.alur) { C.alur = null; return 'Oke, kita berhenti di sini. Mau bahas apa berikutnya?'; }
  if (C.alur === 'esai') {
    if (s.split(/\s+/).length < 5) return 'Tambah sedikit lagi. Siapa yang ada di sana, dan apa yang kamu lihat?';
    C.isi.push(t); if (C.isi.length < 3) return (C.isi.length === 2 && !/\d/.test(t) ? 'Belum ada angkanya. Tidak apa-apa, nanti bisa ditambahkan. ' : '') + LANGKAH_ESAI[C.isi.length];
    const [a, k, z] = C.isi; C.alur = null;
    return `Ini kerangka pembukamu, dari kata-katamu sendiri:${daftar([tebal('Kejadian.') + ' ' + es(a), tebal('Tindakan dan hasil.') + ' ' + es(k), tebal('Yang masih kurang.') + ' ' + es(z)])}<p>Tulis tiga bagian itu menjadi dua paragraf tanpa kalimat pembuka umum. ${/\d/.test(k) ? 'Angkamu sudah ada, jadi taruh di kalimat pertama paragraf kedua.' : 'Cari satu angka untuk bagian kedua.'}</p>${tombol('Tulis di halaman Esai', 'esai')}`;
  }
  if (C.alur === 'wawancara') {
    if (s.split(/\s+/).length < 8) return 'Jawabanmu masih terlalu pendek untuk dinilai. Coba dua sampai tiga kalimat.';
    const n = umpan(t), baik = n.filter((x) => x[0] === 'baik').length; C.alur = null; C.q = (C.q + 1) % TANYA.length;
    return `${baik === n.length ? 'Jawaban ini sudah kuat.' : baik ? 'Dasarnya sudah ada. Ini catatanku:' : 'Kita perbaiki pelan-pelan. Ini catatanku:'}${daftar(n.map((x) => es(x[1])))}<p>Ketik ${tebal('lagi')} untuk pertanyaan berikutnya.</p>`;
  }
  if (ada(/minder|takut|ragu|cemas|capek|lelah|menyerah|gagal|malas|stres|tidak percaya diri|nggak pede|gak pede/)) return `Wajar merasa begitu. Kita kecilkan saja langkahnya.<br><br>${fokus()}<br><br>Kerjakan 20 menit hari ini, lalu berhenti. Besok kita lihat lagi.`;
  if (ada(/lemah|sering salah|meleset/)) { const l = polaLemah().filter((x) => x[1]).slice(0, 3); return l.length ? `Dari latihanmu, ini yang paling sering meleset:${daftar(l.map(([k, a, n]) => `${tebal(k)}, ${a} dari ${n} salah. Coba ${SARAN[k]}.`))}${tombol('Buka latihan', 'latihan')}` : `Aku belum punya hasil latihanmu. Kerjakan satu latihan dulu, nanti kuhitung polanya.<br><br>${tombol('Buka latihan', 'latihan')}`; }
  if (ada(/expert|mentor|konsultasi|bimbingan|bayar|harga|paket/)) return `Expert membaca esaimu, menilai Writing dan Speaking, dan melatih wawancara langsung. Itu paket berbayar, dan harganya belum ditentukan.<br><br>${tombol('Lihat paket', 'paket')}`;
  if (ada(/esai|essay|motivation|motivasi|personal statement|tulisan/)) { C.alur = 'esai'; C.isi = []; return LANGKAH_ESAI[0]; }
  if (ada(/wawancara|interview/) || ada(/^lagi\b/)) { C.alur = 'wawancara'; return `Aku jadi pewawancaranya. Jawab seperti sedang duduk di ruangan itu.<br><br>${tebal(TANYA[C.q][0])}`; }
  if (ada(/berkas|dokumen|rekomendasi|referensi|ijazah|transkrip|paspor|\bcv\b/)) { const k = belum('berkas'); return k.length ? `Untuk ${b.n}, ini yang belum kamu centang:${daftar(k)}<p>Dahulukan surat dari orang lain. Beri mereka waktu dua sampai tiga minggu, dan kirimkan CV-mu bersama permintaannya.</p>${tombol('Buka daftar berkas', 'rute')}` : 'Semua berkas sudah kamu centang. Periksa sekali lagi nama dan tanggal lahirnya sama di semua dokumen.'; }
  if (ada(/(sedang|yang|lagi) (buka|dibuka)|beasiswa apa|info beasiswa|hampir tutup/)) { const l = papan().filter((x) => (x.st === 'dekat' || x.st === 'buka' || x.st === 'segera') && x.b.syarat[S.jenjang]); return l.length ? `Untuk ${S.jenjang}, ini yang bisa kamu kejar sekarang:${daftar(l.map((x) => `${tebal(x.b.n)}: ${x.st === 'segera' ? 'dibuka ' + tgl(x.a, 1) : 'ditutup ' + tgl(x.z, 1)}`))}${tombol('Lihat info beasiswa', '')}` : `Belum ada yang buka untuk ${S.jenjang}. Cek lagi info beasiswa minggu depan.`; }
  if (ada(/beasiswa lain|cadangan|alternatif|banding|pilihan lain/)) return `Untuk ${S.jenjang}, ini semua pilihan di website ini:${daftar(Object.keys(BEASISWA).filter((k) => BEASISWA[k].syarat[S.jenjang]).map((k) => { const q = BEASISWA[k], m = q.syarat[S.jenjang].ipk; return `${tebal(q.n)}: ${m ? (S.ipk >= m ? 'IPK-mu memenuhi' : 'IPK minimal ' + koma(m, 2)) : 'cek syarat nilainya'}`; }))}<p>Pilih satu utama dan satu cadangan yang tenggatnya berjauhan.</p>`;
  if (ada(/peluang|lolos|\bipk\b|syarat|cukup|bisa masuk|kemungkinan/)) return `${y.ipk ? (S.ipk >= y.ipk ? `IPK-mu ${koma(S.ipk, 2)}, di atas batas ${koma(y.ipk, 2)}.` : `IPK-mu ${koma(S.ipk, 2)}, masih di bawah batas ${koma(y.ipk, 2)}. Sebaiknya siapkan beasiswa cadangan.`) : `IPK-mu ${koma(S.ipk, 2)}. ${y.nilai}`} Periksa juga:${daftar(y.lain)}<p>Aku tidak bisa menebak kamu lolos atau tidak. Yang bisa kita kerjakan adalah esai, bahasa, dan wawancaranya.</p>${b.cek === 'resmi' ? '' : '<p>Syarat ' + b.n + ' di sini belum dicocokkan dengan panduan resminya, jadi pastikan dulu.</p>'}`;
  if (ada(/ielts|toefl|bahasa|inggris|skor|band|reading|writing|speaking|listening/)) return `${y.ielts ? `Targetmu IELTS ${tebal(koma(y.ielts))}.` : `${b.n} mengikuti syarat kampusmu, jadi cek angka di halaman programnya.`} ${S.baca == null ? 'Aku belum punya hasil latihanmu. Kerjakan lima soal dulu, nanti aku lihat polanya.' : `Di latihan Reading terakhir kamu benar ${S.baca} dari 5. ${S.baca < 4 ? 'Fokus dulu ke mencari kalimat bukti sebelum memilih.' : 'Reading sudah lumayan, jadi pindahkan waktumu ke Writing.'}`}<br><br>${tombol('Buka latihan', 'latihan')}`;
  if (ada(/kapan|tenggat|deadline|jadwal|tutup|berapa hari/)) return `${T.pasti ? 'Penutupan resminya' : 'Perkiraan penutupannya'} ${tebal(tgl(T.z, 1))}, ${T.hari} hari lagi. ${b.info}<br><br>Anggap tenggatmu satu minggu lebih awal, supaya ada ruang kalau situsnya penuh.`;
  if (ada(/mulai|mana|rencana|minggu ini|langkah|apa dulu|bingung/)) { const l = henti().flatMap((h) => h.tugas).filter((x) => !S.cek[x[0]]).slice(0, 3).map((x) => x[1]); return `${fokus()}${l.length ? `<br><br>Tiga hal berikutnya di rutemu:${daftar(l)}` : ''}<br>${tombol('Buka rute', 'rute')}`; }
  if (ada(/terima kasih|makasih|thanks|thank you/)) return 'Sama-sama. Kabari aku setelah satu tugas selesai.';
  if (ada(/^(halo|hai|hi|assalam|pagi|siang|sore|malam)/)) return sapa();
  return `Pertanyaan itu belum ada di daftar jawabanku. Aku bisa membahas rencana, peluang, bahasa, berkas, tenggat, esai, dan wawancara.<br><br>Untuk hal lain, tanyakan ke expert.<br>${tombol('Lihat paket expert', 'expert')}`;
}
const C = { alur: null, isi: [], q: 0, tik: false };
const pesan = (d, h) => { S.obrol = [...S.obrol, [d, h]].slice(-40); simpan(); };
const obrolan = () => { if (!S.obrol.length) pesan('m', sapa()); return S.obrol.map(([d, h]) => `<div class="${d === 'm' ? 'dari-m' : 'dari-k'}">${h}</div>`).join('') + (C.tik ? '<div class="dari-m tik" role="status" aria-label="BOT sedang menulis"><i></i><i></i><i></i></div>' : ''); };
const segarObrol = () => { const o = $('#obrol'); if (!o) return; o.innerHTML = obrolan(); o.scrollTop = o.scrollHeight; };
function kirimPesan(t) {
  t = t.trim().slice(0, 1200); if (!t || C.tik) return; pesan('k', es(t)); C.tik = true; segarObrol();
  setTimeout(() => { let h; try { h = jawabBot(t); } catch (e) { h = 'Jawabanku gagal disusun. Coba tulis ulang pertanyaanmu.'; } C.tik = false; pesan('m', h); segarObrol(); }, 800);
}
const HAL_BOT = () => `<div class="bagan" style="margin-top:0"><section class="kartu ruang-obrol"><div class="kepala-obrol"><span class="foto"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IKON.bot}"/></svg></span><div><h3>BOT</h3><p class="ket">Tahu rutemu dan ingat obrolan ini</p></div><button class="btn tipis kecil" id="obrolBaru">Mulai lagi</button></div><div id="obrol" role="log" aria-label="Obrolan dengan BOT" tabindex="0">${obrolan()}</div><div class="topik">${TOPIK.map((x) => `<button data-tanya="${x}">${x}</button>`).join('')}</div><form id="formObrol"><textarea id="isiObrol" rows="1" maxlength="1200" aria-label="Tulis pesan" placeholder="Tulis pesan"></textarea><button class="btn">Kirim</button></form></section>
<div class="tumpuk"><section class="ai"><h3>Fokusmu sekarang</h3><p style="margin-top:10px">${fokus()}</p></section><section class="kartu"><h3>Yang BOT lihat</h3><ul class="lain"><li>${BEASISWA[S.bea].n} ${S.jenjang}, ${NEGARA[S.negara].n}</li><li>IPK ${koma(S.ipk, 2)}</li><li>${tenggat().hari} hari sampai ${tenggat().pasti ? 'penutupan' : 'perkiraan penutupan'}</li><li>Rute ${persen()}% selesai</li><li>${S.baca == null ? 'Belum ada hasil latihan Reading' : 'Reading ' + S.baca + ' dari 5'}</li></ul><p class="ket" style="margin-top:18px">BOT menyusun jawaban dari data rutemu dan topik yang sudah disiapkan. BOT bukan AI. Obrolan hanya tersimpan di perangkat ini.</p></section></div></div>`;
