import { QuestionVisual, SubjectChapter } from '../types';

export interface QuestionEnrichment {
  chapterId: string;
  chapterTitle: string;
  explanation: string;
  visual?: QuestionVisual;
}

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

// 1. BAHASA INDONESIA (Buku Paket Kemendikbud "Kawan Seiring" Kelas 3 SD Semester 1 + CP/ATP Fase B + EYD V + Ruangguru/Zenius)
export const CHAPTERS_BAHASA_INDONESIA: SubjectChapter[] = [
  {
    id: 'bi-bab-1',
    number: 1,
    title: 'Ayo, Main! (Ide Pokok, Membaca Nyaring, Kata Sifat, Denah-Peta & EYD V)',
    summary: 'Menguasai gagasan paragraf, membaca nyaring & aturan main aman, kata sifat (sinonim-antonim), perbedaan denah-peta, dan ejaan EYD V.',
    keyPoints: [
      'Ide pokok ada pada kalimat utama; baca nyaring perhatikan lafal-intonasi-jeda; bermain di tempat aman dengan jujur.',
      'Sinonim = persamaan makna, antonim = lawan kata; denah area sempit vs peta wilayah luas berskala; kapital & tanda baca (. ? ! ,) sesuai EYD V.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 1: Gagasan, Kosakata, Denah & EYD V',
        headers: ['Materi', 'Pengertian, Ciri-Ciri & Perbedaan', 'Contoh Baku'],
        rows: [
          [
            'Ide Pokok & Kalimat Utama',
            'Pengertian:\n• Ide Pokok: gagasan inti pembahas seluruh paragraf.\n• Kalimat Utama: kalimat pembawa ide pokok.\n\nCiri-ciri Kalimat Utama:\n1. Bersifat umum dan merangkum isi bacaan.\n2. Berada di awal (deduktif) atau akhir paragraf.',
            'Ide pokok:\nRaka dan adik bermain lompat tali.',
          ],
          [
            'Membaca Nyaring & Bermain Aman',
            'Aturan Membaca Nyaring:\n1. Lafal jelas dan suara terdengar baik.\n2. Intonasi tepat dan jeda sesuai tanda baca.\n\nAturan Bermain Aman:\n1. Pilih halaman/taman, jauhi jalan raya.\n2. Sportif, jujur, dan ucapkan kata ajaib.',
            'Permainan:\n• Engklek (1 kaki)\n• Lompat tali\n• Pulau Kursi',
          ],
          [
            'Kata Sifat, Sinonim & Antonim',
            'Pengertian:\n• Kata Sifat: menerangkan keadaan atau watak tokoh.\n\nPerbedaan:\n1. Sinonim: persamaan makna kata (=).\n2. Antonim: lawan makna kata (><).',
            'Kata sifat: gembira, cepat\n• Sinonim: gembira = senang\n• Antonim: rajin >< malas',
          ],
          [
            'Denah dan Peta',
            'Pengertian:\n• Denah: gambar petunjuk letak ruang sederhana.\n• Peta: gambar wilayah bumi pada bidang datar.\n\nPerbedaan:\n1. Denah: area sempit (kelas), tanpa skala rinci.\n2. Peta: wilayah luas (kota/pulau), memakai skala & kompas.',
            '• Denah: denah ruang kelas 3\n• Peta: peta Pulau Jawa & Sidoarjo',
          ],
          [
            'Huruf Kapital & Tanda Baca (EYD V)',
            'Aturan Huruf Kapital:\n1. Awal kalimat dan huruf awal petikan langsung.\n2. Nama orang, nama kota/daerah, nama hari & bulan.\n\nFungsi Tanda Baca:\n• Titik (.): kalimat berita | Tanya (?): kalimat tanya.\n• Seru (!): perintah/seruan | Koma (,): rincian.',
            '• Dino pergi ke Surabaya hari Senin.\n• "Ambilkan buku cerita itu!"',
          ],
        ],
      },
    ],
    questionNumbers: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11],
  },
  {
    id: 'bi-bab-2',
    number: 2,
    title: 'Kawan Seiring (Puisi, Cerita Naratif, Kalimat Tunggal, Imbuhan & Bersambung)',
    summary: 'Memahami pembacaan puisi, unsur & alur cerita naratif, perbedaan kalimat tunggal-majemuk, kata berimbuhan, dan tegak bersambung.',
    keyPoints: [
      'Baca puisi memakai lafal, intonasi, jeda, irama, ekspresi; cerita naratif punya tokoh, latar, alur maju (awal-tengah-akhir), konflik, amanat.',
      'Kalimat tunggal = 1 klausa (S-P-O-K); awalan me-/ber- aktif vs di- pasif; tegak bersambung konsisten untuk kartu ucapan.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 2: Puisi, Naratif, Struktur Kalimat & Imbuhan',
        headers: ['Materi', 'Pengertian, Ciri-Ciri & Perbedaan', 'Contoh Baku'],
        rows: [
          [
            'Membaca & Memahami Puisi',
            'Pengertian:\n• Karya sastra berbait dengan bahasa indah dan irama.\n\nHal yang Diperhatikan saat Membaca:\n1. Lafal (ucapan jelas) & Intonasi (naik-turun nada).\n2. Jeda (henti sebentar), Irama, & Ekspresi wajah.',
            'Puisi "Lagu Istimewa"\n(Eugenia Rakhma)',
          ],
          [
            'Teks Naratif & Alur Cerita',
            'Ciri-ciri Struktur Alur Maju:\n1. Awal: pengenalan tokoh dan latar tempat-waktu.\n2. Tengah: munculnya konflik (masalah cerita).\n3. Akhir: penyelesaian masalah dan amanat.\n\nUnsur Cerita:\n• Tokoh, watak, latar, alur, konflik, amanat.',
            'Cerpen "Istana Kue"\n(kerja sama sahabat)',
          ],
          [
            'Kalimat Tunggal vs Majemuk',
            'Perbedaan:\n1. Kalimat Tunggal: 1 klausa (1 Subjek + 1 Predikat + O/K), tanpa kata hubung.\n2. Kalimat Majemuk: 2 klausa atau lebih yang digabung kata hubung.',
            '• Tunggal: Siti membaca buku di ruang tamu.\n• Majemuk: Ibu memasak dan kakak menyapu.',
          ],
          [
            'Imbuhan Awalan & Konjungsi',
            'Fungsi Awalan Baku:\n1. me- / ber-: melakukan tindakan aktif.\n2. di-: dikenai tindakan (pasif).\n3. ter-: tidak sengaja atau paling.\n\nKata Hubung:\n• dan (gabung), tetapi (lawan), karena (sebab), lalu (urutan).',
            '• menulis, bermain\n• dibaca, ditulis\n• terjatuh, terbaik',
          ],
          [
            'Tegak Bersambung & Kartu Ucapan',
            'Ciri Tulisan Tegak Bersambung:\n1. Huruf bersambung halus tanpa putus di kata.\n2. Tinggi-rendah huruf seragam dan spasi jelas.\n\nFungsi Kartu Ucapan:\n• Mengungkapkan terima kasih kepada teman.',
            'Kartu ucapan:\n"Terima kasih sudah menolongku."',
          ],
        ],
      },
    ],
    questionNumbers: [12, 14, 19, 20, 21, 22],
  },
  {
    id: 'bi-bab-3',
    number: 3,
    title: 'Pengobar Semangat (ADiKSiMBa, Wawancara, Fakta-Fiksi, Majas & Pasif)',
    summary: 'Menguasai kalimat pendukung, kata tanya ADiKSiMBa, wawancara, fakta vs fiksi, teks prosedur, tanda kutip, majas hiperbola, dan pasif.',
    keyPoints: [
      'ADiKSiMBa (Apa, Di mana, Kapan, Siapa, Mengapa=sebab, Bagaimana=cara); wawancara butuh pewawancara, narasumber, dan 4 kata ajaib.',
      'Fakta = nyata terbukti vs Fiksi = khayalan; tanda kutip apit ucapan langsung; kalimat aktif (me-) -> pasif (di-).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 3: ADiKSiMBa, Wawancara, Fakta-Fiksi & Pasif',
        headers: ['Materi', 'Pengertian, Ciri-Ciri & Perbedaan', 'Contoh Baku'],
        rows: [
          [
            'Kalimat Pendukung & ADiKSiMBa',
            'Kalimat Pendukung:\n• Kalimat penjelas yang memerinci ide pokok.\n\nFungsi 6 Kata Tanya ADiKSiMBa:\n1. Apa (benda/hal) | 2. Di mana (tempat) | 3. Kapan (waktu).\n4. Siapa (orang) | 5. Mengapa (sebab) | 6. Bagaimana (cara).',
            'Tanya sebab:\n"Mengapa tanaman harus disiram?"',
          ],
          [
            'Wawancara & 4 Kata Ajaib',
            'Perbedaan Peran:\n1. Pewawancara: orang yang mengajukan pertanyaan.\n2. Narasumber: orang yang memberi informasi.\n\nEtika Bicara Sopan:\n• Biasakan 4 kata ajaib: tolong, maaf, permisi, terima kasih.',
            '"Permisi Bu, bolehkah saya bertanya?"',
          ],
          [
            'Fakta vs Fiksi & Teks Prosedur',
            'Perbedaan Fakta dan Fiksi:\n1. Fakta: peristiwa nyata sesuai kenyataan.\n2. Fiksi: kisah khayalan/imajinasi pengarang.\n\nCiri Teks Prosedur:\n• Berisi urutan langkah kegiatan dari awal sampai akhir.',
            '• Fakta: Nelayan mendayung perahu.\n• Fiksi: Semut menjadi kapten.\n• Prosedur: Cara cuci tangan.',
          ],
          [
            'Tanda Kutip & Majas Hiperbola',
            'Aturan Tanda Kutip ("..."):\n• Mengapit ucapan langsung tokoh setelah koma.\n\nPengertian Majas Hiperbola:\n• Gaya bahasa yang melebih-lebihkan kenyataan.',
            '• Ayah berkata, "Ayo segera sarapan."\n• "Suaranya menggelegar membelah angkasa."',
          ],
          [
            'Kalimat Aktif vs Kalimat Pasif',
            'Perbedaan:\n1. Aktif: Subjek melakukan perbuatan (predikat me-).\n2. Pasif: Subjek dikenai tindakan (predikat di-).\n\nCara Mengubah:\n• Tukar Objek jadi Subjek dan ubah me- menjadi di-.',
            '• Aktif: Dina membaca buku cerita.\n• Pasif: Buku cerita dibaca oleh Dina.',
          ],
        ],
      },
    ],
    questionNumbers: [7, 13, 15, 16, 17, 18, 23, 24, 25, 29],
  },
  {
    id: 'bi-bab-4',
    number: 4,
    title: 'Senyum di Sekitarku (Bahri Nelayan Cilik, Kalimat Perintah & Poster)',
    summary: 'Memahami kosakata bahari, perbedaan kalimat perintah-ajakan-larangan, peta pikiran & kerangka tulisan, serta apresiasi poster.',
    keyPoints: [
      'Nakhoda = pemimpin/kapten kapal, dayung = alat pengayuh; kalimat perintah (-lah/!), ajakan (Ayo/Mari), larangan (Jangan).',
      'Peta pikiran (bagan bercabang) & kerangka tulisan menjaga karangan runtut; apresiasi poster pakai bahasa santun & objektif.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 4: Kosakata Bahari, Kalimat Perintah & Poster',
        headers: ['Materi', 'Pengertian, Ciri-Ciri & Perbedaan', 'Contoh Baku'],
        rows: [
          [
            'Kosakata Bahari (Nelayan Cilik)',
            'Arti Istilah Laut:\n1. Nakhoda: pemimpin atau kapten kapal di laut.\n2. Dayung: alat pengayuh perahu di atas air.',
            'Bacaan "Bahri Nelayan Cilik"\n(Kawan Seiring)',
          ],
          [
            'Kalimat Perintah, Ajakan & Larangan',
            'Perbedaan Jenis Kalimat:\n1. Perintah: menyuruh bertindak, akhiran -lah & (!).\n2. Ajakan: mengajak bersama (Ayo..., Mari...).\n3. Larangan: melarang perbuatan buruk (Jangan...).',
            '• Perintah: Rapikan bukumu!\n• Ajakan: Ayo jaga kebersihan!\n• Larangan: Jangan buang sampah!',
          ],
          [
            'Peta Pikiran & Kerangka Tulisan',
            'Perbedaan Fungsi:\n1. Peta Pikiran: bagan bercabang dengan ide inti di tengah.\n2. Kerangka Tulisan: urutan poin pembuka–isi–penutup agar karangan runtut dan terarah.',
            'Merancang paragraf sebelum menulis karangan',
          ],
          [
            'Poster & Apresiasi Santun',
            'Ciri-ciri Poster yang Baik:\n1. Kalimat singkat, jelas, dan bersifat mengajak.\n2. Gambar menarik, warna serasi, dan mudah dibaca.\n\nCara Mengapresiasi:\n• Beri pujian sopan sesuai pesan dan tampilan.',
            '"Poster ini menarik dan pesannya sangat jelas."',
          ],
        ],
      },
    ],
    questionNumbers: [26, 27, 28, 30],
  },
];

export const META_BAHASA_INDONESIA = mapChapter(
  CHAPTERS_BAHASA_INDONESIA,
  {
    1: 'Ide pokok adalah inti pembahasan paragraf, yaitu Raka dan adiknya yang bermain lompat tali di halaman rumah.',
    2: 'Kalimat utama paragraf tersebut terletak pada kalimat pertama yang memperkenalkan topik seluruh bacaan.',
    3: 'Pada kalimat kedua ("Raka mengayunkan tali dengan cepat, sedangkan adiknya melompat dengan gembira"), kata "gembira" adalah kata sifat.',
    4: 'Raka mengucapkan kata ajaib "tolong" ketika meminta bantuan adiknya merapikan tali ke teras.',
    5: 'Engklek adalah permainan tradisional melompat menggunakan satu kaki di atas kotak-kotak gambar di lantai.',
    6: 'Sinonim adalah persamaan makna kata. Sinonim dari kata sifat "gembira" adalah "senang", sedangkan antonimnya adalah "sedih".',
    7: 'Kalimat pendukung berfungsi menjelaskan, memerinci, atau memberi contoh tentang ide pokok paragraf.',
    8: 'Pada ilustrasi denah mendatar tersebut, Perpustakaan diapit di tengah sehingga letaknya di antara Ruang Guru dan Kelas 3.',
    9: 'Sesuai tabel Bab 1, denah menggambarkan letak ruangan atau area sempit secara sederhana, sedangkan peta menggambarkan wilayah geografis luas berskala.',
    10: 'Sesuai EYD V dan tabel di atas, huruf kapital wajib dipakai di awal kalimat, nama orang (Dino), nama kota (Surabaya), dan nama hari (Senin).',
    11: 'Kalimat perintah atau seruan tegas selalu diakhiri dengan tanda baca seru (!), sedangkan tanda tanya (?) mengakhiri kalimat tanya.',
    12: 'Pembacaan puisi seperti "Lagu Istimewa" memperhatikan pelafalan, intonasi, jeda, irama, dan ekspresi wajah.',
    13: 'Dalam kaidah kata tanya ADiKSiMBa, kata tanya "Mengapa" digunakan untuk menanyakan sebab atau alasan terjadinya suatu peristiwa.',
    14: 'Teks naratif (seperti cerpen "Istana Kue") disusun oleh tokoh, latar tempat dan waktu, serta alur cerita yang runtut.',
    15: 'Dalam cerita "Bahri Nelayan Cilik" dari buku Kawan Seiring, "nakhoda" berarti pemimpin atau kapten kapal di laut.',
    16: 'Nelayan mengayuh perahu di laut menggunakan dayung merupakan fakta sesuai kehidupan nyata, sedangkan semut menjadi kapten adalah fiksi.',
    17: 'Semut memakai topi daun dan berbicara menjadi kapten kapal adalah peristiwa khayalan, sehingga termasuk cerita fiksi.',
    18: 'Teks yang berisi urutan langkah melakukan kegiatan dari awal hingga selesai ("cara mencuci tangan") disebut teks prosedur.',
    19: 'Kalimat tunggal hanya memiliki satu klausa (S-P-O-K) tanpa kata hubung, yaitu "Siti membaca buku cerita di ruang tamu."',
    20: 'Menulis huruf tegak bersambung memerlukan bentuk huruf bersambung rapi, ukuran konsisten, dan jarak antarkata teratur.',
    21: 'Alur maju dalam cerita bergerak berurutan mulai dari tahap awal (pengenalan), tengah (konflik), hingga akhir (penyelesaian).',
    22: 'Konflik adalah masalah atau pertentangan yang dialami tokoh sebagai penggerak cerita.',
    23: 'Sesuai EYD V, kalimat langsung memisahkan pengiring dengan koma lalu mengapit ucapan dengan tanda kutip: Ayah berkata, "Ayo segera sarapan."',
    24: 'Majas hiperbola memakai ungkapan yang melebih-lebihkan kenyataan, misalnya "suaranya menggelegar membelah angkasa".',
    25: 'Dalam kegiatan wawancara singkat, orang yang diminta keterangan atau memberi informasi disebut narasumber.',
    26: 'Membuat kerangka tulisan membantu penulis menjaga agar karangan tetap runtut, terstruktur, dan tidak menyimpang dari topik.',
    27: 'Saat mengamati poster, pembaca memperhatikan keterpaduan pesan ajakan, gambar pendukung, warna, dan informasi singkatnya.',
    28: 'Tanggapan apresiasi yang santun berisi pujian objektif terhadap kejelasan pesan dan keindahan warna poster.',
    29: 'Pada kalimat "Buku cerita dibaca oleh Dina", subjek dikenai tindakan dengan predikat di- sehingga merupakan kalimat pasif.',
    30: 'Bagan bercabang yang memetakan gagasan utama di tengah untuk merencanakan karangan disebut peta pikiran.',
  },
  {
    8: {
      type: 'floorplan',
      title: 'Ilustrasi Denah Ruangan Sekolah',
      compassNote: 'Kiri ke Kanan: Ruang Guru -> Perpustakaan -> Kelas 3',
      rooms: [
        { label: 'Ruang Guru' },
        { label: 'Perpustakaan (?)', highlight: true },
        { label: 'Kelas 3' },
      ],
    },
    10: {
      type: 'table',
      title: 'Tabel Kaidah Huruf Kapital & Ejaan EYD V',
      headers: ['Komponen Kalimat', 'Aturan Huruf Kapital', 'Contoh Benar'],
      rows: [
        ['Nama Orang & Awal Kalimat', 'Wajib huruf kapital', 'Dino pergi ...'],
        ['Nama Kota / Wilayah', 'Wajib huruf kapital', '... ke Surabaya ...'],
        ['Nama Hari & Bulan', 'Wajib huruf kapital', '... hari Senin.'],
      ],
    },
    19: {
      type: 'table',
      title: 'Tabel Perbandingan Kalimat Tunggal vs Kalimat Majemuk',
      headers: ['Jenis Kalimat', 'Struktur Klausa', 'Contoh Kalimat'],
      rows: [
        ['Kalimat Tunggal (?)', '1 Klausa (S-P-O-K), tanpa konjungsi gabung', '... (?)'],
        ['Kalimat Majemuk', '2 Klausa memakai kata hubung (dan/karena)', 'Ibu memasak sayur dan kakak menyapu teras.'],
      ],
      highlightCell: { row: 0, col: 2 },
    },
    29: {
      type: 'table',
      title: 'Tabel Perubahan Kalimat Aktif Menjadi Kalimat Pasif',
      headers: ['Jenis Kalimat', 'Subjek (S)', 'Predikat (P)', 'Pelengkap / Pelaku'],
      rows: [
        ['Aktif', 'Dina', 'membaca (me-)', 'buku cerita'],
        ['Pasif (?)', 'Buku cerita', 'dibaca (di-)', 'oleh Dina'],
      ],
      highlightCell: { row: 1, col: 2 },
    },
  }
);

// 2. BAHASA INGGRIS (Buku Paket Kemendikbud "My Next Words Grade 3" Units 1-6 + CP/ATP Fase B Sem 1)
export const CHAPTERS_BAHASA_INGGRIS: SubjectChapter[] = [
  {
    id: 'eng-unit-1',
    number: 1,
    title: 'Greetings, Introductions & Partings (Sapaan & Perkenalan)',
    summary: 'Menguasai sapaan sesuai waktu, menanyakan kabar, memperkenalkan nama-usia-alamat, dan salam perpisahan santun.',
    keyPoints: [
      'Good morning (pagi), Good afternoon (siang/sore), Good evening (sapa malam), Good night (pamit tidur).',
      '"How are you?" -> "I\'m fine, thank you."; "Nice to meet you." -> "Nice to meet you, too."; "See you tomorrow."',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 1: Greetings, Introductions & Partings',
        headers: ['Expression', 'Meaning & Usage Rules', 'Response / Example'],
        rows: [
          [
            'Time Greetings',
            'Penggunaan Sapaan Waktu:\n1. Good morning: pagi hari (05.00–11.59).\n2. Good afternoon: siang/sore (12.00–17.59).\n3. Good evening: sapa saat bertemu malam hari.\n4. Good night: pamit berpisah atau hendak tidur.',
            '• Good morning, Teacher!\n• Good night, Mom.',
          ],
          [
            'Condition & Partings',
            'Menanyakan Kabar:\n• How are you?: menanyakan kabar dengan sopan.\n\nSalam Berpisah:\n• See you tomorrow: sampai jumpa besok.',
            '• "I\'m fine, thank you."\n• "Goodbye! See you tomorrow."',
          ],
          [
            'Self-Introduction',
            'Informasi Perkenalan Diri:\n1. Name: My name is ... / I am ...\n2. Age: I am nine years old.\n3. Address: I live in Sidoarjo.\n4. Polite closing: Nice to meet you.',
            '• Hello! My name is Nisa.\n• "Nice to meet you, too."',
          ],
        ],
      },
    ],
    questionNumbers: [5, 6, 7, 8, 25, 29],
  },
  {
    id: 'eng-unit-2',
    number: 2,
    title: 'Food, Drinks, Like/Don\'t Like, Do/Does & Mealtimes (My Next Words 1–3)',
    summary: 'Menguasai kosakata makanan-minuman, kalimat positif-negatif like/likes, kalimat tanya Do/Does, serta 3 waktu makan.',
    keyPoints: [
      'I/You/They/We + like / don\'t like | He/She/Nama + likes / doesn\'t like; tanya Do/Does dijawab "Yes, she does."',
      'Mealtimes: breakfast (pagi), lunch (siang), dinner (malam).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 2: My Next Words Units 1–3',
        headers: ['Topic', 'Vocabulary & Grammar Rules', 'Example'],
        rows: [
          [
            'Food & Drinks',
            'Food (Makanan):\n• Mi Aceh, fried rice, fried chicken, satay, meatballs.\n\nDrinks (Minuman):\n• milk, warm tea, water, coffee, juice.',
            'Made likes Mi Aceh very much.',
          ],
          [
            'Like / Likes & Don\'t / Doesn\'t',
            'Aturan Kalimat Positif (+):\n1. I / You / They / We + like\n2. He / She / Nama tunggal + likes (tambah -s)\n\nAturan Kalimat Negatif (-):\n1. I / You / They / We + don\'t like\n2. He / She / Nama tunggal + doesn\'t like',
            '• Aisyah likes fried rice.\n• He doesn\'t like spicy food.',
          ],
          [
            'Do / Does Questions',
            'Perbedaan Kata Tanya:\n1. Do + you/they..? -> Yes, I do. / No, I don\'t.\n2. Does + he/she/nama..? -> Yes, he/she does. / No, she doesn\'t.',
            'Does Aisyah like meatballs?\n-> Yes, she does.',
          ],
          [
            'Mealtimes (Waktu Makan)',
            '3 Waktu Makan Utama:\n1. Breakfast: sarapan pagi (morning).\n2. Lunch: makan siang (afternoon).\n3. Dinner: makan malam (evening).',
            'Aisyah has fried chicken and milk for breakfast.',
          ],
        ],
      },
    ],
    questionNumbers: [15, 16, 24, 26],
  },
  {
    id: 'eng-unit-3',
    number: 3,
    title: 'Hobbies, Days, Family Members & Pronouns (My Next Words Unit 4)',
    summary: 'Menguasai kosakata hobi, urutan 7 hari, silsilah anggota keluarga inti dan besar, serta kata ganti he/she/they.',
    keyPoints: [
      'Hobbies: swimming, riding a bike, playing football, reading, cooking; Days: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.',
      'Grandmother (nenek), uncle (paman), aunt (bibi), cousin (sepupu); She (1 pr), He (1 lk), They (jamak).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 3: Hobbies, Days & Family',
        headers: ['Topic', 'Meaning & Grammar Rules', 'Example / Sentence'],
        rows: [
          [
            'Hobbies (Kegemaran)',
            'Kosakata Aktivitas Hobi:\n• swimming (berenang), riding a bicycle (bersepeda).\n• playing football (sepak bola), reading, cooking.',
            'I ride a bicycle after school.',
          ],
          [
            '7 Days of the Week',
            'Urutan Hari:\n1. Sunday (Minggu) | 2. Monday (Senin) | 3. Tuesday (Selasa).\n4. Wednesday (Rabu) | 5. Thursday (Kamis).\n6. Friday (Jumat) | 7. Saturday (Sabtu).',
            'After Sunday is Monday.',
          ],
          [
            'Nuclear & Extended Family',
            'Arti Anggota Keluarga:\n• Parents: father (ayah) & mother (ibu).\n• Grandparents: grandfather (kakek) & grandmother (nenek).\n• Uncle (paman), Aunt (bibi), Cousin (sepupu).',
            '• Mother\'s brother is uncle.\n• Father\'s mother is grandmother.',
          ],
          [
            'Subject Pronouns',
            'Perbedaan Kata Ganti:\n1. He: 1 orang laki-laki (father, uncle).\n2. She: 1 orang perempuan (mother, aunt).\n3. They: lebih dari satu orang (grandparents).',
            '• She is my aunt.\n• They are my grandparents.',
          ],
        ],
      },
    ],
    questionNumbers: [9, 10, 11, 12, 13, 14, 17, 27, 28],
  },
  {
    id: 'eng-unit-4',
    number: 4,
    title: 'House Rooms, School Places, Prepositions & Verb-ing (Units 4–6)',
    summary: 'Mengenal ruangan rumah dan sekolah, kata depan letak benda (on/in/under), angka 1–100, serta kalimat sedang berlangsung (V-ing).',
    keyPoints: [
      'Rumah: living room, bedroom, dining room, kitchen, garage, garden; Sekolah: classroom, canteen, library, prayer room, restroom.',
      'Preposition: on (atas), in (dalam), under (bawah); Present Continuous: S + am/is/are + Verb-ing.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 4: House, School, Prepositions & V-ing',
        headers: ['Topic', 'Vocabulary & Rules', 'Example'],
        rows: [
          [
            'Rooms in My House',
            'Nama & Fungsi Ruangan:\n• Living room: ruang tamu/keluarga (nonton TV).\n• Bedroom: kamar tidur | Dining room: ruang makan.\n• Kitchen: dapur (memasak) | Garage: parkir mobil.',
            '• Mother cooks in the kitchen.\n• We park the car in the garage.',
          ],
          [
            'School Places & Numbers (Unit 5–6)',
            'Ruangan Sekolah:\n• Classroom (kelas), Canteen (kantin), Library (perpus).\n• Prayer room (musala), Restroom (toilet), Schoolyard.\n\nNumbers 1–100:\n• twenty (20), fifty (50), seventy-two (72), one hundred (100).',
            'Is it the canteen?\n-> Yes, it is.',
          ],
          [
            'Prepositions of Place',
            'Arti Kata Depan Letak:\n1. on: di atas menempel permukaan.\n2. in: di dalam | 3. under: di bawah.\n4. beside: di samping | 5. behind: di belakang.',
            'Where is my pencil?\n-> It is on the table.',
          ],
          [
            'Present Continuous (V-ing)',
            'Rumus Kegiatan Sedang Berlangsung:\n• Subject + am / is / are + Verb-ing.\n\nKosakata Kegiatan Rumah:\n• reading (membaca), eating (makan), sweeping the floor (menyapu), watering plants (menyiram).',
            '• I am reading a book.\n• What are you eating? I am eating bread.',
          ],
        ],
      },
    ],
    questionNumbers: [1, 2, 3, 4, 18, 19, 20, 21, 22, 23, 30],
  },
];

export const META_BAHASA_INGGRIS = mapChapter(
  CHAPTERS_BAHASA_INGGRIS,
  {
    1: 'Pada teks bacaan 1 tertulis "I am nine years old", sehingga usia Nisa adalah sembilan tahun (Nine years old).',
    2: 'Pada teks bacaan 1 tertulis "I live in Sidoarjo", jadi Nisa tinggal di Sidoarjo.',
    3: 'Teks bacaan menyatakan "My mother is cooking soup", sehingga ibu Nisa sedang memasak sup di dapur.',
    4: 'Kalimat terakhir bacaan 1 menyebutkan "...my father is watching TV in the living room", jadi ayah berada di ruang tamu.',
    5: '"Good morning" (selamat pagi) diucapkan saat pagi hari ("morning").',
    6: 'Pertanyaan "How are you?" dijawab dengan sopan menggunakan "I\'m fine, thank you."',
    7: 'Untuk memperkenalkan nama diri dalam Bahasa Inggris, ucapkan "My name is ...".',
    8: '"Good night" diucapkan saat berpisah atau sebelum tidur pada malam hari.',
    9: 'Frasa Bahasa Inggris untuk "bermain sepak bola" adalah "play football".',
    10: '"I ride a bicycle after school." artinya "Saya bersepeda setelah pulang sekolah."',
    11: 'Ibu dari ayah ("father\'s mother") adalah nenek, dalam Bahasa Inggris disebut "grandmother".',
    12: 'Saudara laki-laki dari ibu ("mother\'s brother") adalah paman, disebut "uncle".',
    13: 'Kata ganti "she" merujuk pada satu orang perempuan; di antara pilihan hanya "aunt" (bibi) yang perempuan.',
    14: 'Kata ganti "they" merujuk pada lebih dari satu orang (jamak), yaitu "grandparents" (kakek dan nenek).',
    15: 'Sesuai Bacaan 2 (My Next Words Units 1–3), makanan kesukaan Made yang berasal dari Aceh adalah Mi Aceh.',
    16: 'Pada Bacaan 2 tertulis "Aisyah has fried chicken and milk for breakfast", artinya makan pagi sebelum sekolah disebut breakfast.',
    17: 'Pada Bacaan 2 tertulis "On Sunday morning, they like swimming and riding a bike", jadi hobi akhir pekan mereka adalah berenang dan bersepeda.',
    18: 'Mobil disimpan atau diparkir di dalam garasi ("garage").',
    19: 'Keluarga makan bersama di ruang makan ("dining room"); lihat tabel ruangan rumah dan fungsinya.',
    20: '"Sweeping the floor" dalam Bahasa Indonesia berarti menyapu lantai.',
    21: '"Watering the plants" berarti menyiram tanaman.',
    22: 'Pada kalimat tertulis "...in the kitchen", sehingga saudara laki-laki berada di dapur ("In the kitchen").',
    23: 'Setelah "I am" pada Present Continuous digunakan kata kerja berakhiran -ing yang cocok dengan "a book", yaitu "reading".',
    24: 'Pertanyaan "Does Aisyah like meatballs?" memakai subjek tunggal orang ketiga "she/Aisyah", sehingga jawaban "Yes" yang benar adalah "Yes, she does."',
    25: '"See you tomorrow" berarti "Sampai jumpa besok".',
    26: 'Sesuai tabel tata bahasa My Next Words Unit 2, subjek tunggal orang ketiga ("Aisyah") membutuhkan akhiran -s menjadi "likes".',
    27: 'Kata "cousin" dalam Bahasa Indonesia berarti "sepupu".',
    28: 'Sesuai urutan hari pada diagram alur, hari setelah Minggu ("Sunday") adalah Senin ("Monday").',
    29: 'Ungkapan "Nice to meet you." dibalas dengan "Nice to meet you, too."',
    30: '"Living room" adalah nama ruangan di dalam rumah, sedangkan pilihan lain merupakan aktivitas, sapaan, dan makanan.',
  },
  {
    16: {
      type: 'table',
      title: 'Table of Mealtimes & Favorite Foods (My Next Words Unit 3)',
      headers: ['Mealtime', 'Time of Day', 'Example Menu & Drink'],
      rows: [
        ['Breakfast (?)', 'Morning (06.30)', 'Fried chicken & milk'],
        ['Lunch', 'Afternoon (12.30)', 'Mi Aceh & water'],
        ['Dinner', 'Evening (19.00)', 'Satay & warm tea'],
      ],
      highlightCell: { row: 0, col: 0 },
    },
    18: {
      type: 'floorplan',
      title: 'Parts of the House (Ruangan di Dalam Rumah)',
      rooms: [
        { label: 'Living Room' },
        { label: 'Bedroom (Sleep)' },
        { label: 'Dining Room' },
        { label: 'Garage (Car)', highlight: true },
      ],
    },
    26: {
      type: 'table',
      title: 'Grammar Table: Like/Likes & Do/Does (My Next Words Unit 1–2)',
      headers: ['Subject', 'Positive Form', 'Question & Short Answer'],
      rows: [
        ['I / You / They', 'like fried rice', 'Do you like satay? -> Yes, I do.'],
        ['He / She / Aisyah (?)', '... (?)', 'Does she like meatballs? -> Yes, she does.'],
      ],
      highlightCell: { row: 1, col: 1 },
    },
    28: {
      type: 'flow',
      title: 'Sequence of Days in a Week (Urutan Hari)',
      steps: [
        { label: 'Friday' },
        { label: 'Saturday' },
        { label: 'Sunday' },
        { label: '?', isUnknown: true },
      ],
    },
  }
);

// 3. BASA JAWA (Tantri Basa Klas 3 Jatim Wulangan 1-4 + CP Mulok Bahasa Daerah Jatim)
export const CHAPTERS_BASA_JAWA: SubjectChapter[] = [
  {
    id: 'jawa-bab-1',
    number: 1,
    title: 'Welas Asih & Jinise Dongeng (Tantri Basa Wulangan 1)',
    summary: 'Nyinaoni sikap welas asih marang kewan-tanduran, pangerten & titikan dongeng, 4 jinise dongeng, unsur crita, lan intonasi.',
    keyPoints: [
      'Dongeng = crita lisan fiktif: Fabel (kewan), Legenda (asal papan), Mite (gaib), Sage (sejarah rekaan).',
      'Unsur crita: paraga, watak, latar (papan, wektu, swasana), alur, pitutur luhur; maca nganggo intonasi trep.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Wulangan 1: Welas Asih & Dongeng',
        headers: ['Materi', 'Tegese, Titikan & Bedane', 'Tuladha'],
        rows: [
          [
            'Welas Asih Kewan & Tanduran',
            'Tegese:\n• Sikap tresna lan tanggung jawab ngopeni makhluk urip.\n\nCarane:\n1. Menehi pakan lan ngombe kanthi teratur.\n2. Ngresiki kandhang lan nyirami tanduran.',
            'Ngingu kucing anggora\n(Tantri Basa Wulangan 1)',
          ],
          [
            'Pangerten & Titikan Dongeng',
            'Tegese:\n• Crita rakyat kang diwarisake turun-temurun.\n\nTitikan (Ciri-ciri):\n1. Disampekake kanthi lisan (lesan).\n2. Asipat fiktif (rekaan/khayalan, ora nyata).',
            'Maca dongeng nganggo intonasi (munggah-mudhune swara)',
          ],
          [
            '4 Jinise Dongeng',
            'Bedane Jenis Dongeng:\n1. Fabel: paragane kewan bisa guneman kaya manungsa.\n2. Legenda: nyritakake asal-usul sawijining papan.\n3. Mite: nyritakake alam gaib utawa dewa-dewi.\n4. Sage: crita sejarah dicampur rekaan rakyat.',
            '• Fabel: Kancil lan Baya\n• Legenda: Rawa Pening\n• Mite: Dewi Sri | Sage: Jaka Tingkir',
          ],
          [
            'Unsur Intrinsik Crita',
            'Perangan Baku Crita:\n1. Paraga & Watak: tokoh lan sipate ing crita.\n2. Latar (Setting): papan, wektu, lan swasana.\n3. Pitutur Luhur: amanat/piwulang becik crita.',
            '• Latar: pinggir kali esuk\n• Pitutur: aja seneng ngapusi',
          ],
        ],
      },
    ],
    questionNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
  {
    id: 'jawa-bab-2',
    number: 2,
    title: 'Jinise Tembung, Ukara J–W–L–K, Swara & Pengalaman (Wulangan 2)',
    summary: 'Nyinaoni 5 jinise tembung, pola ukara J–W–L–K, swara jejeg-miring, kosok balen-podo tegese, lan crita pengalaman.',
    keyPoints: [
      '5 Tembung: Aran (benda), Kriya (pakaryan), Kahanan (sipat), Wilangan (cacah), Sesulih (kata ganti).',
      'Pola J–W–L–K (Lesan tanpa tembung ancer-ancer); Swara Jejeg (sapa, siti, buku) vs Swara Miring (bapak, pitik, sarung).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Wulangan 2: Tembung, Ukara & Swara',
        headers: ['Materi', 'Tegese, Ciri & Bedane', 'Tuladha'],
        rows: [
          [
            '5 Jinise Tembung Baku',
            'Jinise Tembung:\n1. Aran (Kata Benda): jeneng barang/papan/wong.\n2. Kriya (Kata Kerja): pakaryan utawa tumindak.\n3. Kahanan (Kata Sifat): watak utawa kahanan.\n4. Wilangan (Bilangan): jumlah utawa cacah.\n5. Sesulih (Kata Ganti): gantine jeneng wong.',
            '• Aran: buku, Ibu, latar\n• Kriya: mlaku, mangan, nyapu\n• Kahanan: gedhe, apik, sregep\n• Wilangan: siji | Sesulih: aku, kowe',
          ],
          [
            'Pola Ukara J–W–L–K',
            'Perangan Ukara:\n1. Jejer (J): pelaku pakaryan.\n2. Wasesa (W): pakaryan kang ditindakake.\n3. Lesan (L): objek langsung (tanpa tembung "ing").\n4. Katrangan (K): nerangake papan, wektu, utawa cara.',
            'Ibu (J) masak (W) sayur (L) ing pawon (K).\nAdhik (J) nyapu (W) latar (L).',
          ],
          [
            'Swara Jejeg vs Swara Miring',
            'Bedane Pangucapane:\n1. Swara Jejeg: swara vokal diucapake sampurna.\n2. Swara Miring: swara vokal owah saka asline.',
            '• Jejeg: sapa (a), siti (i), buku (u)\n• Miring: bapak (a), pitik (i), sarung (u)',
          ],
          [
            'Podo Tegese, Kosok Balen & Pengalaman',
            'Bedane Tembung:\n• Podo Tegese (Sinonim): artine padha.\n• Kosok Balen (Antonim): artine lelawanan.\n\nPengalaman Nyenengake:\n• Crita wisata kanthi runtut (sapa, kapan, papan).',
            '• Podo tegese: seneng = bungah\n• Kosok balen: gedhe >< cilik',
          ],
        ],
      },
    ],
    questionNumbers: [11, 12, 13, 14, 15, 16, 17, 18, 29],
  },
  {
    id: 'jawa-bab-3',
    number: 3,
    title: 'Mangsa, Teks Eksposisi, Prosedur & Geguritan (Wulangan 3–4)',
    summary: 'Mbedakake mangsa ketiga-rendheng, teks eksposisi-teks prosedur, lan ngenal geguritan sarta 4W tata cara macane.',
    keyPoints: [
      'Mangsa ketiga (panas garing) vs mangsa rendheng (udan deres adhem); Teks eksposisi (Pambuka-Isi-Panutup) vs Prosedur (urutan).',
      'Geguritan = puisi Jawa bebas (tanpa guru gatra/wilangan/lagu); maca nganggo 4W (wirama, wirasa, wicara, wiraga).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Wulangan 3: Mangsa, Jenis Teks & Geguritan',
        headers: ['Materi', 'Tegese, Ciri & Bedane', 'Tuladha'],
        rows: [
          [
            'Mangsa Ketiga vs Rendheng',
            'Bedane Mangsa ing Indonesia:\n1. Mangsa Ketiga (Kemarau): panas, lemah garing, arang udan.\n2. Mangsa Rendheng (Penghujan): kerep udan deres, hawa adhem.',
            'Nganggo payung utawa mantol ing mangsa rendheng',
          ],
          [
            'Teks Eksposisi vs Prosedur',
            'Bedane Struktur & Isi:\n1. Teks Eksposisi: menehi fakta/informasi (Pambuka – Isi – Panutup).\n2. Teks Prosedur: urutan langkah tumindak (pisanan, banjur, pungkasan).',
            '• Eksposisi: Teks ngirit energi\n• Prosedur: Cara gawe dolanan',
          ],
          [
            'Geguritan & Teknik Maca 4W',
            'Titikan Geguritan:\n• Puisi Jawa modern kang bebas, ora kaiket guru gatra, guru wilangan, lan guru lagu.\n\n4W Tata Cara Maca:\n1. Wirama (irama) | 2. Wirasa (penghayatan).\n3. Wicara (lafal cetha) | 4. Wiraga (ekspresi/gerak).',
            'Geguritan tema endahing alam lan kahanan donya',
          ],
        ],
      },
    ],
    questionNumbers: [21, 22, 23, 24, 25, 26, 27],
  },
  {
    id: 'jawa-bab-4',
    number: 4,
    title: 'Gemi Energi & 4 Ragam Unggah-Ungguh Basa Jawa',
    summary: 'Nindakake gemi (irit) listrik, banyu, lan BBM sarta nggunakake 4 ragam unggah-ungguh basa Jawa kanthi sopan.',
    keyPoints: [
      'Gemi listrik (mateni lampu/TV), gemi banyu (nutup kran), gemi BBM (mlaku/sepedhaan jarak cedhak).',
      '4 Ragam: Ngoko Lugu, Ngoko Alus, Krama Lugu, Krama Alus (mangan->dhahar, turu->sare, lunga->tindak, omah->dalem).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Wulangan 4: Gemi Energi & Unggah-Ungguh',
        headers: ['Materi', 'Aturan & Ragam Baku', 'Tuladha'],
        rows: [
          [
            'Gemi Listrik, Banyu & BBM',
            'Tumindak Gemi (Irit) Energi:\n1. Listrik: mateni lampu lan TV yen ora dienggo.\n2. Banyu: nutup kran banyu sawise rampung.\n3. BBM: milih transportasi tanpa bahan bakar kanggo jarak cedhak.',
            '• Mateni lampu kelas ing awan padhang\n• Mlaku utawa numpak sepedha menyang sekolah',
          ],
          [
            '4 Ragam Unggah-Ungguh',
            'Jinise Basa:\n1. Ngoko Lugu: kanggo kanca raket/sapadha.\n2. Ngoko Alus: ngoko kecampur krama inggil.\n3. Krama Lugu: alus kanggo wong lagi kenal.\n4. Krama Alus: paling sopan marang wong tuwa & guru.',
            'Maturo marang Bapak/Ibu lan Guru nganggo Krama Alus',
          ],
          [
            'Kamus Krama Alus Baku',
            'Owah-owahan Ngoko -> Krama Alus:\n1. mangan -> dhahar\n2. turu -> sare\n3. lunga -> tindak\n4. omah -> dalem | maca -> maos',
            '"Bapak tindak menyang kantor."\n"Simbah nembe sare."',
          ],
        ],
      },
    ],
    questionNumbers: [19, 20, 28, 30],
  },
];

export const META_BASA_JAWA = mapChapter(
  CHAPTERS_BASA_JAWA,
  {
    1: 'Crita Kancil lan Baya paragane kewan kang bisa guneman kaya manungsa, mula kalebu jinise dongeng fabel.',
    2: 'Ing wacan 1 kasebut, Kancil dadi tokoh utama (paraga utama) kang mimpin lakune crita.',
    3: 'Ukara katelu nyethakake "Baya sing gampang diapusi gelem jejer", mula watake Baya gampang diapusi.',
    4: 'Pitutur luhur saka crita Kancil lan Baya yaiku kita aja seneng ngapusi wong liya.',
    5: 'Dongeng minangka crita rakyat kang diwarisake kanthi lisan saka generasi siji menyang generasi sabanjure.',
    6: 'Titikan utama dongeng yaiku critane fiktif (rekaan/imajinasi) lan ora nyata kedadeyane.',
    7: 'Legenda yaiku dongeng kang nyritakake asal-usul sawijining papan panggonan (tuladha: Rawa Pening).',
    8: 'Sage yaiku dongeng adhedhasar crita sejarah kang dicampuri unsur rekaan utawa kapercayan rakyat.',
    9: 'Latar (setting) ing crita nuduhake wektu, papan panggonan, lan swasana kedadeyan.',
    10: 'Intonasi yaiku munggah-mudhuning lagu swara nalika nyritakake dongeng miturut swasana crita.',
    11: 'Tembung aran yaiku tembung kang nyebutake jeneng barang, papan, kewan, utawa wong (kata benda).',
    12: '"Mlaku", "mangan", lan "nulis" nuduhake pakaryan utawa tumindak, mula diarani tembung kriya.',
    13: '"Gedhe", "apik", lan "sregep" nuduhake kahanan utawa sipat barang/wong, mula diarani tembung kahanan.',
    14: 'Tembung wilangan nuduhake jumlah utawa cacah (tuladha: siji, loro, sepuluh).',
    15: '"Aku", "kowe", lan "dheweke" minangka kata ganti wong kang diarani tembung sesulih.',
    16: 'Ing tabel ukara "Ibu masak sayur ing pawon", "Ibu" minangka pelaku pakaryan, mula dadi Jejer (subjek).',
    17: 'Ing tabel ukara "Bapak maca buku", tembung "maca" minangka pakaryan, mula dadi Wasesa (predikat).',
    18: 'Perangan ukara kang nerangake wektu, papan panggonan, utawa cara diarani Katrangan.',
    19: 'Miturut tabel unggah-ungguh lan gemi energi, basa Krama saka "mangan" lan "turu" yaiku "dhahar" lan "sare", dene tumindak gemi listrik yaiku mateni lampu yen ora digunakake.',
    20: 'Kanggo jarak cedhak, mlaku utawa numpak sepedha luwih gemi energi (tanpa BBM) lan nyehatake awak.',
    21: 'Miturut wacan 2 saka Tantri Basa Klas 3, wujude welas asih Rini marang kucing anggora yaiku menehi pakan teratur lan ngresiki kandhange.',
    22: 'Ing Tantri Basa Klas 3 Wulangan 3, mangsa nalika kerep udan deres lan hawa adhem diarani mangsa rendheng.',
    23: 'Teks wacan ing ndhuwur njlentrehake informasi/fakta kanthi struktur pambuka – isi – panutup, kang diarani teks eksposisi.',
    24: 'Teks kang isine urutan langkah nindakake sawijining kegiatan saka wiwitan nganti rampung diarani teks prosedur.',
    25: 'Teks prosedur migunakake tembung panuduh urutan kayata "pisanan", "banjur", lan "pungkasan".',
    26: 'Geguritan yaiku puisi Jawa modern kang endah lan ora kaiket guru gatra, guru wilangan, lan guru lagu.',
    27: 'Bedane teks prosedur lan teks eksposisi yaiku teks prosedur isine urutan cara nindakake kegiatan.',
    28: 'Nutup kran banyu nalika ora digunakake kalebu tumindak gemi (ngirit) banyu.',
    29: 'Ing tabel ukara "Adhik nyapu latar", "latar" minangka objek kang dikenani pakaryan (tanpa tembung "ing"), mula dadi Lesan.',
    30: 'Marang wong tuwa kudu nganggo basa Krama Alus: tembung ngoko "lunga" basa Krama Aluse yaiku "tindak" ("Bapak tindak menyang kantor").',
  },
  {
    16: {
      type: 'table',
      title: 'Tabel Pola Ukara: "Ibu masak sayur ing pawon"',
      headers: ['Jejer (?)', 'Wasesa', 'Lesan', 'Katrangan'],
      rows: [['Ibu', 'masak', 'sayur', 'ing pawon']],
      highlightCell: { row: 0, col: 0 },
    },
    17: {
      type: 'table',
      title: 'Tabel Pola Ukara: "Bapak maca buku"',
      headers: ['Jejer', 'Wasesa (?)', 'Lesan'],
      rows: [['Bapak', 'maca', 'buku']],
      highlightCell: { row: 0, col: 1 },
    },
    19: {
      type: 'table',
      title: 'Tabel Gemi Energi & Unggah-Ungguh Basa Jawa',
      headers: ['Kategori', 'Conto Salah / Ngoko', 'Conto Bener / Krama Alus & Gemi'],
      rows: [
        ['Unggah-ungguh', 'Mangan, turu, lunga', 'Dhahar, sare, tindak'],
        ['Gemi Listrik (?)', 'Njarake lampu murup ing awan', '... (?)'],
      ],
      highlightCell: { row: 1, col: 2 },
    },
    29: {
      type: 'table',
      title: 'Tabel Pola Ukara: "Adhik nyapu latar"',
      headers: ['Jejer', 'Wasesa', 'Lesan (?)'],
      rows: [['Adhik', 'nyapu', 'latar']],
      highlightCell: { row: 0, col: 2 },
    },
  }
);

// 4. IPAS (Buku Paket IPAS Kelas 3 SD Amalia Fitri dkk. Kemendikbudristek 2022 + CP/ATP Fase B Sem 1)
export const CHAPTERS_IPAS: SubjectChapter[] = [
  {
    id: 'ipas-bab-1',
    number: 1,
    title: 'Mari Kenali Hewan di Sekitar Kita & Pancaindra Manusia',
    summary: 'Mengklasifikasikan hewan (rangka vertebrata-invertebrata, makanan, adaptasi, alat napas) dan 5 pancaindra beserta perawatannya.',
    keyPoints: [
      'Vertebrata (Pisces, Amfibi, Reptil, Aves, Mamalia) vs Invertebrata (siput, cacing, serangga); adaptasi bentuk paruh/cakar.',
      '5 Pancaindra: Mata (pupil & retina), Telinga (daun telinga & koklea), Hidung (pembau), Lidah (papila 5 rasa), Kulit (peraba).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 1: Hewan & 5 Pancaindra Manusia',
        headers: ['Materi', 'Pengertian, Ciri-Ciri & Perbedaan', 'Contoh / Fungsi'],
        rows: [
          [
            'Vertebrata vs Invertebrata',
            'Perbedaan Rangka Hewan:\n1. Vertebrata (bertulang belakang): Pisces (ikan), Amfibi (katak), Reptil (ular/kadal), Aves (burung), Mamalia (kucing, paus).\n2. Invertebrata (tanpa tulang belakang): bertubuh lunak atau beruas.',
            '• Vertebrata: ikan, katak, kucing\n• Invertebrata: siput, cacing, ubur-ubur, kupu-kupu',
          ],
          [
            'Makanan & Adaptasi Tubuh',
            'Pengelompokan Makanan:\n1. Herbivora: pemakan tumbuhan (gigi geraham lebar).\n2. Karnivora: pemakan daging (gigi taring tajam).\n3. Omnivora: pemakan tumbuhan & daging.\n\nAdaptasi Bentuk Tubuh:\n• Bentuk paruh burung & cakar sesuai jenis makanan.',
            '• Herbivora: sapi, kambing\n• Karnivora: elang, harimau\n• Omnivora: ayam, tikus',
          ],
          [
            'Alat Pernapasan Hewan',
            'Perbedaan Alat Napas:\n1. Insang: ikan air.\n2. Paru-paru: mamalia darat & laut (paus, lumba-lumba).\n3. Pundi-pundi hawa: burung saat terbang.\n4. Trakea: serangga | Paru-paru & kulit: katak.',
            '• Paus bernapas paru-paru\n• Ikan bernapas insang',
          ],
          [
            '5 Pancaindra & Perawatan',
            'Fungsi Utama:\n1. Mata (penglihat): pupil atur cahaya, retina tangkap bayangan.\n2. Telinga (pendengar): daun telinga corong suara, koklea teruskan getaran.\n3. Hidung: pembau aroma | 4. Lidah: papila 5 rasa | 5. Kulit: peraba panas-kasar.\n\nPerawatan:\n• Baca tempat terang jaga jarak; hindari suara bising.',
            '• Rasa lidah: manis, asin, asam, pahit, gurih (umami)',
          ],
        ],
      },
    ],
    questionNumbers: [1, 2, 5, 6, 7, 8, 9, 10, 11, 13],
  },
  {
    id: 'ipas-bab-2',
    number: 2,
    title: 'Ayo, Mengenal Siklus pada Makhluk Hidup',
    summary: 'Memahami siklus hidup manusia, perbedaan metamorfosis sempurna-tidak sempurna, siklus katak, tanpa metamorfosis, dan tumbuhan berbiji.',
    keyPoints: [
      'Metamorfosis sempurna (4 tahap via pupa/kepompong) vs tidak sempurna (3 tahap via nimfa tanpa pupa).',
      'Katak: telur -> berudu (insang) -> katak muda -> dewasa; kucing/ayam tanpa metamorfosis; tumbuhan dimulai dari biji.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 2: Siklus Hidup Makhluk Hidup',
        headers: ['Makhluk Hidup', 'Tahapan, Ciri-Ciri & Perbedaan', 'Contoh / Keterangan'],
        rows: [
          [
            'Siklus Hidup Manusia',
            'Urutan Tahapan:\n1. Bayi -> 2. Anak-anak -> 3. Remaja -> 4. Dewasa -> 5. Lansia.\n\nCiri Pertumbuhan:\n• Bertambah tinggi, berat badan, dan kemampuan gerak.',
            'Siswa kelas 3 SD berada pada tahap anak-anak',
          ],
          [
            'Metamorfosis Sempurna vs Tak Sempurna',
            'Perbedaan Utama:\n1. Sempurna (4 tahap + ada fase kepompong):\nTelur -> Larva (Ulat) -> Pupa (Kepompong) -> Imago (Dewasa).\n2. Tak Sempurna (3 tahap tanpa kepompong):\nTelur -> Nimfa (hewan muda tanpa sayap) -> Dewasa.',
            '• Sempurna: kupu-kupu, nyamuk\n• Tak Sempurna: belalang, kecoak',
          ],
          [
            'Siklus Katak & Tanpa Metamorfosis',
            'Siklus Katak (Amfibi):\n• Telur -> Berudu/kecebong (insang) -> Katak muda -> Katak dewasa (paru-paru & kulit).\n\nHewan Tanpa Metamorfosis:\n• Bentuk anak saat lahir/menetas sudah mirip induknya.',
            'Tanpa metamorfosis:\nkucing, ayam, sapi, kambing',
          ],
          [
            'Siklus Tumbuhan Berbiji',
            'Urutan Tahapan:\n1. Biji ditanam -> 2. Kecambah -> 3. Tumbuhan muda -> 4. Tumbuhan dewasa berbunga & berbuah.',
            'Kacang hijau, jagung, mangga',
          ],
        ],
      },
    ],
    questionNumbers: [3, 4, 15, 16, 17, 18, 26, 27],
  },
  {
    id: 'ipas-bab-3',
    number: 3,
    title: 'Hidup Bersama Alam (Ekosistem, Rantai Makanan & Simbiosis)',
    summary: 'Memahami komponen biotik-abiotik ekosistem, peran produsen-konsumen-pengurai, pelestarian alam, 3 jenis simbiosis, dan interaksi keluarga.',
    keyPoints: [
      'Biotik (makhluk hidup) vs Abiotik (benda tak hidup); peran rantai makanan: Produsen (tumbuhan), Konsumen (hewan), Pengurai (jamur/bakteri).',
      'Simbiosis: Mutualisme (saling untung), Komensalisme (netral), Parasitisme (merugikan); jaga kelestarian alam & kerukunan keluarga.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 3: Ekosistem, Rantai Makanan & Simbiosis',
        headers: ['Materi', 'Pengertian, Ciri-Ciri & Perbedaan', 'Contoh Nyata'],
        rows: [
          [
            'Ekosistem, Biotik & Abiotik',
            'Pengertian:\n• Ekosistem: interaksi makhluk hidup & lingkungannya.\n• Habitat: tempat tinggal alami makhluk hidup.\n\nPerbedaan Komponen:\n1. Biotik: komponen makhluk hidup.\n2. Abiotik: komponen benda tak hidup.',
            '• Biotik: padi, ikan, katak\n• Abiotik: air, batu, tanah, cahaya matahari, udara',
          ],
          [
            'Rantai Makanan & Pelestarian',
            'Peran Makhluk Hidup:\n1. Produsen: pembuat makanan sendiri (fotosintesis).\n2. Konsumen: pemakan tumbuhan atau hewan lain.\n3. Pengurai (Dekomposer): pengurai sisa makhluk mati.\n\nPelestarian Alam:\n• Reboisasi (tanam pohon), jaga air bersih, cegah perburuan.',
            '• Produsen: tumbuhan hijau\n• Pengurai: jamur & bakteri',
          ],
          [
            '3 Jenis Simbiosis',
            'Perbedaan Hubungan Erat:\n1. Mutualisme: kedua makhluk saling untung.\n2. Komensalisme: satu untung, satu tidak dirugikan.\n3. Parasitisme: satu untung, satu dirugikan.',
            'Mutualisme:\nKupu-kupu isap nektar & bantu penyerbukan bunga',
          ],
          [
            'Interaksi Sosial Keluarga',
            'Ciri Keluarga Harmonis:\n1. Saling menyapa sopan dan makan bersama.\n2. Membantu pekerjaan ringan di rumah.',
            'Menjaga kerukunan di lingkungan rumah',
          ],
        ],
      },
    ],
    questionNumbers: [12, 14, 19, 20, 21],
  },
  {
    id: 'ipas-bab-4',
    number: 4,
    title: 'Berkenalan dengan Energi, Wujud Benda & Perubahan Sosial',
    summary: 'Mengenal sumber, macam bentuk & perubahan energi, sifat 3 wujud benda, 6 perubahan wujud (serap vs lepas kalor), dan adaptasi sosial.',
    keyPoints: [
      'Sumber: Matahari (fotosintesis), Makanan (kimia), Air (PLTA); bentuk energi berubah (kipas: listrik->gerak, setrika: listrik->panas).',
      'Padat (tetap), Cair (volume tetap, bentuk ikut wadah), Gas (isi ruang); serap kalor (mencair, menguap, menyublim) vs lepas kalor (membeku, mengembun, mengkristal).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 4: Energi, Wujud Zat & Sosial',
        headers: ['Materi', 'Pengertian, Ciri-Ciri & Perbedaan', 'Contoh Nyata'],
        rows: [
          [
            'Sumber & Bentuk Energi',
            'Sumber Utama:\n• Matahari (panas-cahaya fotosintesis), Makanan (kimia), Air (PLTA memutar turbin), Angin.\n\nSifat Energi:\n• Tidak bisa diciptakan/dimusnahkan, hanya berubah bentuk (panas, cahaya, gerak, bunyi, listrik, kimia).',
            '• Kipas angin: listrik -> gerak\n• Setrika: listrik -> panas\n• Lampu: listrik -> cahaya',
          ],
          [
            'Ciri-Ciri 3 Wujud Benda',
            'Perbedaan Sifat Wujud:\n1. Padat: bentuk & volume selalu tetap, tidak ikut wadah.\n2. Cair: volume tetap, bentuk selalu mengikuti wadah.\n3. Gas: bentuk & volume berubah memenuhi ruang.',
            '• Padat: kayu, batu, buku\n• Cair: air minum, minyak\n• Gas: udara, uap air',
          ],
          [
            '6 Perubahan Wujud Benda',
            'Menyerap Kalor (Panas):\n1. Mencair (padat->cair) | 2. Menguap (cair->gas) | 3. Menyublim (padat->gas).\n\nMelepas Kalor (Dingin):\n1. Membeku (cair->padat) | 2. Mengembun (gas->cair) | 3. Mengkristal (gas->padat).',
            '• Mencair: es meleleh\n• Mengembun: titik air di luar gelas berisi es batu\n• Menyublim: kapur barus habis',
          ],
          [
            'Perubahan Sosial & Etika',
            'Bentuk Perubahan:\n• Transportasi & komunikasi makin cepat (surat kertas -> pesan gawai).\n\nSikap Bijak:\n• Adaptasi positif, santun bermedia, & hemat energi.',
            'Menggunakan gawai seperlunya dan sopan',
          ],
        ],
      },
    ],
    questionNumbers: [22, 23, 24, 25, 28, 29, 30],
  },
];

export const META_IPAS = mapChapter(
  CHAPTERS_IPAS,
  {
    1: 'Hidung berfungsi sebagai indra penciuman (pembau) untuk mengenali aroma di udara.',
    2: 'Telinga merupakan indra pendengaran; daun telinga mengumpulkan gelombang suara burung berkicau.',
    3: 'Berdasarkan teks bacaan 1, Dina melihat ulat (fase larva kupu-kupu) menempel pada daun di kebun.',
    4: 'Daur hidup kupu-kupu adalah metamorfosis sempurna empat tahap: telur – ulat (larva) – kepompong (pupa) – kupu-kupu dewasa.',
    5: 'Mata adalah indra penglihatan; bagian pupil mengatur banyaknya cahaya masuk, sedangkan retina menangkap bayangan benda.',
    6: 'Membaca di tempat cukup terang dan menjaga jarak pandang layar mencegah mata lelah dan menjaga kesehatan mata.',
    7: 'Pada telinga manusia, daun telinga berbentuk corong untuk menangkap suara sedangkan koklea meneruskan getaran bunyi ke saraf.',
    8: 'Permukaan lidah memiliki bintil pengecap (papila) yang merasakan manis, asin, asam, pahit, dan gurih (umami).',
    9: 'Sesuai tabel pancaindra, kulit berperan sebagai indra peraba yang peka terhadap sentuhan, panas, dingin, kasar, dan halus.',
    10: 'Siput dan cacing tidak memiliki tulang belakang sehingga digolongkan sebagai hewan invertebrata (avertebrata), sedangkan kucing dan ikan adalah vertebrata.',
    11: 'Hewan herbivora adalah kelompok pemakan tumbuhan seperti daun dan rumput, contohnya sapi dan kambing.',
    12: 'Sesuai tabel klasifikasi hewan dan makanan di atas, elang pemakan daging termasuk karnivora sedangkan ayam pemakan biji dan cacing termasuk omnivora.',
    13: 'Meski hidup di laut, ikan bernapas menggunakan insang sedangkan paus adalah mamalia laut yang bernapas menggunakan paru-paru.',
    14: 'Sikap anak yang membantu pekerjaan ringan di rumah serta saling menyapa menjaga keharmonisan interaksi keluarga.',
    15: 'Dalam siklus hidup manusia, setelah masa bayi individu tumbuh memasuki tahap anak-anak.',
    16: 'Kupu-kupu mengalami metamorfosis sempurna karena memiliki fase kepompong (pupa), berbeda dengan ayam/kucing.',
    17: 'Belalang mengalami metamorfosis tidak sempurna (3 tahap tanpa kepompong): telur -> nimfa (belalang muda belum bersayap) -> belalang dewasa.',
    18: 'Urutan siklus hidup katak (amfibi) adalah telur -> berudu/kecebong (insang) -> katak muda -> katak dewasa.',
    19: 'Sesuai Bacaan 2 tentang ekosistem kolam sekolah, air kolam, batu, udara, dan cahaya matahari adalah komponen benda tak hidup (abiotik).',
    20: 'Sesuai Bacaan 2, hubungan antara kupu-kupu yang menghisap nektar dan bunga yang terbantu penyerbukannya disebut simbiosis mutualisme.',
    21: 'Komponen biotik ekosistem sawah terdiri atas seluruh makhluk hidup seperti tanaman padi, belalang, dan katak.',
    22: 'Sesuai Bacaan 2, cahaya matahari pagi sangat dibutuhkan tumbuhan hijau untuk melakukan proses fotosintesis.',
    23: 'Makanan yang kita makan setiap hari menyimpan energi kimia yang diubah tubuh menjadi tenaga untuk bergerak dan belajar.',
    24: 'Pembangkit Listrik Tenaga Air (PLTA) memanfaatkan energi gerak aliran air untuk memutar turbin penghasil listrik.',
    25: 'Sesuai tabel wujud zat dan perubahannya, benda cair memiliki volume tetap tetapi bentuknya selalu mengikuti bentuk wadahnya (seperti air dalam botol atau gelas).',
    26: 'Kucing melahirkan anak dengan bentuk tubuh yang sejak lahir mirip induknya, sehingga tidak mengalami metamorfosis.',
    27: 'Tumbuhan berbiji seperti kacang hijau dan jagung memulai siklus hidupnya dari biji yang ditanam di tanah lembap.',
    28: 'Kipas angin mengubah energi listrik menjadi energi gerak baling-baling untuk menyejukkan ruangan.',
    29: 'Perkembangan teknologi transportasi dan komunikasi mengubah surat kertas menjadi pesan telepon genggam serta memudahkan perjalanan; sikap bijaknya adalah beradaptasi positif sambil menjaga etika.',
    30: 'Titik-titik air di bagian luar gelas berisi es batu terjadi karena uap air (gas) di udara mendingin dan berubah menjadi titik air (cair), peristiwa ini disebut mengembun.',
  },
  {
    4: {
      type: 'flow',
      title: 'Ilustrasi Alur Metamorfosis Sempurna Kupu-kupu',
      steps: [
        { label: 'Telur' },
        { label: 'Ulat (Larva)' },
        { label: 'Kepompong (Pupa)' },
        { label: 'Kupu-kupu (?)', isUnknown: true },
      ],
    },
    9: {
      type: 'table',
      title: 'Tabel 5 Pancaindra Manusia, Bagian Penting & Fungsi',
      headers: ['Pancaindra', 'Bagian Penting', 'Fungsi Utama'],
      rows: [
        ['Mata', 'Pupil, lensa, retina', 'Melihat warna, bentuk, benda'],
        ['Lidah', 'Papila pengecap', 'Mengecap 5 rasa makanan'],
        ['Kulit (?)', 'Ujung saraf peraba', '... (?)'],
      ],
      highlightCell: { row: 2, col: 2 },
    },
    12: {
      type: 'table',
      title: 'Tabel Klasifikasi Hewan Berdasarkan Rangka & Makanan (Bab 1)',
      headers: ['Nama Hewan', 'Kelompok Rangka', 'Kelompok Makanan'],
      rows: [
        ['Sapi & Kambing', 'Vertebrata', 'Herbivora (pemakan tumbuhan)'],
        ['Elang & Harimau', 'Vertebrata', '... (?)'],
        ['Siput & Kupu-kupu', 'Invertebrata', 'Pemakan daun / nektar'],
      ],
      highlightCell: { row: 1, col: 2 },
    },
    18: {
      type: 'flow',
      title: 'Ilustrasi Siklus Hidup Katak (Amfibi)',
      steps: [
        { label: 'Telur' },
        { label: 'Berudu (Insang)' },
        { label: 'Katak Muda' },
        { label: 'Katak Dewasa (Paru-paru & Kulit)' },
      ],
    },
    25: {
      type: 'table',
      title: 'Tabel Sifat 3 Wujud Benda & Perubahan Wujud (Bab 4)',
      headers: ['Wujud Benda', 'Sifat Bentuk & Volume', 'Contoh Benda'],
      rows: [
        ['Padat', 'Bentuk dan volume selalu tetap', 'Batu, kayu, penggaris'],
        ['Cair (?)', '... (?)', 'Air minum, minyak goreng'],
        ['Gas', 'Mengisi dan memenuhi seluruh ruang', 'Udara, uap air'],
      ],
      highlightCell: { row: 1, col: 1 },
    },
  }
);
