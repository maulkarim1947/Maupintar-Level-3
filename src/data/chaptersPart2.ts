import { SubjectChapter } from '../types';
import { QuestionEnrichment } from './chaptersPart1';
import { QuestionVisual } from '../types';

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

// 5. MATEMATIKA (Kurikulum Merdeka Kemendikbud Kelas 3 SD & Modul Sidoarjo)
export const CHAPTERS_MATEMATIKA: SubjectChapter[] = [
  {
    id: 'mtk-bab-1',
    number: 1,
    title: 'Bilangan Cacah sampai 1.000',
    summary:
      'Bab ini mempelajari cara membaca dan menulis lambang bilangan tiga angka (sampai 1.000), menentukan nilai tempat dan nilai angka (ratusan, puluhan, satuan), menguraikan bentuk panjang, membandingkan bilangan (<, >, =), serta mengurutkan bilangan dari terkecil atau terbesar.',
    keyPoints: [
      'Membaca bilangan: angka 0 di nilai tempat puluhan tidak dibaca, sehingga 805 dibaca "delapan ratus lima".',
      'Nilai tempat 752: 7 menempati ratusan (nilai 700), 5 menempati puluhan (nilai 50), dan 2 menempati satuan (nilai 2).',
      'Bentuk panjang menguraikan bilangan sesuai nilai setiap angkanya: 634 = 600 + 30 + 4.',
      'Membandingkan bilangan dimulai dari nilai tempat terbesar (ratusan -> puluhan -> satuan): ">" berarti lebih besar dari (456 > 389), "<" berarti lebih kecil dari (278 < 312).',
    ],
    tables: [
      {
        title: 'Tabel Nilai Tempat & Bentuk Panjang Bilangan',
        headers: ['Bilangan', 'Ratusan', 'Puluhan', 'Satuan', 'Bentuk Panjang'],
        rows: [
          ['752', '7 (nilai 700)', '5 (nilai 50)', '2 (nilai 2)', '700 + 50 + 2'],
          ['634', '6 (nilai 600)', '3 (nilai 30)', '4 (nilai 4)', '600 + 30 + 4'],
          ['805', '8 (nilai 800)', '0 (nilai 0)', '5 (nilai 5)', '800 + 0 + 5'],
        ],
      },
    ],
    questionNumbers: [5, 6, 7, 8, 9, 10, 11, 12],
  },
  {
    id: 'mtk-bab-2',
    number: 2,
    title: 'Operasi Hitung Bilangan Cacah (Penjumlahan, Pengurangan, Perkalian & Pembagian)',
    summary:
      'Bab ini melatih keterampilan menghitung penjumlahan bersusun dengan teknik menyimpan, pengurangan bersusun dengan teknik meminjam, perkalian sebagai penjumlahan berulang, pembagian sebagai kebalikan perkalian (pengurangan berulang hingga 0), serta pemecahan soal cerita.',
    keyPoints: [
      'Penjumlahan bersusun: hitung berurutan dari satuan -> puluhan -> ratusan, simpan 1 ke nilai tempat di kirinya jika hasil tiap kolom 10 atau lebih.',
      'Pengurangan bersusun: hitung dari satuan; jika angka yang dikurangi lebih kecil, pinjam 1 dari nilai tempat di sebelah kirinya (= 10 pada kolom tersebut).',
      'Perkalian adalah penjumlahan berulang (7 x 8 = 56), sedangkan pembagian adalah kebalikan perkalian (56 : 7 = 8).',
      'Dalam soal cerita: kata "menerima kiriman / mendapat lagi" menggunakan penjumlahan (+), sedangkan "terjual / diberikan" menggunakan pengurangan (-).',
    ],
    tables: [
      {
        title: 'Tabel Langkah Penyelesaian Soal Cerita Toko Buku "Cerdas"',
        headers: ['Keterangan', 'Jumlah', 'Operasi Hitung'],
        rows: [
          ['Persediaan awal buku tulis', '425 buku', 'Bilangan awal'],
          ['Kiriman hari Senin', '+180 buku', 'Ditambah (425 + 180 = 605)'],
          ['Terjual hari Selasa', '-95 buku', 'Dikurang (605 - 95 = 510)'],
        ],
      },
    ],
    questionNumbers: [1, 2, 13, 14, 15, 16, 17, 18],
  },
  {
    id: 'mtk-bab-3',
    number: 3,
    title: 'Kalimat Matematika (Nilai yang Belum Diketahui)',
    summary:
      'Bab ini mempelajari cara menentukan bilangan yang belum diketahui (...) dalam kalimat matematika penjumlahan maupun pengurangan menggunakan hubungan kebalikan antara keduanya.',
    keyPoints: [
      'Jika (... + A = B) atau (A + ... = B), maka nilai (...) = B - A. Contoh: ... + 15 = 40 -> 40 - 15 = 25.',
      'Jika (... - A = B), maka nilai awal (...) = B + A. Contoh: ... - 12 = 30 -> 30 + 12 = 42.',
      'Jika (A - ... = B), maka nilai pengurang (...) = A - B. Contoh: 65 - ... = 40 -> 65 - 40 = 25.',
      'Selalu periksa kembali jawaban dengan memasukkan bilangan ke posisi (...) pada kalimat matematika semula.',
    ],
    tables: [
      {
        title: 'Tabel Hubungan Kebalikan pada Kalimat Matematika',
        headers: ['Bentuk Kalimat Matematika', 'Cara Mencari Nilai (...)', 'Contoh & Pembuktian'],
        rows: [
          ['... + A = B atau A + ... = B', 'B - A', '... + 15 = 40 -> 40 - 15 = 25 (25 + 15 = 40)'],
          ['... - A = B', 'B + A', '... - 12 = 30 -> 30 + 12 = 42 (42 - 12 = 30)'],
          ['A - ... = B', 'A - B', '65 - ... = 40 -> 65 - 40 = 25 (65 - 25 = 40)'],
        ],
      },
    ],
    questionNumbers: [19, 20, 21, 22],
  },
  {
    id: 'mtk-bab-4',
    number: 4,
    title: 'Pengukuran Panjang & Berat (Satuan Baku)',
    summary:
      'Bab ini mengenalkan alat ukur baku panjang (penggaris, meteran) dan berat (timbangan), serta konversi antarsatuan panjang (km, m, cm, mm) dan satuan berat (ton, kuintal, kg, ons/hg, g).',
    keyPoints: [
      'Penggaris digunakan untuk mengukur panjang benda berukuran kecil (seperti pensil atau buku) dalam satuan sentimeter (cm) atau milimeter (mm).',
      'Konversi satuan panjang: 1 km = 1.000 m | 1 m = 100 cm | 1 cm = 10 mm.',
      'Konversi satuan berat: 1 ton = 1.000 kg | 1 kuintal = 100 kg | 1 kg = 10 ons (hg) = 1.000 gram (g).',
      'Sebelum menjumlahkan atau mengurangkan ukuran berbeda satuan (misalnya 5 kg + 2.000 g), samakan satuannya terlebih dahulu: 2.000 g = 2 kg -> 5 + 2 = 7 kg.',
    ],
    tables: [
      {
        title: 'Tabel Konversi Satuan Panjang & Berat Baku',
        headers: ['Jenis Pengukuran', 'Hubungan Satuan Baku', 'Contoh Konversi'],
        rows: [
          ['Panjang', '1 km = 1.000 m', '2 km = 2.000 m'],
          ['Panjang', '1 m = 100 cm', '3 m = 300 cm | 400 cm = 4 m'],
          ['Panjang', '1 cm = 10 mm', '1 cm = 10 mm'],
          ['Berat', '1 kg = 1.000 g (10 ons)', '2 kg = 2.000 g'],
          ['Berat', '1 kuintal = 100 kg | 1 ton = 1.000 kg', '5 kg + 2.000 g = 5 + 2 = 7 kg'],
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
    2: 'Dari 605 buku setelah kiriman Senin, dikurangi 95 buku yang terjual pada hari Selasa: 605 - 95 = 510 buku.',
    3: '1 meter = 100 cm, sehingga 3 meter = 3 x 100 cm = 300 cm.',
    4: '1 kilogram = 1.000 gram, sehingga 2 kg = 2 x 1.000 g = 2.000 g.',
    5: 'Angka 8 menempati ratusan (delapan ratus), angka 0 di puluhan tidak dibaca, dan angka 5 di satuan, sehingga 805 dibaca "delapan ratus lima".',
    6: '"Enam ratus dua puluh satu" terdiri atas 6 ratusan, 2 puluhan, dan 1 satuan sehingga ditulis 621.',
    7: 'Pada bilangan 752: angka 7 menempati ratusan, angka 5 menempati puluhan, dan angka 2 menempati satuan.',
    8: 'Angka 7 pada 752 menempati nilai tempat ratusan sehingga nilainya adalah 700.',
    9: 'Bentuk panjang menguraikan nilai tiap angka: 634 = 600 + 30 + 4.',
    10: 'Bilangan 456 lebih besar daripada 389 karena angka ratusannya 4 > 3, sehingga tanda yang tepat adalah ">".',
    11: 'Bilangan 278 lebih kecil daripada 312 karena angka ratusannya 2 < 3, sehingga tanda yang tepat adalah "<".',
    12: 'Urutan bilangan dari terkecil hingga terbesar dilihat dari ratusannya: 125, 280, 340, 510.',
    13: '345 + 278: satuan 5 + 8 = 13 (tulis 3 simpan 1), puluhan 1 + 4 + 7 = 12 (tulis 2 simpan 1), ratusan 1 + 3 + 2 = 6 -> hasilnya 623.',
    14: '87 - 39: pada satuan 7 < 9 sehingga pinjam 1 puluhan menjadi 17 - 9 = 8; sisa puluhan 7 - 3 = 4 -> hasilnya 48.',
    15: 'Hasil perkalian 7 x 8 (penjumlahan 8 sebanyak 7 kali) adalah 56.',
    16: 'Karena 7 x 8 = 56, maka pembagian kebalikannya 56 : 7 = 8.',
    17: 'Mendapat 8 kelereng lagi berarti jumlah kelereng bertambah, sehingga kalimat matematikanya adalah 15 + 8 = 23.',
    18: 'Siti memiliki 30 permen lalu diberikan 12 permen kepada adiknya: 30 - 12 = 18 permen.',
    19: 'Nilai bilangan awal = 40 - 15 = 25 (bukti: 25 + 15 = 40).',
    20: 'Nilai bilangan penambah = 50 - 28 = 22 (bukti: 28 + 22 = 50).',
    21: 'Nilai bilangan awal = 30 + 12 = 42 (bukti: 42 - 12 = 30).',
    22: 'Nilai bilangan pengurang = 65 - 40 = 25 (bukti: 65 - 25 = 40).',
    23: 'Penggaris adalah alat ukur panjang baku bersatuan sentimeter (cm) yang tepat untuk mengukur benda pendek seperti pensil.',
    24: 'Pada tangga satuan panjang, cm ke mm turun 1 tingkat sehingga 1 cm = 10 mm.',
    25: '1 km = 1.000 m, sehingga 2 km = 2 x 1.000 m = 2.000 m.',
    26: '1 kg sama dengan 1.000 gram (turun 3 tingkat pada tangga satuan berat).',
    27: '1 kuintal sama dengan 100 kg.',
    28: '1 ton sama dengan 1.000 kg.',
    29: 'Samakan satuannya ke kg terlebih dahulu: 2.000 g = 2 kg, lalu jumlahkan 5 kg + 2 kg = 7 kg.',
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
        ['Panjang Pita / Berat Beras', '3 m / 2 kg'],
      ],
    },
    2: {
      type: 'table',
      title: 'Tabel Persediaan Toko Buku "Cerdas"',
      headers: ['Data Toko', 'Nilai'],
      rows: [
        ['Persediaan Awal', '425 buku tulis'],
        ['Kiriman Senin', '+ 180 buku tulis'],
        ['Terjual Selasa', '- 95 buku tulis'],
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
      rows: [['5 kg', '2.000 g (= ... kg)', '... kg']],
    },
  }
);

// 6. PAI & BUDI PEKERTI (Kurikulum Merdeka Kemendikbud Kelas 3 SD Bab 1–5)
export const CHAPTERS_PAI: SubjectChapter[] = [
  {
    id: 'pai-bab-1',
    number: 1,
    title: "Asyiknya Belajar Surah Al-'Alaq & Tajwid Qalqalah",
    summary:
      'Bab ini mempelajari Surah Al-Alaq (berjumlah 19 ayat) khususnya ayat 1–5 sebagai wahyu pertama kepada Nabi Muhammad saw. di Gua Hira, pesan membaca (iqra) dan menulis dengan pena, serta hukum bacaan Qalqalah agar membaca Al-Qur\'an secara tartil.',
    keyPoints: [
      'Surah Al-Alaq berjumlah 19 ayat. Lima ayat pertama (ayat 1–5) merupakan wahyu pertama yang diterima Nabi Muhammad saw. di Gua Hira.',
      'Ayat 1 diawali kata "Iqra" yang berarti bacalah (perintah membaca dan menuntut ilmu dengan nama Allah).',
      'Ayat 2 menerangkan bahwa Allah Swt. menciptakan manusia dari segumpal darah ("alaq").',
      'Ayat 4 ("Alladzi \'allama bil-qalam") artinya Yang mengajar (manusia) dengan pena.',
      'Hukum bacaan Qalqalah (memantul) berlaku pada 5 huruf: ق، ط، ب، ج، د (Qalqalah Sugra di tengah kata dan Qalqalah Kubra di akhir kata/waqaf).',
    ],
    tables: [
      {
        title: "Tabel Pokok Surah Al-'Alaq & Hukum Bacaan Qalqalah",
        headers: ['Bagian Materi', 'Penjelasan Baku'],
        rows: [
          ['Wahyu Pertama', "Surah Al-'Alaq ayat 1–5 (dari total 19 ayat) turun di Gua Hira"],
          ['Ayat 1 (Iqra)', 'Perintah membaca dan menuntut ilmu pengetahuan'],
          ['Ayat 2 (Alaq)', 'Allah menciptakan manusia dari segumpal darah'],
          ['Ayat 4 (Bil-qalam)', 'Allah mengajar manusia dengan perantaraan pena/tulisan'],
          ['Tajwid Qalqalah', 'Bacaan memantul pada huruf ق، ط، ب، ج، د (Sugra dan Kubra)'],
        ],
      },
    ],
    questionNumbers: [1, 2, 5, 6, 7, 30],
  },
  {
    id: 'pai-bab-2',
    number: 2,
    title: 'Ayo Mengenal Tuhan Kita (Sifat Allah & Asmaulhusna)',
    summary:
      'Bab ini mengenalkan sifat wajib, sifat mustahil, dan sifat jaiz bagi Allah Swt., serta meneladani Asmaulhusna Al-Wahhab (Yang Maha Pemberi) dan Al-Kabir (Yang Maha Besar).',
    keyPoints: [
      'Sifat wajib adalah sifat yang pasti dimiliki oleh Allah Swt. (jumlahnya ada 20 sifat, seperti Wujud, Qidam, Baqa).',
      'Sifat mustahil adalah sifat yang tidak mungkin dimiliki Allah Swt. (seperti fana/binasa atau lemah).',
      'Sifat jaiz adalah kebebasan Allah Swt. untuk berbuat sesuatu atau meninggalkannya sesuai kehendak-Nya.',
      'Al-Wahhab artinya Yang Maha Pemberi; Al-Kabir artinya Yang Maha Besar (mengajarkan kita rendah hati dan tidak sombong).',
    ],
    tables: [
      {
        title: 'Tabel Sifat-Sifat Allah Swt. & Asmaulhusna',
        headers: ['Konsep Akidah', 'Pengertian Baku', 'Sikap Teladan'],
        rows: [
          ['Sifat Wajib', 'Sifat yang pasti dimiliki Allah Swt.', 'Mengimani kesempurnaan Allah'],
          ['Sifat Mustahil', 'Sifat yang tidak mungkin ada pada Allah (mis. fana, lemah)', 'Meyakini Allah Mahakuasa'],
          ['Sifat Jaiz', 'Allah bebas berbuat/tidak berbuat sesuai kehendak-Nya', 'Bertawakal kepada Allah'],
          ['Al-Wahhab & Al-Kabir', 'Yang Maha Pemberi & Yang Maha Besar', 'Gemar berbagi dan rendah hati'],
        ],
      },
    ],
    questionNumbers: [8, 9, 10, 11, 12],
  },
  {
    id: 'pai-bab-3',
    number: 3,
    title: 'Perilaku Terpuji (Berbakti kepada Orang Tua, Guru & Husnuzan)',
    summary:
      'Bab ini membiasakan akhlak mulia anak muslim: berbakti kepada kedua orang tua (birrul walidain), menghormati guru, serta membiasakan husnuzan (berprasangka baik) dan menjauhi su\'uzan.',
    keyPoints: [
      'Berbakti kepada orang tua dan menghormati guru ditunjukkan dengan berkata santun, mendengarkan nasihat, menaati perintah baiknya, dan mendoakan mereka.',
      'Husnuzan artinya berprasangka baik kepada Allah Swt., diri sendiri (percaya diri dan sungguh-sungguh berusaha), serta kepada sesama.',
      'Lawan kata husnuzan adalah su\'uzan (berprasangka buruk) yang harus kita hindari karena merusak persaudaraan.',
    ],
    tables: [
      {
        title: 'Tabel Perilaku Terpuji Bab 3 PAI',
        headers: ['Akhlak Terpuji', 'Contoh Sikap Nyata'],
        rows: [
          ['Berbakti kepada Orang Tua & Guru', 'Berkata sopan, mematuhi nasihat baik, dan mendoakannya'],
          ['Husnuzan kepada Allah Swt.', 'Meyakini ketetapan Allah selalu membawa kebaikan'],
          ['Husnuzan kepada Diri Sendiri', 'Percaya diri, optimis, dan berusaha sungguh-sungguh'],
          ['Menjauhi Su\'uzan', 'Tidak menuduh teman tanpa bukti yang jelas'],
        ],
      },
    ],
    questionNumbers: [4, 13, 14, 29],
  },
  {
    id: 'pai-bab-4',
    number: 4,
    title: 'Aku Bangga Mampu Berpuasa',
    summary:
      'Bab ini membahas pengertian puasa menurut syariat Islam, syarat wajib dan syarat sah, rukun puasa, amalan sunah puasa, hal yang membatalkan puasa, rukhsah (keringanan) bagi orang sakit/musafir, serta hikmah berpuasa.',
    keyPoints: [
      'Puasa artinya menahan diri dari makan, minum, dan segala hal yang membatalkan mulai terbit fajar (Subuh) hingga terbenam matahari (Magrib).',
      'Syarat wajib puasa: beragama Islam, berakal sehat, baligh, dan mampu. (Syarat sah: Islam, mumayyiz/berakal, suci dari hadas besar tertentu, pada hari yang diperbolehkan).',
      'Rukun puasa: berniat puasa dan menahan diri (imsak) dari hal yang membatalkan hingga berbuka.',
      'Sunah puasa: makan sahur dan menyegerakan berbuka ketika waktu Magrib tiba.',
      'Pembatal puasa: makan dan minum dengan sengaja di siang hari. Musafir dan orang sakit mendapat rukhsah boleh tidak berpuasa dan menggantinya (qadha) di hari lain.',
    ],
    tables: [
      {
        title: 'Tabel Ketentuan Fikih Puasa Ramadan',
        headers: ['Kategori Fikih', 'Rincian Baku'],
        rows: [
          ['Waktu Puasa', 'Terbit fajar (Subuh) sampai terbenam matahari (Magrib)'],
          ['Syarat Wajib Puasa', 'Islam, berakal sehat, baligh, dan mampu'],
          ['Rukun Puasa', 'Niat puasa dan menahan diri dari pembatal puasa'],
          ['Sunah Puasa', 'Makan sahur dan menyegerakan berbuka saat Magrib tiba'],
          ['Pembatal Puasa', 'Makan dan minum dengan sengaja di siang hari'],
          ['Keringanan (Rukhsah)', 'Musafir (perjalanan jauh) dan orang sakit'],
        ],
      },
    ],
    questionNumbers: [3, 15, 16, 17, 18, 19, 20],
  },
  {
    id: 'pai-bab-5',
    number: 5,
    title: 'Aku Suka Belajar Sejarah Islam (Arab Pra-Islam, Nabi Muhammad saw. & Shalawat)',
    summary:
      'Bab ini mengisahkan keadaan geografis dan kepercayaan masyarakat Arab pra-Islam, kelahiran hingga masa remaja Nabi Muhammad saw. yang bergelar Al-Amin, serta tradisi seni Islami berupa shalawat, qasidah, dan syair.',
    keyPoints: [
      'Wilayah Jazirah Arab pra-Islam didominasi padang pasir beriklim panas, dan mayoritas penduduknya menyembah berhala.',
      'Nabi Muhammad saw. lahir di Kota Mekah pada 12 Rabiul Awal Tahun Gajah; setelah kakeknya Abdul Muthalib wafat, beliau diasuh pamannya, Abu Thalib.',
      'Karena kejujuran dan amanahnya sejak muda, masyarakat Mekah memberi Nabi Muhammad saw. gelar Al-Amin (yang terpercaya).',
      'Shalawat adalah doa dan pujian kepada Nabi Muhammad saw.; qasidah adalah nyanyian/lagu religius Islami; syair adalah puisi lama bersajak a-a-a-a berisi nasihat dan pujian kepada Allah Swt. dan Rasul-Nya.',
    ],
    tables: [
      {
        title: 'Tabel Sejarah Nabi Muhammad saw. & Budaya Islami',
        headers: ['Pokok Bahasan', 'Fakta Sejarah / Pengertian'],
        rows: [
          ['Kondisi Arab Pra-Islam', 'Didominasi padang pasir panas; mayoritas menyembah berhala'],
          ['Kelahiran Nabi', '12 Rabiul Awal Tahun Gajah di Kota Mekah'],
          ['Pengasuh Setelah Abdul Muthalib', 'Paman beliau, Abu Thalib'],
          ['Gelar Al-Amin', 'Yang terpercaya (karena kejujuran beliau)'],
          ['Shalawat / Qasidah / Syair', 'Doa pujian Nabi / Lagu religius / Puisi lama Islami bersajak a-a-a-a'],
        ],
      },
    ],
    questionNumbers: [21, 22, 23, 24, 25, 26, 27, 28],
  },
];

export const META_PAI = mapChapter(
  CHAPTERS_PAI,
  {
    1: "Wahyu pertama Surah Al-'Alaq ayat 1–5 diturunkan kepada Nabi Muhammad saw. di Gua Hira.",
    2: "Kata pertama Surah Al-'Alaq adalah \"Iqra\" yang berarti bacalah (perintah membaca).",
    3: 'Menahan diri dari makan, minum, dan pembatal puasa sejak terbit fajar hingga magrib adalah rukun puasa.',
    4: 'Meyakini Allah Swt. selalu memberikan ketetapan terbaik merupakan sikap husnuzan kepada Allah Swt.',
    5: "Surah Al-'Alaq berjumlah 19 ayat; pada ayat ke-2 dijelaskan bahwa Allah menciptakan manusia dari segumpal darah ('alaq).",
    6: '"Alladzi \'allama bil-qalam" pada Surah Al-\'Alaq ayat 4 artinya "Yang mengajar (manusia) dengan pena".',
    7: 'Hukum bacaan memantul ketika huruf ق، ط، ب، ج، د berharakat sukun disebut Qalqalah (Sugra dan Kubra).',
    8: 'Sifat yang pasti ada dan dimiliki Allah Swt. disebut sifat wajib.',
    9: 'Sifat yang tidak mungkin dimiliki Allah Swt., seperti fana (binasa) atau lemah, disebut sifat mustahil.',
    10: 'Sifat jaiz berarti Allah Swt. berkuasa melakukan atau tidak melakukan sesuatu sesuai kehendak-Nya.',
    11: 'Asmaulhusna Al-Wahhab artinya Yang Maha Pemberi.',
    12: 'Menyadari kebesaran Allah (Al-Kabir) mendorong kita bersikap rendah hati dan tidak sombong.',
    13: "Lawan kata husnuzan (berprasangka baik) adalah su'uzan (berprasangka buruk).",
    14: 'Husnuzan kepada diri sendiri diwujudkan dengan sikap percaya diri dan bersungguh-sungguh dalam berusaha.',
    15: 'Waktu pelaksanaan puasa dimulai sejak terbit fajar (Subuh) sampai terbenam matahari (Magrib).',
    16: 'Syarat wajib puasa Ramadan meliputi beragama Islam, berakal sehat, baligh, dan mampu.',
    17: 'Makan sahur dan menyegerakan berbuka ketika waktu Magrib tiba termasuk sunah puasa.',
    18: 'Makan dan minum dengan sengaja pada siang hari membatalkan puasa.',
    19: 'Musafir (orang yang bepergian jauh sesuai syariat) dan orang sakit mendapat rukhsah untuk mengganti puasanya di hari lain.',
    20: 'Puasa melatih kesabaran dalam mengendalikan diri dan menumbuhkan rasa empati terhadap sesama.',
    21: 'Wilayah Arab pra-Islam sebagian besar berupa padang pasir luas beriklim panas.',
    22: 'Sebelum Islam datang, sebagian besar masyarakat Arab pra-Islam menyembah berhala.',
    23: 'Nabi Muhammad saw. lahir di Kota Mekah pada 12 Rabiul Awal Tahun Gajah.',
    24: 'Karena terkenal jujur dan amanah sejak remaja, Nabi Muhammad saw. diberi gelar Al-Amin (yang terpercaya).',
    25: 'Sepeninggal kakeknya Abdul Muthalib, Nabi Muhammad saw. diasuh oleh pamannya, Abu Thalib.',
    26: 'Shalawat adalah ungkapan doa serta pujian yang ditujukan kepada Nabi Muhammad saw.',
    27: 'Qasidah adalah seni nyanyian atau lagu religius Islami.',
    28: 'Syair adalah puisi lama bersajak a-a-a-a yang berisi nasihat Islami atau pujian kepada Allah Swt. dan Rasul-Nya.',
    29: 'Berbakti kepada orang tua dan menghormati guru diwujudkan dengan mendengarkan nasihat, berbicara santun, dan mendoakan keduanya.',
    30: "Turunnya Surah Al-'Alaq mengingatkan umat Islam tentang pentingnya membaca, belajar, dan menuntut ilmu pengetahuan.",
  },
  {
    16: {
      type: 'table',
      title: 'Tabel Ketentuan Puasa Ramadan',
      headers: ['Kategori Fikih', 'Contoh'],
      rows: [
        ['Syarat Wajib Puasa (?)', 'Islam, berakal sehat, baligh, mampu'],
        ['Sunah Puasa', 'Makan sahur, menyegerakan berbuka'],
        ['Pembatal Puasa', 'Makan & minum sengaja di siang hari'],
      ],
      highlightCell: { row: 0, col: 0 },
    },
  }
);

// 7. PENDIDIKAN PANCASILA / PKN (Kurikulum Merdeka Kemendikbud Kelas 3 SD Semester 1)
export const CHAPTERS_PKN: SubjectChapter[] = [
  {
    id: 'pkn-bab-1',
    number: 1,
    title: 'Aku Anak Indonesia: Identitas Diri & Keragaman (Bab 1 Topik A)',
    summary:
      'Bab ini mengenalkan identitas diri (nama, jenis kelamin, usia, alamat, hobi) serta menumbuhkan sikap saling menghormati keragaman suku, agama, bahasa, dan budaya di sekolah maupun masyarakat.',
    keyPoints: [
      'Identitas diri membedakan seseorang dengan orang lain: nama lengkap, jenis kelamin (laki-laki dan perempuan), usia, alamat, dan hobi.',
      'Hobi adalah kegiatan kegemaran yang dilakukan di waktu luang.',
      'Keragaman suku, agama, bahasa, dan budaya di Indonesia adalah kekayaan bangsa yang harus dijaga dengan sikap rukun dan saling menghargai.',
      'Ketika teman berbeda agama beribadah, sikap yang tepat adalah menghormati dan tidak mengganggunya.',
    ],
    tables: [
      {
        title: 'Tabel Identitas Diri & Sikap Menghargai Keragaman',
        headers: ['Aspek Keragaman / Identitas', 'Sikap Anak Indonesia yang Tepat'],
        rows: [
          ['Identitas Diri', 'Mengenal nama, jenis kelamin, usia, alamat, dan hobi'],
          ['Perbedaan Hobi & Suku', 'Tetap berteman rukun tanpa membeda-bedakan'],
          ['Perbedaan Agama', 'Menjaga ketenangan dan tidak mengganggu teman yang beribadah'],
        ],
      },
    ],
    questionNumbers: [1, 2, 5, 6, 7, 8, 24, 29],
  },
  {
    id: 'pkn-bab-2',
    number: 2,
    title: 'Tempat Tinggalku Bagian NKRI & Arah Mata Angin (Bab 1 Topik B)',
    summary:
      'Bab ini mengajak siswa mengenal wilayah tempat tinggal mulai dari rumah, tetangga, desa/kelurahan, hingga kabupaten/kota sebagai bagian dari NKRI, memahami arah mata angin pada denah lingkungan, serta menjaga kerukunan antarwarga.',
    keyPoints: [
      'Rumah, desa atau kelurahan, serta kabupaten atau kota tempat tinggal kita merupakan bagian utuh dari Negara Kesatuan Republik Indonesia (NKRI).',
      'Lingkungan di sekitar tempat tinggal mencakup tetangga, jalan kampung, sungai, sawah, fasilitas umum, dan pasar.',
      'Membaca denah lingkungan dibantu oleh 4 arah mata angin utama: Utara (atas), Selatan (bawah), Timur (kanan), dan Barat (kiri).',
      'Mengenal lingkungan menumbuhkan rasa cinta, kepedulian menjaga kebersihan, kebiasaan menyapa tetangga, dan semangat kerja bakti.',
    ],
    tables: [
      {
        title: 'Tabel Mengenal Lingkungan Tempat Tinggal & Arah Mata Angin',
        headers: ['Konsep Wilayah / Denah', 'Penjelasan & Contoh Sikap'],
        rows: [
          ['Kedudukan Wilayah', 'Desa/kelurahan dan kabupaten/kota adalah bagian dari NKRI'],
          ['Arah Mata Angin Utama', 'Utara (atas), Selatan (bawah), Timur (kanan), Barat (kiri)'],
          ['Kerukunan Lingkungan', 'Menyapa tetangga, menjaga kebersihan, dan ikut kerja bakti'],
        ],
      },
    ],
    questionNumbers: [9, 10, 23, 25, 26],
  },
  {
    id: 'pkn-bab-3',
    number: 3,
    title: 'Aku Patuh Aturan Sekolah & Kesepakatan Kelas (Bab 2 Topik A)',
    summary:
      'Bab ini menjelaskan manfaat aturan sekolah, contoh kedisiplinan di sekolah, cara menyusun kesepakatan kelas secara musyawarah, serta konsekuensi ringan yang bersifat mendidik.',
    keyPoints: [
      'Aturan sekolah dibuat untuk menciptakan suasana belajar yang tertib, aman, nyaman, dan melatih kedisiplinan.',
      'Contoh perilaku patuh aturan: datang sebelum bel berbunyi, memakai seragam sesuai jadwal, dan mendengarkan guru saat menjelaskan.',
      'Kesepakatan kelas disusun bersama melalui musyawarah seluruh warga kelas lalu ditempel di dinding kelas agar selalu diingat.',
      'Pelanggaran kesepakatan kelas diberi sanksi ringan yang mendidik seperti teguran sopan, merapikan kelas, atau meminta maaf tanpa kekerasan.',
    ],
    tables: [
      {
        title: 'Tabel Aturan Sekolah & Kesepakatan Kelas',
        headers: ['Aturan / Kesepakatan', 'Tujuan & Manfaat'],
        rows: [
          ['Datang tepat waktu & seragam rapi', 'Membiasakan disiplin sejak dini'],
          ['Mengangkat tangan sebelum berbicara', 'Menjaga ketertiban diskusi di kelas'],
          ['Membuang sampah pada tempatnya', 'Membuat kelas tetap bersih dan nyaman'],
          ['Sanksi mendidik (teguran / meminta maaf)', 'Melatih tanggung jawab tanpa kekerasan'],
        ],
      },
    ],
    questionNumbers: [3, 4, 11, 12, 13, 14, 15, 16, 27, 30],
  },
  {
    id: 'pkn-bab-4',
    number: 4,
    title: 'Hak dan Kewajiban di Rumah serta di Sekolah (Bab 2 Topik B)',
    summary:
      'Bab ini membedakan hak (sesuatu yang layak diterima) dan kewajiban (sesuatu yang harus dilaksanakan dengan penuh tanggung jawab) di rumah maupun di sekolah agar terlaksana secara seimbang.',
    keyPoints: [
      'Hak anak di rumah: mendapat kasih sayang, makanan bergizi, pakaian layak, tempat tinggal, dan perlindungan.',
      'Kewajiban anak di rumah: membantu orang tua, merapikan mainan setelah bermain, dan belajar dengan giat.',
      'Hak siswa di sekolah: menerima pelajaran dari guru, menggunakan fasilitas sekolah, dan bermain dengan aman serta nyaman.',
      'Kewajiban siswa di sekolah: menjaga kebersihan sekolah, menghormati guru, dan mematuhi aturan bermain.',
      'Pelaksanaan hak dan kewajiban harus berjalan seimbang; kewajiban dilaksanakan lebih dulu sebelum menuntut hak.',
    ],
    tables: [
      {
        title: 'Tabel Perbandingan Hak dan Kewajiban Anak',
        headers: ['Lingkungan', 'Hak (Yang Diterima)', 'Kewajiban (Yang Dilakukan)'],
        rows: [
          ['Di Rumah', 'Kasih sayang, makanan bergizi, pakaian', 'Membantu orang tua, merapikan mainan, rajin belajar'],
          ['Di Sekolah', 'Belajar dari guru, memakai fasilitas sekolah', 'Menjaga kebersihan, menghormati guru, menaati aturan'],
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
    3: 'Pada bacaan disebutkan contoh kesepakatan kelas, yakni mengangkat tangan sebelum berbicara.',
    4: 'Membuang sampah pada tempatnya menjaga ruang kelas tetap bersih dan nyaman untuk belajar.',
    5: 'Identitas diri mencakup nama lengkap, jenis kelamin, usia, alamat, dan hobi seseorang.',
    6: 'Jenis kelamin manusia terdiri atas laki-laki dan perempuan.',
    7: 'Kegemaran yang dilakukan untuk mengisi waktu luang disebut hobi.',
    8: 'Keragaman suku, agama, bahasa, dan budaya adalah kekayaan bangsa Indonesia yang wajib dihormati.',
    9: 'Rumah, desa/kelurahan, dan kabupaten/kota tempat kita tinggal merupakan bagian dari wilayah NKRI.',
    10: 'Lingkungan terdekat di sekitar rumah mencakup tetangga, jalan kampung, sungai, dan pasar.',
    11: 'Aturan sekolah dibuat agar kegiatan belajar berlangsung tertib, aman, dan nyaman bagi semua warga sekolah.',
    12: 'Siswa yang disiplin selalu datang ke sekolah sebelum bel masuk berbunyi.',
    13: 'Membuang sampah sembarangan melanggar aturan kebersihan di sekolah.',
    14: 'Kesepakatan kelas dirumuskan bersama melalui musyawarah seluruh siswa dan guru di kelas.',
    15: 'Setelah disepakati, aturan ditempel di dinding kelas agar mudah dibaca dan dilaksanakan bersama.',
    16: 'Sanksi ringan yang mendidik bertujuan menyadarkan tanggung jawab, seperti teguran sopan, membersihkan kelas, atau meminta maaf.',
    17: 'Mendapat kasih sayang, makanan, dan pakaian merupakan hak anak di rumah, sedangkan menyapu dan mencuci piring adalah kewajiban.',
    18: 'Membantu orang tua dan belajar dengan giat merupakan kewajiban anak di rumah.',
    19: 'Siswa berhak menerima pembelajaran dari guru serta menggunakan fasilitas pendidikan di sekolah.',
    20: 'Menjaga kebersihan lingkungan sekolah dan menghormati guru adalah kewajiban siswa.',
    21: 'Hak dan kewajiban harus dijalankan secara seimbang agar tercipta keadilan dan ketertiban.',
    22: 'Agar berhak bermain dengan nyaman di sekolah, setiap siswa wajib menaati aturan bermain dan tidak menyakiti teman.',
    23: 'Mengenal lingkungan tempat tinggal menumbuhkan rasa cinta dan tanggung jawab menjaga kelestariannya.',
    24: 'Toleransi terhadap teman berbeda agama ditunjukkan dengan menghormati dan tidak mengganggu ibadahnya.',
    25: 'Kerukunan antarwarga terjaga apabila kita saling menyapa tetangga dan ikut kerja bakti.',
    26: 'Pada kompas denah: Utara di atas, Selatan di bawah, Timur di kanan, dan Barat di kiri. Dari Rumah Dina di tengah, Sekolah Dasar berada di sebelah kanan (Timur).',
    27: 'Saat guru menjelaskan pelajaran, siswa wajib mendengarkan dengan saksama dan menjaga ketenangan kelas.',
    28: 'Merapikan kembali mainan setelah selesai bermain merupakan bentuk tanggung jawab kewajiban anak di rumah.',
    29: 'Perbedaan adalah anugerah Tuhan Yang Maha Esa untuk saling melengkapi dan menghormati.',
    30: 'Anak yang menaati aturan akan tumbuh menjadi pribadi berakhlak baik, disiplin, dan dihormati sesama.',
  },
  {
    17: {
      type: 'table',
      title: 'Tabel Hak vs Kewajiban di Rumah',
      headers: ['Jenis', 'Contoh Kegiatan'],
      rows: [
        ['Hak Anak (?)', 'Mendapat kasih sayang, makanan, dan pakaian'],
        ['Kewajiban Anak', 'Menyapu lantai, mencuci piring, merapikan kasur'],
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

// 8. SENI RUPA (Kurikulum Merdeka Kemendikbud Kelas 3 SD & Modul Sidoarjo)
export const CHAPTERS_SENI_RUPA: SubjectChapter[] = [
  {
    id: 'seni-bab-1',
    number: 1,
    title: 'Eksplorasi Garis & Bentuk (Geometris dan Organik)',
    summary:
      'Bab ini mengenalkan unsur dasar seni rupa berupa garis beserta jenis-jenisnya, serta membedakan bentuk geometris yang beraturan dengan bentuk organik (bebas) dari alam.',
    keyPoints: [
      'Garis adalah goresan atau coretan yang memanjang dari satu titik ke titik lainnya.',
      'Jenis-jenis garis antara lain garis lurus, garis lengkung, garis putus-putus, dan garis zig-zag.',
      'Bentuk geometris adalah bentuk beraturan dan terukur seperti lingkaran, segitiga, persegi, dan oval (contoh: gambar matahari berbentuk lingkaran).',
      'Bentuk organik (bentuk bebas) adalah bentuk alami yang tidak beraturan seperti bentuk daun, awan, batu, dan tubuh makhluk hidup.',
    ],
    tables: [
      {
        title: 'Tabel Unsur Garis & Bentuk dalam Seni Rupa',
        headers: ['Unsur Rupa', 'Kategori', 'Contoh Nyata'],
        rows: [
          ['Garis', 'Lurus, lengkung, putus-putus, zig-zag', 'Garis tepi meja, ombak laut, garis petir'],
          ['Bentuk Geometris', 'Beraturan & terukur', 'Lingkaran, segitiga, persegi, oval'],
          ['Bentuk Organik / Bebas', 'Alami & tidak beraturan', 'Daun pepohonan, awan, gumpalan asap'],
        ],
      },
    ],
    questionNumbers: [2, 3, 5, 6, 7],
  },
  {
    id: 'seni-bab-2',
    number: 2,
    title: 'Warna Primer, Warna Sekunder & Prinsip Warna',
    summary:
      'Bab ini mengajarkan pengertian warna dalam seni rupa, tiga warna primer, hasil pencampuran warna sekunder, serta penerapan prinsip pengulangan, keselarasan, dan kontras dalam mewarnai karya.',
    keyPoints: [
      'Warna adalah kesan visual yang ditimbulkan oleh pantulan cahaya pada mata.',
      'Tiga warna primer (warna dasar): Merah, Kuning, dan Biru.',
      'Warna sekunder (campuran dua warna primer): Merah + Kuning = Oranye (Jingga) | Biru + Kuning = Hijau | Merah + Biru = Ungu.',
      'Prinsip warna: pengulangan (mengulang warna agar harmonis), selaras/menenangkan (misal biru dan hijau), serta kontras (warna saling berlawanan agar objek menonjol).',
    ],
    tables: [
      {
        title: 'Tabel Pencampuran Warna Primer Menjadi Warna Sekunder',
        headers: ['Warna Primer 1', 'Warna Primer 2', 'Warna Sekunder Hasil'],
        rows: [
          ['Merah', 'Kuning', 'Oranye (Jingga)'],
          ['Biru', 'Kuning', 'Hijau'],
          ['Merah', 'Biru', 'Ungu'],
        ],
      },
    ],
    questionNumbers: [8, 9, 10, 11, 12, 13, 14, 15, 16],
  },
  {
    id: 'seni-bab-3',
    number: 3,
    title: 'Gambar Cerita & Tahapan Berkarya',
    summary:
      'Bab ini membimbing siswa menyiapkan alat dan bahan menggambar cerita, memahami struktur serta unsur cerita, hingga tahapan menggambar dari sketsa tipis sampai pewarnaan yang rapi.',
    keyPoints: [
      'Alat dan bahan menggambar cerita: kertas gambar, pensil, penghapus, serta alat pewarna seperti krayon, pensil warna, atau cat air.',
      'Struktur cerita umumnya tersusun atas bagian awal, tengah, dan akhir dengan unsur tokoh, latar, alur, serta amanat.',
      'Tahapan menggambar cerita: siapkan alat dan ide cerita -> buat sketsa tipis menggunakan pensil -> tebalkan garis utama -> warnai dengan rapi.',
    ],
    tables: [
      {
        title: 'Tabel Tahapan Membuat Gambar Cerita',
        headers: ['Tahapan', 'Kegiatan Siswa'],
        rows: [
          ['1. Persiapan', 'Menyiapkan kertas gambar, pensil, penghapus, dan krayon'],
          ['2. Menentukan Cerita', 'Menetapkan bagian awal, tengah, atau akhir lengkap dengan tokoh dan latar'],
          ['3. Sketsa Tipis', 'Menggambar sketsa tipis menggunakan pensil agar mudah diperbaiki'],
          ['4. Pewarnaan', 'Menebalkan garis utama lalu mewarnai gambar dengan rapi'],
        ],
      },
    ],
    questionNumbers: [1, 17, 18, 19, 20],
  },
  {
    id: 'seni-bab-4',
    number: 4,
    title: 'Prinsip Komposisi, Kesan Ruang & Tekstur',
    summary:
      'Bab ini mempelajari prinsip komposisi (kesatuan, keseimbangan, irama, simetris, sentral), teknik menciptakan kesan ruang (perspektif ukuran), serta membedakan tekstur nyata dengan tekstur semu.',
    keyPoints: [
      'Kesatuan (unity): seluruh bagian gambar menyatu selaras; Keseimbangan (balance): bobot visual kiri-kanan seimbang; Irama (rhythm): pengulangan unsur secara teratur.',
      'Komposisi simetris menempatkan sisi kiri dan kanan sama persis seperti cermin; Komposisi sentral memusatkan objek utama tepat di tengah bidang gambar.',
      'Kesan ruang diwujudkan dengan menggambar objek depan berukuran lebih besar dan jelas, sedangkan objek jauh lebih kecil dengan warna lebih samar.',
      'Tekstur nyata terasa kasar atau halus ketika diraba langsung (kulit kayu, pasir), sedangkan tekstur semu terlihat bertekstur di mata tetapi terasa rata saat diraba (gambar batu bata di kertas halus).',
    ],
    tables: [
      {
        title: 'Tabel Prinsip Komposisi, Kesan Ruang & Tekstur',
        headers: ['Konsep Seni Rupa', 'Pengertian Baku & Contoh'],
        rows: [
          ['Kesatuan (Unity)', 'Seluruh objek dalam gambar saling menyatu dan mendukung'],
          ['Keseimbangan & Simetris', 'Bobot visual seimbang; simetris kiri-kanan sama persis seperti cermin'],
          ['Irama (Rhythm) & Sentral', 'Pengulangan teratur / Objek utama dipusatkan di tengah bidang'],
          ['Tekstur Nyata vs Semu', 'Nyata terasa saat diraba (pasir, kulit kayu) | Semu hanya tampak di mata (gambar bata di kertas)'],
        ],
      },
    ],
    questionNumbers: [4, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
];

export const META_SENI_RUPA = mapChapter(
  CHAPTERS_SENI_RUPA,
  {
    1: 'Pada teks bacaan dijelaskan bahwa Rina menyiapkan pensil, penghapus, krayon, dan kertas gambar.',
    2: 'Matahari digambar berbentuk lingkaran yang merupakan bangun beraturan sehingga termasuk bentuk geometris.',
    3: 'Bentuk daun yang tidak beraturan mengikuti bentuk alami disebut bentuk organik atau bentuk bebas.',
    4: 'Menggambar objek di bagian depan lebih besar dan di belakang lebih kecil menciptakan ilusi kedalaman atau kesan ruang.',
    5: 'Garis adalah goresan atau coretan yang memanjang dari satu titik menuju titik lain.',
    6: 'Jenis-jenis garis dalam seni rupa meliputi garis lurus, garis lengkung, garis putus-putus, dan garis zig-zag.',
    7: 'Lingkaran, segitiga, persegi, dan oval adalah contoh bentuk geometris yang teratur dan terukur.',
    8: 'Warna adalah kesan visual yang ditimbulkan oleh pantulan cahaya yang ditangkap oleh mata.',
    9: 'Tiga warna primer (warna dasar yang tidak dapat dibentuk dari warna lain) adalah merah, kuning, dan biru.',
    10: 'Warna sekunder diperoleh dari hasil pencampuran dua warna primer.',
    11: 'Campuran warna primer merah dan kuning menghasilkan warna sekunder oranye (jingga).',
    12: 'Campuran warna primer biru dan kuning menghasilkan warna sekunder hijau.',
    13: 'Campuran warna primer merah dan biru menghasilkan warna sekunder ungu.',
    14: 'Prinsip pengulangan warna berarti mengulang warna tertentu secara teratur agar gambar tampak selaras.',
    15: 'Biru dan hijau termasuk warna dingin yang berdekatan sehingga memberi kesan selaras dan menenangkan.',
    16: 'Prinsip kontras memadukan warna yang saling berlawanan agar objek utama terlihat menonjol.',
    17: 'Secara umum, sebuah cerita memiliki struktur bagian awal, tengah, dan akhir.',
    18: 'Unsur pembangun dalam cerita bergambar antara lain tokoh, latar, alur, dan amanat.',
    19: 'Setelah menyiapkan alat dan menentukan ide cerita, langkah awal menggambar adalah membuat sketsa tipis memakai pensil.',
    20: 'Setelah sketsa dibuat dan garis utamanya ditebalkan, langkah berikutnya adalah mewarnai gambar dengan rapi.',
    21: 'Kesatuan (unity) menjaga agar semua bagian objek pada gambar menyatu dan saling berhubungan.',
    22: 'Keseimbangan (balance) mengatur bobot visual antara bagian kiri dan kanan gambar terasa seimbang.',
    23: 'Irama (rhythm) terbentuk dari pengulangan unsur rupa seperti bentuk, warna, atau garis secara teratur.',
    24: 'Komposisi simetris menata bagian kiri dan kanan gambar sama persis layaknya bayangan cermin.',
    25: 'Komposisi sentral memusatkan objek utama tepat di bagian tengah bidang gambar.',
    26: 'Tekstur nyata adalah sifat permukaan benda yang benar-benar terasa kasar atau halus saat disentuh tangan.',
    27: 'Kulit kayu atau pasir memiliki permukaan yang benar-benar kasar ketika diraba (tekstur nyata).',
    28: 'Tekstur semu terlihat bertekstur kasar atau bergelombang di mata, tetapi terasa rata saat kertasnya diraba.',
    29: 'Gambar permukaan batu bata pada kertas gambar yang rata merupakan contoh tekstur semu.',
    30: 'Untuk menghasilkan kesan ruang, objek yang letaknya jauh digambar lebih kecil dengan warna lebih samar.',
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
  }
);
