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

// 5. MATEMATIKA
export const CHAPTERS_MATEMATIKA: SubjectChapter[] = [
  {
    id: 'mtk-bab-1',
    number: 1,
    title: 'Bilangan Cacah sampai 1.000',
    summary:
      'Bab ini mempelajari cara membaca dan menulis lambang bilangan tiga angka, menentukan nilai tempat dan nilai angka (ratusan, puluhan, satuan), menulis bentuk panjang, membandingkan (<, >, =), serta mengurutkan bilangan.',
    keyPoints: [
      'Membaca bilangan: 805 dibaca "delapan ratus lima" (puluhan bernilai 0 tidak dibaca).',
      'Nilai tempat 752: 7 = ratusan (700), 5 = puluhan (50), 2 = satuan (2).',
      'Bentuk panjang memecah bilangan sesuai nilai angkanya: 634 = 600 + 30 + 4.',
      'Simbol perbandingan: ">" berarti lebih besar dari (456 > 389), "<" berarti lebih kecil dari (278 < 312).',
    ],
    tables: [
      {
        title: 'Tabel Nilai Tempat Bilangan 752 & 634',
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
    title: 'Operasi Hitung Penjumlahan, Pengurangan, Perkalian & Pembagian',
    summary:
      'Bab ini melatih keterampilan berhitung penjumlahan menyimpan, pengurangan meminjam, perkalian dasar, pembagian sebagai kebalikan perkalian, serta menyelesaikan soal cerita persediaan.',
    keyPoints: [
      'Penjumlahan bersusun: jumlahkan dari satuan -> puluhan -> ratusan dengan teknik menyimpan jika hasil >= 10.',
      'Pengurangan bersusun: kurangkan dari satuan; pinjam 1 puluhan (= 10 satuan) jika angka atas lebih kecil.',
      'Perkalian 7 x 8 = 56, maka pembagian kebalikannya 56 : 7 = 8.',
      'Soal cerita "menerima kiriman / mendapat lagi" berarti penjumlahan; "terjual / diberikan" berarti pengurangan.',
    ],
    tables: [
      {
        title: 'Tabel Data Persediaan Toko Buku "Cerdas" (Contoh Soal Cerita)',
        headers: ['Keterangan', 'Jumlah / Ukuran', 'Operasi Hitung'],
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
    title: 'Kalimat Matematika & Nilai yang Belum Diketahui',
    summary:
      'Bab ini mengajarkan cara mencari bilangan yang belum diketahui (... ) dalam kalimat matematika penjumlahan maupun pengurangan menggunakan operasi kebalikannya.',
    keyPoints: [
      'Jika (... + A = B), maka nilai (...) = B - A. Contoh: ... + 15 = 40 -> 40 - 15 = 25.',
      'Jika (A + ... = B), maka nilai (...) = B - A. Contoh: 28 + ... = 50 -> 50 - 28 = 22.',
      'Jika (... - A = B), maka nilai (...) = B + A. Contoh: ... - 12 = 30 -> 30 + 12 = 42.',
      'Jika (A - ... = B), maka nilai (...) = A - B. Contoh: 65 - ... = 40 -> 65 - 40 = 25.',
    ],
    tables: [
      {
        title: 'Tabel Rumus Cepat Mencari Bilangan Rumpang (...)',
        headers: ['Bentuk Kalimat Matematika', 'Cara Mencari Nilai (...)', 'Contoh'],
        rows: [
          ['... + A = B atau A + ... = B', 'B - A', '... + 15 = 40 -> 40 - 15 = 25'],
          ['... - A = B', 'B + A', '... - 12 = 30 -> 30 + 12 = 42'],
          ['A - ... = B', 'A - B', '65 - ... = 40 -> 65 - 40 = 25'],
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
      'Bab ini mengenalkan alat ukur baku panjang dan berat serta konversi antarsatuan panjang (km, m, cm, mm) dan satuan berat (ton, kuintal, kg, g).',
    keyPoints: [
      'Penggaris digunakan untuk mengukur benda pendek (pensil, buku) dalam satuan cm atau mm.',
      'Konversi panjang: 1 km = 1.000 m | 1 m = 100 cm | 1 cm = 10 mm.',
      'Konversi berat: 1 ton = 1.000 kg | 1 kuintal = 100 kg | 1 kg = 1.000 g.',
      'Untuk menjumlahkan satuan berbeda (misal 5 kg + 2.000 g), samakan satuannya terlebih dahulu: 2.000 g = 2 kg -> 5 + 2 = 7 kg.',
    ],
    tables: [
      {
        title: 'Tabel Tangga Konversi Satuan Panjang & Berat Baku',
        headers: ['Jenis Pengukuran', 'Konversi Utama', 'Contoh Konversi'],
        rows: [
          ['Panjang', '1 km = 1.000 m', '2 km = 2.000 m'],
          ['Panjang', '1 m = 100 cm', '3 m = 300 cm | 400 cm = 4 m'],
          ['Panjang', '1 cm = 10 mm', '1 cm = 10 mm'],
          ['Berat', '1 kg = 1.000 g', '2 kg = 2.000 g'],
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
    1: 'Persediaan awal 425 buku ditambah kiriman Senin 180 buku = 425 + 180 = 605 buku.',
    2: 'Dari 605 buku dikurangi buku terjual hari Selasa 95 buku = 605 - 95 = 510 buku.',
    3: '1 meter = 100 cm, maka 3 meter = 3 x 100 cm = 300 cm.',
    4: '1 kilogram = 1.000 gram, maka 2 kg = 2 x 1.000 g = 2.000 g.',
    5: 'Angka 8 di ratusan (delapan ratus), 0 di puluhan (tidak dibaca), dan 5 di satuan -> "delapan ratus lima".',
    6: '"Enam ratus dua puluh satu" terdiri atas 6 ratusan, 2 puluhan, 1 satuan = 621.',
    7: 'Pada bilangan 752: 7 menempati ratusan, 5 menempati puluhan, dan 2 menempati satuan.',
    8: 'Angka 7 pada 752 berada di nilai tempat ratusan sehingga nilainya adalah 700.',
    9: 'Bentuk panjang menguraikan nilai tiap angka: 634 = 600 + 30 + 4.',
    10: '456 lebih besar daripada 389 karena ratusan 4 > 3, maka tandanya ">".',
    11: '278 lebih kecil daripada 312 karena ratusan 2 < 3, maka tandanya "<".',
    12: 'Urutan dari bilangan terkecil hingga terbesar: 125, 280, 340, 510.',
    13: '345 + 278: satuan 5+8=13 (tulis 3 simpan 1), puluhan 1+4+7=12 (tulis 2 simpan 1), ratusan 1+3+2=6 -> 623.',
    14: '87 - 39: pinjam 1 puluhan menjadi 17 - 9 = 8, sisa puluhan 7 - 3 = 4 -> 48.',
    15: 'Hasil perkalian 7 x 8 adalah 56.',
    16: '56 : 7 = 8 (karena 7 x 8 = 56).',
    17: 'Mendapat 8 kelereng lagi berarti bertambah: 15 + 8 = 23.',
    18: '30 permen diberikan 12 -> 30 - 12 = 18 permen.',
    19: 'Bilangan awal = 40 - 15 = 25.',
    20: 'Bilangan yang dicari = 50 - 28 = 22.',
    21: 'Bilangan awal = 30 + 12 = 42 (cek: 42 - 12 = 30).',
    22: 'Pengurang = 65 - 40 = 25 (cek: 65 - 25 = 40).',
    23: 'Penggaris adalah alat ukur panjang baku bersatuan sentimeter (cm) untuk benda kecil seperti pensil.',
    24: 'Pada tangga panjang, cm ke mm turun 1 tingkat sehingga 1 cm = 10 mm.',
    25: '1 km = 1.000 m, maka 2 km = 2 x 1.000 m = 2.000 m.',
    26: '1 kg sama dengan 1.000 gram (turun 3 tingkat di tangga berat).',
    27: '1 kuintal = 100 kg.',
    28: '1 ton = 1.000 kg.',
    29: 'Ubah ke kg terlebih dahulu: 2.000 g = 2 kg, sehingga 5 kg + 2 kg = 7 kg.',
    30: '100 cm = 1 m, maka 400 cm = 400 : 100 = 4 m.',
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
      headers: ['Berat 1', 'Berat 2', 'Target Satuan'],
      rows: [['5 kg', '2.000 g (= ... kg)', '... kg']],
    },
  }
);

// 6. PAI
export const CHAPTERS_PAI: SubjectChapter[] = [
  {
    id: 'pai-bab-1',
    number: 1,
    title: "Asyiknya Belajar Surah Al-'Alaq & Tajwid",
    summary:
      'Bab ini membahas turunnya wahyu pertama Surah Al-Alaq ayat 1–5 kepada Nabi Muhammad saw. di Gua Hira, pesan pentingnya membaca (iqra) dan menulis dengan pena, serta hukum bacaan dasar agar membaca Al-Qur\'an dengan tartil.',
    keyPoints: [
      'Surah Al-Alaq ayat 1–5 adalah wahyu pertama yang diturunkan kepada Nabi Muhammad saw. di Gua Hira.',
      'Perintah pertama adalah membaca ("Iqra") sebagai kunci menuntut ilmu pengetahuan.',
      'Ayat 2 menerangkan manusia diciptakan dari segumpal darah ("alaq").',
      'Ayat 4 ("Alladzi \'allama bil-qalam") artinya Yang mengajar (manusia) dengan pena.',
      'Membaca Al-Qur\'an secara tartil memperhatikan hukum tajwid seperti qalqalah, mad, dan idgham.',
    ],
    tables: [
      {
        title: 'Tabel Ringkasan Isi Surah Al-Alaq Ayat 1–5',
        headers: ['Ayat / Bagian', 'Pokok Pesan & Arti'],
        rows: [
          ['Tempat Turun', 'Gua Hira (wahyu pertama Nabi Muhammad saw.)'],
          ['Ayat 1 (Iqra)', 'Perintah membaca dan menuntut ilmu dengan nama Allah'],
          ['Ayat 2', 'Allah menciptakan manusia dari segumpal darah'],
          ['Ayat 4 (Bil-qalam)', 'Allah mengajar manusia dengan perantaraan pena/tulisan'],
        ],
      },
    ],
    questionNumbers: [1, 2, 5, 6, 7, 30],
  },
  {
    id: 'pai-bab-2',
    number: 2,
    title: 'Sifat-Sifat Allah, Asmaul Husna & Sikap Husnuzan',
    summary:
      'Bab ini mengenalkan sifat wajib, mustahil, dan jaiz bagi Allah Swt., meneladani Asmaul Husna Al-Wahhab dan Al-Kabir, serta membiasakan perilaku husnuzan (berprasangka baik).',
    keyPoints: [
      'Sifat wajib (pasti dimiliki Allah), sifat mustahil (tidak mungkin ada pada Allah), sifat jaiz (Allah berhak berbuat atau tidak berbuat sesuatu sesuai kehendak-Nya).',
      'Al-Wahhab artinya Yang Maha Pemberi; Al-Kabir artinya Yang Maha Besar (mengajarkan kita tidak sombong).',
      'Husnuzan adalah berprasangka baik kepada Allah, diri sendiri (percaya diri & sungguh-sungguh), dan sesama manusia; lawannya adalah su\'uzan.',
    ],
    tables: [
      {
        title: 'Tabel Sifat Allah & Asmaul Husna',
        headers: ['Konsep', 'Arti / Makna', 'Sikap Teladan'],
        rows: [
          ['Sifat Wajib / Mustahil / Jaiz', 'Pasti ada / Tidak mungkin / Sesuai kehendak-Nya', 'Meyakini kekuasaan Allah Swt.'],
          ['Al-Wahhab', 'Yang Maha Pemberi', 'Bersyukur dan gemar berbagi'],
          ['Al-Kabir', 'Yang Maha Besar', 'Rendah hati, tidak sombong'],
          ['Husnuzan >< Su\'uzan', 'Prasangka baik >< Prasangka buruk', 'Bersyukur saat diberi nikmat & percaya diri'],
        ],
      },
    ],
    questionNumbers: [4, 8, 9, 10, 11, 12, 13, 14, 29],
  },
  {
    id: 'pai-bab-3',
    number: 3,
    title: 'Ibadah Puasa yang Menyehatkan Jiwa',
    summary:
      'Bab ini menguraikan pengertian puasa, syarat wajib/sah puasa, rukun puasa, amalan sunah puasa, hal-hal yang membatalkan puasa, keringanan bagi orang sakit/musafir, serta hikmah berpuasa.',
    keyPoints: [
      'Puasa artinya menahan diri dari makan, minum, dan hal yang membatalkan mulai terbit fajar hingga terbenam matahari.',
      'Syarat puasa: Islam, berakal sehat, dan baligh/mampu.',
      'Rukun puasa: berniat puasa dan menahan diri dari pembatal puasa hingga berbuka.',
      'Sunah puasa: makan sahur dan menyegerakan berbuka ketika masuk waktu magrib.',
      'Pembatal puasa: makan/minum dengan sengaja di siang hari. Orang sakit dan musafir boleh tidak berpuasa (mengqadha di hari lain).',
    ],
    tables: [
      {
        title: 'Tabel Ketentuan Ibadah Puasa Ramadan',
        headers: ['Bagian Fikih Puasa', 'Rincian Utama'],
        rows: [
          ['Waktu Puasa', 'Mulai terbit fajar (Subuh) sampai terbenam matahari (Magrib)'],
          ['Syarat Puasa', 'Beragama Islam, berakal, dan baligh'],
          ['Sunah Puasa', 'Makan sahur dan menyegerakan berbuka saat waktunya tiba'],
          ['Pembatal Puasa', 'Makan dan minum dengan sengaja di siang hari'],
          ['Keringanan (Rukhsah)', 'Musafir (perjalanan jauh) dan orang sakit'],
        ],
      },
    ],
    questionNumbers: [3, 15, 16, 17, 18, 19, 20],
  },
  {
    id: 'pai-bab-4',
    number: 4,
    title: 'Kondisi Arab Pra-Islam, Masa Kecil Nabi Muhammad saw. & Shalawat',
    summary:
      'Bab ini mengisahkan kondisi geografis dan kepercayaan masyarakat Arab pra-Islam, kelahiran hingga masa remaja Nabi Muhammad saw. yang bergelar Al-Amin, serta tradisi shalawat, qasidah, dan syair Islami.',
    keyPoints: [
      'Wilayah Arab pra-Islam didominasi padang pasir beriklim panas, dan mayoritas masyarakatnya menyembah berhala.',
      'Nabi Muhammad saw. lahir di Mekah pada 12 Rabiul Awal Tahun Gajah; setelah kakeknya Abdul Muthalib wafat, beliau diasuh pamannya Abu Thalib.',
      'Karena jujur dan amanah, masyarakat Mekah memberi beliau gelar Al-Amin (yang terpercaya).',
      'Shalawat adalah doa dan pujian untuk Nabi; qasidah adalah nyanyian religius Islami; syair adalah puisi pujian kepada Allah dan Rasul-Nya.',
    ],
    tables: [
      {
        title: 'Tabel Sejarah Singkat Nabi Muhammad saw. & Budaya Islami',
        headers: ['Pokok Bahasan', 'Fakta Penting'],
        rows: [
          ['Kelahiran Nabi', '12 Rabiul Awal Tahun Gajah di Kota Mekah'],
          ['Pengasuh Setelah Kakek Wafat', 'Paman beliau, Abu Thalib'],
          ['Gelar Remaja', 'Al-Amin (Yang Terpercaya)'],
          ['Shalawat / Qasidah / Syair', 'Doa pujian Nabi / Lagu religius / Puisi pujian Allah & Rasul'],
        ],
      },
    ],
    questionNumbers: [21, 22, 23, 24, 25, 26, 27, 28],
  },
];

export const META_PAI = mapChapter(
  CHAPTERS_PAI,
  {
    1: 'Wahyu pertama Surah Al-Alaq ayat 1–5 diturunkan kepada Nabi Muhammad saw. di Gua Hira.',
    2: 'Kata pertama Surah Al-Alaq adalah "Iqra" yang berarti bacalah (perintah membaca).',
    3: 'Menahan diri dari makan, minum, dan hal yang membatalkan sejak fajar hingga magrib termasuk rukun puasa.',
    4: 'Berprasangka baik bahwa Allah Swt. selalu memberikan yang terbaik disebut husnuzan kepada Allah Swt.',
    5: 'Surah Al-Alaq ayat 2 menerangkan bahwa Allah menciptakan manusia dari segumpal darah.',
    6: '"Alladzi \'allama bil-qalam" (ayat 4) berarti "Yang mengajar (manusia) dengan pena".',
    7: 'Membaca Al-Qur\'an secara tartil memperhatikan hukum tajwid seperti qalqalah, mad, dan idgham.',
    8: 'Sifat yang pasti ada dan dimiliki Allah Swt. disebut sifat wajib.',
    9: 'Sifat yang tidak mungkin dimiliki Allah Swt. disebut sifat mustahil.',
    10: 'Sifat jaiz artinya Allah bebas melakukan atau meninggalkan sesuatu sesuai kehendak-Nya.',
    11: 'Asmaul Husna Al-Wahhab berarti Yang Maha Pemberi.',
    12: 'Menyadari Allah Maha Besar (Al-Kabir) membuat kita rendah hati dan tidak bersikap sombong.',
    13: 'Lawan kata dari husnuzan (berprasangka baik) adalah su\'uzan (berprasangka buruk).',
    14: 'Husnuzan kepada diri sendiri ditunjukkan dengan percaya diri dan terus berusaha sungguh-sungguh.',
    15: 'Puasa dilaksanakan mulai terbit fajar (Subuh) hingga terbenam matahari (Magrib).',
    16: 'Syarat wajib dan sah puasa meliputi beragama Islam, berakal sehat, dan baligh.',
    17: 'Makan sahur dan menyegerakan berbuka ketika waktu magrib tiba termasuk amalan sunah puasa.',
    18: 'Makan dan minum dengan sengaja di siang hari membatalkan ibadah puasa.',
    19: 'Musafir (orang yang bepergian jauh) dan orang sakit mendapat keringanan untuk tidak berpuasa dan menggantinya di hari lain.',
    20: 'Puasa melatih kesabaran menahan hawa nafsu serta menumbuhkan empati kepada kaum dhuafa.',
    21: 'Wilayah Arab pra-Islam sebagian besar berupa padang pasir luas dengan iklim panas.',
    22: 'Sebelum Islam datang, sebagian besar masyarakat Arab pra-Islam menyembah berhala.',
    23: 'Nabi Muhammad saw. lahir di Kota Mekah pada 12 Rabiul Awal Tahun Gajah.',
    24: 'Karena sifat jujurnya, Nabi Muhammad saw. mendapat gelar Al-Amin yang artinya "yang terpercaya".',
    25: 'Sepeninggal kakeknya Abdul Muthalib, Nabi Muhammad saw. diasuh oleh pamannya, Abu Thalib.',
    26: 'Shalawat adalah ungkapan doa serta pujian yang ditujukan kepada Nabi Muhammad saw.',
    27: 'Qasidah merupakan seni nyanyian atau lagu religius Islami.',
    28: 'Syair Islami adalah puisi/sajak yang berisi pujian kepada Allah Swt. dan Rasul-Nya.',
    29: 'Mensyukuri nikmat Allah dan memanfaatkannya untuk kebaikan merupakan bentuk husnuzan.',
    30: 'Wahyu pertama Surah Al-Alaq menegaskan pentingnya membaca, belajar, dan menuntut ilmu.',
  },
  {
    16: {
      type: 'table',
      title: 'Tabel Ketentuan Puasa',
      headers: ['Kategori', 'Contoh'],
      rows: [
        ['Syarat Puasa (?)', 'Islam, berakal, baligh'],
        ['Sunah Puasa', 'Makan sahur, menyegerakan berbuka'],
        ['Pembatal Puasa', 'Makan & minum sengaja di siang hari'],
      ],
      highlightCell: { row: 0, col: 0 },
    },
  }
);

// 7. PKN
export const CHAPTERS_PKN: SubjectChapter[] = [
  {
    id: 'pkn-bab-1',
    number: 1,
    title: 'Aku Anak Indonesia (Identitas Diri & Keragaman)',
    summary:
      'Bab ini mengenalkan identitas diri (nama, jenis kelamin, usia, hobi) serta sikap saling menghargai keragaman suku, agama, bahasa, dan budaya teman di sekolah maupun lingkungan.',
    keyPoints: [
      'Identitas diri membedakan seseorang dengan orang lain: nama, jenis kelamin (laki-laki & perempuan), usia, dan hobi (kegemaran di waktu luang).',
      'Keragaman hobi, suku, budaya, dan agama adalah anugerah kekayaan bangsa yang harus dihormati.',
      'Saat teman berbeda agama beribadah, kita wajib menghormati dan tidak mengganggunya.',
    ],
    tables: [
      {
        title: 'Tabel Identitas Diri & Sikap Terhadap Keragaman',
        headers: ['Bentuk Identitas / Perbedaan', 'Sikap Tepat Anak Indonesia'],
        rows: [
          ['Identitas Diri', 'Mengenal nama, jenis kelamin, usia, alamat, dan hobi'],
          ['Perbedaan Hobi & Suku', 'Tetap berteman rukun, saling melengkapi dan menghormati'],
          ['Perbedaan Agama', 'Tidak mengganggu teman yang sedang beribadah'],
        ],
      },
    ],
    questionNumbers: [1, 2, 5, 6, 7, 8, 24, 29],
  },
  {
    id: 'pkn-bab-2',
    number: 2,
    title: 'Aku Patuh Aturan Sekolah & Kesepakatan Kelas',
    summary:
      'Bab ini mempelajari manfaat aturan sekolah, contoh perilaku tertib di sekolah, serta proses musyawarah menyusun kesepakatan kelas beserta sanksi mendidiknya.',
    keyPoints: [
      'Aturan sekolah membuat suasana belajar tertib, aman, nyaman, dan membentuk pribadi berakhlak baik.',
      'Contoh patuh aturan: datang sebelum bel berbunyi, memakai seragam sesuai jadwal, mendengarkan guru saat menjelaskan.',
      'Kesepakatan kelas dibuat melalui musyawarah bersama lalu ditempel di dinding kelas agar dilaksanakan.',
      'Pelanggaran kesepakatan mendapat sanksi ringan yang mendidik seperti teguran, membersihkan kelas, atau meminta maaf.',
    ],
    tables: [
      {
        title: 'Tabel Contoh Aturan Sekolah & Kesepakatan Kelas',
        headers: ['Aturan / Kesepakatan', 'Tujuan / Manfaat'],
        rows: [
          ['Datang sebelum bel masuk & seragam rapi', 'Melatih kedisiplinan dan ketertiban sekolah'],
          ['Mengangkat tangan sebelum berbicara', 'Menjaga suasana diskusi kelas tetap tenang'],
          ['Membuang sampah pada tempatnya', 'Menjaga kelas bersih dan nyaman untuk belajar'],
          ['Sanksi ringan mendidik (teguran / minta maaf)', 'Menyadarkan tanggung jawab tanpa kekerasan'],
        ],
      },
    ],
    questionNumbers: [3, 4, 11, 12, 13, 14, 15, 16, 26, 27, 30],
  },
  {
    id: 'pkn-bab-3',
    number: 3,
    title: 'Aku Mengenal Lingkungan Tempat Tinggalku (NKRI)',
    summary:
      'Bab ini membantu siswa mengenal wilayah tempat tinggal mulai dari rumah, RT/RW, desa/kelurahan, hingga kabupaten/kota sebagai bagian tak terpisahkan dari NKRI serta menjaga kerukunan tetangga.',
    keyPoints: [
      'Rumah, desa/kelurahan, dan kabupaten/kota tempat tinggal kita merupakan bagian dari NKRI (Negara Kesatuan Republik Indonesia).',
      'Lingkungan sekitar rumah mencakup tetangga, jalan, sungai, sawah, dan pasar.',
      'Mengenal lingkungan mendorong kita mencintai, menjaga kebersihan, menyapa tetangga, dan ikut kerja bakti.',
    ],
    tables: [
      {
        title: 'Tabel Tingkatan Wilayah & Peran Warga',
        headers: ['Lingkungan', 'Contoh Sikap Peduli Warga'],
        rows: [
          ['Rumah & Tetangga', 'Saling menyapa, bertutur sopan, dan membantu tetangga'],
          ['Desa / Kelurahan (Bagian NKRI)', 'Ikut kerja bakti dan tidak membuang sampah ke sungai'],
        ],
      },
    ],
    questionNumbers: [9, 10, 23, 25],
  },
  {
    id: 'pkn-bab-4',
    number: 4,
    title: 'Hak dan Kewajiban di Rumah serta di Sekolah',
    summary:
      'Bab ini membedakan hak (sesuatu yang layak diterima) dan kewajiban (sesuatu yang harus dilaksanakan) bagi anak di rumah maupun di sekolah agar terlaksana secara seimbang.',
    keyPoints: [
      'Hak anak di rumah: mendapat kasih sayang, makanan bergizi, pakaian, dan perlindungan.',
      'Kewajiban anak di rumah: membantu orang tua, merapikan mainan setelah bermain, dan belajar dengan giat.',
      'Hak siswa di sekolah: mendapat pelajaran dari guru, menggunakan fasilitas sekolah, dan bermain dengan nyaman.',
      'Kewajiban siswa di sekolah: menjaga kebersihan sekolah, menghormati guru, dan menaati aturan bermain.',
      'Hak dan kewajiban harus dilaksanakan secara seimbang (dahulukan kewajiban sebelum menuntut hak).',
    ],
    tables: [
      {
        title: 'Tabel Perbandingan Hak dan Kewajiban Anak',
        headers: ['Tempat', 'Contoh Hak (Diterima)', 'Contoh Kewajiban (Dilakukan)'],
        rows: [
          ['Di Rumah', 'Kasih sayang, makanan, pakaian', 'Membantu orang tua, merapikan mainan, belajar'],
          ['Di Sekolah', 'Mendapat pelajaran, fasilitas sekolah, bermain nyaman', 'Menjaga kebersihan, menghormati guru, taat aturan'],
        ],
      },
    ],
    questionNumbers: [17, 18, 19, 20, 21, 22, 28],
  },
];

export const META_PKN = mapChapter(
  CHAPTERS_PKN,
  {
    1: 'Perbedaan hobi sepak bola dan menggambar menunjukkan keberagaman identitas kegemaran.',
    2: 'Bagas dan Lani saling menghargai perbedaan sehingga tetap berteman rukun.',
    3: 'Pada teks tertulis mereka mematuhi kesepakatan kelas: mengangkat tangan sebelum berbicara.',
    4: 'Membuang sampah pada tempatnya membuat ruang kelas bersih dan nyaman untuk belajar.',
    5: 'Identitas diri meliputi nama lengkap, jenis kelamin, usia, alamat, dan hobi.',
    6: 'Jenis kelamin manusia terdiri atas laki-laki dan perempuan.',
    7: 'Kegemaran yang suka dilakukan di waktu luang disebut hobi.',
    8: 'Keberagaman suku, agama, dan budaya merupakan kekayaan bangsa Indonesia yang wajib dihormati.',
    9: 'Seluruh wilayah rumah, desa/kelurahan, hingga kota merupakan bagian dari Negara Kesatuan Republik Indonesia (NKRI).',
    10: 'Lingkungan sekitar tempat tinggal mencakup tetangga, jalan, sungai, sawah, atau pasar.',
    11: 'Aturan sekolah dibuat agar kegiatan belajar berlangsung tertib, aman, dan nyaman.',
    12: 'Siswa disiplin datang ke sekolah sebelum bel masuk berbunyi.',
    13: 'Membuang sampah sembarangan melanggar aturan kebersihan sekolah.',
    14: 'Kesepakatan kelas dirumuskan bersama melalui musyawarah seluruh anggota kelas.',
    15: 'Setelah disepakati, aturan ditempel di dinding kelas agar diingat dan dipatuhi bersama.',
    16: 'Sanksi ringan bersifat mendidik, misalnya teguran sopan, membersihkan kelas, atau meminta maaf.',
    17: 'Mendapat kasih sayang, makanan, dan pakaian adalah hak anak di rumah (sedangkan menyapu/mencuci piring adalah kewajiban).',
    18: 'Membantu orang tua dan belajar giat merupakan kewajiban anak di rumah.',
    19: 'Siswa berhak menerima pelajaran dari guru serta menggunakan fasilitas belajar sekolah.',
    20: 'Menjaga kebersihan sekolah dan menghormati guru adalah kewajiban setiap siswa.',
    21: 'Hak dan kewajiban harus dijalankan secara seimbang.',
    22: 'Agar berhak bermain dengan nyaman, setiap siswa berkewajiban menaati aturan bermain dan tidak menyakiti teman.',
    23: 'Mengenal karakteristik lingkungan membuat kita tumbuh rasa cinta dan peduli menjaga kebersihannya.',
    24: 'Sikap toleransi terhadap teman berbeda agama adalah menghormati dan tidak mengganggu ibadahnya.',
    25: 'Saling menyapa tetangga dan ikut kerja bakti mempererat kerukunan lingkungan.',
    26: 'Memakai seragam sesuai hari merupakan kepatuhan terhadap aturan berpakaian di sekolah.',
    27: 'Saat guru menjelaskan, siswa berkewajiban mendengarkan dengan saksama tanpa membuat gaduh.',
    28: 'Merapikan mainan seusai bermain adalah tanggung jawab dan kewajiban anak di rumah.',
    29: 'Perbedaan adalah anugerah Tuhan untuk saling melengkapi dan menghormati.',
    30: 'Ketaatan terhadap aturan membentuk pribadi berakhlak baik dan dihormati sesama.',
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
  }
);

// 8. SENI RUPA
export const CHAPTERS_SENI_RUPA: SubjectChapter[] = [
  {
    id: 'seni-bab-1',
    number: 1,
    title: 'Eksplorasi Garis & Bentuk (Geometris vs Organik)',
    summary:
      'Bab ini mengenalkan unsur dasar seni rupa berupa garis beserta jenis-jenisnya, serta membedakan bentuk geometris yang teratur dengan bentuk organik bebas dari alam.',
    keyPoints: [
      'Garis adalah goresan atau coretan yang memanjang.',
      'Jenis-jenis garis antara lain garis lurus, garis lengkung, garis putus-putus, dan garis zig-zag.',
      'Bentuk geometris adalah bentuk beraturan terukur seperti lingkaran, segitiga, persegi, dan oval (contoh: gambar matahari berbentuk lingkaran).',
      'Bentuk organik/bebas adalah bentuk alami yang tidak beraturan seperti bentuk daun, awan, batu, dan tubuh makhluk hidup.',
    ],
    tables: [
      {
        title: 'Tabel Unsur Garis & Bentuk dalam Seni Rupa',
        headers: ['Unsur', 'Kategori', 'Contoh'],
        rows: [
          ['Garis', 'Lurus, lengkung, putus-putus, zig-zag', 'Garis tepi, garis ombak, garis petir'],
          ['Bentuk Geometris', 'Teratur & terukur', 'Lingkaran, segitiga, persegi, oval'],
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
      'Bab ini mengajarkan pengertian warna, tiga warna primer, hasil pencampuran warna sekunder, serta penerapan prinsip pengulangan, selaras, dan kontras dalam mewarnai karya.',
    keyPoints: [
      'Warna adalah kesan yang ditimbulkan oleh cahaya pada mata.',
      'Tiga warna primer (warna dasar): Merah, Kuning, dan Biru.',
      'Warna sekunder (campuran dua warna primer): Merah + Kuning = Oranye | Biru + Kuning = Hijau | Merah + Biru = Ungu.',
      'Prinsip warna: pengulangan (mengulang warna agar selaras), selaras/menenangkan (misal biru dan hijau), serta kontras (warna saling berlawanan agar menonjol).',
    ],
    tables: [
      {
        title: 'Tabel Pencampuran Warna Primer Menjadi Warna Sekunder',
        headers: ['Warna Primer 1', 'Warna Primer 2', 'Warna Sekunder Hasil'],
        rows: [
          ['Merah', 'Kuning', 'Oranye'],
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
    title: 'Gambar Cerita & Langkah Berkarya',
    summary:
      'Bab ini membimbing siswa menyiapkan alat dan bahan menggambar cerita, memahami struktur dan unsur cerita, hingga tahapan menggambar dari sketsa tipis sampai pewarnaan rapi.',
    keyPoints: [
      'Alat & bahan menggambar cerita: kertas gambar, pensil, penghapus, serta alat pewarna seperti krayon atau pensil warna.',
      'Struktur cerita terdiri atas awal, tengah, dan akhir dengan unsur tokoh, latar, alur, dan amanat.',
      'Langkah menggambar cerita: siapkan alat -> buat sketsa tipis dengan pensil -> tebalkan garis -> warnai dengan rapi.',
    ],
    tables: [
      {
        title: 'Tabel Tahapan Membuat Gambar Cerita',
        headers: ['Tahap', 'Kegiatan'],
        rows: [
          ['1. Persiapan', 'Menyiapkan kertas gambar, pensil, penghapus, dan krayon'],
          ['2. Menentukan Adegan', 'Memilih bagian awal, tengah, atau akhir cerita beserta tokoh & latar'],
          ['3. Sketsa Tipis', 'Menggambar garis tipis dengan pensil agar mudah diperbaiki'],
          ['4. Pewarnaan', 'Menebalkan garis utama lalu mewarnai dengan rapi'],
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
      'Kesatuan (unity): semua bagian gambar menyatu selaras; Keseimbangan (balance): bobot visual kiri-kanan seimbang; Irama (rhythm): pengulangan teratur.',
      'Komposisi simetris: kiri dan kanan sama persis seperti cermin; Komposisi sentral: objek utama berada tepat di tengah.',
      'Kesan ruang: objek di depan digambar lebih besar dan jelas, sedangkan objek jauh digambar lebih kecil dan warnanya lebih samar.',
      'Tekstur nyata: terasa kasar/halus saat disentuh langsung (kulit kayu, pasir); Tekstur semu: terlihat kasar di mata, tetapi rata/polos saat diraba (gambar batu bata di kertas).',
    ],
    tables: [
      {
        title: 'Tabel Prinsip Komposisi & Jenis Tekstur',
        headers: ['Konsep', 'Pengertian & Contoh'],
        rows: [
          ['Kesatuan (Unity)', 'Semua elemen gambar saling menyatu dan berhubungan'],
          ['Keseimbangan & Simetris', 'Bobot kiri-kanan seimbang; simetris sama persis seperti cermin'],
          ['Irama (Rhythm) & Sentral', 'Pengulangan teratur / Objek utama tepat di tengah bidang'],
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
    1: 'Teks menyatakan Rina menyiapkan pensil, penghapus, krayon, dan kertas gambar.',
    2: 'Matahari digambar berbentuk lingkaran yang merupakan bangun beraturan (bentuk geometris).',
    3: 'Bentuk daun yang tidak beraturan mengikuti bentuk alam disebut bentuk organik / bebas.',
    4: 'Menggambar objek depan lebih besar dan objek belakang lebih kecil menciptakan ilusi kedalaman atau kesan ruang.',
    5: 'Garis adalah goresan atau coretan yang memanjang dari satu titik ke titik lain.',
    6: 'Jenis-jenis garis meliputi garis lurus, lengkung, putus-putus, dan zig-zag.',
    7: 'Lingkaran, segitiga, persegi, dan oval adalah contoh bentuk geometris yang teratur.',
    8: 'Warna adalah kesan visual yang ditimbulkan oleh pantulan cahaya pada mata.',
    9: 'Tiga warna primer (warna pokok) adalah merah, kuning, dan biru.',
    10: 'Warna sekunder dihasilkan dari pencampuran dua warna primer.',
    11: 'Merah + Kuning menghasilkan warna sekunder Oranye.',
    12: 'Biru + Kuning menghasilkan warna sekunder Hijau.',
    13: 'Merah + Biru menghasilkan warna sekunder Ungu.',
    14: 'Prinsip pengulangan warna mengulang warna tertentu pada beberapa bagian gambar agar harmonis.',
    15: 'Biru dan hijau adalah warna berdekatan (dingin) yang memberi kesan selaras dan menenangkan.',
    16: 'Warna kontras adalah warna yang saling berlawanan agar objek utama terlihat menonjol.',
    17: 'Sebuah cerita umumnya tersusun atas struktur awal, tengah, dan akhir.',
    18: 'Unsur pembangun cerita meliputi tokoh, latar, alur, dan amanat.',
    19: 'Setelah menyiapkan alat dan ide, langkah menggambar dimulai dengan membuat sketsa tipis memakai pensil.',
    20: 'Setelah sketsa ditebalkan garisnya, tahap selanjutnya adalah mewarnai gambar dengan rapi.',
    21: 'Kesatuan (unity) membuat seluruh bagian objek dalam gambar tampak menyatu dan saling mendukung.',
    22: 'Keseimbangan (balance) mengatur bobot visual sisi kiri dan kanan gambar terasa seimbang.',
    23: 'Irama (rhythm) terbentuk dari pengulangan bentuk, warna, atau garis secara teratur.',
    24: 'Komposisi simetris memiliki sisi kiri dan kanan yang sama persis seperti bayangan cermin.',
    25: 'Komposisi sentral memusatkan objek utama tepat di tengah bidang gambar.',
    26: 'Tekstur nyata benar-benar terasa kasar atau halus ketika diraba dengan tangan.',
    27: 'Kulit kayu atau pasir memiliki permukaan kasar yang bisa dirasakan langsung (tekstur nyata).',
    28: 'Tekstur semu terlihat bertekstur di mata, namun terasa rata/halus saat kertasnya diraba.',
    29: 'Gambar permukaan batu bata di atas kertas gambar polos merupakan contoh tekstur semu.',
    30: 'Objek yang berada jauh dari pengamat digambar berukuran lebih kecil dengan warna lebih samar untuk kesan ruang.',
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
