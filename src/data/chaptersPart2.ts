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

// 5. MATEMATIKA (Buku Paket Matematika SD/MI Kelas 3 Susanto dkk. Kemendikbudristek 2022 Bab 1-5 + CP/ATP Fase B Sem 1)
export const CHAPTERS_MATEMATIKA: SubjectChapter[] = [
  {
    id: 'mtk-bab-1',
    number: 1,
    title: 'Bilangan Cacah sampai 1.000 (Nilai Tempat, Bentuk Panjang & Perbandingan)',
    summary: 'Menguasai baca-tulis bilangan cacah tiga angka, nilai tempat, bentuk panjang, membandingkan (<, >, =), mengurutkan, dan ganjil-genap.',
    keyPoints: [
      'Angka 0 di tengah (puluhan) tidak dibaca (805 = delapan ratus lima); nilai tempat dari kanan: satuan (1), puluhan (10), ratusan (100).',
      'Bandingkan mulai ratusan -> puluhan -> satuan; tanda ">" lebih besar, "<" lebih kecil; genap habis dibagi 2.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 1: Bilangan Cacah sampai 1.000',
        headers: ['Materi', 'Pengertian, Aturan & Perbedaan', 'Contoh Baku'],
        rows: [
          [
            'Membaca & Menulis Bilangan',
            'Aturan Baca-Tulis:\n1. Susun berurutan: Ratusan – Puluhan – Satuan.\n2. Angka 0 pada puluhan atau satuan tidak dibaca.',
            '• 805 = delapan ratus lima\n• Enam ratus dua puluh satu = 621',
          ],
          [
            'Nilai Tempat & Bentuk Panjang',
            'Perbedaan:\n1. Nilai Tempat: posisi angka (Ratusan, Puluhan, Satuan).\n2. Nilai Angka: besar nilainya (×100, ×10, ×1).\n3. Bentuk Panjang: penjumlahan nilai tiap angkanya.',
            '• 752 -> 5 puluhan (50), 7 ratusan (700)\n• 634 = 600 + 30 + 4',
          ],
          [
            'Bandingkan, Urutkan & Ganjil-Genap',
            'Aturan Banding (<, >, =):\n• Bandingkan mulai nilai tempat terbesar (ratusan).\n• ">" lebih besar | "<" lebih kecil | "=" sama dengan.\n\nBilangan Genap vs Ganjil:\n• Genap: satuan 0, 2, 4, 6, 8 | Ganjil: satuan 1, 3, 5, 7, 9.',
            '• 456 > 389 | 278 < 312\n• Urutan kecil-besar:\n125, 280, 340, 510',
          ],
        ],
      },
    ],
    questionNumbers: [5, 6, 7, 8, 9, 10, 11, 12],
  },
  {
    id: 'mtk-bab-2',
    number: 2,
    title: 'Operasi Hitung Bilangan Cacah (+, -, ×, :), Soal Cerita & Pecahan',
    summary: 'Menguasai penjumlahan menyimpan, pengurangan meminjam, perkalian berulang, pembagian berulang, soal cerita, dan pecahan sederhana.',
    keyPoints: [
      'Perkalian = penjumlahan berulang (7+7+7+7+7 = 5 × 7 = 35; sifat komutatif a×b = b×a); Pembagian = pengurangan berulang hingga 0.',
      'Kiriman/dapat lagi (+), terjual/diberikan (-); Pecahan sederhana = pembilang (atas) / penyebut (bawah) bagian sama besar.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 2: Operasi Hitung & Pecahan Sederhana',
        headers: ['Operasi', 'Pengertian, Cara Hitung & Sifat', 'Contoh Baku'],
        rows: [
          [
            'Penjumlahan & Pengurangan',
            'Aturan Hitung Bersusun:\n1. Hitung dari kolom satuan paling kanan.\n2. Menyimpan: bawa 1 ke kiri jika jumlah >= 10.\n3. Meminjam: pinjam 1 (= 10) jika angka atas lebih kecil.',
            '• 345 + 278 = 623\n• 87 - 39 = 48\n• 30 - 12 = 18',
          ],
          [
            'Perkalian (×) & Pembagian (:)',
            'Perbedaan Konsep:\n1. Perkalian: penjumlahan berulang suku yang sama (banyak kelompok × isi); berlaku komutatif (a × b = b × a).\n2. Pembagian: pengurangan berulang hingga habis 0 (kebalikan perkalian).',
            '• 7+7+7+7+7 = 5 × 7 = 35\n• 7 × 8 = 56\n• 56 : 7 = 8',
          ],
          [
            'Soal Cerita & Pecahan Sederhana',
            'Kata Kunci Soal Cerita:\n• Bertambah (+): kiriman, mendapat lagi, membeli.\n• Berkurang (-): terjual, diberikan, rusak.\n\nPecahan Sederhana (CP Fase B):\n• Pembilang (di atas) / Penyebut (di bawah jumlah seluruh bagian sama besar).',
            '• 425 + 180 = 605 -> 605 - 95 = 510\n• 1/2 (setengah), 1/3, 1/4',
          ],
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
        headers: ['Bentuk Kalimat', 'Aturan & Rumus Cepat', 'Contoh & Pembuktian'],
        rows: [
          [
            '... + A = B',
            'Rumus:\n• Nilai awal (...) = Hasil B - A',
            '... + 15 = 40\n-> 40 - 15 = 25 kotak pensil',
          ],
          [
            'A + ... = B',
            'Rumus:\n• Nilai penambah (...) = Hasil B - A',
            '28 + ... = 50\n-> 50 - 28 = 22 penghapus',
          ],
          [
            '... - A = B',
            'Rumus:\n• Nilai awal (...) = Hasil B + A (karena dikurangi A)',
            '... - 12 = 30\n-> 30 + 12 = 42',
          ],
          [
            'A - ... = B',
            'Rumus:\n• Nilai pengurang (...) = A - Hasil B',
            '65 - ... = 40\n-> 65 - 40 = 25 penggaris',
          ],
        ],
      },
    ],
    questionNumbers: [19, 20, 21, 22],
  },
  {
    id: 'mtk-bab-4',
    number: 4,
    title: 'Pengukuran Panjang-Berat, Unsur Bangun Datar & Penyajian Data Tabel',
    summary: 'Menguasai alat ukur & konversi panjang-berat, unsur bangun datar (sisi, sudut, garis), serta membaca-membandingkan data tabel.',
    keyPoints: [
      'Panjang: 1 km = 1.000 m, 1 m = 100 cm, 1 cm = 10 mm | Berat: 1 ton = 1.000 kg, 1 kuintal = 100 kg, 1 kg = 10 ons = 1.000 g.',
      'Bangun datar: sisi (ruas garis tepi), sudut (siku-siku 90°, lancip <90°, tumpul >90°), garis sejajar vs tegak lurus; tabel data membandingkan selisih.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 4: Pengukuran, Bangun Datar & Data Tabel',
        headers: ['Materi', 'Rumus, Ciri-Ciri & Perbedaan', 'Contoh Baku'],
        rows: [
          [
            'Alat & Konversi Panjang',
            'Alat Ukur:\n• Penggaris (benda pendek cm), Meteran pita (kain), Rol (lapangan).\n\nTangga Konversi:\n1. 1 km = 1.000 m\n2. 1 m = 100 cm | 100 cm = 1 m\n3. 1 cm = 10 mm',
            '• 3 m = 300 cm\n• 400 cm = 4 m\n• 2 km = 2.000 m',
          ],
          [
            'Alat & Konversi Berat',
            'Tangga Konversi Berat:\n1. 1 ton = 1.000 kg\n2. 1 kuintal = 100 kg\n3. 1 kg = 10 ons (hg) = 1.000 gram\n\nAturan Hitung Beda Satuan:\n• Samakan semua ke satuan tujuan lebih dulu.',
            '• 2 kg = 2.000 g\n• 5 kg + 2.000 g\n= 5 kg + 2 kg = 7 kg',
          ],
          [
            'Unsur Bangun Datar (Bab 4 Buku)',
            'Unsur Utama:\n• Sisi: ruas garis pembatas bangun | Titik Sudut: pertemuan 2 sisi.\n\n3 Jenis Sudut:\n1. Siku-siku (tepat 90°) | 2. Lancip (< 90°) | 3. Tumpul (> 90°).\n\nPerbedaan Garis:\n• Sejajar: tidak pernah berpotongan | Tegak lurus: sudut 90°.',
            '• Persegi: 4 sisi & 4 sudut siku-siku\n• Segitiga: 3 sisi & 3 titik sudut',
          ],
          [
            'Penyajian Data Tabel (Bab 5 Buku)',
            'Langkah Membaca Data:\n1. Catat jumlah tiap kategori dengan turus (||||).\n2. Urutkan dari terbanyak atau tersedikit.\n3. Hitung selisih dengan mengurangkan data terbesar - terkecil.',
            'Tabel stok toko buku atau data buah kesukaan kelas',
          ],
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

// 6. PAI & BUDI PEKERTI (Buku Paket PAI Kelas 3 SD Moh. Ghozali & Erwin Wasti 2022 + CP/ATP Fase B Sem 1)
export const CHAPTERS_PAI: SubjectChapter[] = [
  {
    id: 'pai-bab-1',
    number: 1,
    title: "Asyiknya Belajar Surah Al-'Alaq & Tajwid Qalqalah",
    summary: "Memahami wahyu pertama Surah Al-'Alaq ayat 1–5 melalui Malaikat Jibril di Gua Hira serta perbedaan hukum bacaan Qalqalah Sugra & Kubra.",
    keyPoints: [
      "Al-'Alaq (19 ayat) turun ayat 1–5 di Gua Hira: Iqra (bacalah), 'alaq (segumpal darah), qalam (pena = perintah belajar).",
      'Qalqalah (memantul) huruf ق ط ب ج د berharakat sukun: Sugra (tengah kata) vs Kubra (akhir kalimat/waqaf lebih tebal).',
    ],
    tables: [
      {
        title: "Tabel Hafalan Inti Bab 1: Surah Al-'Alaq & Tajwid Qalqalah",
        headers: ['Materi', 'Pengertian, Rincian & Perbedaan', 'Kunci / Contoh'],
        rows: [
          [
            "Wahyu Pertama Al-'Alaq",
            "Fakta Turunnya Wahyu:\n1. Surah Al-'Alaq terdiri dari 19 ayat (diturunkan di Mekah).\n2. Ayat 1–5 turun pertama kali di Gua Hira melalui Malaikat Jibril.",
            'Kewajiban membaca & menuntut ilmu',
          ],
          [
            'Kandungan Ayat 1, 2 & 4',
            'Arti Kata Pokok:\n1. Ayat 1 (Iqra): Bacalah!\n2. Ayat 2 (\'Alaq): Manusia diciptakan dari segumpal darah.\n3. Ayat 4 (Bil-qalam): Allah mengajar manusia dengan pena.',
            "Alladzi 'allama bil-qalam",
          ],
          [
            'Tajwid Qalqalah (Sugra vs Kubra)',
            'Pengertian & Huruf:\n• Bacaan memantul pada 5 huruf sukun: ق ط ب ج د (ba-ju-di-to-ko).\n\nPerbedaan:\n1. Sugra (kecil): sukun asli di tengah kata, pantulan ringan.\n2. Kubra (besar): sukun karena berhenti (waqaf) di akhir ayat, pantulan kuat.',
            '• Sugra: يَطْمَعُ\n• Kubra: اَحَدْ (waqaf)',
          ],
        ],
      },
    ],
    questionNumbers: [1, 2, 5, 6, 7, 30],
  },
  {
    id: 'pai-bab-2',
    number: 2,
    title: 'Ayo Mengenal Tuhan Kita (Sifat Allah & Asmaulhusna)',
    summary: 'Memahami sifat wajib (20), sifat mustahil (lawannya), sifat jaiz Allah Swt., serta 5 Asmaulhusna penting beserta keteladanannya.',
    keyPoints: [
      'Sifat wajib pasti ada pada Allah (Wujud, Qidam, Baqa); sifat mustahil tidak mungkin ada (Adam, Fana, Ajzun); sifat jaiz = bebas berkehendak.',
      'Al-Wahhab (Maha Pemberi), Al-Kabir (Maha Besar -> rendah hati), Al-Ahad (Maha Esa), Al-\'Alim (Maha Mengetahui), As-Sami\' (Maha Mendengar).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 2: Sifat-Sifat Allah & Asmaulhusna',
        headers: ['Konsep Akidah', 'Pengertian, Ciri-Ciri & Perbedaan', 'Contoh & Teladan'],
        rows: [
          [
            'Sifat Wajib, Mustahil & Jaiz',
            'Perbedaan 3 Sifat Allah:\n1. Sifat Wajib (20 sifat): pasti ada dan dimiliki Allah Swt.\n2. Sifat Mustahil (20 sifat): tidak mungkin ada (lawan sifat wajib).\n3. Sifat Jaiz: Allah bebas berbuat atau meninggalkan sesuai kehendak-Nya.',
            '• Wajib: Wujud (Ada), Qidam (Terdahulu), Baqa (Kekal)\n• Mustahil: Adam (Tiada), Fana (Binasa)',
          ],
          [
            '5 Asmaulhusna Semester 1',
            'Arti Nama Indah Allah:\n1. Al-Wahhab: Maha Pemberi karunia.\n2. Al-Kabir: Maha Besar.\n3. Al-Ahad: Maha Esa | 4. Al-\'Alim: Maha Mengetahui | 5. As-Sami\': Maha Mendengar.',
            '• Gemar berbagi (Al-Wahhab)\n• Rendah hati & tidak sombong (Al-Kabir)',
          ],
        ],
      },
    ],
    questionNumbers: [8, 9, 10, 11, 12],
  },
  {
    id: 'pai-bab-3',
    number: 3,
    title: 'Perilaku Terpuji (Berbakti, Amanah, Menepati Janji & Husnuzan)',
    summary: 'Membiasakan berbakti kepada orang tua dan guru, bersikap amanah dan menepati janji, serta membedakan husnuzan vs su\'uzan.',
    keyPoints: [
      'Berbakti orang tua/guru (santun, patuh nasihat, mendoakan); Amanah (dipercaya jaga titipan & menepati janji).',
      "Husnuzan = berprasangka baik kepada Allah & sesama; Su'uzan = berprasangka buruk tanpa bukti.",
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 3: Akhlak Terpuji Anak Muslim',
        headers: ['Akhlak Terpuji', 'Pengertian, Ciri-Ciri & Perbedaan', 'Contoh Nyata'],
        rows: [
          [
            'Berbakti kepada Ortu & Guru',
            'Ciri-ciri Anak Berbakti:\n1. Berbicara lembut, sopan, dan tidak membantah.\n2. Mendengarkan nasihat kebaikan dan rajin mendoakannya.',
            'Membantu orang tua & menyimak penjelasan guru',
          ],
          [
            'Amanah & Menepati Janji',
            'Pengertian:\n• Amanah: sikap dapat dipercaya menjaga titipan atau tugas.\n• Menepati Janji: menunaikan ucapan yang telah dijanjikan.',
            'Menjaga barang titipan teman dengan baik',
          ],
          [
            "Husnuzan vs Su'uzan",
            "Perbedaan:\n1. Husnuzan: berprasangka baik kepada Allah Swt., diri, & sesama.\n2. Su'uzan: berprasangka buruk tanpa bukti yang jelas.",
            'Yakin Allah selalu memberi ketetapan terbaik',
          ],
        ],
      },
    ],
    questionNumbers: [4, 13, 14, 29],
  },
  {
    id: 'pai-bab-4',
    number: 4,
    title: 'Aku Bangga Mampu Berpuasa (Ketentuan Fikih & Macam Puasa)',
    summary: 'Memahami pengertian, syarat wajib, rukun, amalan sunah, pembatal, rukhsah, jenis puasa wajib-sunah, dan hikmah puasa.',
    keyPoints: [
      'Puasa = menahan diri dari fajar hingga Magrib; Syarat wajib (Islam, berakal, baligh, mampu); Rukun (niat & imsak/menahan diri).',
      'Sunah (sahur & segerakan buka); Batal (makan/minum sengaja); Rukhsah (musafir & sakit qadha); Wajib vs Sunah.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 4: Ketentuan Fikih Puasa Ramadan',
        headers: ['Ketentuan Fikih', 'Rincian & Perbedaan Aturan', 'Keterangan'],
        rows: [
          [
            'Pengertian, Syarat & Rukun',
            'Pengertian:\n• Menahan diri dari makan, minum, & pembatal sejak Subuh hingga Magrib.\n\nSyarat Wajib (4): Islam, berakal sehat, baligh, mampu.\nRukun Puasa (2): Niat malam hari & menahan diri (imsak).',
            'Dilaksanakan penuh kesadaran dan ikhlas',
          ],
          [
            'Sunah & Pembatal Puasa',
            'Amalan Sunah:\n1. Makan sahur menjelang Subuh & mengakhirkannya.\n2. Menyegerakan berbuka ketika waktu Magrib tiba.\n\nHal Membatalkan:\n• Makan dan minum dengan sengaja di siang hari.',
            'Lupa makan lalu langsung berhenti tidak membatalkan',
          ],
          [
            'Rukhsah, Jenis Puasa & Hikmah',
            'Rukhsah (Keringanan):\n• Musafir & orang sakit boleh tidak puasa lalu mengganti (qadha).\n\nMacam Puasa:\n• Wajib: Ramadan, Qadha, Nazar | Sunah: Senin-Kamis, Syawal.\n\nHikmah:\n• Melatih sabar, disiplin, dan empati kepada fakir miskin.',
            'Wajib mengganti (qadha) di hari lain',
          ],
        ],
      },
    ],
    questionNumbers: [3, 15, 16, 17, 18, 19, 20],
  },
  {
    id: 'pai-bab-5',
    number: 5,
    title: 'Sejarah Arab Pra-Islam, Nabi Muhammad saw. & Budaya Islami',
    summary: 'Mengenal kondisi Arab masa Jahiliah, kelahiran Nabi Muhammad saw., 4 sifat teladan & Al-Amin, serta shalawat, qasidah, syair.',
    keyPoints: [
      'Arab pra-Islam (Jahiliah): padang pasir panas, sembah berhala; Nabi lahir 12 Rabiul Awal Tahun Gajah (Abdullah & Aminah).',
      'Pengasuh (Abdul Muthalib -> Abu Thalib); 4 sifat teladan (Siddiq, Amanah/Al-Amin, Tablig, Fatanah); Shalawat, Qasidah, Syair (a-a-a-a).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 5: Sejarah Nabi & Budaya Islami',
        headers: ['Pokok Sejarah', 'Fakta, Ciri & Perbedaan', 'Keterangan'],
        rows: [
          [
            'Arab Masa Jahiliah & Kelahiran Nabi',
            'Ciri Arab Pra-Islam:\n1. Wilayah berupa padang pasir luas beriklim panas.\n2. Mayoritas penduduk menyembah berhala (masa Jahiliah).\n\nKelahiran & Pengasuh:\n• Lahir di Mekah, Senin 12 Rabiul Awal Tahun Gajah.\n• Ayah: Abdullah | Ibu: Aminah | Pengasuh: Kakek Abdul Muthalib lalu Paman Abu Thalib.',
            'Ayah wafat sebelum Nabi Muhammad saw. lahir',
          ],
          [
            '4 Sifat Teladan & Gelar Al-Amin',
            'Sifat Wajib Rasul:\n1. Siddiq (jujur) | 2. Amanah (terpercaya -> gelar Al-Amin).\n3. Tablig (menyampaikan) | 4. Fatanah (cerdas).\n\nMasa Remaja:\n• Menggembala kambing (sabar) & berdagang jujur.',
            'Gelar Al-Amin: orang yang paling terpercaya',
          ],
          [
            'Shalawat, Qasidah & Syair',
            'Perbedaan Budaya Islami:\n1. Shalawat: ungkapan doa serta pujian bagi Nabi Muhammad saw.\n2. Qasidah: seni nyanyian/lagu religius bernapas Islam.\n3. Syair: puisi lama bersajak a-a-a-a berisi nasihat kebaikan.',
            'Kesenian Islami penumbuh cinta Rasul',
          ],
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

// 7. PENDIDIKAN PANCASILA / PKN (Kemendikbudristek 2023 Bab 1-2 Semester 1 + CP/ATP Fase B)
export const CHAPTERS_PKN: SubjectChapter[] = [
  {
    id: 'pkn-bab-1',
    number: 1,
    title: 'Identitas Diri, Keragaman Budaya & Bhinneka Tunggal Ika (Bab 1)',
    summary: 'Mengenal identitas diri, menghargai keragaman budaya Nusantara, toleransi beragama, serta semboyan Bhinneka Tunggal Ika.',
    keyPoints: [
      'Identitas diri (nama, jenis kelamin laki-laki/perempuan, usia, alamat, hobi); perbedaan adalah anugerah Tuhan untuk saling melengkapi.',
      'Bhinneka Tunggal Ika (Kitab Sutasoma karya Mpu Tantular) = berbeda-beda tetap satu jua; hormati keragaman suku & ibadah.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 1: Identitas Diri & Keragaman Nusantara',
        headers: ['Materi', 'Pengertian, Ciri-Ciri & Perbedaan', 'Contoh Nyata'],
        rows: [
          [
            'Identitas Diri & Hobi',
            'Unsur Identitas Diri:\n1. Nama lengkap, jenis kelamin (laki-laki/perempuan).\n2. Usia, alamat rumah, suku, agama, & hobi.\n\nPengertian Hobi:\n• Kegemaran positif untuk mengisi waktu luang.',
            'Bagas (sepak bola) dan Lani (menggambar) tetap rukun',
          ],
          [
            'Keragaman Budaya & Toleransi',
            'Wujud Keragaman Indonesia:\n• Suku bangsa, bahasa daerah, rumah adat, tarian, makanan khas.\n\nSikap Toleransi Beragama:\n1. Menghormati teman yang berbeda agama.\n2. Menjaga ketenangan dan tidak mengganggu ibadah.',
            '• Jawa Timur: Rumah Joglo, Tari Remo, Lontong Balap\n• Hormat saat teman beribadah',
          ],
          [
            'Bhinneka Tunggal Ika',
            'Pengertian & Asal:\n• Diambil dari Kitab Sutasoma karya Mpu Tantular.\n• Artinya: berbeda-beda tetapi tetap satu jua.\n\nTujuan:\n• Menjadikan perbedaan sebagai anugerah pemersatu bangsa.',
            'Menggunakan bahasa Indonesia sebagai pemersatu',
          ],
        ],
      },
    ],
    questionNumbers: [1, 2, 5, 6, 7, 8, 24, 29],
  },
  {
    id: 'pkn-bab-2',
    number: 2,
    title: '5 Sila Pancasila, Lambang Garuda, Wilayah NKRI & Denah',
    summary: 'Memahami makna Garuda Pancasila, 5 sila beserta lambang & pengamalannya, susunan wilayah NKRI, dan arah mata angin denah.',
    keyPoints: [
      'Garuda Pancasila (17 sayap, 8 ekor, 45 leher = 17-8-1945); 5 Lambang: Bintang, Rantai, Pohon Beringin, Kepala Banteng, Padi-Kapas.',
      'Wilayah NKRI: Rumah -> RT/RW -> Desa/Kel -> Kec -> Kab/Kota; Kompas: Utara atas, Selatan bawah, Timur kanan, Barat kiri.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 2: Pancasila, NKRI & Arah Mata Angin',
        headers: ['Materi', 'Rincian Lambang, Arti & Urutan', 'Contoh Pengamalan'],
        rows: [
          [
            'Lambang Garuda & Sila 1–5',
            'Garuda Pancasila:\n• Bulu melambangkan hari merdeka (17 sayap, 8 ekor, 45 leher).\n\n5 Lambang & Sila Perisai:\n1. Bintang Emas: Ketuhanan Yang Maha Esa.\n2. Rantai Emas: Kemanusiaan yang Adil dan Beradab.\n3. Pohon Beringin: Persatuan Indonesia (tempat berteduh).\n4. Kepala Banteng: Kerakyatan / Musyawarah mufakat.\n5. Padi & Kapas: Keadilan Sosial (sandang & pangan).',
            '• Sila 1: Berdoa & ibadah\n• Sila 2: Tolong teman\n• Sila 3: Rukun antarsuku\n• Sila 4: Musyawarah kelas\n• Sila 5: Bersikap adil',
          ],
          [
            'Susunan Wilayah NKRI',
            'Urutan Lingkungan Terkecil -> Besar:\n1. Rumah -> 2. RT/RW -> 3. Desa/Kelurahan -> 4. Kecamatan -> 5. Kabupaten/Kota -> 6. Provinsi -> NKRI.',
            'Desa/Kelurahan -> Kab. Sidoarjo -> Jawa Timur -> NKRI',
          ],
          [
            'Mata Angin & Kerukunan Warga',
            'Arah Kompas Denah:\n• Utara (atas) | Selatan (bawah) | Timur (kanan) | Barat (kiri).\n\nSikap Bertetangga:\n• Saling menyapa tetangga & ikut kerja bakti lingkungan.',
            'Dari Rumah Dina (tengah), Sekolah Dasar di Timur (kanan)',
          ],
        ],
      },
    ],
    questionNumbers: [9, 10, 23, 25, 26],
  },
  {
    id: 'pkn-bab-3',
    number: 3,
    title: 'Aku Patuh Aturan (Tertulis vs Tidak Tertulis & Kesepakatan Kelas)',
    summary: 'Memahami aturan tertulis & tidak tertulis, manfaat aturan sekolah, kesepakatan kelas via musyawarah, dan sanksi mendidik.',
    keyPoints: [
      'Aturan tertulis (tata tertib sekolah tertulis) vs tidak tertulis (kebiasaan sopan santun); menjaga tertib, aman, nyaman, berakhlak baik.',
      'Kesepakatan kelas dirumuskan musyawarah lalu ditempel di dinding; sanksi mendidik tanpa kekerasan (teguran sopan/minta maaf).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 3: Aturan & Kesepakatan Kelas',
        headers: ['Materi', 'Pengertian, Perbedaan & Tahapan', 'Contoh Penerapan'],
        rows: [
          [
            'Aturan Tertulis vs Tak Tertulis',
            'Pengertian & Manfaat:\n• Pedoman perilaku agar tertib, aman, nyaman, & berakhlak baik.\n\nPerbedaan:\n1. Tertulis: aturan resmi tercetak beserta sanksi jelas.\n2. Tidak Tertulis: norma kebiasaan sopan santun lisan.',
            '• Tertulis: Tata tertib sekolah & rambu lalu lintas\n• Tak tertulis: Ucap salam & antre rapi',
          ],
          [
            'Kepatuhan Aturan Sekolah',
            'Ciri-ciri Siswa Disiplin:\n1. Datang sebelum bel berbunyi dan berseragam rapi.\n2. Buang sampah di tempat dan simak saat guru mengajar.',
            'Angkat tangan sebelum berbicara & jaga ketenangan',
          ],
          [
            'Kesepakatan Kelas & Sanksi',
            'Tahapan Kesepakatan:\n1. Dirumuskan bersama lewat musyawarah kelas.\n2. Ditempel di dinding agar diingat dan ditaati bersama.\n\nCiri Sanksi Mendidik:\n• Menyadarkan tanggung jawab tanpa kekerasan fisik/ejekan.',
            'Teguran sopan, merapikan, atau meminta maaf tulus',
          ],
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
        headers: ['Lingkungan', 'Perbedaan Hak & Kewajiban', 'Contoh Keseimbangan'],
        rows: [
          [
            'Pengertian & Keseimbangan',
            'Perbedaan:\n1. Hak: sesuatu yang layak kita terima.\n2. Kewajiban: tugas yang wajib dikerjakan dengan tanggung jawab.\n\nPrinsip Utama:\n• Hak dan kewajiban harus dilaksanakan secara seimbang.',
            'Kerjakan kewajiban lebih dulu sebelum menuntut hak',
          ],
          [
            'Di Lingkungan Rumah',
            'Hak Anak:\n1. Mendapat kasih sayang, makanan bergizi, pakaian, rasa aman.\n\nKewajiban Anak:\n1. Membantu menyapu, merapikan mainan, & belajar giat.',
            'Bermain di rumah setelah tugas belajar selesai',
          ],
          [
            'Di Lingkungan Sekolah',
            'Hak Siswa:\n1. Menerima pelajaran guru, memakai fasilitas, bermain nyaman.\n\nKewajiban Siswa:\n1. Menjaga kebersihan, hormat guru, & menaati aturan bermain.',
            'Taat aturan main agar semua teman aman nyaman',
          ],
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

// 8. SENI RUPA (Buku Paket Seni Rupa Kelas 3 SD Kemendikbudristek 2022 + CP Fase B Masa Bagan)
export const CHAPTERS_SENI_RUPA: SubjectChapter[] = [
  {
    id: 'seni-bab-1',
    number: 1,
    title: 'Garis, Bentuk (Geometris & Organik), Garis Pijak & Karya 2D vs 3D',
    summary: 'Mengenal jenis dan ekspresi garis, perbedaan bentuk geometris vs organik, garis pijak (base line), serta karya 2D vs 3D.',
    keyPoints: [
      'Garis (lurus, lengkung, putus-putus, zig-zag, spiral); bentuk geometris (teratur) vs organik (alami); garis pijak agar objek menapak.',
      'Karya 2D (panjang & lebar: lukisan) vs karya 3D (panjang, lebar, tinggi/volume dari segala arah: patung, vas keramik).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 1: Garis, Bentuk, Garis Pijak & 2D–3D',
        headers: ['Unsur Rupa', 'Pengertian, Ciri-Ciri & Perbedaan', 'Contoh Nyata'],
        rows: [
          [
            'Jenis Garis & Ekspresi',
            'Pengertian:\n• Goresan penghubung antar titik sebagai pembentuk bidang.\n\nJenis & Kesan Garis:\n1. Lurus horizontal (tenang) & vertikal (kokoh/tegak).\n2. Lengkung (luwes/lembut), Zig-zag (semangat/tajam), Spiral, Putus-putus.',
            'Tepi meja, ombak laut, petir, cangkang siput',
          ],
          [
            'Bentuk Geometris vs Organik',
            'Perbedaan Bentuk:\n1. Geometris: teratur dan terukur secara matematis.\n2. Organik: alami, bebas, dan tidak beraturan seperti alam.',
            '• Geometris: lingkaran, segitiga, persegi, oval\n• Organik: daun, awan, batu',
          ],
          [
            'Garis Pijak (Base Line) & 2D vs 3D',
            'Garis Pijak (Masa Bagan):\n• Garis dasar tanah/lantai tempat benda berpijak agar tidak melayang.\n\nPerbedaan Karya 2D dan 3D:\n1. Karya 2D: punya panjang & lebar, dilihat dari depan.\n2. Karya 3D: punya panjang, lebar, & tinggi (volume), dilihat segala arah.',
            '• 2D: lukisan, gambar cerita\n• 3D: patung, vas keramik, bentuk plastisin',
          ],
        ],
      },
    ],
    questionNumbers: [2, 3, 5, 6, 7],
  },
  {
    id: 'seni-bab-2',
    number: 2,
    title: 'Warna Primer, Sekunder, Tersier, Netral, Panas-Dingin & Alat',
    summary: 'Menguasai warna primer, campuran sekunder, warna tersier & netral, perbedaan warna panas vs dingin, kontras, dan alat pewarna.',
    keyPoints: [
      'Primer (Merah, Kuning, Biru); Sekunder (M+K=Oranye, B+K=Hijau, M+B=Ungu); Tersier (primer+sekunder); Netral (hitam & putih).',
      'Warna panas (merah, kuning, oranye: hangat/semangat) vs dingin (biru, hijau, ungu: sejuk/damai); alat kering (krayon) vs basah (cat air).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 2: Warna & Teknik Pewarnaan',
        headers: ['Materi Warna', 'Pengertian, Campuran & Perbedaan', 'Contoh Penerapan'],
        rows: [
          [
            'Warna Primer, Sekunder & Tersier',
            'Pengertian Warna:\n• Kesan pantulan cahaya yang ditangkap oleh mata.\n\nTingkatan Warna:\n1. Primer (3 dasar): Merah, Kuning, Biru.\n2. Sekunder (campuran 2 primer):\n• Merah + Kuning = Oranye (jingga)\n• Biru + Kuning = Hijau\n• Merah + Biru = Ungu\n3. Tersier (primer+sekunder) & Netral (hitam-putih).',
            'Campuran dua warna dasar menghasilkan warna baru',
          ],
          [
            'Warna Panas vs Warna Dingin',
            'Perbedaan Kesan Suasana:\n1. Warna Panas: merah, kuning, oranye -> kesan hangat, ceria, semangat.\n2. Warna Dingin: biru, hijau, ungu -> kesan sejuk, tenang, damai.',
            '• Panas: matahari, api\n• Dingin: laut, pegunungan',
          ],
          [
            'Pengulangan, Kontras & Alat',
            'Prinsip & Alat Mewarnai:\n1. Pengulangan: ulang warna teratur agar selaras.\n2. Kontras: paduan warna berlawanan agar objek menonjol.\n3. Alat Kering (krayon, pensil warna) vs Alat Basah (cat air + kuas).',
            'Krayon cocok untuk mewarnai gambar di kertas gambar',
          ],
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
      'Tahap menggambar: siapkan alat & ide -> sketsa tipis pensil (mudah dihapus) -> tebalkan garis -> warnai rapi.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 3: Menggambar Cerita Runtut',
        headers: ['Materi', 'Rincian Unsur & Langkah Baku', 'Contoh Penerapan'],
        rows: [
          [
            'Alat, Struktur & Unsur Cerita',
            'Alat Gambar:\n• Kertas gambar, pensil, penghapus, krayon / pensil warna.\n\nStruktur & Unsur:\n1. Struktur cerita: bagian awal, tengah, dan akhir.\n2. Unsur cerita: tokoh, latar, alur, dan amanat.',
            'Menggambar suasana taman pagi hari yang cerah',
          ],
          [
            'Tahapan Menggambar Runtut',
            'Urutan Langkah:\n1. Tentukan ide cerita dan siapkan alat gambar.\n2. Buat sketsa tipis memakai pensil agar mudah dikoreksi.\n3. Tebalkan garis utama yang sudah tepat.\n4. Warnai gambar dengan rapi dan bersih.',
            'Sketsa tipis dahulu mencegah bekas coretan kotor',
          ],
        ],
      },
    ],
    questionNumbers: [1, 17, 18, 19, 20],
  },
  {
    id: 'seni-bab-4',
    number: 4,
    title: 'Prinsip Komposisi, Kesan Ruang & Tekstur Nyata vs Semu',
    summary: 'Memahami prinsip komposisi (kesatuan, keseimbangan, irama, simetris, sentral), kesan ruang berjarak, dan perbedaan tekstur nyata vs semu.',
    keyPoints: [
      'Kesatuan (menyatu), Keseimbangan (bobot kiri-kanan seimbang), Irama (ulang teratur), Simetris (cermin), Sentral (pusat tengah).',
      'Kesan ruang: depan besar-jelas, jauh kecil-samar; Tekstur nyata (terasa diraba: pasir/kayu) vs Tekstur semu (rata di kertas).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 4–5: Komposisi, Ruang & Tekstur',
        headers: ['Konsep Seni Rupa', 'Pengertian, Ciri-Ciri & Perbedaan', 'Contoh Karya'],
        rows: [
          [
            'Prinsip Komposisi Karya',
            '5 Prinsip Penataan:\n1. Kesatuan (Unity): semua objek menyatu dan mendukung.\n2. Keseimbangan (Balance): bobot visual kiri-kanan seimbang.\n3. Irama (Rhythm): pengulangan unsur secara teratur.\n4. Simetris: kiri & kanan sama persis seperti cermin.\n5. Sentral: objek utama dipusatkan tepat di tengah.',
            'Hiasan sayap kupu-kupu simetris atau motif batik berirama',
          ],
          [
            'Kesan Ruang (Kedalaman)',
            'Aturan Menggambar Jarak:\n1. Objek dekat (depan) digambar lebih besar, utuh, & jelas.\n2. Objek jauh (belakang) digambar lebih kecil & warna samar.',
            'Pohon depan besar, gunung belakang kecil samar',
          ],
          [
            'Tekstur Nyata vs Tekstur Semu',
            'Perbedaan Sifat Permukaan:\n1. Tekstur Nyata: terasa kasar atau halus ketika diraba langsung.\n2. Tekstur Semu: tampak kasar di mata, tetapi rata saat diraba.',
            '• Nyata: kolase pasir, daun kering, kulit kayu\n• Semu: gambar batu bata di kertas',
          ],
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
