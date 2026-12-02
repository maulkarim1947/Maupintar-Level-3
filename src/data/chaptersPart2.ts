import { QuestionVisual, SubjectChapter } from '../types';
import { QuestionEnrichment } from './chaptersPart1';

function mapChapter(
  chapters: SubjectChapter[],
  explanations: Record<number, string>,
  visuals: Record<number, QuestionVisual> = {}
): Record<number, QuestionEnrichment> {
  const result: Record<number, QuestionEnrichment> = {};
  for (const ch of chapters) {
    for (const qn of ch.questionNumbers) {
      result[qn] = {
        chapterId: ch.id,
        chapterTitle: `Bab ${ch.number}: ${ch.title}`,
        explanation: explanations[qn] || `Materi dibahas pada ${ch.title}.`,
        visual: visuals[qn],
      };
    }
  }
  return result;
}

// 5. MATEMATIKA (Buku Paket Matematika SD/MI Kelas 3 Kemendikbudristek 2022 + Modul Sidoarjo)
export const CHAPTERS_MATEMATIKA: SubjectChapter[] = [
  {
    id: 'mtk-bab-1',
    number: 1,
    title: 'Bilangan Cacah sampai 1.000 (Nilai Tempat & Perbandingan)',
    summary: 'Menguasai baca-tulis bilangan cacah tiga angka, nilai tempat, bentuk panjang, membandingkan (<, >, =), dan mengurutkan.',
    keyPoints: [
      'Angka 0 di tengah (puluhan) tidak dibaca (805 = delapan ratus lima); nilai tempat dari kanan: satuan (1), puluhan (10), ratusan (100).',
      'Bandingkan mulai ratusan -> puluhan -> satuan; tanda ">" lebih besar, "<" lebih kecil.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 1: Bilangan Cacah sampai 1.000',
        headers: ['Materi', 'Rumus & Aturan Baku (Hafalan 1 Tarikan Napas)', 'Contoh Baku'],
        rows: [
          ['Membaca & Menulis', 'Angka 0 di puluhan tidak dibaca; susun ratusan–puluhan–satuan.', '805 = delapan ratus lima | 621'],
          ['Nilai Tempat & Nilai Angka', 'Kanan ke kiri: Satuan (×1), Puluhan (×10), Ratusan (×100).', '752 -> 7 ratusan (700), 5 puluhan (50)'],
          ['Bentuk Panjang', 'Menguraikan bilangan menjadi jumlah nilai angka tiap tempatnya.', '634 = 600 + 30 + 4'],
          ['Membandingkan (<, >, =)', 'Bandingkan mulai nilai tempat terbesar (ratusan lebih dulu).', '456 > 389 | 278 < 312'],
          ['Mengurutkan Bilangan', 'Urutkan nilai ratusan terkecil ke terbesar atau sebaliknya.', '125, 280, 340, 510'],
        ],
      },
    ],
    questionNumbers: [5, 6, 7, 8, 9, 10, 11, 12],
  },
  {
    id: 'mtk-bab-2',
    number: 2,
    title: 'Operasi Hitung Bilangan Cacah (+, -, ×, :) & Soal Cerita',
    summary: 'Menguasai penjumlahan menyimpan, pengurangan meminjam, perkalian penjumlahan berulang, pembagian pengurangan berulang, dan soal cerita.',
    keyPoints: [
      'Perkalian = penjumlahan berulang (7+7+7+7+7 = 5 × 7 = 35; 7 × 8 = 56); Pembagian = pengurangan berulang hingga 0 (56 : 7 = 8).',
      'Kata kunci soal cerita: mendapat/kiriman berarti (+), terjual/diberikan berarti (-).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 2: Operasi Hitung (+, -, ×, :)',
        headers: ['Operasi', 'Konsep & Cara Hitung (Hafalan 1 Tarikan Napas)', 'Contoh Baku'],
        rows: [
          ['Penjumlahan Menyimpan', 'Hitung dari satuan; simpan 1 ke kolom kiri bila jumlah >= 10.', '345 + 278 = 623'],
          ['Pengurangan Meminjam', 'Pinjam 1 (= 10) dari kolom kiri bila angka atas lebih kecil.', '87 - 39 = 48 | 30 - 12 = 18'],
          ['Perkalian (×)', 'Penjumlahan berulang suku sama: banyak wadah × isi per wadah.', '7+7+7+7+7 = 5 × 7 = 35 | 7 × 8 = 56'],
          ['Pembagian (:)', 'Kebalikan perkalian / pengurangan berulang hingga habis menjadi 0.', '56 : 7 = 8 (dikurangi 7 sebanyak 8 kali)'],
          ['Soal Cerita (+ / -)', 'Kiriman/dapat lagi (+), terjual/diberikan kepada adik (-).', '425 + 180 = 605 -> 605 - 95 = 510'],
        ],
      },
    ],
    questionNumbers: [1, 2, 13, 14, 15, 16, 17, 18],
  },
  {
    id: 'mtk-bab-3',
    number: 3,
    title: 'Kalimat Matematika (Menentukan Bilangan Rumpang)',
    summary: 'Menentukan nilai yang belum diketahui (...) pada kalimat matematika penjumlahan maupun pengurangan memakai operasi kebalikan.',
    keyPoints: [
      'Rumpang penjumlahan (... + A = B atau A + ... = B) dicari dengan B - A.',
      'Rumpang pengurangan: ... - A = B dicari dengan B + A, sedangkan A - ... = B dicari dengan A - B.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 3: Rumus Kalimat Matematika Rumpang',
        headers: ['Bentuk Kalimat', 'Rumus Cepat (Hafalan 1 Tarikan Napas)', 'Contoh & Pembuktian'],
        rows: [
          ['... + A = B', 'Nilai awal (...) = Hasil B - A', '... + 15 = 40 -> 40 - 15 = 25 kotak'],
          ['A + ... = B', 'Nilai tambah (...) = Hasil B - A', '28 + ... = 50 -> 50 - 28 = 22 penghapus'],
          ['... - A = B', 'Nilai awal (...) = Hasil B + A (karena dikurangi)', '... - 12 = 30 -> 30 + 12 = 42'],
          ['A - ... = B', 'Nilai pengurang (...) = A - Hasil B', '65 - ... = 40 -> 65 - 40 = 25 penggaris'],
        ],
      },
    ],
    questionNumbers: [19, 20, 21, 22],
  },
  {
    id: 'mtk-bab-4',
    number: 4,
    title: 'Pengukuran Panjang & Berat Baku serta Konversi Satuan',
    summary: 'Mengenal alat ukur baku panjang-berat serta menghafal tangga konversi satuan panjang (km–mm) dan berat (ton–gram).',
    keyPoints: [
      'Alat ukur panjang: penggaris (cm/mm), meteran pita (kain), meteran rol (ruang); 1 km = 1.000 m, 1 m = 100 cm, 1 cm = 10 mm.',
      'Berat: 1 ton = 1.000 kg, 1 kuintal = 100 kg, 1 kg = 10 ons = 1.000 g; samakan satuan dulu sebelum menjumlahkan.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 4: Alat Ukur & Konversi Satuan Baku',
        headers: ['Materi', 'Rumus & Kegunaan Baku (Hafalan 1 Tarikan Napas)', 'Contoh Konversi'],
        rows: [
          ['Alat Ukur Panjang', 'Penggaris (benda pendek cm), Meteran pita (kain), Rol (lapangan).', 'Mengukur pensil/buku pakai penggaris'],
          ['Konversi Panjang', '1 km = 1.000 m | 1 m = 100 cm | 1 cm = 10 mm | 100 cm = 1 m.', '3 m = 300 cm | 400 cm = 4 m | 2 km = 2.000 m'],
          ['Alat Ukur Berat', 'Timbangan meja/duduk (bahan masakan kg/g), Timbangan badan (kg).', 'Menimbang beras 2 kg = 2.000 g'],
          ['Konversi Berat', '1 ton = 1.000 kg | 1 kuintal = 100 kg | 1 kg = 10 ons = 1.000 g.', '1 ons = 100 g | 1 kg = 10 ons'],
          ['Hitung Beda Satuan', 'Samakan semua ke satuan tujuan terlebih dahulu sebelum dihitung.', '5 kg + 2.000 g = 5 kg + 2 kg = 7 kg'],
        ],
      },
    ],
    questionNumbers: [3, 4, 23, 24, 25, 26, 27, 28, 29, 30],
  },
];

export const META_MATEMATIKA = mapChapter(
  CHAPTERS_MATEMATIKA,
  {
    1: 'Persediaan awal 425 buku ditambah kiriman Senin 180 buku: 425 + 180 = 605 buku.',
    2: 'Dari 605 buku setelah kiriman Senin, dikurangi 95 buku yang terjual pada Selasa: 605 - 95 = 510 buku.',
    3: '1 meter = 100 cm, sehingga 3 meter = 3 x 100 cm = 300 cm.',
    4: '1 kilogram = 1.000 gram, sehingga 2 kg = 2 x 1.000 g = 2.000 g.',
    5: 'Angka 8 di ratusan, 0 di puluhan (tidak dibaca), dan 5 di satuan sehingga 805 dibaca "delapan ratus lima".',
    6: '"Enam ratus dua puluh satu" terdiri atas 6 ratusan, 2 puluhan, dan 1 satuan = 621.',
    7: 'Lihat tabel nilai tempat 752: angka 5 menempati kolom nilai tempat puluhan.',
    8: 'Lihat tabel nilai tempat 752: angka 7 menempati ratusan sehingga nilainya adalah 700.',
    9: 'Bentuk panjang menguraikan nilai tiap angka sesuai tempatnya: 634 = 600 + 30 + 4.',
    10: 'Bilangan 456 lebih besar daripada 389 karena angka ratusannya 4 > 3, jadi tandanya ">".',
    11: 'Bilangan 278 lebih kecil daripada 312 karena angka ratusannya 2 < 3, jadi tandanya "<".',
    12: 'Urutan bilangan dari terkecil hingga terbesar berdasarkan ratusan: 125, 280, 340, 510.',
    13: '345 + 278 = 623 (5+8=13 tulis 3 simpan 1; 1+4+7=12 tulis 2 simpan 1; 1+3+2=6).',
    14: '87 - 39 = 48 (pinjam 1 puluhan: 17-9=8; sisa puluhan 7-3=4).',
    15: 'Konsep perkalian adalah penjumlahan berulang: penjumlahan 7 sebanyak 5 kali ditulis 5 x 7 = 35; pada tabel perkalian 7 x 8 hasilnya 56.',
    16: 'Kebalikan dari 7 x 8 = 56 adalah pembagian 56 : 7 = 8 (pengurangan 7 sebanyak 8 kali hingga habis 0).',
    17: 'Mendapat 8 kelereng lagi berarti bertambah: 15 + 8 = 23.',
    18: 'Siti memiliki 30 permen lalu diberikan 12 permen: 30 - 12 = 18 permen.',
    19: 'Pada Bacaan 2 Koperasi Sekolah, ... + 15 = 40 -> kotak pensil awal = 40 - 15 = 25 kotak pensil.',
    20: 'Pada Bacaan 2 Koperasi Sekolah, 28 + ... = 50 -> tambahan penghapus = 50 - 28 = 22 penghapus.',
    21: 'Pada Bacaan 2 Koperasi Sekolah, 65 - ... = 40 -> penggaris yang dibeli siswa = 65 - 40 = 25 penggaris.',
    22: 'Nilai bilangan awal pada ... - 12 = 30 adalah 30 + 12 = 42 (bukti: 42 - 12 = 30).',
    23: 'Penggaris adalah alat ukur panjang baku bersatuan sentimeter (cm) untuk benda pendek seperti pensil dan buku tulis.',
    24: 'Pada tangga satuan panjang, cm ke mm turun 1 tingkat sehingga 1 cm = 10 mm.',
    25: '1 km = 1.000 m, sehingga 2 km = 2 x 1.000 m = 2.000 m.',
    26: '1 kg sama dengan 10 ons (hektogram) atau sama dengan 1.000 gram (g).',
    27: '1 kuintal sama dengan 100 kg.',
    28: '1 ton sama dengan 1.000 kg.',
    29: 'Samakan satuannya ke kg: 2.000 g = 2 kg, lalu jumlahkan 5 kg + 2 kg = 7 kg.',
    30: 'Karena 100 cm = 1 m, maka 400 cm = 400 : 100 = 4 m.',
  },
  {
    1: {
      type: 'table',
      title: 'Tabel Persediaan Toko Buku "Cerdas"',
      headers: ['Data Toko', 'Nilai'],
      rows: [
        ['Persediaan Awal', '425 buku tulis'],
        ['Kiriman Senin', '+ 180 buku tulis'],
        ['Terjual Selasa', '- 95 buku tulis'],
        ['Pita / Beras', '3 m / 2 kg'],
      ],
    },
    7: {
      type: 'table',
      title: 'Tabel Nilai Tempat Bilangan 752',
      headers: ['Ratusan', 'Puluhan (?)', 'Satuan'],
      rows: [['7', '5', '2']],
      highlightCell: { row: 0, col: 1 },
    },
    8: {
      type: 'table',
      title: 'Tabel Nilai Tempat Bilangan 752',
      headers: ['Ratusan (?)', 'Puluhan', 'Satuan'],
      rows: [['7', '5', '2']],
      highlightCell: { row: 0, col: 0 },
    },
    29: {
      type: 'table',
      title: 'Ilustrasi Penjumlahan Berat Satuan Berbeda',
      headers: ['Berat 1', 'Berat 2', 'Hasil Akhir'],
      rows: [['5 kg', '2.000 g (= 2 kg)', '... kg (?)']],
      highlightCell: { row: 0, col: 2 },
    },
  }
);

// 6. PAI & BUDI PEKERTI (Buku Paket PAI Kelas 3 SD Kemendikbudristek 2022 + Prediksi SAS)
export const CHAPTERS_PAI: SubjectChapter[] = [
  {
    id: 'pai-bab-1',
    number: 1,
    title: "Asyiknya Belajar Surah Al-'Alaq & Tajwid Qalqalah",
    summary: "Mengenal Surah Al-'Alaq ayat 1–5 sebagai wahyu pertama di Gua Hira lewat Malaikat Jibril serta hukum bacaan memantul Qalqalah.",
    keyPoints: [
      "Surah Al-'Alaq (19 ayat) turun pertama kali ayat 1–5 di Gua Hira via Malaikat Jibril: Iqra (bacalah), segumpal darah ('alaq), pena.",
      'Qalqalah (memantul) saat 5 huruf ق ط ب ج د (baju di toko) berharakat sukun: Sugra (tengah) dan Kubra (akhir/waqaf).',
    ],
    tables: [
      {
        title: "Tabel Hafalan Inti Bab 1: Surah Al-'Alaq & Tajwid Qalqalah",
        headers: ['Materi', 'Pengertian & Rincian Baku (Hafalan 1 Tarikan Napas)', 'Kunci / Contoh'],
        rows: [
          ['Wahyu Pertama', "Surah Al-'Alaq ayat 1–5 (dari 19 ayat) turun di Gua Hira via Malaikat Jibril.", 'Perintah menuntut ilmu'],
          ['Kandungan Ayat 1, 2, 4', "Ayat 1 Iqra (bacalah) | Ayat 2 segumpal darah ('alaq) | Ayat 4 ajar pena.", "Alladzi 'allama bil-qalam"],
          ['Tajwid Qalqalah', 'Bacaan memantul huruf ق ط ب ج د (baju di toko) berharakat sukun.', 'Sugra (tengah), Kubra (akhir/waqaf)'],
        ],
      },
    ],
    questionNumbers: [1, 2, 5, 6, 7, 30],
  },
  {
    id: 'pai-bab-2',
    number: 2,
    title: 'Ayo Mengenal Tuhan Kita (Sifat Allah & Asmaulhusna)',
    summary: 'Memahami 20 sifat wajib, sifat mustahil (lawan sifat wajib), sifat jaiz Allah Swt., serta Asmaulhusna Al-Wahhab, Al-Kabir, dan Al-Ahad.',
    keyPoints: [
      'Sifat wajib pasti dimiliki Allah (20 sifat: Wujud, Qidam, Baqa); sifat mustahil tidak mungkin ada pada Allah (Adam=Tiada, Fana=Binasa).',
      'Al-Wahhab (Maha Pemberi -> gemar berbagi), Al-Kabir (Maha Besar -> rendah hati), Al-Ahad (Maha Esa).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 2: Sifat-Sifat Allah & Asmaulhusna',
        headers: ['Konsep Akidah', 'Pengertian & Lawannya (Hafalan 1 Tarikan Napas)', 'Contoh & Teladan'],
        rows: [
          ['Sifat Wajib (20 Sifat)', 'Sifat yang pasti ada dan dimiliki oleh Allah Swt.', 'Wujud (Ada), Qidam (Terdahulu), Baqa (Kekal)'],
          ['Sifat Mustahil (20)', 'Sifat tidak mungkin ada pada Allah (kebalikan sifat wajib).', 'Adam (Tiada), Fana (Binasa), Ajzun (Lemah)'],
          ['Sifat Jaiz Allah', 'Kebebasan Allah berbuat sesuatu atau meninggalkannya sesuai kehendak-Nya.', 'Menciptakan alam semesta'],
          ['Asmaulhusna', 'Al-Wahhab (Maha Pemberi), Al-Kabir (Maha Besar), Al-Ahad (Maha Esa).', 'Gemar berbagi & bersikap rendah hati'],
        ],
      },
    ],
    questionNumbers: [8, 9, 10, 11, 12],
  },
  {
    id: 'pai-bab-3',
    number: 3,
    title: 'Perilaku Terpuji (Berbakti, Amanah, Menepati Janji & Husnuzan)',
    summary: 'Membiasakan berbakti kepada orang tua dan guru, bersikap amanah dan menepati janji, serta husnuzan.',
    keyPoints: [
      'Berbakti orang tua/guru (santun, patuh nasihat baik, mendoakan); Amanah (dipercaya jaga titipan & menepati janji).',
      "Husnuzan = berprasangka baik kepada Allah, diri sendiri, & sesama; lawannya Su'uzan (prasangka buruk tanpa bukti).",
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 3: Akhlak Terpuji Anak Muslim',
        headers: ['Akhlak Terpuji', 'Pengertian & Ciri Baku (Hafalan 1 Tarikan Napas)', 'Contoh Nyata'],
        rows: [
          ['Berbakti Ortu & Guru', 'Berkata santun, mendengarkan nasihat kebaikan, & mendoakannya.', 'Menjalankan bimbingan guru & orang tua'],
          ['Amanah & Tepat Janji', 'Dapat dipercaya memegang barang titipan dan menepati janji.', 'Menjaga barang titipan teman dengan baik'],
          ["Husnuzan vs Su'uzan", "Husnuzan = prasangka baik | Su'uzan = prasangka buruk tanpa bukti.", 'Yakin ketetapan Allah terbaik & optimis'],
        ],
      },
    ],
    questionNumbers: [4, 13, 14, 29],
  },
  {
    id: 'pai-bab-4',
    number: 4,
    title: 'Aku Bangga Mampu Berpuasa Ramadan',
    summary: 'Memahami pengertian, syarat wajib, rukun, amalan sunah, pembatal, rukhsah (keringanan), dan hikmah puasa Ramadan.',
    keyPoints: [
      'Puasa = menahan diri dari Subuh hingga Magrib; Syarat wajib (Islam, berakal, baligh, mampu); Rukun (niat malam & imsak/menahan diri).',
      'Sunah (sahur & segerakan berbuka); Batal (makan/minum sengaja); Rukhsah (musafir & sakit qadha); Hikmah (sabar & empati).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 4: Ketentuan Fikih Puasa Ramadan',
        headers: ['Ketentuan Fikih', 'Rincian Baku (Hafalan 1 Tarikan Napas)', 'Keterangan'],
        rows: [
          ['Pengertian & Waktu', 'Menahan diri dari makan, minum, & pembatal dari fajar hingga Magrib.', 'Dilaksanakan penuh semangat di Ramadan'],
          ['Syarat Wajib & Rukun', 'Syarat: Islam, berakal, baligh, mampu | Rukun: niat & menahan diri.', 'Niat malam hari & imsak hingga Magrib'],
          ['Sunah & Pembatal', 'Sunah: makan sahur & segerakan berbuka | Batal: makan/minum sengaja.', 'Lupa makan lalu berhenti tidak membatalkan'],
          ['Rukhsah & Hikmah', 'Keringanan qadha bagi musafir & orang sakit; melatih sabar & empati.', 'Wajib mengganti (qadha) di hari lain'],
        ],
      },
    ],
    questionNumbers: [3, 15, 16, 17, 18, 19, 20],
  },
  {
    id: 'pai-bab-5',
    number: 5,
    title: 'Sejarah Arab Pra-Islam, Nabi Muhammad saw. & Budaya Islami',
    summary: 'Mengenal kondisi Arab masa Jahiliah, kelahiran Nabi Muhammad saw. dari Abdullah dan Aminah, gelar Al-Amin, serta shalawat, qasidah, syair.',
    keyPoints: [
      'Arab pra-Islam (masa Jahiliah): padang pasir panas, menyembah berhala; Nabi lahir 12 Rabiul Awal Tahun Gajah (Ayah: Abdullah, Ibu: Aminah).',
      'Diasuh kakek Abdul Muthalib lalu paman Abu Thalib; jujur bergelar Al-Amin (terpercaya); Shalawat (doa/pujian Nabi), Qasidah, Syair.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 5: Sejarah Nabi & Budaya Islami',
        headers: ['Pokok Sejarah', 'Fakta & Pengertian Baku (Hafalan 1 Tarikan Napas)', 'Keterangan'],
        rows: [
          ['Arab Masa Jahiliah', 'Padang pasir beriklim panas; mayoritas penduduk menyembah berhala.', 'Patung batu & kayu sebelum Islam'],
          ['Kelahiran & Orang Tua', 'Lahir di Mekah, Senin 12 Rabiul Awal Tahun Gajah (Abdullah & Aminah).', 'Ayah wafat sebelum Nabi lahir'],
          ['Pengasuh & Al-Amin', 'Diasuh kakek Abdul Muthalib lalu paman Abu Thalib; jujur -> Al-Amin.', 'Al-Amin = yang paling terpercaya'],
          ['Shalawat, Qasidah, Syair', 'Shalawat = doa/pujian Nabi | Qasidah = lagu Islami | Syair = puisi a-a-a-a.', 'Seni islami berisi nasihat & pujian'],
        ],
      },
    ],
    questionNumbers: [21, 22, 23, 24, 25, 26, 27, 28],
  },
];

export const META_PAI = mapChapter(
  CHAPTERS_PAI,
  {
    1: "Wahyu pertama Surah Al-'Alaq ayat 1–5 diturunkan kepada Nabi Muhammad saw. di Gua Hira melalui Malaikat Jibril.",
    2: "Kata pertama Surah Al-'Alaq adalah \"Iqra\" yang berarti bacalah (perintah membaca dan menuntut ilmu).",
    3: 'Menahan diri dari makan, minum, dan pembatal puasa sejak terbit fajar hingga magrib adalah rukun puasa.',
    4: 'Meyakini Allah Swt. selalu memberikan ketetapan terbaik merupakan sikap husnuzan kepada Allah Swt.',
    5: "Surah Al-'Alaq berjumlah 19 ayat; ayat ke-2 menerangkan Allah menciptakan manusia dari segumpal darah ('alaq).",
    6: '"Alladzi \'allama bil-qalam" pada Surah Al-\'Alaq ayat 4 artinya "Yang mengajar (manusia) dengan pena".',
    7: 'Hukum bacaan memantul ketika huruf ق، ط، ب، ج، د berharakat sukun disebut Qalqalah.',
    8: 'Sifat yang pasti ada dan dimiliki Allah Swt. disebut sifat wajib (berjumlah 20 sifat).',
    9: 'Lihat tabel akidah di atas: sifat yang tidak mungkin dimiliki Allah Swt., seperti fana (binasa) atau adam (tiada), disebut sifat mustahil.',
    10: 'Sifat jaiz berarti Allah Swt. berkuasa melakukan atau meninggalkan sesuatu sesuai kehendak-Nya semata.',
    11: 'Asmaulhusna Al-Wahhab artinya Yang Maha Pemberi rezeki kepada seluruh makhluk.',
    12: 'Menyadari kebesaran Allah (Al-Kabir) mendorong kita bersikap rendah hati dan tidak menyombongkan diri.',
    13: "Lawan kata husnuzan (berprasangka baik) adalah su'uzan (berprasangka buruk).",
    14: 'Sikap amanah (dapat dipercaya) diwujudkan dengan menjaga barang titipan teman dengan baik dan menepati janji.',
    15: 'Waktu pelaksanaan puasa dimulai sejak terbit fajar (Subuh) sampai terbenam matahari (Magrib).',
    16: 'Lihat tabel ketentuan puasa: syarat wajib puasa meliputi beragama Islam, berakal sehat, baligh, dan mampu.',
    17: 'Makan sahur dan menyegerakan berbuka ketika waktu Magrib tiba termasuk sunah puasa.',
    18: 'Makan dan minum dengan sengaja pada siang hari membatalkan puasa.',
    19: 'Musafir (perjalanan jauh) dan orang sakit mendapat rukhsah untuk mengganti puasanya di hari lain.',
    20: 'Puasa melatih kesabaran dalam mengendalikan diri dan menumbuhkan empati terhadap sesama.',
    21: 'Sesuai Bacaan 2, kondisi geografis wilayah Arab pra-Islam sebagian besar berupa padang pasir luas beriklim panas.',
    22: 'Sesuai Bacaan 2, sebelum Islam datang mayoritas masyarakat Arab pra-Islam menyembah berhala pada masa Jahiliah.',
    23: 'Sesuai Bacaan 2, Nabi Muhammad saw. lahir di Kota Mekah pada 12 Rabiul Awal Tahun Gajah dari ayah bernama Abdullah dan ibu bernama Aminah.',
    24: 'Karena terkenal jujur dan amanah sejak remaja, Nabi Muhammad saw. diberi gelar Al-Amin (yang terpercaya).',
    25: 'Sepeninggal kakeknya Abdul Muthalib, Nabi Muhammad saw. diasuh oleh pamannya, Abu Thalib.',
    26: 'Shalawat adalah ungkapan doa serta pujian yang ditujukan kepada Nabi Muhammad saw.',
    27: 'Qasidah adalah seni nyanyian atau lagu religius Islami.',
    28: 'Syair adalah puisi lama bersajak a-a-a-a yang berisi nasihat Islami atau pujian kepada Allah Swt. dan Rasul-Nya.',
    29: 'Berbakti kepada orang tua dan menghormati guru diwujudkan dengan mendengarkan nasihat, berbicara santun, dan mendoakan keduanya.',
    30: "Malaikat yang bertugas menyampaikan wahyu pertama Surah Al-'Alaq kepada Nabi Muhammad saw. di Gua Hira adalah Malaikat Jibril.",
  },
  {
    9: {
      type: 'table',
      title: 'Tabel Sifat Wajib & Sifat Mustahil bagi Allah Swt.',
      headers: ['Kategori Sifat', 'Pengertian Baku', 'Contoh Sifat'],
      rows: [
        ['Sifat Wajib', 'Sifat yang pasti dimiliki Allah Swt.', 'Wujud (Ada), Baqa (Kekal)'],
        ['Sifat Mustahil (?)', 'Sifat yang tidak mungkin ada pada Allah', 'Adam (Tiada), Fana (Binasa)'],
        ['Sifat Jaiz', 'Allah bebas berbuat sesuai kehendak-Nya', 'Menciptakan alam semesta'],
      ],
      highlightCell: { row: 1, col: 0 },
    },
    16: {
      type: 'table',
      title: 'Tabel Ketentuan Fikih Puasa Ramadan (Bab 4 PAI)',
      headers: ['Kategori Fikih', 'Rincian'],
      rows: [
        ['Syarat Wajib Puasa (?)', 'Islam, berakal sehat, baligh, mampu'],
        ['Sunah Puasa', 'Makan sahur, menyegerakan berbuka'],
        ['Pembatal Puasa', 'Makan & minum sengaja di siang hari'],
      ],
      highlightCell: { row: 0, col: 0 },
    },
  }
);

// 7. PENDIDIKAN PANCASILA / PKN (Kemendikbudristek 2023 + Modul Sidoarjo)
export const CHAPTERS_PKN: SubjectChapter[] = [
  {
    id: 'pkn-bab-1',
    number: 1,
    title: 'Identitas Diri, Keragaman & Bhinneka Tunggal Ika (Bab 1)',
    summary: 'Mengenal identitas diri, menghargai keragaman hobi-suku-agama, serta mengamalkan semboyan Bhinneka Tunggal Ika.',
    keyPoints: [
      'Identitas diri (nama, jenis kelamin laki-laki/perempuan, usia, alamat, hobi); perbedaan adalah anugerah Tuhan untuk saling melengkapi.',
      'Semboyan Bhinneka Tunggal Ika (berbeda-beda tetap satu jua); hormati teman berbeda agama dan jaga tenang saat beribadah.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 1: Identitas Diri & Keragaman Bangsa',
        headers: ['Materi', 'Pengertian & Sikap Baku (Hafalan 1 Tarikan Napas)', 'Contoh Nyata'],
        rows: [
          ['Identitas Diri', 'Ciri khas pembeda diri: nama, jenis kelamin (lk/pr), usia, alamat, hobi.', 'Hobi = kegemaran di waktu luang'],
          ['Keragaman Suku & Hobi', 'Perbedaan anugerah Tuhan untuk saling melengkapi dan mempererat persatuan.', 'Bagas (bola) & Lani (gambar) rukun'],
          ['Bhinneka Tunggal Ika', 'Semboyan pemersatu bangsa: berbeda-beda tetapi tetap satu jua.', 'Cinta budaya suku Nusantara'],
          ['Toleransi Beragama', 'Menghormati teman beda agama, menjaga tenang, tidak mengganggu ibadah.', 'Tenang saat teman beribadah'],
        ],
      },
    ],
    questionNumbers: [1, 2, 5, 6, 7, 8, 24, 29],
  },
  {
    id: 'pkn-bab-2',
    number: 2,
    title: '5 Sila Pancasila, Lambang Garuda, Susunan NKRI & Denah',
    summary: 'Memahami 5 sila Pancasila beserta lambang perisai Garuda, susunan wilayah tempat tinggal NKRI, dan arah mata angin denah.',
    keyPoints: [
      'Lambang 5 Sila: 1 Bintang Emas, 2 Rantai Emas, 3 Pohon Beringin (persatuan/tempat berteduh), 4 Kepala Banteng, 5 Padi & Kapas.',
      'Susunan NKRI terkecil ke besar: Rumah -> RT/RW -> Desa/Kelurahan -> Kecamatan -> Kabupaten/Kota; Denah: Utara atas, Timur kanan.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 2: Pancasila, Susunan NKRI & Mata Angin',
        headers: ['Materi', 'Lambang / Urutan Baku (Hafalan 1 Tarikan Napas)', 'Contoh Pengamalan'],
        rows: [
          ['Sila 1 & Sila 2 Pancasila', 'Sila 1 Bintang Emas (Ketuhanan) | Sila 2 Rantai Emas (Kemanusiaan).', 'Rajin ibadah & tolong-menolong'],
          ['Sila 3 (Persatuan)', 'Lambang Pohon Beringin = tempat berteduh & persatuan seluruh bangsa.', 'Rukun antarsuku & bela negara'],
          ['Sila 4 & Sila 5 Pancasila', 'Sila 4 Kepala Banteng (Musyawarah) | Sila 5 Padi-Kapas (Keadilan).', 'Musyawarah mufakat & bersikap adil'],
          ['Susunan Wilayah NKRI', 'Terkecil->besar: Rumah -> RT/RW -> Desa/Kel -> Kecamatan -> Kab/Kota.', 'Kabupaten Sidoarjo -> Jawa Timur -> NKRI'],
          ['Arah Mata Angin & Warga', 'Kompas denah: Utara (atas), Selatan (bawah), Timur (kanan), Barat (kiri).', 'Sapa tetangga & kerja bakti'],
        ],
      },
    ],
    questionNumbers: [9, 10, 23, 25, 26],
  },
  {
    id: 'pkn-bab-3',
    number: 3,
    title: 'Aku Patuh Aturan Sekolah & Kesepakatan Kelas (Bab 2)',
    summary: 'Memahami manfaat aturan sekolah, kedisiplinan, musyawarah kesepakatan kelas, serta sanksi ringan mendidik.',
    keyPoints: [
      'Aturan menjaga sekolah tertib, aman, nyaman, dan membentuk pribadi berakhlak baik, disiplin, serta dihormati.',
      'Kesepakatan kelas dibuat via musyawarah lalu ditempel di dinding; pelanggar diberi sanksi mendidik (teguran sopan/minta maaf).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 3: Aturan Sekolah & Kesepakatan Kelas',
        headers: ['Materi', 'Aturan & Tujuan Baku (Hafalan 1 Tarikan Napas)', 'Contoh Penerapan'],
        rows: [
          ['Manfaat Aturan Sekolah', 'Mewujudkan kelas tertib, aman, nyaman; melatih akhlak baik & disiplin.', 'Anak disiplin dihormati sesama'],
          ['Contoh Patuh Aturan', 'Datang sebelum bel, seragam rapi, buang sampah di tempat, simak guru.', 'Angkat tangan sebelum berbicara'],
          ['Kesepakatan Kelas', 'Dirumuskan bersama lewat musyawarah lalu ditempel di dinding kelas.', 'Disetujui dan ditaati seluruh kelas'],
          ['Sanksi Ringan Mendidik', 'Menyadarkan tanggung jawab tanpa kekerasan fisik atau ejekan teman.', 'Teguran sopan, merapikan, minta maaf'],
        ],
      },
    ],
    questionNumbers: [3, 4, 11, 12, 13, 14, 15, 16, 27, 30],
  },
  {
    id: 'pkn-bab-4',
    number: 4,
    title: 'Hak dan Kewajiban di Rumah serta di Sekolah (Bab 2)',
    summary: 'Membedakan hak (yang diterima) dan kewajiban (yang dikerjakan bertanggung jawab) di rumah maupun sekolah secara seimbang.',
    keyPoints: [
      'Hak adalah sesuatu yang layak diterima; kewajiban adalah tugas yang wajib dikerjakan penuh tanggung jawab secara seimbang.',
      'Rumah: hak kasih sayang/makanan sehat, kewajiban bantu orang tua; Sekolah: hak pelajaran/fasilitas, kewajiban piket/taat aturan.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 4: Hak dan Kewajiban Anak',
        headers: ['Lingkungan', 'Hak Anak (Yang Diterima) — 1 Tarikan Napas', 'Kewajiban Anak (Yang Dilakukan)'],
        rows: [
          ['Konsep Hak & Kewajiban', 'Hak = layak diterima | Kewajiban = wajib dikerjakan seimbang & adil.', 'Kewajiban dilaksanakan bertanggung jawab'],
          ['Di Rumah', 'Mendapat kasih sayang, makanan bergizi, pakaian bersih, & rasa aman.', 'Menyapu teras, rapikan mainan, belajar'],
          ['Di Sekolah', 'Menerima pelajaran guru, pakai fasilitas sekolah, & bermain nyaman.', 'Menjaga kebersihan, hormat guru, taat aturan'],
        ],
      },
    ],
    questionNumbers: [17, 18, 19, 20, 21, 22, 28],
  },
];

export const META_PKN = mapChapter(
  CHAPTERS_PKN,
  {
    1: 'Perbedaan kegemaran bermain sepak bola dan menggambar menunjukkan keragaman identitas hobi antarteman.',
    2: 'Bagas dan Lani saling menghargai perbedaan sehingga tetap rukun dalam berteman.',
    3: 'Pada bacaan 1 disebutkan contoh kesepakatan kelas, yakni mengangkat tangan sebelum berbicara.',
    4: 'Membuang sampah pada tempatnya menjaga ruang kelas tetap bersih dan nyaman untuk belajar.',
    5: 'Identitas diri mencakup nama lengkap, jenis kelamin, usia, alamat, dan hobi seseorang.',
    6: 'Jenis kelamin manusia terdiri atas laki-laki dan perempuan.',
    7: 'Kegemaran yang dilakukan untuk mengisi waktu luang disebut hobi.',
    8: 'Semboyan bangsa Indonesia yang mengajarkan meskipun berbeda-beda tetapi tetap satu jua adalah Bhinneka Tunggal Ika.',
    9: 'Rumah, desa/kelurahan, dan kabupaten/kota tempat kita tinggal merupakan bagian dari wilayah NKRI.',
    10: 'Lihat tabel lambang Pancasila di atas: lambang sila ketiga Pancasila (Persatuan Indonesia) adalah Pohon Beringin.',
    11: 'Aturan sekolah dibuat agar kegiatan belajar berlangsung tertib, aman, dan nyaman.',
    12: 'Siswa yang disiplin selalu datang ke sekolah sebelum bel masuk berbunyi.',
    13: 'Membuang sampah sembarangan melanggar aturan kebersihan di sekolah.',
    14: 'Lihat tabel kesepakatan kelas: kesepakatan dirumuskan bersama melalui musyawarah seluruh warga kelas.',
    15: 'Setelah disepakati, aturan ditempel di dinding kelas agar mudah dibaca dan dilaksanakan bersama.',
    16: 'Sanksi ringan yang mendidik bertujuan menyadarkan tanggung jawab, seperti teguran sopan atau meminta maaf.',
    17: 'Sesuai Bacaan 2 dan tabel di atas, mendapat kasih sayang, makanan bergizi, dan pakaian adalah hak anak di rumah.',
    18: 'Sesuai Bacaan 2, membantu orang tua menyapu dan belajar giat adalah kewajiban anak di rumah.',
    19: 'Siswa berhak menerima pembelajaran dari guru serta menggunakan fasilitas sekolah.',
    20: 'Menjaga kebersihan sekolah dan menghormati guru adalah kewajiban siswa.',
    21: 'Hak dan kewajiban harus dijalankan secara seimbang agar tercipta keadilan dan ketertiban.',
    22: 'Agar berhak bermain nyaman di sekolah, setiap siswa wajib menaati aturan bermain dan tidak menyakiti teman.',
    23: 'Urutan tingkatan wilayah tempat tinggal mulai dari lingkungan terkecil adalah Rumah -> RT/RW -> Desa/Kelurahan -> Kecamatan -> Kabupaten/Kota.',
    24: 'Toleransi terhadap teman berbeda agama ditunjukkan dengan menghormati dan tidak mengganggu ibadahnya.',
    25: 'Kerukunan antarwarga terjaga apabila kita saling menyapa tetangga dan ikut kerja bakti.',
    26: 'Pada kompas denah: Utara di atas, Selatan di bawah, Timur di kanan, Barat di kiri. Dari Rumah Dina di tengah, Sekolah Dasar berada di sebelah Timur (kanan).',
    27: 'Saat guru menjelaskan pelajaran, siswa wajib mendengarkan dengan saksama dan menjaga ketenangan kelas.',
    28: 'Merapikan kembali mainan setelah selesai bermain merupakan kewajiban anak di rumah.',
    29: 'Perbedaan adalah anugerah Tuhan Yang Maha Esa untuk saling melengkapi dan mempererat tali persaudaraan.',
    30: 'Anak yang menaati aturan akan tumbuh menjadi pribadi berakhlak baik, disiplin, dan dihormati sesama.',
  },
  {
    10: {
      type: 'table',
      title: 'Tabel Lambang Sila-Sila Pancasila pada Perisai Garuda',
      headers: ['Sila Pancasila', 'Bunyi Sila', 'Lambang Perisai (?)'],
      rows: [
        ['Sila 1', 'Ketuhanan Yang Maha Esa', 'Bintang emas'],
        ['Sila 2', 'Kemanusiaan yang Adil dan Beradab', 'Rantai emas'],
        ['Sila 3 (?)', 'Persatuan Indonesia', '... (?)'],
      ],
      highlightCell: { row: 2, col: 2 },
    },
    14: {
      type: 'table',
      title: 'Tabel Tata Cara Membuat Kesepakatan Kelas (Bab 2)',
      headers: ['Tahap', 'Kegiatan Warga Kelas'],
      rows: [
        ['1. Perumusan (?)', '... (?)'],
        ['2. Publikasi', 'Menempelkan kesepakatan di dinding kelas'],
        ['3. Pelaksanaan', 'Menaati bersama dengan sanksi ringan mendidik'],
      ],
      highlightCell: { row: 0, col: 1 },
    },
    17: {
      type: 'table',
      title: 'Tabel Perbandingan Hak vs Kewajiban Anak di Rumah',
      headers: ['Jenis', 'Contoh Kegiatan'],
      rows: [
        ['Hak Anak (?)', 'Mendapat kasih sayang, makanan bergizi, pakaian'],
        ['Kewajiban Anak', 'Menyapu halaman, mencuci piring, belajar giat'],
      ],
      highlightCell: { row: 0, col: 0 },
    },
    26: {
      type: 'floorplan',
      title: 'Denah Lingkungan Tempat Tinggal Dina',
      compassNote: 'Arah Mata Angin: Atas = Utara | Bawah = Selatan | Kanan = Timur | Kiri = Barat',
      rooms: [
        { label: 'Kantor Pos (Kiri)' },
        { label: 'Taman Kota (Atas) • Pasar (Bawah)' },
        { label: 'Rumah Dina (Tengah)', highlight: true },
        { label: 'Sekolah Dasar (Kanan)', highlight: true },
      ],
    },
  }
);

// 8. SENI RUPA (Buku Paket Seni Rupa Kelas 3 SD Kemendikbudristek 2022 + Modul Sidoarjo)
export const CHAPTERS_SENI_RUPA: SubjectChapter[] = [
  {
    id: 'seni-bab-1',
    number: 1,
    title: 'Garis, Bentuk (Geometris & Organik) serta Karya 2D vs 3D',
    summary: 'Mengenal jenis dan ekspresi garis, perbedaan bentuk geometris dengan bentuk organik, serta karya seni rupa 2D vs 3D.',
    keyPoints: [
      'Garis lurus, lengkung, putus-putus, zig-zag, dan spiral; bentuk geometris teratur (lingkaran/persegi) vs organik alami (daun/awan).',
      'Karya 2D hanya panjang & lebar (lukisan); karya 3D punya panjang, lebar, tinggi/volume sehingga dinikmati dari segala arah (patung).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 1: Garis, Bentuk & Dimensi Karya',
        headers: ['Unsur Rupa', 'Pengertian & Ciri Baku (Hafalan 1 Tarikan Napas)', 'Contoh Nyata'],
        rows: [
          ['Unsur & Jenis Garis', 'Goresan antar titik: lurus, lengkung, putus-putus, zig-zag, spiral.', 'Tepi meja, ombak, cangkang siput'],
          ['Bentuk Geometris', 'Bentuk yang teratur dan terukur secara matematis.', 'Lingkaran, segitiga, persegi, oval'],
          ['Bentuk Organik', 'Bentuk alami bebas dan tidak beraturan seperti alam sekitar.', 'Daun pohon, gumpalan awan, batu'],
          ['Karya 2D vs 3D', '2D = panjang & lebar (depan) | 3D = panjang, lebar, tinggi (volume segala arah).', 'Lukisan (2D) vs Patung & vas keramik (3D)'],
        ],
      },
    ],
    questionNumbers: [2, 3, 5, 6, 7],
  },
  {
    id: 'seni-bab-2',
    number: 2,
    title: 'Warna Primer, Sekunder, Warna Panas-Dingin & Alat Gambar',
    summary: 'Menguasai tiga warna primer, campuran warna sekunder, perbedaan warna panas vs dingin, kontras, serta alat kering vs basah.',
    keyPoints: [
      'Warna primer (Merah, Kuning, Biru); Warna sekunder (M+K=Oranye, B+K=Hijau, M+B=Ungu).',
      'Warna panas (merah-kuning-oranye: semangat) vs Warna dingin (biru-hijau-ungu: sejuk/damai); alat kering (krayon) vs basah (cat air).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 2: Warna & Teknik Pewarnaan',
        headers: ['Materi Warna', 'Kombinasi & Kesan Baku (Hafalan 1 Tarikan Napas)', 'Contoh Penerapan'],
        rows: [
          ['Warna & 3 Warna Primer', 'Pantulan cahaya pada mata; 3 warna dasar: Merah, Kuning, Biru.', 'Pembentuk warna campuran lainnya'],
          ['3 Warna Sekunder', 'Merah+Kuning = Oranye | Biru+Kuning = Hijau | Merah+Biru = Ungu.', 'Campuran dua warna primer berbeda'],
          ['Warna Panas vs Dingin', 'Panas: merah, kuning, oranye (ceria) | Dingin: biru, hijau, ungu (sejuk/damai).', 'Pemandangan laut pakai warna dingin'],
          ['Pengulangan, Kontras, Alat', 'Pengulangan (selaras), Kontras (menonjol); Kering (krayon) vs Basah (cat air).', 'Krayon/pensil warna tanpa air'],
        ],
      },
    ],
    questionNumbers: [8, 9, 10, 11, 12, 13, 14, 15, 16],
  },
  {
    id: 'seni-bab-3',
    number: 3,
    title: 'Gambar Cerita & Tahapan Berkarya Rapi',
    summary: 'Menyiapkan alat-bahan gambar cerita, memahami struktur dan unsur cerita, serta langkah menggambar dari sketsa tipis hingga pewarnaan.',
    keyPoints: [
      'Struktur cerita (awal, tengah, akhir) dengan unsur tokoh, latar, alur, & amanat.',
      'Tahap menggambar: siapkan alat & ide -> sketsa tipis pakai pensil (mudah dihapus) -> tebalkan garis -> warnai rapi.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 3: Menggambar Cerita Runtut',
        headers: ['Materi', 'Aturan & Langkah Baku (Hafalan 1 Tarikan Napas)', 'Contoh Penerapan'],
        rows: [
          ['Alat & Bahan Gambar', 'Kertas gambar, pensil, penghapus, serta krayon atau pensil warna.', 'Disiapkan sebelum mulai menggambar'],
          ['Struktur & Unsur Cerita', 'Struktur: awal, tengah, akhir | Unsur: tokoh, latar, alur, & amanat.', 'Gambar cerita suasana taman pagi'],
          ['Tahapan Berkarya Rapi', 'Ide & alat -> sketsa tipis pensil -> tebalkan garis utama -> warnai rapi.', 'Sketsa tipis mudah dikoreksi'],
        ],
      },
    ],
    questionNumbers: [1, 17, 18, 19, 20],
  },
  {
    id: 'seni-bab-4',
    number: 4,
    title: 'Prinsip Komposisi, Kesan Ruang & Tekstur Nyata vs Semu',
    summary: 'Memahami prinsip komposisi (kesatuan, keseimbangan, irama, simetris, sentral), kesan ruang berjarak, dan tekstur nyata vs semu.',
    keyPoints: [
      'Kesatuan (menyatu selaras), Keseimbangan (bobot kiri-kanan), Irama (ulang teratur), Simetris (cermin), Sentral (di tengah).',
      'Kesan ruang: depan besar, jauh kecil/samar; Tekstur nyata (kasar/halus diraba: pasir/kayu) vs Tekstur semu (tampak berpola di kertas).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 4–5: Komposisi, Ruang & Tekstur',
        headers: ['Konsep Seni Rupa', 'Pengertian & Ciri Baku (Hafalan 1 Tarikan Napas)', 'Contoh Karya'],
        rows: [
          ['Kesatuan & Keseimbangan', 'Kesatuan (unity) = menyatu | Keseimbangan = bobot kiri-kanan seimbang.', 'Penataan objek harmonis'],
          ['Simetris, Sentral, Irama', 'Simetris (cermin kiri-kanan), Sentral (pusat tengah), Irama (ulang teratur).', 'Hiasan kupu-kupu simetris'],
          ['Kesan Ruang Berjarak', 'Objek dekat digambar lebih besar & jelas; jauh lebih kecil & samar.', 'Pohon depan besar, belakang kecil'],
          ['Tekstur Nyata vs Semu', 'Nyata = terasa diraba (pasir, daun kering) | Semu = rata diraba di kertas.', 'Kolase pasir vs Gambar dinding bata'],
        ],
      },
    ],
    questionNumbers: [4, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
];

export const META_SENI_RUPA = mapChapter(
  CHAPTERS_SENI_RUPA,
  {
    1: 'Pada bacaan 1 dijelaskan Rina menyiapkan pensil, penghapus, krayon, dan kertas gambar.',
    2: 'Matahari digambar berbentuk lingkaran yang beraturan sehingga termasuk bentuk geometris.',
    3: 'Bentuk daun yang tidak beraturan mengikuti bentuk alami disebut bentuk organik atau bentuk bebas.',
    4: 'Menggambar objek di depan lebih besar dan di belakang lebih kecil menciptakan ilusi kedalaman atau kesan ruang.',
    5: 'Karya seni rupa yang memiliki ukuran panjang, lebar, dan tinggi (volume) sehingga dapat dilihat dari segala arah disebut karya 3 dimensi (contoh: patung dan vas keramik).',
    6: 'Lihat ilustrasi jenis garis: garis lurus, garis lengkung, garis putus-putus, dan garis zig-zag.',
    7: 'Lingkaran, segitiga, persegi, dan oval adalah contoh bentuk geometris yang teratur dan terukur.',
    8: 'Warna adalah kesan visual yang ditimbulkan oleh pantulan cahaya yang ditangkap oleh mata.',
    9: 'Tiga warna primer (warna dasar) dalam seni rupa adalah merah, kuning, dan biru.',
    10: 'Warna sekunder diperoleh dari hasil pencampuran dua warna primer.',
    11: 'Campuran warna primer merah dan kuning menghasilkan warna sekunder oranye (jingga).',
    12: 'Campuran warna primer biru dan kuning menghasilkan warna sekunder hijau.',
    13: 'Campuran warna primer merah dan biru menghasilkan warna sekunder ungu.',
    14: 'Prinsip pengulangan warna mengulang warna tertentu secara teratur agar gambar terlihat selaras.',
    15: 'Biru, hijau, dan ungu adalah kelompok warna dingin yang memberi kesan sejuk, tenang, dan damai.',
    16: 'Prinsip kontras memadukan warna saling berlawanan agar objek utama terlihat menonjol.',
    17: 'Secara umum, sebuah cerita memiliki struktur bagian awal, tengah, dan akhir.',
    18: 'Unsur penting dalam cerita bergambar meliputi tokoh, latar, alur, dan amanat.',
    19: 'Langkah awal menggambar setelah menyiapkan alat dan ide cerita adalah membuat sketsa tipis dengan pensil.',
    20: 'Setelah sketsa dibuat dan garis utama ditebalkan, langkah berikutnya mewarnai gambar dengan rapi.',
    21: 'Kesatuan (unity) membuat seluruh bagian objek pada gambar menyatu dan saling mendukung.',
    22: 'Sesuai Bacaan 2, komposisi simetris menata bagian kiri dan kanan karya sama persis seperti bayangan cermin.',
    23: 'Sesuai Bacaan 2 dan tabel tekstur, daun kering serta pasir yang benar-benar terasa kasar saat diraba disebut tekstur nyata.',
    24: 'Sesuai Bacaan 2 dan tabel tekstur, gambar dinding batu bata di kertas halus tampak kasar di mata namun rata saat diraba (tekstur semu).',
    25: 'Komposisi sentral memusatkan objek utama tepat di bagian tengah bidang gambar.',
    26: 'Tekstur nyata adalah sifat permukaan benda yang benar-benar terasa kasar atau halus ketika disentuh tangan.',
    27: 'Kulit kayu dan pasir memiliki permukaan yang benar-benar kasar saat diraba (tekstur nyata).',
    28: 'Keseimbangan (balance) mengatur bobot visual antara bagian kiri dan kanan gambar terasa seimbang.',
    29: 'Irama (rhythm) terbentuk dari pengulangan unsur rupa seperti bentuk, warna, atau garis secara teratur.',
    30: 'Untuk menciptakan kesan ruang, objek yang letaknya jauh digambar lebih kecil dengan warna lebih samar.',
  },
  {
    2: {
      type: 'shapes',
      title: 'Ilustrasi Bentuk Geometris vs Organik',
    },
    3: {
      type: 'shapes',
      title: 'Ilustrasi Bentuk Geometris vs Organik',
    },
    6: {
      type: 'lines',
      title: 'Ilustrasi Jenis-Jenis Garis Seni Rupa',
    },
    7: {
      type: 'shapes',
      title: 'Ilustrasi Bangun Geometris vs Organik',
    },
    11: {
      type: 'color-mix',
      title: 'Ilustrasi Pencampuran Warna Primer',
      leftLabel: 'Merah',
      leftHex: '#dc2626',
      rightLabel: 'Kuning',
      rightHex: '#eab308',
      resultLabel: '?',
    },
    12: {
      type: 'color-mix',
      title: 'Ilustrasi Pencampuran Warna Primer',
      leftLabel: 'Biru',
      leftHex: '#2563eb',
      rightLabel: 'Kuning',
      rightHex: '#eab308',
      resultLabel: '?',
    },
    13: {
      type: 'color-mix',
      title: 'Ilustrasi Pencampuran Warna Primer',
      leftLabel: 'Merah',
      leftHex: '#dc2626',
      rightLabel: 'Biru',
      rightHex: '#2563eb',
      resultLabel: '?',
    },
    22: {
      type: 'table',
      title: 'Tabel Prinsip Komposisi Karya Seni Rupa (Unit 4)',
      headers: ['Prinsip Komposisi', 'Ciri Utama Penataan'],
      rows: [
        ['Simetris (?)', 'Sisi kiri dan kanan sama persis seperti bayangan cermin'],
        ['Sentral', 'Objek utama dipusatkan di tengah bidang gambar'],
        ['Irama (Rhythm)', 'Pengulangan bentuk, warna, atau garis secara teratur'],
      ],
      highlightCell: { row: 0, col: 0 },
    },
    26: {
      type: 'table',
      title: 'Tabel Perbedaan Tekstur Nyata vs Tekstur Semu (Unit 4–5)',
      headers: ['Jenis Tekstur', 'Sifat Saat Dilihat & Diraba', 'Contoh Karya'],
      rows: [
        ['Tekstur Nyata (?)', 'Terasa kasar atau halus saat diraba langsung', 'Kolase pasir, kulit kayu, daun kering'],
        ['Tekstur Semu', 'Tampak kasar di mata, rata saat kertas diraba', 'Gambar batu bata di kertas gambar polos'],
      ],
      highlightCell: { row: 0, col: 0 },
    },
  }
);
