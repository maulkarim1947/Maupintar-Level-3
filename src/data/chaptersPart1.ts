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

// 1. BAHASA INDONESIA
export const CHAPTERS_BAHASA_INDONESIA: SubjectChapter[] = [
  {
    id: 'bi-bab-1',
    number: 1,
    title: 'Ayo Main! & Mengenal Kata Ajaib',
    summary:
      'Bab ini membahas cara menemukan ide pokok serta kalimat utama dan pendukung dalam paragraf bertema permainan tradisional, menggunakan kata sifat dan antonimnya, mempraktikkan 4 kata ajaib dalam pergaulan, membaca denah, serta menulis huruf kapital dan tanda baca dengan tepat.',
    keyPoints: [
      'Ide pokok adalah gagasan utama yang menjadi inti pembahasan seluruh paragraf, biasanya terdapat pada kalimat utama.',
      'Kalimat pendukung berfungsi menjelaskan, merinci, atau memberi contoh dari ide pokok.',
      'Kata sifat menerangkan keadaan/watak (contoh: rajin, gembira, cepat) dan memiliki lawan kata (antonim), misalnya rajin >< malas.',
      'Empat kata ajaib dalam keseharian: tolong (meminta bantuan), maaf (mengakui kesalahan), permisi (lewat/meminta izin), terima kasih (mengapresiasi bantuan).',
      'Huruf kapital digunakan di awal kalimat, nama orang, nama tempat/kota, serta nama hari dan bulan; kalimat perintah diakhiri tanda seru (!).',
    ],
    tables: [
      {
        title: 'Tabel Kata Ajaib & Penggunaan Tepat',
        headers: ['Kata Ajaib', 'Kapan Digunakan', 'Contoh Kalimat'],
        rows: [
          ['Tolong', 'Saat meminta bantuan orang lain', '"Tolong rapikan tali ini ke teras ya, Dik."'],
          ['Terima kasih', 'Setelah dibantu atau diberi sesuatu', '"Terima kasih sudah mengajak bermain."'],
          ['Permisi', 'Saat hendak lewat di depan orang lain', '"Permisi, saya izin lewat di depan Bapak/Ibu."'],
          ['Maaf', 'Saat melakukan kesalahan atau merepotkan', '"Maaf, saya tidak sengaja menjatuhkan bukumu."'],
        ],
      },
      {
        title: 'Tabel Contoh Huruf Kapital & Tanda Baca',
        headers: ['Kaidah', 'Aturan Penulisan', 'Contoh Benar'],
        rows: [
          ['Nama Orang, Kota, Hari', 'Setiap awal kata ditulis huruf kapital', 'Dino pergi ke Surabaya hari Senin.'],
          ['Kalimat Perintah / Petunjuk', 'Diakhiri tanda seru (!) atau titik sopan', '"Ambil buku cerita yang ada di atas meja!"'],
        ],
      },
    ],
    questionNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 25],
  },
  {
    id: 'bi-bab-2',
    number: 2,
    title: 'Kawan Seiring & Apresiasi Puisi/Cerita',
    summary:
      'Bab ini mengajarkan keterampilan menyimak dan membacakan puisi dengan penghayatan, mengenal unsur intrinsik teks naratif, menyusun kalimat tunggal, serta menulis huruf tegak bersambung dengan rapi.',
    keyPoints: [
      'Membaca/menyimak puisi memperhatikan nada, irama, ekspresi wajah, dan kejelasan pengucapan kata untuk menangkap tema, perasaan, dan pesan.',
      'Unsur teks naratif meliputi tokoh, watak, latar (tempat dan waktu), alur cerita (awal – tengah – akhir), serta konflik (masalah tokoh).',
      'Kalimat tunggal hanya memiliki satu pola inti (satu subjek + satu predikat), misalnya "Adik menangis."',
      'Huruf tegak bersambung harus saling menyambung, berukuran konsisten, dan jarak antarkata teratur.',
    ],
    tables: [
      {
        title: 'Tabel Unsur Teks Naratif & Alur Cerita',
        headers: ['Unsur', 'Penjelasan Singkat', 'Contoh'],
        rows: [
          ['Tokoh', 'Pelaku dalam cerita', 'Raka, Adik, Ibu'],
          ['Latar', 'Tempat, waktu, dan suasana cerita', 'Halaman rumah pada Minggu pagi'],
          ['Alur', 'Rangkaian peristiwa berurutan', 'Awal – Tengah (Konflik) – Akhir'],
          ['Konflik', 'Masalah atau pertentangan yang dialami tokoh', 'Perselisihan atau kendala tokoh'],
        ],
      },
    ],
    questionNumbers: [12, 13, 14, 19, 20, 21, 22],
  },
  {
    id: 'bi-bab-3',
    number: 3,
    title: 'Pengobar Semangat & Teks Prosedur',
    summary:
      'Bab ini membedakan kalimat fakta dan fiksi, mempelajari struktur teks prosedur untuk melakukan kegiatan berurutan, penggunaan tanda kutip pada kalimat langsung, serta mengenal majas hiperbola.',
    keyPoints: [
      'Fakta adalah peristiwa atau pernyataan yang benar-benar terjadi dan dapat dibuktikan kebenarannya (contoh: Matahari terbit dari timur).',
      'Fiksi adalah cerita rekaan atau khayalan yang tidak terjadi di dunia nyata (contoh: Semut memakai topi daun dan berbicara).',
      'Teks prosedur berisi langkah-langkah berurutan untuk melakukan atau membuat sesuatu (contoh: cara mencuci tangan dengan benar).',
      'Tanda kutip ("...") mengapit ucapan langsung, dengan tanda titik berada di dalam tanda kutip penutup.',
      'Majas hiperbola menggunakan ungkapan yang melebih-lebihkan kesan, seperti "Suaranya menggelegar membelah angkasa."',
    ],
    tables: [
      {
        title: 'Tabel Perbandingan Kalimat Fakta vs Fiksi',
        headers: ['Jenis Kalimat', 'Ciri Utama', 'Contoh'],
        rows: [
          ['Fakta', 'Nyata, objektif, dapat dibuktikan', 'Matahari terbit dari arah timur pada pagi hari.'],
          ['Fiksi', 'Khayalan atau imajinasi pengarang', 'Semut memakai topi daun dan berbicara dengan kupu-kupu.'],
        ],
      },
    ],
    questionNumbers: [15, 16, 17, 18, 23, 24],
  },
  {
    id: 'bi-bab-4',
    number: 4,
    title: 'Senyum di Sekitarku & Merencanakan Tulisan',
    summary:
      'Bab ini melatih siswa membuat kerangka tulisan dan peta pikiran sebelum mengarang, memahami serta menanggapi poster dengan santun, dan membedakan kalimat aktif dengan kalimat pasif.',
    keyPoints: [
      'Kerangka tulisan dan peta pikiran (mind map) membantu tulisan menjadi runtut, terstruktur, dan tidak keluar dari topik utama.',
      'Saat menyimak poster, perhatikan pesan utama, gambar pendukung, kombinasi warna, dan informasi singkatnya.',
      'Apresiasi terhadap poster disampaikan dengan kalimat santun yang memuji kelebihan karya.',
      'Kalimat pasif ditandai subjek yang dikenai pekerjaan dan umumnya memakai predikat berimbuhan di- (contoh: "Buku cerita dibaca oleh Dina.").',
    ],
    tables: [
      {
        title: 'Tabel Perubahan Kalimat Aktif Menjadi Kalimat Pasif',
        headers: ['Jenis Kalimat', 'Ciri Predikat', 'Contoh Kalimat'],
        rows: [
          ['Kalimat Aktif', 'Subjek melakukan pekerjaan (me-)', 'Dina membaca buku cerita.'],
          ['Kalimat Pasif', 'Subjek dikenai pekerjaan (di-)', 'Buku cerita dibaca oleh Dina.'],
        ],
      },
    ],
    questionNumbers: [26, 27, 28, 29, 30],
  },
];

export const META_BAHASA_INDONESIA = mapChapter(
  CHAPTERS_BAHASA_INDONESIA,
  {
    1: 'Ide pokok adalah inti utama keseluruhan paragraf. Pada teks, seluruh kalimat menceritakan Raka dan adiknya yang bermain lompat tali di halaman rumah.',
    2: 'Kalimat utama paragraf deduktif tersebut berada di kalimat pertama ("Pada hari Minggu pagi, Raka dan adiknya bermain lompat tali di halaman rumah.").',
    3: 'Pada kalimat kedua ("...sedangkan adiknya melompat dengan gembira"), kata "gembira" adalah kata sifat yang menggambarkan perasaan.',
    4: 'Raka mengucapkan kata "Tolong" saat meminta adiknya merapikan tali ke teras.',
    5: 'Permainan tradisional melompati kotak-kotak yang digambar di lantai disebut engklek.',
    6: 'Antonim atau lawan kata dari sifat "rajin" adalah "malas".',
    7: 'Kalimat pendukung/penjelas berfungsi menjelaskan, menguraikan, atau memberi contoh agar ide pokok lebih mudah dipahami.',
    8: 'Pada denah, posisi perpustakaan yang berdampingan langsung dengan ruang guru dijelaskan dengan kata arah "di samping".',
    9: 'Kalimat petunjuk berisi arahan atau perintah yang jelas agar teman mengambil buku di atas meja.',
    10: 'Penulisan huruf kapital yang tepat berlaku untuk nama orang (Dino), nama kota (Surabaya), dan nama hari (Senin).',
    11: 'Kalimat perintah diakhiri dengan tanda baca seru (!).',
    12: 'Pembacaan puisi dinilai dari nada, irama, ekspresi wajah/gerak, dan kejelasan pengucapan (lafal).',
    13: 'Menyimak puisi bertujuan memahami tema, perasaan penyair, dan pesan moral yang ingin disampaikan.',
    14: 'Teks naratif (cerita) disusun oleh tokoh, latar tempat/waktu, serta alur cerita yang runtut.',
    15: '"Matahari terbit dari arah timur pada pagi hari" adalah fakta alam yang benar-benar terjadi dan dapat dibuktikan.',
    16: 'Semut memakai topi daun dan berbicara dengan kupu-kupu adalah peristiwa khayalan sehingga termasuk kalimat fiksi.',
    17: 'Teks prosedur adalah teks yang memaparkan langkah-langkah melakukan atau membuat sesuatu secara berurutan.',
    18: 'Cara mencuci tangan dengan benar memiliki urutan langkah jelas sehingga cocok ditulis sebagai teks prosedur.',
    19: 'Kalimat tunggal sederhana terdiri atas satu subjek (Adik) dan satu predikat (menangis) tanpa klausa majemuk atau keterangan berangkai.',
    20: 'Tulisan tegak bersambung yang baik memiliki bentuk huruf saling bersambung, rapi, miring/tegak teratur, dan ukuran konsisten.',
    21: 'Alur cerita maju pada umumnya bergerak urut dari awal (pengenalan), tengah (muncul masalah), hingga akhir (penyelesaian).',
    22: 'Konflik adalah masalah atau pertentangan yang dialami tokoh di bagian tengah cerita.',
    23: 'Penulisan kalimat langsung menempatkan tanda koma setelah pengiring dan mengapit ucapan langsung dengan tanda kutip beserta titik di dalamnya: Ayah berkata, "Ayo segera sarapan."',
    24: 'Majas hiperbola melebih-lebihkan kenyataan untuk memberi kesan kuat, seperti "suaranya menggelegar membelah angkasa".',
    25: 'Saat lewat di depan orang yang sedang duduk berbincang, kata sopan yang diucapkan adalah "permisi".',
    26: 'Kerangka tulisan membuat alur karangan runtut, jelas, dan tetap fokus pada topik utama.',
    27: 'Poster memadukan pesan tertulis, gambar, warna, dan informasi singkat untuk mengajak pembaca.',
    28: 'Tanggapan apresiasi berisi pujian positif terhadap kelebihan poster secara santun.',
    29: 'Pada kalimat "Buku cerita dibaca oleh Dina", subjek "Buku cerita" dikenai tindakan dengan verba pasif "dibaca".',
    30: 'Peta pikiran (mind map) memetakan topik utama di tengah lalu bercabang ke subtopik untuk merencanakan tulisan.',
  },
  {
    8: {
      type: 'floorplan',
      title: 'Ilustrasi Denah Letak Ruangan Sekolah',
      rooms: [
        { label: 'Ruang Guru' },
        { label: 'Perpustakaan (?)', highlight: true },
        { label: 'Kelas 3' },
      ],
    },
    29: {
      type: 'table',
      title: 'Ilustrasi Pola Kalimat Aktif vs Pasif',
      headers: ['Subjek (S)', 'Predikat (P)', 'Objek / Pelaku'],
      rows: [
        ['Dina (Aktif)', 'membaca (me-)', 'buku cerita'],
        ['Buku cerita (Pasif)', 'dibaca (di-)', 'oleh Dina'],
      ],
      highlightCell: { row: 1, col: 1 },
    },
  }
);

// 2. BAHASA INGGRIS
export const CHAPTERS_BAHASA_INGGRIS: SubjectChapter[] = [
  {
    id: 'eng-unit-1',
    number: 1,
    title: 'Greetings, Introductions & Partings',
    summary:
      'Unit ini mengenalkan sapaan sesuai waktu (morning, afternoon, evening, night), cara menanyakan kabar, memperkenalkan nama, serta ungkapan berpisah dengan sopan dalam Bahasa Inggris.',
    keyPoints: [
      'Good morning (pagi), Good afternoon (siang/sore), Good evening (petang), Good night (selamat tidur/malam).',
      'Menanyakan kabar: "How are you?" dijawab "I\'m fine, thank you."',
      'Memperkenalkan nama: "My name is ..."; membalas perkenalan: "Nice to meet you" -> "Nice to meet you, too."',
      'Ungkapan berpisah: "Goodbye", "See you later", dan "See you tomorrow" (sampai jumpa besok).',
    ],
    tables: [
      {
        title: 'Tabel Ungkapan Sapaan & Respons (Greetings)',
        headers: ['Ungkapan Bahasa Inggris', 'Arti Bahasa Indonesia', 'Respons / Waktu Tepat'],
        rows: [
          ['Good morning', 'Selamat pagi', 'Diucapkan pada pagi hari (morning)'],
          ['Good night', 'Selamat malam / selamat tidur', 'Diucapkan saat hendak tidur malam'],
          ['How are you?', 'Apa kabarmu?', "I'm fine, thank you."],
          ['Nice to meet you.', 'Senang bertemu denganmu.', 'Nice to meet you, too.'],
          ['See you tomorrow.', 'Sampai jumpa besok.', 'Diucapkan saat berpisah hingga esok hari'],
        ],
      },
    ],
    questionNumbers: [5, 6, 7, 8, 25, 29],
  },
  {
    id: 'eng-unit-2',
    number: 2,
    title: 'My Family & Origins',
    summary:
      'Unit ini membahas kosakata anggota keluarga inti maupun keluarga besar dalam Bahasa Inggris, penggunaan kata ganti he/she/they, serta menanyakan asal daerah keluarga.',
    keyPoints: [
      'Father (ayah), mother (ibu), brother (saudara laki-laki), sister (saudara perempuan).',
      'Grandfather (kakek), grandmother (nenek), grandparents (kakek-nenek), uncle (paman), aunt (bibi), cousin (sepupu).',
      '"She" dipakai untuk satu perempuan (aunt), sedangkan "They" dipakai untuk lebih dari satu orang (grandparents).',
      '"Where is ... from?" menanyakan asal daerah; "from" berarti "dari".',
    ],
    tables: [
      {
        title: 'Tabel Kosakata Keluarga (Family Members)',
        headers: ['English Word', 'Arti Indonesia', 'Keterangan Hubungan'],
        rows: [
          ['Grandmother', 'Nenek', "Father's or mother's mother"],
          ['Uncle', 'Paman', "Father's or mother's brother"],
          ['Aunt', 'Bibi / Tante', 'Saudara perempuan orang tua (She)'],
          ['Cousin', 'Sepupu', 'Anak dari paman atau bibi'],
          ['Grandparents', 'Kakek dan nenek', 'Bentuk jamak (They are)'],
        ],
      },
    ],
    questionNumbers: [11, 12, 13, 14, 15, 16, 27],
  },
  {
    id: 'eng-unit-3',
    number: 3,
    title: 'Rooms in My House',
    summary:
      'Unit ini mempelajari nama-nama ruangan dan bagian rumah beserta fungsi masing-masing dalam kehidupan sehari-hari.',
    keyPoints: [
      'Living room (ruang tamu), bedroom (kamar tidur), dining room (ruang makan).',
      'Kitchen (dapur untuk memasak/mencuci piring), bathroom (kamar mandi).',
      'Garage (garasi untuk memarkir mobil/sepeda), backyard/garden (halaman belakang/taman untuk berkebun).',
    ],
    tables: [
      {
        title: 'Tabel Ruangan Rumah & Kegiatannya (Rooms in the House)',
        headers: ['Room', 'Arti', 'Kegiatan Umum'],
        rows: [
          ['Living room', 'Ruang tamu / ruang keluarga', 'Watching TV, welcoming guests'],
          ['Bedroom', 'Kamar tidur', 'Sleeping, resting'],
          ['Dining room', 'Ruang makan', 'Eating meals together'],
          ['Kitchen', 'Dapur', 'Cooking soup, washing the dishes'],
          ['Garage', 'Garasi', 'Putting the car / bicycle'],
          ['Garden / Backyard', 'Taman / halaman belakang', 'Gardening, watering the plants'],
        ],
      },
    ],
    questionNumbers: [4, 17, 18, 19, 24, 30],
  },
  {
    id: 'eng-unit-4',
    number: 4,
    title: 'Daily Activities & Present Continuous',
    summary:
      'Unit ini mempelajari kosakata kegiatan sehari-hari (hobi dan membantu di rumah) serta pola kalimat sedang berlangsung (verb-ing) seperti reading, cooking, sweeping, dan sleeping.',
    keyPoints: [
      'Play football (bermain sepak bola), ride a bicycle (bersepeda), read a book (membaca buku).',
      'Help mother (membantu ibu), cook soup (memasak sup), sweep the floor (menyapu lantai), wash the dishes (mencuci piring), water the plants (menyiram tanaman), sleep (tidur).',
      'Menjawab "What are you doing?": gunakan "I am + verb-ing" (contoh: I am reading a book).',
    ],
    tables: [
      {
        title: 'Tabel Kosakata Aktivitas Sehari-hari (Daily Activities)',
        headers: ['English Phrase', 'Arti Bahasa Indonesia'],
        rows: [
          ['Play football', 'Bermain sepak bola'],
          ['Ride a bicycle', 'Mengendarai sepeda / bersepeda'],
          ['Sweeping the floor', 'Menyapu lantai'],
          ['Watering the plants', 'Menyiram tanaman'],
          ['Washing the dishes', 'Mencuci piring'],
          ['Sleeping', 'Sedang tidur'],
        ],
      },
    ],
    questionNumbers: [1, 2, 3, 9, 10, 20, 21, 22, 23, 26, 28],
  },
];

export const META_BAHASA_INGGRIS = mapChapter(
  CHAPTERS_BAHASA_INGGRIS,
  {
    1: 'Pada kalimat kedua teks bacaan tertulis "I am nine years old", jadi usia Nisa adalah 9 tahun (Nine years old).',
    2: 'Teks bacaan menyebutkan "I live in Sidoarjo".',
    3: 'Kalimat terakhir bacaan menjelaskan "My mother is cooking soup" di dapur.',
    4: 'Di akhir bacaan disebutkan "...my father is watching TV in the living room."',
    5: '"Good morning" berarti selamat pagi dan diucapkan pada pagi hari (morning).',
    6: 'Pertanyaan "How are you?" dijawab sopan dengan "I\'m fine, thank you."',
    7: 'Untuk memperkenalkan nama diri digunakan ungkapan "My name is ...".',
    8: 'Sebelum pergi tidur di malam hari, kita mengucapkan "Good night".',
    9: 'Bahasa Inggris dari "bermain sepak bola" adalah "play football".',
    10: '"I ride a bicycle after school" artinya "Saya bersepeda setelah pulang sekolah."',
    11: 'Ibu dari ayah kita ("father\'s mother") adalah nenek, yaitu "grandmother".',
    12: 'Saudara laki-laki ibu ("mother\'s brother") adalah paman, yaitu "uncle".',
    13: 'Kata tanya "Who is she?" merujuk pada satu perempuan; di antara pilihan, "aunt" (bibi) berjenis kelamin perempuan.',
    14: '"Who are they?" memakai kata jamak "they" (mereka), yang tepat adalah "grandparents" (kakek dan nenek).',
    15: 'Menanyakan asal seseorang menggunakan preposisi "from" ("Where is your grandfather from?").',
    16: 'Kata depan "from" dalam konteks asal daerah berarti "dari".',
    17: 'Ruangan tempat kita tidur ("sleep") adalah kamar tidur ("bedroom").',
    18: 'Mobil ("car") disimpan atau diparkir di dalam garasi ("garage").',
    19: 'Keluarga biasanya makan bersama di ruang makan ("dining room").',
    20: '"Sweeping the floor" artinya menyapu lantai.',
    21: '"Watering the plants" berarti menyiram tanaman.',
    22: 'Soal menyebutkan "...in the kitchen", sehingga saudara laki-laki berada "In the kitchen".',
    23: 'Kata kerja yang berpasangan tepat dengan objek "a book" adalah "reading" (membaca).',
    24: 'Kegiatan berkebun ("gardening") dilakukan di taman atau halaman belakang ("garden / backyard").',
    25: '"See you tomorrow" berarti "Sampai jumpa besok".',
    26: 'Kata kerja "help" artinya "membantu".',
    27: 'Kata "cousin" dalam Bahasa Indonesia berarti "sepupu".',
    28: 'Kata "sleeping" berarti "tidur".',
    29: 'Ucapan "Nice to meet you" dibalas dengan "Nice to meet you, too".',
    30: '"Living room" (ruang tamu) adalah bagian ruangan rumah, sedangkan pilihan lain adalah aktivitas, sapaan, dan usia.',
  },
  {
    17: {
      type: 'floorplan',
      title: 'House Rooms Map',
      rooms: [
        { label: 'Living Room' },
        { label: 'Bedroom (Sleep)' },
        { label: 'Kitchen' },
        { label: 'Garage' },
      ],
    },
  }
);

// 3. BASA JAWA
export const CHAPTERS_BASA_JAWA: SubjectChapter[] = [
  {
    id: 'jawa-bab-1',
    number: 1,
    title: 'Dongeng Fabel, Legenda, Mite, lan Sage',
    summary:
      'Wulangan iki nyinaoni pangerten lan titikan dongeng, jinise dongeng (fabel, legenda, mite, sage), unsur crita (paraga, watak, latar, amanat), sarta cara nyritakake dongeng nganggo intonasi kang trep.',
    keyPoints: [
      'Dongeng iku crita rakyat fiktif kang diwarisake kanthi lisan saka generasi siji menyang generasi sabanjure.',
      'Fabel: dongeng kang paragane kewan (conto: Kancil lan Baya); Legenda: asal-usul papan; Mite: gegayutan karo kapercayan/dewa; Sage: crita sejarah dicampur rekaan.',
      'Latar nuduhake wektu, papan, lan swasana; pitutur luhur yaiku amanat becik kang bisa ditiru.',
      'Nalika nyritakake dongeng, kudu nggatekake intonasi (munggah-mudhuning swara), pocapan, lan ekspresi.',
    ],
    tables: [
      {
        title: 'Tabel Jinise Dongeng ing Basa Jawa',
        headers: ['Jinise Dongeng', 'Tegese', 'Tuladha'],
        rows: [
          ['Fabel', 'Crita kang paragane kewan bisa guneman kaya manungsa', 'Kancil lan Baya'],
          ['Legenda', 'Crita asal-usul sawijining papan utawa panggonan', 'Asal-usul Rawa Pening'],
          ['Mite', 'Crita rakyat babagan alam gaib utawa kapercayan', 'Dewi Sri'],
          ['Sage', 'Crita adhedhasar sejarah nanging dicampur rekaan', 'Jaka Tingkir'],
        ],
      },
    ],
    questionNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
  {
    id: 'jawa-bab-2',
    number: 2,
    title: 'Jinise Tembung & Pola Ukara (J-W-L-K)',
    summary:
      'Wulangan iki nerangake limang jinise tembung ing Basa Jawa lan perangan ukara kang dumadi saka Jejer, Wasesa, Lesan, lan Katrangan.',
    keyPoints: [
      'Tembung aran (kata benda: buku, Ibu), tembung kriya (kata kerja: mlaku, maca, mangan), tembung kahanan (kata sifat: gedhe, apik, sregep).',
      'Tembung wilangan nuduhake cacah/jumlah (siji, loro, akeh); tembung sesulih minangka kata ganti wong (aku, kowe, dheweke).',
      'Pola ukara: Jejer (subjek/pelaku), Wasesa (predikat/pakaryan), Lesan (objek kang dituju), Katrangan (papan, wektu, utawa cara).',
    ],
    tables: [
      {
        title: 'Tabel Pola Ukara Basa Jawa (J - W - L - K)',
        headers: ['Jejer (Subjek)', 'Wasesa (Predikat)', 'Lesan (Objek)', 'Katrangan (Keterangan)'],
        rows: [
          ['Ibu', 'masak', 'sayur', 'ing pawon'],
          ['Bapak', 'maca', 'buku', '-'],
          ['Adhik', 'nyapu', 'latar', 'esuk-esuk'],
        ],
      },
    ],
    questionNumbers: [11, 12, 13, 14, 15, 16, 17, 18, 29],
  },
  {
    id: 'jawa-bab-3',
    number: 3,
    title: 'Teks Eksposisi lan Teks Prosedur',
    summary:
      'Wulangan iki mbedakake teks eksposisi kang menehi informasi logis karo teks prosedur kang nuduhake langkah-langkah kegiatan kanthi urut.',
    keyPoints: [
      'Teks eksposisi ancase menehi kawruh utawa njlentrehake fakta kanthi cetha lan logis.',
      'Struktur teks eksposisi dumadi saka telung bagean: pambuka – isi – panutup.',
      'Teks prosedur ngemot urutan cara nindakake kegiatan nganggo tembung panuduh urutan (pisanan, banjur, pungkasan).',
    ],
    tables: [
      {
        title: 'Tabel Bedane Teks Eksposisi vs Teks Prosedur',
        headers: ['Aspek', 'Teks Eksposisi', 'Teks Prosedur'],
        rows: [
          ['Ancas (Tujuan)', 'Njlentrehake kawruh/fakta', 'Nuduhake langkah kegiatan kanthi urut'],
          ['Struktur / Tembung', 'Pambuka – Isi – Panutup', 'Pisanan, banjur, pungkasan'],
          ['Tuladha', 'Manfaat ngirit banyu', 'Cara nandur kembang'],
        ],
      },
    ],
    questionNumbers: [21, 22, 23, 24, 25, 26, 27],
  },
  {
    id: 'jawa-bab-4',
    number: 4,
    title: 'Gemi Energi & Unggah-Ungguh Pacelathon',
    summary:
      'Wulangan iki nglatih pakulinan gemi energi listrik, banyu, lan BBM ing omah sarta tata krama maragakake pacelathon ing ngarep kelas.',
    keyPoints: [
      'Gemi energi listrik: mateni lampu lan TV yen ora digunakake, ora mbukak kulkas suwe-suwe.',
      'Gemi banyu: langsung nutup kran banyu sawise rampung digunakake.',
      'Kanggo jarak cedhak luwih becik mlaku utawa numpak sepedha.',
      'Maragakake pacelathon nggatekake pocapan cetha, polatan (mimik), solah bawa, lan ekspresi.',
    ],
    tables: [
      {
        title: 'Tabel Tumindak Gemi Energi ing Saben Dina',
        headers: ['Sumber Energi', 'Tumindak Boros (Aja Ditiru)', 'Tumindak Gemi (Becik)'],
        rows: [
          ['Listrik', 'Nguripake lampu nalika awan padhang', 'Mateni lampu yen ora dienggo'],
          ['Banyu', 'Njarake kran banyu mili terus', 'Nutup kran banyu kanthi rapet'],
          ['BBM', 'Jarak cedhak numpak motor/mobil', 'Mlaku utawa numpak sepedha'],
        ],
      },
    ],
    questionNumbers: [19, 20, 28, 30],
  },
];

export const META_BASA_JAWA = mapChapter(
  CHAPTERS_BASA_JAWA,
  {
    1: 'Crita Kancil lan Baya paragane kewan kang bisa guneman kaya manungsa, mula kalebu dongeng fabel.',
    2: 'Ing wacan, Kancil dadi tokoh sentral kang miwiti crita nganti nyabrang kali, dadi Kancil paraga utamane.',
    3: 'Teks nyethakake "Baya sing gampang diapusi gelem jejer", mula watake Baya gampang diapusi.',
    4: 'Pitutur luhur (amanat) saka crita kasebut yaiku kita ora oleh ngapusi wong liya kaya tumindake Kancil.',
    5: 'Dongeng minangka crita rakyat kang diwarisake kanthi cara lisan turun-temurun.',
    6: 'Titikan utama dongeng yaiku critane fiktif utawa rekaan (ora nyata).',
    7: 'Legenda yaiku dongeng kang nyritakake asal-usul sawijining papan utawa kedadeyan alam.',
    8: 'Sage yaiku dongeng kang njupuk crita sejarah nanging dicampuri unsur rekaan.',
    9: 'Latar minangka katrangan wektu, papan panggonan, lan swasana ing crita.',
    10: 'Intonasi iku munggah-mudhuning swara nalika maca utawa nyritakake dongeng.',
    11: 'Tembung aran nuduhake jenenge barang, papan, utawa uwong (kata benda).',
    12: '"Mlaku", "mangan", lan "nulis" iku pagawean utawa tumindak, mula diarani tembung kriya.',
    13: '"Gedhe", "apik", lan "sregep" nuduhake watak utawa sipat, diarani tembung kahanan.',
    14: 'Tembung wilangan nuduhake cacah utawa jumlah sawijining barang.',
    15: '"Aku", "kowe", lan "dheweke" minangka kata ganti wong kang diarani tembung sesulih.',
    16: 'Ing ukara "Ibu masak sayur ing pawon", "Ibu" minangka pelaku kang diarani Jejer (subjek).',
    17: 'Ing ukara "Bapak maca buku", tembung "maca" nuduhake pakaryan, mula dadi Wasesa (predikat).',
    18: 'Perangan ukara kang nerangake wektu, papan, utawa cara diarani Katrangan.',
    19: 'Gemi listrik ing omah katon saka pakulinan mateni lampu yen ora digunakake.',
    20: 'Kanggo jarak cedhak, mlaku utawa numpak sepedha ora boros bahan bakar lan nyehatake.',
    21: 'Teks kang njlentrehake informasi utawa kawruh kanthi logis diarani teks eksposisi.',
    22: 'Ancase teks eksposisi yaiku menehi informasi utawa njlentrehake fakta marang pamaca.',
    23: 'Struktur baku teks eksposisi yaiku pambuka – isi – panutup.',
    24: 'Teks kang isine langkah-langkah urut diarani teks prosedur.',
    25: 'Tembung panuduh urutan ing teks prosedur contone: pisanan (pertama), banjur (lalu), pungkasan (terakhir).',
    26: '"Cara nandur kembang" ngemot langkah-langkah urut, mula kalebu teks prosedur.',
    27: 'Bedane teks prosedur karo eksposisi yaiku teks prosedur isine urutan cara nindakake kegiatan.',
    28: 'Nutup kran banyu nalika ora digunakake iku tumindak becik kanggo gemi banyu.',
    29: 'Ing ukara "Adhik nyapu latar", "Adhik" = Jejer, "nyapu" = Wasesa, "latar" = Lesan (objek).',
    30: 'Maragakake pacelathon (dialog) ing ngarep kelas kudu nggatekake pocapan, polatan, solah bawa, lan ekspresi.',
  },
  {
    16: {
      type: 'table',
      title: 'Ilustrasi Pola Ukara: "Ibu masak sayur ing pawon"',
      headers: ['Jejer (?)', 'Wasesa', 'Lesan', 'Katrangan'],
      rows: [['Ibu', 'masak', 'sayur', 'ing pawon']],
      highlightCell: { row: 0, col: 0 },
    },
    17: {
      type: 'table',
      title: 'Ilustrasi Pola Ukara: "Bapak maca buku"',
      headers: ['Jejer', 'Wasesa (?)', 'Lesan'],
      rows: [['Bapak', 'maca', 'buku']],
      highlightCell: { row: 0, col: 1 },
    },
    29: {
      type: 'table',
      title: 'Ilustrasi Pola Ukara: "Adhik nyapu latar"',
      headers: ['Jejer', 'Wasesa', 'Lesan (?)'],
      rows: [['Adhik', 'nyapu', 'latar']],
      highlightCell: { row: 0, col: 2 },
    },
  }
);

// 4. IPAS
export const CHAPTERS_IPAS: SubjectChapter[] = [
  {
    id: 'ipas-bab-1',
    number: 1,
    title: 'Pancaindra Manusia & Cara Merawatnya',
    summary:
      'Bab ini mempelajari lima alat indra manusia (mata, telinga, hidung, lidah, kulit), fungsi masing-masing organ, bagian pentingnya, serta cara merawatnya agar tetap sehat.',
    keyPoints: [
      'Mata (penglihatan): melihat benda, warna, bentuk, gerakan; rawat dengan membaca di tempat terang & menjaga jarak layar.',
      'Telinga (pendengaran): daun telinga berbentuk corong menangkap gelombang suara.',
      'Hidung (penciuman): mencium bau; jaga kebersihan dan hindari bau menyengat/benda asing.',
      'Lidah (pengecap): memiliki papila pengecap untuk rasa manis, asin, asam, pahit, dan umami.',
      'Kulit (peraba): memiliki saraf-saraf perasa panas, dingin, kasar, halus; dirawat dengan mandi teratur.',
    ],
    tables: [
      {
        title: 'Tabel 5 Pancaindra, Fungsi & Cara Merawatnya',
        headers: ['Pancaindra', 'Bagian Utama', 'Fungsi', 'Cara Merawat'],
        rows: [
          ['Mata', 'Lensa, pupil, retina', 'Melihat warna, bentuk, gerakan', 'Baca di tempat terang, jaga jarak layar'],
          ['Telinga', 'Daun telinga (corong)', 'Menangkap gelombang suara', 'Hindari suara terlalu keras & benda tajam'],
          ['Hidung', 'Lubang & saraf bau', 'Mencium aroma / bau', 'Bersihkan lembut, hindari bau menyengat'],
          ['Lidah', 'Papila pengecap', 'Mengecap manis, asin, asam, pahit, umami', 'Hindari makanan terlalu panas/pedas'],
          ['Kulit', 'Saraf perasa', 'Merasakan sentuhan, panas, dingin', 'Mandi teratur & hindari terik berlebih'],
        ],
      },
    ],
    questionNumbers: [1, 2, 5, 6, 7, 8, 9, 10, 26],
  },
  {
    id: 'ipas-bab-2',
    number: 2,
    title: 'Sejarah, Peran & Interaksi di Keluarga',
    summary:
      'Bab ini membantu siswa menggali sejarah keluarga dari cerita orang tua/kakek-nenek, memahami peran masing-masing anggota keluarga, dan membangun interaksi yang rukun.',
    keyPoints: [
      'Sejarah keluarga digali dengan bertanya langsung kepada orang tua, kakek, atau nenek serta melihat album foto lama.',
      'Orang tua berperan mendidik, memberi kasih sayang, dan mencari nafkah; kakek-nenek memberi nasihat & kisah masa lalu.',
      'Peran anak di rumah adalah belajar sungguh-sungguh, menghormati orang tua, dan membantu pekerjaan ringan.',
      'Interaksi keluarga yang harmonis diwujudkan dengan saling menyapa, makan bersama, dan bergotong royong.',
    ],
    tables: [
      {
        title: 'Tabel Peran Anggota Keluarga di Rumah',
        headers: ['Anggota Keluarga', 'Peran & Tanggung Jawab Utama'],
        rows: [
          ['Orang Tua (Ayah & Ibu)', 'Memberi kasih sayang, mendidik, melindungi, dan mencari nafkah'],
          ['Kakek & Nenek', 'Memberi nasihat bijak dan menceritakan sejarah masa lalu keluarga'],
          ['Anak', 'Belajar dengan giat, patuh nasihat, dan membantu pekerjaan rumah'],
        ],
      },
    ],
    questionNumbers: [11, 17, 18, 25, 28],
  },
  {
    id: 'ipas-bab-3',
    number: 3,
    title: 'Siklus Hidup Makhluk Hidup (Manusia, Hewan, Tumbuhan)',
    summary:
      'Bab ini menguraikan tahapan pertumbuhan dan perkembangan pada manusia, hewan bermetamorfosis sempurna vs tidak bermetamorfosis, serta siklus hidup tumbuhan berbiji.',
    keyPoints: [
      'Siklus hidup manusia: bayi -> anak-anak (mulai sekolah & belajar banyak hal baru) -> remaja -> dewasa -> lansia.',
      'Metamorfosis sempurna kupu-kupu: telur -> ulat (larva) -> kepompong (pupa) -> kupu-kupu dewasa.',
      'Metamorfosis katak: telur -> berudu -> katak muda -> katak dewasa.',
      'Hewan tanpa metamorfosis (contoh: kucing, ayam, kambing) bentuk anaknya mirip dengan induknya.',
      'Siklus hidup tumbuhan berbiji (contoh: kacang hijau, jagung): biji -> kecambah -> tumbuhan muda -> tumbuhan dewasa berbunga & berbuah.',
    ],
    tables: [
      {
        title: 'Tabel Perbandingan Daur Hidup Hewan & Tumbuhan',
        headers: ['Makhluk Hidup', 'Jenis Daur Hidup', 'Urutan Tahapan'],
        rows: [
          ['Kupu-kupu', 'Metamorfosis Sempurna', 'Telur -> Ulat -> Kepompong -> Kupu-kupu'],
          ['Katak', 'Metamorfosis Sempurna', 'Telur -> Berudu -> Katak muda -> Katak dewasa'],
          ['Kucing', 'Tanpa Metamorfosis', 'Anak kucing -> Kucing muda -> Kucing dewasa'],
          ['Kacang Hijau / Jagung', 'Tumbuhan Berbiji', 'Biji -> Kecambah -> Tumbuhan muda -> Dewasa berbunga'],
        ],
      },
    ],
    questionNumbers: [3, 4, 15, 16, 19, 20, 21, 22, 23, 24, 30],
  },
  {
    id: 'ipas-bab-4',
    number: 4,
    title: 'Perubahan Sosial Masyarakat dari Masa ke Masa',
    summary:
      'Bab ini mengajak siswa mengamati perubahan alat komunikasi, transportasi, serta permainan anak dari masa lalu hingga masa kini dan bersikap bijak menyikapi perubahan zaman.',
    keyPoints: [
      'Komunikasi: dahulu memakai surat/kentongan, kini memakai telepon genggam (HP) dan pesan daring.',
      'Transportasi masa lalu yang masih dikenal: becak, sepeda, delman; kini berkembang kereta cepat dan pesawat modern.',
      'Permainan anak: dahulu banyak permainan tradisional (petak umpet, congklak, engklek), kini banyak bermain gawai.',
      'Perubahan terjadi karena perkembangan teknologi, pendidikan, dan kebutuhan hidup; kita harus menghargai tradisi sekaligus beradaptasi bijak.',
    ],
    tables: [
      {
        title: 'Tabel Perubahan Kehidupan Masa Lalu vs Masa Kini',
        headers: ['Bidang Kehidupan', 'Masa Lalu', 'Masa Kini'],
        rows: [
          ['Komunikasi', 'Surat kertas, kentongan', 'Telepon pintar (HP), pesan daring'],
          ['Transportasi', 'Sepeda, becak, delman', 'Motor, mobil listrik, kereta cepat'],
          ['Permainan Anak', 'Petak umpet, congklak, engklek', 'Permainan digital di gawai'],
        ],
      },
    ],
    questionNumbers: [12, 13, 14, 27, 29],
  },
];

export const META_IPAS = mapChapter(
  CHAPTERS_IPAS,
  {
    1: 'Hidung adalah pancaindra penciuman untuk mencium aroma udara pagi.',
    2: 'Daun telinga menangkap getaran suara burung berkicau sebagai indra pendengaran.',
    3: 'Teks bacaan menyatakan Dina melihat "ulat yang menempel pada daun".',
    4: 'Daur hidup kupu-kupu mengalami metamorfosis sempurna: telur – ulat – kepompong – kupu-kupu.',
    5: 'Mata adalah indra penglihatan yang berfungsi melihat benda, warna, bentuk, dan gerakan.',
    6: 'Membaca di tempat cukup terang dan menjaga jarak mata dengan layar mencegah kelelahan dan kerusakan mata.',
    7: 'Bentuk corong pada daun telinga memudahkan penangkapan dan pengumpulan gelombang suara.',
    8: 'Papila pada permukaan lidah berfungsi mengecap rasa manis, asin, asam, pahit, dan umami.',
    9: 'Kulit memiliki ujung-ujung saraf perasa sehingga bisa merasakan sentuhan, panas, dingin, kasar, dan halus.',
    10: 'Hidung dirawat dengan membersihkan secara lembut dan menjauhinya dari bau menyengat/asap.',
    11: 'Sejarah keluarga dapat ditelusuri dengan bertanya langsung kepada orang tua, kakek, atau nenek.',
    12: 'Dahulu orang berkirim kabar lewat surat; kini teknologi melahirkan ponsel dan pesan daring instan.',
    13: 'Becak dan sepeda adalah transportasi sederhana dari masa lalu yang masih dijumpai hingga kini.',
    14: 'Kemajuan teknologi, pendidikan, dan kebutuhan hidup mendorong perubahan cara hidup masyarakat.',
    15: 'Urutan pertumbuhan manusia setelah masa bayi adalah masa anak-anak.',
    16: 'Pada masa anak-anak, individu mulai bersekolah, bermain bersama teman, dan belajar hal-hal baru.',
    17: 'Orang tua berperan memberi kasih sayang, mendidik karakter, dan memenuhi kebutuhan hidup keluarga.',
    18: 'Anak menunjukkan kepedulian di rumah dengan belajar sungguh-sungguh dan membantu orang tua.',
    19: 'Kupu-kupu melewati empat fase bentuk berbeda (telur-ulat-kepompong-imago) sehingga termasuk metamorfosis sempurna.',
    20: 'Daur hidup katak dimulai dari telur di air -> berudu (kecebong) -> katak muda -> katak dewasa.',
    21: 'Kucing melahirkan anak yang bentuk tubuhnya sudah menyerupai induknya (tidak bermetamorfosis).',
    22: 'Tumbuhan seperti kacang hijau dan jagung memulai siklus hidupnya dari biji.',
    23: 'Setelah biji berkecambah dan memiliki akar serta daun awal, tahap selanjutnya adalah tumbuhan muda.',
    24: 'Tumbuhan dewasa mampu berbunga lalu menghasilkan biji baru untuk melanjutkan siklus hidupnya.',
    25: 'Saling menyapa, makan bersama, dan membantu pekerjaan rumah menciptakan keluarga harmonis.',
    26: 'Mandi teratur membersihkan kotoran serta keringat dan melindungi kulit dari terik berlebih.',
    27: 'Permainan tradisional seperti petak umpet dan congklak kini banyak tergantikan oleh game di gawai.',
    28: 'Kakek dan nenek sering membagikan nasihat bijak serta cerita pengalaman masa lalu keluarga.',
    29: 'Kita perlu menghormati warisan baik masa lalu sekaligus beradaptasi dengan kemajuan zaman.',
    30: 'Kacang hijau dan jagung berkembang biak dengan biji, bukan hewan.',
  },
  {
    4: {
      type: 'flow',
      title: 'Ilustrasi Alur Daur Hidup Kupu-kupu',
      steps: [
        { label: 'Telur' },
        { label: 'Ulat' },
        { label: 'Kepompong' },
        { label: 'Kupu-kupu (?)' },
      ],
    },
    20: {
      type: 'flow',
      title: 'Ilustrasi Alur Daur Hidup Katak',
      steps: [
        { label: 'Telur' },
        { label: 'Berudu' },
        { label: 'Katak Muda' },
        { label: 'Katak Dewasa' },
      ],
    },
  }
);
