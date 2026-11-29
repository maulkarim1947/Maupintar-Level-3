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

// 1. BAHASA INDONESIA (Buku Paket Kemendikbud "Kawan Seiring" Kelas 3 SD Semester 1 + Modul Guru Sidoarjo)
export const CHAPTERS_BAHASA_INDONESIA: SubjectChapter[] = [
  {
    id: 'bi-bab-1',
    number: 1,
    title: 'Ayo, Main! (Permainan, Denah & Ejaan)',
    summary:
      'Sesuai Buku Paket Bahasa Indonesia Kelas 3 Kemendikbud Bab 1 ("Ayo, Main!"), bab ini membahas teks bertema permainan tradisional, menentukan ide pokok serta kalimat utama, mengenal kata sifat dan antonimnya, membaca denah dengan tepat, serta menerapkan huruf kapital dan tanda baca sesuai EYD V.',
    keyPoints: [
      'Ide pokok adalah gagasan utama yang menjadi inti seluruh paragraf; letaknya terdapat di dalam kalimat utama.',
      'Kata sifat menggambarkan keadaan, sifat, atau perasaan (contoh: gembira, rajin, cepat) dan memiliki lawan kata atau antonim (contoh: rajin >< malas).',
      'Saat membaca denah ruangan atau lokasi, gunakan kata penunjuk letak yang jelas seperti di antara, di sebelah kanan, di sebelah kiri, atau di depan.',
      'Huruf kapital digunakan pada awal kalimat, nama orang, nama tempat/kota, serta nama hari dan bulan (contoh: Dino pergi ke Surabaya hari Senin.).',
      'Kalimat perintah atau petunjuk yang tegas diakhiri dengan tanda seru (!).',
    ],
    tables: [
      {
        title: 'Tabel Kaidah Huruf Kapital & Tanda Baca (EYD V)',
        headers: ['Kaidah Kebahasaan', 'Aturan Baku', 'Contoh Penulisan Benar'],
        rows: [
          ['Huruf Kapital', 'Awal kalimat, nama orang, nama kota, nama hari/bulan', 'Dino pergi ke Surabaya hari Senin.'],
          ['Tanda Seru (!)', 'Mengakhiri kalimat perintah, seruan, atau petunjuk tegas', '"Ambilkan buku cerita di atas meja itu!"'],
          ['Tanda Tanya (?)', 'Mengakhiri kalimat tanya', '"Apakah kamu sudah membaca buku itu?"'],
          ['Kata Sifat & Antonim', 'Kata yang menerangkan watak/keadaan dan lawannya', 'rajin >< malas, cepat >< lambat'],
        ],
      },
    ],
    questionNumbers: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11],
  },
  {
    id: 'bi-bab-2',
    number: 2,
    title: 'Kawan Seiring (Puisi, Cerita Naratif & Kalimat Tunggal)',
    summary:
      'Sesuai Buku Paket Kemendikbud Bab 2 ("Kawan Seiring"), bab ini melatih apresiasi pembacaan puisi, memahami struktur dan unsur teks naratif, menyusun kalimat tunggal berpola S-P-O-K, serta menulis huruf tegak bersambung dengan rapi.',
    keyPoints: [
      'Membaca dan menyimak puisi memperhatikan lafal (kejelasan pengucapan), intonasi (lagu kalimat), jeda, dan ekspresi untuk menangkap tema, perasaan, dan amanat.',
      'Unsur intrinsik teks naratif meliputi tokoh, watak, latar (tempat, waktu, suasana), alur (awal – tengah – akhir), dan konflik (masalah tokoh).',
      'Kalimat tunggal adalah kalimat yang hanya memiliki satu klausa (satu subjek dan satu predikat), baik berpola S-P maupun diperluas menjadi S-P-O atau S-P-O-K tanpa konjungsi penggabung dua peristiwa.',
      'Menulis huruf tegak bersambung memerlukan bentuk huruf yang bersambung rapi, ukuran konsisten, dan jarak antarkata yang teratur.',
    ],
    tables: [
      {
        title: 'Tabel Unsur Teks Naratif & Pola Kalimat Tunggal (S-P-O-K)',
        headers: ['Konsep', 'Penjelasan Baku', 'Contoh'],
        rows: [
          ['Alur Cerita', 'Urutan kejadian: awal (pengenalan), tengah (konflik), akhir (penyelesaian)', 'Cerita dari awal hingga tamat'],
          ['Konflik', 'Masalah atau pertentangan yang dihadapi tokoh dalam cerita', 'Tokoh kesulitan mencari jalan pulang'],
          ['Kalimat Tunggal', 'Memiliki 1 klausa (1 Subjek + 1 Predikat, boleh + O/K)', 'Siti (S) membaca (P) buku cerita (O) di ruang tamu (K).'],
          ['Kalimat Majemuk', 'Menggabungkan dua klausa dengan kata hubung (dan, karena, sambil)', 'Ibu memasak sayur dan kakak menyapu teras.'],
        ],
      },
    ],
    questionNumbers: [12, 13, 14, 19, 20, 21, 22],
  },
  {
    id: 'bi-bab-3',
    number: 3,
    title: 'Pengobar Semangat (Fakta-Fiksi, Prosedur, Majas & Kalimat Pasif)',
    summary:
      'Sesuai Buku Paket Kemendikbud Bab 3 ("Pengobar Semangat"), bab ini mengajarkan fungsi kalimat pendukung, penggunaan empat kata ajaib yang santun, membedakan fakta dan fiksi, menyusun teks prosedur, menulis kalimat langsung bertanda kutip, mengenal majas hiperbola, serta mengubah kalimat aktif menjadi pasif.',
    keyPoints: [
      'Kalimat pendukung berfungsi menjelaskan, memerinci, atau memberi contoh agar ide pokok lebih jelas.',
      'Empat kata ajaib: tolong (meminta bantuan), maaf (mengakui kesalahan), permisi (meminta izin/lewat), dan terima kasih (membalas kebaikan).',
      'Fakta adalah kenyataan yang benar-benar terjadi dan dapat dibuktikan; fiksi adalah kisah rekaan atau khayalan pengarang.',
      'Teks prosedur memaparkan langkah-langkah kegiatan secara urut dan runtut.',
      'Kalimat pasif menempatkan subjek sebagai pihak yang dikenai tindakan, umumnya memakai predikat berimbuhan di- atau ter- (contoh: "Buku cerita dibaca oleh Dina.").',
    ],
    tables: [
      {
        title: 'Tabel Kata Ajaib, Fakta vs Fiksi & Kalimat Aktif-Pasif',
        headers: ['Materi', 'Penjelasan Singkat', 'Contoh Baku'],
        rows: [
          ['Kata Ajaib', 'Tolong, maaf, permisi, terima kasih', '"Permisi, saya izin lewat di depan Bapak."'],
          ['Fakta vs Fiksi', 'Nyata & teruji vs rekaan/khayalan', 'Matahari terbit di timur (fakta) vs semut berbicara (fiksi)'],
          ['Tanda Kutip ("...")', 'Mengapit petikan ucapan langsung', 'Ayah berkata, "Ayo segera sarapan."'],
          ['Majas Hiperbola', 'Gaya bahasa melebih-lebihkan kesan', '"Suaranya menggelegar membelah angkasa."'],
          ['Kalimat Aktif -> Pasif', 'Subjek pelaku (me-) menjadi penderita (di-)', 'Dina membaca buku -> Buku dibaca oleh Dina.'],
        ],
      },
    ],
    questionNumbers: [7, 15, 16, 17, 18, 23, 24, 25, 29],
  },
  {
    id: 'bi-bab-4',
    number: 4,
    title: 'Senyum di Sekitarku (Kerangka Tulisan, Peta Pikiran & Poster)',
    summary:
      'Sesuai Buku Paket Kemendikbud Bab 4 ("Senyum di Sekitarku"), bab ini melatih siswa menyusun peta pikiran dan kerangka tulisan sebelum mengarang, memahami pesan pada poster layanan masyarakat, serta menyampaikan tanggapan apresiasi secara santun.',
    keyPoints: [
      'Peta pikiran (mind map) memetakan gagasan utama di tengah beserta cabang-cabangnya untuk membantu merencanakan tulisan.',
      'Kerangka tulisan menjaga agar paragraf yang ditulis tetap runtut, jelas, dan tidak melenceng dari topik.',
      'Saat mengamati poster, perhatikan keterpaduan pesan ajakan, ilustrasi gambar, kombinasi warna, dan informasi singkatnya.',
      'Tanggapan apresiasi terhadap karya atau poster disampaikan dengan bahasa yang santun dan menyebutkan kelebihannya.',
    ],
    tables: [
      {
        title: 'Tabel Perencanaan Tulisan & Apresiasi Poster',
        headers: ['Alat / Kegiatan', 'Fungsi Utama'],
        rows: [
          ['Peta Pikiran (Mind Map)', 'Mengelompokkan ide pokok dan ide cabang secara visual sebelum menulis'],
          ['Kerangka Tulisan', 'Menjaga urutan alur karangan agar runtut dan sesuai topik'],
          ['Mengamati Poster', 'Menangkap pesan ajakan, gambar pendukung, warna, dan info singkat'],
        ],
      },
    ],
    questionNumbers: [26, 27, 28, 30],
  },
];

export const META_BAHASA_INDONESIA = mapChapter(
  CHAPTERS_BAHASA_INDONESIA,
  {
    1: 'Ide pokok adalah inti utama pembahasan paragraf. Seluruh kalimat dalam teks bacaan tersebut membahas Raka dan adiknya yang bermain lompat tali di halaman rumah.',
    2: 'Kalimat utama paragraf tersebut terletak di awal paragraf (kalimat pertama), yaitu "Pada hari Minggu pagi, Raka dan adiknya bermain lompat tali di halaman rumah."',
    3: 'Pada kalimat kedua ("Raka mengayunkan tali dengan cepat, sedangkan adiknya melompat dengan gembira"), kata "gembira" adalah kata sifat yang menerangkan perasaan adik. "Tali" dan "halaman" adalah kata benda, sedangkan "mengayunkan" adalah kata kerja.',
    4: 'Raka mengucapkan kata "Tolong" ketika meminta bantuan adiknya untuk merapikan tali ke teras.',
    5: 'Engklek adalah permainan tradisional anak dengan melompat menggunakan satu kaki di atas petak-petak gambar di lantai.',
    6: 'Antonim (lawan kata) dari kata sifat "rajin" adalah "malas".',
    7: 'Kalimat pendukung (penjelas) berfungsi menguraikan, menjelaskan, atau memberi contoh agar ide pokok lebih mudah dipahami.',
    8: 'Pada ilustrasi denah mendatar tersebut, Perpustakaan diapit di tengah-tengah Ruang Guru dan Kelas 3, sehingga letaknya berada di antara Ruang Guru dan Kelas 3.',
    9: 'Kalimat petunjuk/perintah untuk meminta teman melakukan sesuatu diakhiri tanda seru (!) dan berisi arahan yang jelas: "Ambilkan buku cerita yang ada di atas meja itu!"',
    10: 'Sesuai EYD V, huruf kapital wajib dipakai di awal kalimat, nama orang (Dino), nama kota (Surabaya), dan nama hari (Senin).',
    11: 'Kalimat perintah diakhiri dengan tanda baca seru (!).',
    12: 'Menyimak maupun membacakan puisi memperhatikan unsur pelafalan (lafal), intonasi, jeda, irama, dan ekspresi.',
    13: 'Dengan menyimak puisi secara saksama, pendengar dapat memahami tema, perasaan yang diungkapkan penyair, serta pesan atau amanatnya.',
    14: 'Teks naratif (cerita rekaan maupun kisah) disusun oleh unsur tokoh, latar tempat dan waktu, serta alur cerita yang runtut.',
    15: '"Matahari terbit dari arah timur pada pagi hari" merupakan fakta karena sesuai kenyataan alam dan dapat dibuktikan semua orang.',
    16: 'Semut memakai topi daun dan berbicara dengan kupu-kupu adalah peristiwa khayalan pengarang, sehingga termasuk fiksi.',
    17: 'Teks prosedur adalah teks yang memaparkan langkah-langkah melakukan atau membuat sesuatu secara berurutan.',
    18: '"Cara mencuci tangan dengan benar" memiliki urutan langkah dari awal hingga selesai, sehingga tepat ditulis dalam bentuk teks prosedur.',
    19: 'Kalimat tunggal hanya memiliki satu klausa (satu Subjek + satu Predikat, dapat ditambah Objek dan Keterangan), yaitu "Siti (S) membaca (P) buku cerita (O) di ruang tamu (K)." Pilihan lain memakai kata hubung "dan", "sambil", serta "karena" sehingga merupakan kalimat majemuk.',
    20: 'Penulisan huruf tegak bersambung yang baik menuntut bentuk huruf saling tersambung rapi, ukuran huruf konsisten, dan jarak antarkata teratur.',
    21: 'Alur cerita maju bergerak berurutan dari tahap awal (pengenalan), tengah (muncul masalah/konflik), hingga akhir (penyelesaian).',
    22: 'Konflik adalah masalah atau pertentangan yang dialami tokoh dan menjadi penggerak cerita.',
    23: 'Sesuai EYD V, kalimat langsung memisahkan kalimat pengiring dan petikan dengan tanda koma serta mengapit ucapan langsung dengan tanda kutip beserta titik di dalamnya: Ayah berkata, "Ayo segera sarapan."',
    24: 'Majas hiperbola menggunakan ungkapan yang melebih-lebihkan kenyataan untuk memberi kesan kuat, misalnya "suaranya menggelegar membelah angkasa".',
    25: 'Saat hendak berjalan melewati orang yang sedang duduk berbincang, kata ajaib yang santun diucapkan adalah "permisi".',
    26: 'Menyusun kerangka tulisan membantu penulis menjaga agar isi karangan runtut, terstruktur, dan tetap sesuai topik.',
    27: 'Poster memadukan kalimat pesan, ilustrasi gambar, warna, dan informasi singkat untuk menyampaikan ajakan kepada pembaca.',
    28: 'Tanggapan apresiasi yang baik berisi penilaian positif dan santun mengenai keindahan serta kejelasan pesan poster.',
    29: 'Pada kalimat "Buku cerita dibaca oleh Dina", subjek "Buku cerita" dikenai tindakan oleh pelaku dengan predikat berimbuhan di- ("dibaca"), sehingga termasuk kalimat pasif.',
    30: 'Peta pikiran (mind map) menyajikan gagasan utama di tengah beserta cabang-cabangnya untuk merencanakan isi tulisan.',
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
    19: {
      type: 'table',
      title: 'Ilustrasi Perbandingan Pola Kalimat Tunggal vs Majemuk',
      headers: ['Jenis Kalimat', 'Ciri Utama', 'Contoh'],
      rows: [
        ['Kalimat Tunggal', '1 Klausa (S-P / S-P-O-K), tanpa konjungsi gabung', 'Siti membaca buku cerita di ruang tamu.'],
        ['Kalimat Majemuk', '2 Klausa digabung kata hubung (dan / sambil / karena)', 'Ibu memasak sayur dan kakak menyapu teras.'],
      ],
    },
    29: {
      type: 'table',
      title: 'Ilustrasi Perubahan Kalimat Aktif Menjadi Kalimat Pasif',
      headers: ['Jenis Kalimat', 'Subjek (S)', 'Predikat (P)', 'Objek / Pelaku'],
      rows: [
        ['Aktif', 'Dina', 'membaca (me-)', 'buku cerita'],
        ['Pasif (?)', 'Buku cerita', 'dibaca (di-)', 'oleh Dina'],
      ],
      highlightCell: { row: 1, col: 2 },
    },
  }
);

// 2. BAHASA INGGRIS (Buku Paket Kemendikbud "My Next Words Grade 3" Semester 1 + Modul Guru Sidoarjo)
export const CHAPTERS_BAHASA_INGGRIS: SubjectChapter[] = [
  {
    id: 'eng-unit-1',
    number: 1,
    title: 'Greetings, Introductions & Partings',
    summary:
      'Unit ini mengenalkan sapaan sesuai waktu (morning, afternoon, evening, night), cara menanyakan kabar, memperkenalkan nama diri, serta ungkapan berpisah dengan sopan sesuai modul Bahasa Inggris Kelas 3 SD.',
    keyPoints: [
      '"Good morning" diucapkan pada pagi hari; "Good afternoon" pada siang/sore hari; "Good evening" saat menyapa di malam hari; dan "Good night" saat berpisah hendak tidur malam.',
      'Menanyakan kabar menggunakan "How are you?" dan dijawab sopan dengan "I\'m fine, thank you."',
      'Memperkenalkan nama diri menggunakan "My name is ..."; membalas "Nice to meet you." dengan "Nice to meet you, too."',
      'Ungkapan berpisah: "Goodbye", "See you later", dan "See you tomorrow" (sampai jumpa besok).',
    ],
    tables: [
      {
        title: 'Tabel Ungkapan Sapaan & Perpisahan (Greetings & Partings)',
        headers: ['Ungkapan Bahasa Inggris', 'Arti Bahasa Indonesia', 'Keterangan Penggunaan'],
        rows: [
          ['Good morning', 'Selamat pagi', 'Sapaan pada pagi hari'],
          ['Good night', 'Selamat malam / selamat tidur', 'Diucapkan saat hendak beranjak tidur'],
          ['How are you?', 'Apa kabarmu?', 'Dijawab: "I\'m fine, thank you."'],
          ['Nice to meet you.', 'Senang bertemu denganmu.', 'Dijawab: "Nice to meet you, too."'],
          ['See you tomorrow.', 'Sampai jumpa besok.', 'Ungkapan berpisah sampai besok'],
        ],
      },
    ],
    questionNumbers: [5, 6, 7, 8, 25, 29],
  },
  {
    id: 'eng-unit-2',
    number: 2,
    title: 'Food, Meals, Hobbies & Days (My Next Words Units 1–5)',
    summary:
      'Sesuai Buku Paket Kemendikbud "My Next Words Grade 3" Semester 1 (Unit 1–5), unit ini membahas kesukaan makanan dan minuman (like/likes/doesn\'t like), waktu makan (breakfast, lunch, dinner), kosakata hobi, serta urutan nama hari (Monday–Sunday).',
    keyPoints: [
      'Subjek I/You/They/We memakai "like" atau "don\'t like"; subjek tunggal orang ketiga (He/She/Aisyah) memakai "likes" atau "doesn\'t like".',
      'Tiga waktu makan utama: breakfast (sarapan pagi), lunch (makan siang), dan dinner (makan malam).',
      'Kosakata hobi dan aktivitas: play football (bermain sepak bola), ride a bicycle (bersepeda), swimming (berenang), reading a book (membaca buku).',
      'Urutan tujuh hari dalam seminggu: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. "Before" berarti sebelum, sedangkan "after" berarti sesudah.',
    ],
    tables: [
      {
        title: 'Tabel Fokus Bahasa My Next Words Grade 3 (Unit 1–5)',
        headers: ['Topik', 'Pola Kalimat / Kosakata', 'Contoh'],
        rows: [
          ['Like / Likes', 'I/You like ... | He/She/Nama likes ...', 'Aisyah likes fried rice for breakfast.'],
          ['Mealtimes', 'breakfast (pagi), lunch (siang), dinner (malam)', 'I have soup for lunch.'],
          ['Hobbies', 'play football, ride a bicycle, swimming', 'I ride a bicycle after school.'],
          ['Days of the Week', 'Monday -> Tuesday -> ... -> Sunday', 'After Sunday is Monday.'],
        ],
      },
    ],
    questionNumbers: [9, 10, 16, 26, 28],
  },
  {
    id: 'eng-unit-3',
    number: 3,
    title: 'My Family & Origins',
    summary:
      'Unit ini membahas kosakata anggota keluarga inti maupun keluarga besar dalam Bahasa Inggris, ketepatan kata ganti orang (she, he, they), serta menanyakan asal daerah keluarga.',
    keyPoints: [
      'Father (ayah), mother (ibu), brother (saudara laki-laki), sister (saudara perempuan).',
      'Grandfather (kakek), grandmother (nenek), grandparents (kakek dan nenek), uncle (paman), aunt (bibi), cousin (sepupu).',
      '"She" digunakan untuk satu orang perempuan (aunt, mother, sister); "They" digunakan untuk lebih dari satu orang (grandparents).',
      '"Where is ... from?" menanyakan asal daerah dengan kata depan "from" (dari).',
    ],
    tables: [
      {
        title: 'Tabel Kosakata Keluarga & Kata Ganti (Family & Pronouns)',
        headers: ['English Word', 'Arti Indonesia', 'Kata Ganti & Hubungan'],
        rows: [
          ['Grandmother', 'Nenek', "She — Father's or mother's mother"],
          ['Uncle', 'Paman', "He — Father's or mother's brother"],
          ['Aunt', 'Bibi / Tante', 'She — Saudara perempuan orang tua'],
          ['Cousin', 'Sepupu', 'Anak dari paman atau bibi'],
          ['Grandparents', 'Kakek dan nenek', 'They — Bentuk jamak'],
        ],
      },
    ],
    questionNumbers: [11, 12, 13, 14, 15, 27],
  },
  {
    id: 'eng-unit-4',
    number: 4,
    title: 'Rooms in My House & Daily Activities',
    summary:
      'Unit ini mempelajari nama-nama ruangan rumah beserta fungsinya serta kalimat aktivitas sehari-hari di rumah menggunakan bentuk sedang berlangsung (Present Continuous: am/is + verb-ing).',
    keyPoints: [
      'Ruangan rumah: living room (ruang tamu/keluarga), bedroom (kamar tidur), dining room (ruang makan), kitchen (dapur), bathroom (kamar mandi), garage (garasi), garden/backyard (taman/halaman belakang).',
      'Aktivitas di rumah: cooking soup (memasak sup), washing the dishes (mencuci piring), sweeping the floor (menyapu lantai), watering the plants (menyiram tanaman), gardening (berkebun).',
      'Untuk menjawab "What are you doing?", gunakan pola "I am + verb-ing" (contoh: "I am reading a book.").',
    ],
    tables: [
      {
        title: 'Tabel Ruangan Rumah & Aktivitas di Rumah',
        headers: ['Room', 'Arti', 'Kegiatan Umum'],
        rows: [
          ['Living room', 'Ruang tamu / ruang keluarga', 'Watching TV, welcoming guests'],
          ['Bedroom', 'Kamar tidur', 'Sleeping, resting'],
          ['Dining room', 'Ruang makan', 'Eating meals together'],
          ['Kitchen', 'Dapur', 'Cooking soup, washing the dishes'],
          ['Garage', 'Garasi', 'Putting the car or bicycle'],
          ['Garden / Backyard', 'Taman / halaman belakang', 'Gardening, watering the plants'],
        ],
      },
    ],
    questionNumbers: [1, 2, 3, 4, 17, 18, 19, 20, 21, 22, 23, 24, 30],
  },
];

export const META_BAHASA_INGGRIS = mapChapter(
  CHAPTERS_BAHASA_INGGRIS,
  {
    1: 'Pada kalimat kedua teks bacaan tertulis "I am nine years old", sehingga usia Nisa adalah sembilan tahun (Nine years old).',
    2: 'Pada kalimat ketiga teks bacaan tertulis "I live in Sidoarjo", jadi Nisa tinggal di Sidoarjo.',
    3: 'Teks bacaan menyatakan "My mother is cooking soup", sehingga ibu Nisa sedang memasak sup di dapur.',
    4: 'Kalimat terakhir bacaan menjelaskan "...my father is watching TV in the living room", jadi ayah berada di ruang tamu.',
    5: '"Good morning" (selamat pagi) diucapkan pada pagi hari ("morning").',
    6: 'Pertanyaan "How are you?" (Apa kabarmu?) dijawab dengan sopan menggunakan "I\'m fine, thank you."',
    7: 'Untuk memperkenalkan nama diri dalam Bahasa Inggris, kita mengucapkan "My name is ...".',
    8: '"Good night" diucapkan saat berpisah atau sebelum pergi tidur pada malam hari, sedangkan "Good evening" dipakai saat menyapa pada malam hari.',
    9: 'Frasa Bahasa Inggris untuk "bermain sepak bola" adalah "play football".',
    10: '"I ride a bicycle after school." artinya "Saya bersepeda setelah pulang sekolah."',
    11: 'Ibu dari ayah ("father\'s mother") adalah nenek, dalam Bahasa Inggris disebut "grandmother".',
    12: 'Saudara laki-laki dari ibu ("mother\'s brother") adalah paman, disebut "uncle".',
    13: 'Kata ganti "she" merujuk kepada satu orang perempuan. Dari pilihan yang ada, hanya "aunt" (bibi) yang berjenis kelamin perempuan.',
    14: 'Kata ganti "they" (mereka) merujuk pada lebih dari satu orang (jamak), sehingga jawaban yang tepat adalah "grandparents" (kakek dan nenek).',
    15: 'Untuk menanyakan asal daerah seseorang digunakan kata depan "from" dalam kalimat "Where is your grandfather from?".',
    16: 'Sesuai materi waktu makan (Mealtimes) di My Next Words Unit 3, makan pagi sebelum berangkat sekolah disebut "breakfast" (sarapan).',
    17: 'Ruangan tempat kita tidur adalah kamar tidur ("bedroom").',
    18: 'Mobil disimpan atau diparkir di dalam garasi ("garage").',
    19: 'Keluarga biasanya makan bersama di ruang makan ("dining room").',
    20: '"Sweeping the floor" artinya menyapu lantai.',
    21: '"Watering the plants" artinya menyiram tanaman.',
    22: 'Pada kalimat tertulis "...in the kitchen", sehingga saudara laki-laki berada di dapur ("In the kitchen").',
    23: 'Setelah "I am" pada Present Continuous digunakan kata kerja berakhiran -ing yang sesuai dengan objek "a book", yaitu "reading" (sedang membaca).',
    24: 'Kegiatan berkebun ("gardening") dilakukan di taman atau halaman belakang rumah ("garden / backyard").',
    25: '"See you tomorrow" artinya "Sampai jumpa besok".',
    26: 'Sesuai tata bahasa My Next Words Unit 2, subjek tunggal orang ketiga ("Aisyah") membutuhkan akhiran -s pada kata kerja suka menjadi "likes".',
    27: 'Kata "cousin" dalam Bahasa Indonesia berarti "sepupu" (anak dari paman atau bibi).',
    28: 'Sesuai My Next Words Unit 5 tentang urutan hari, hari setelah Minggu ("Sunday") adalah Senin ("Monday").',
    29: 'Ungkapan "Nice to meet you." dibalas dengan "Nice to meet you, too."',
    30: '"Living room" (ruang tamu) adalah nama bagian ruangan di dalam rumah, sedangkan pilihan lainnya bukan nama ruangan.',
  },
  {
    17: {
      type: 'floorplan',
      title: 'Ilustrasi Ruangan Rumah (Parts of the House)',
      rooms: [
        { label: 'Living Room' },
        { label: 'Bedroom (Sleep)' },
        { label: 'Kitchen' },
        { label: 'Garage' },
      ],
    },
    28: {
      type: 'flow',
      title: 'Urutan Hari (Days of the Week)',
      steps: [
        { label: 'Friday' },
        { label: 'Saturday' },
        { label: 'Sunday' },
        { label: '?', isUnknown: true },
      ],
    },
  }
);

// 3. BASA JAWA (Tantri Basa Klas 3 Jatim & Modul Kurikulum Merdeka Jawa Timur / Sidoarjo)
export const CHAPTERS_BASA_JAWA: SubjectChapter[] = [
  {
    id: 'jawa-bab-1',
    number: 1,
    title: 'Dongeng (Fabel, Legenda, Mite, Sage) lan Unsur Crita',
    summary:
      'Wulangan iki nyinaoni pangerten lan titikan dongeng minangka crita rakyat lisan, jinise dongeng (fabel, legenda, mite, sage), unsur intrinsik crita (paraga, watak, latar, pitutur luhur), sarta cara nyritakake dongeng nganggo intonasi kang trep.',
    keyPoints: [
      'Dongeng yaiku crita rakyat fiktif (ora nyata) kang diwarisake kanthi lisan saka generasi siji menyang generasi sabanjure.',
      'Jinise dongeng: Fabel (paragane kewan, tuladha: Kancil lan Baya), Legenda (asal-usul papan, tuladha: Rawa Pening), Mite (gegayutan karo kapercayan/alam gaib), lan Sage (crita sejarah dicampur rekaan).',
      'Latar nuduhake wektu, papan panggonan, lan swasana kedadeyan ing crita.',
      'Intonasi yaiku munggah-mudhuning swara utawa lagu ukara nalika maca lan nyritakake dongeng.',
    ],
    tables: [
      {
        title: 'Tabel Jinise Dongeng ing Basa Jawa',
        headers: ['Jinise Dongeng', 'Tegese Baku', 'Tuladha'],
        rows: [
          ['Fabel', 'Dongeng kang paragane kewan bisa guneman kaya manungsa', 'Kancil lan Baya'],
          ['Legenda', 'Dongeng kang nyritakake asal-usul sawijining papan', 'Asal-usul Rawa Pening'],
          ['Mite', 'Dongeng babagan kapercayan, dewa, utawa alam gaib', 'Dewi Sri'],
          ['Sage', 'Dongeng adhedhasar crita sejarah kang dicampur rekaan', 'Jaka Tingkir'],
        ],
      },
    ],
    questionNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
  {
    id: 'jawa-bab-2',
    number: 2,
    title: 'Jinise Tembung & Pola Ukara (J–W–L–K)',
    summary:
      'Wulangan iki nerangake jinise tembung baku ing Basa Jawa (aran, kriya, kahanan, wilangan, sesulih) sarta perangan pola ukara (Jejer, Wasesa, Lesan, Katrangan) miturut modul Basa Jawa Jawa Timur.',
    keyPoints: [
      'Tembung aran (kata benda: buku, Ibu, latar); Tembung kriya (kata kerja: mlaku, mangan, nulis); Tembung kahanan (kata sifat: gedhe, apik, sregep).',
      'Tembung wilangan nuduhake cacah utawa jumlah (siji, loro, telu, akeh); Tembung sesulih yaiku tembung ganti wong (aku, kowe, dheweke).',
      'Pola ukara baku: Jejer (pelaku/subjek), Wasesa (pakaryan/predikat), Lesan (sing dikenani pakaryan/objek), lan Katrangan (wektu, papan, utawa cara).',
    ],
    tables: [
      {
        title: 'Tabel Pola Ukara Basa Jawa (J – W – L – K)',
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
    title: 'Teks Eksposisi, Teks Prosedur lan Geguritan (Tantri Basa)',
    summary:
      'Wulangan iki mbedakake teks eksposisi kang njlentrehake fakta utawa informasi logis karo teks prosedur kang nuduhake urutan langkah kegiatan, sarta ngenalake geguritan (puisi Jawa modern) ing buku Tantri Basa Klas 3.',
    keyPoints: [
      'Teks eksposisi ancase menehi informasi utawa njlentrehake kawruh/fakta kanthi cetha lan logis.',
      'Struktur umum teks eksposisi dumadi saka pambuka (bab kang dirembug), isi (katrangan/alasan), lan panutup (dudutan).',
      'Teks prosedur isine urutan langkah nindakake kegiatan nganggo tembung panuduh urutan (pisanan, banjur, sabanjure, pungkasan).',
      'Ing buku Tantri Basa Klas 3, geguritan yaiku puisi Jawa modern kang ora kaiket guru gatra, guru wilangan, lan guru lagu.',
    ],
    tables: [
      {
        title: 'Tabel Bedane Teks Eksposisi vs Teks Prosedur',
        headers: ['Aspek', 'Teks Eksposisi', 'Teks Prosedur'],
        rows: [
          ['Ancas (Tujuan)', 'Menehi informasi lan njlentrehake fakta', 'Nuduhake langkah-langkah kegiatan kanthi urut'],
          ['Struktur / Ciri', 'Pambuka – Isi – Panutup', 'Nganggo tembung urutan: pisanan, banjur, pungkasan'],
          ['Tuladha', 'Manfaat ngirit energi listrik lan banyu', 'Cara nandur kembang ing pot'],
        ],
      },
    ],
    questionNumbers: [21, 22, 23, 24, 25, 26, 27],
  },
  {
    id: 'jawa-bab-4',
    number: 4,
    title: 'Gemi Energi, Mangsa lan Unggah-Ungguh Pacelathon',
    summary:
      'Wulangan iki nglatih tumindak gemi (irit) energi listrik, banyu, lan BBM ing omah, ngenalake unggah-ungguh basa Ngoko-Krama ing pacelathon (Tantri Basa Wulangan 2 & 3), sarta tata krama maragakake pacelathon ing ngarep kelas.',
    keyPoints: [
      'Gemi tegese irit utawa ora boros: mateni lampu lan televisi yen ora digunakake, sarta nutup kran banyu sawise rampung.',
      'Kanggo jarak cedhak luwih gemi lan sehat yen mlaku utawa numpak sepedha.',
      'Ing Tantri Basa Klas 3 Wulangan 3 (Mangsa): ana mangsa ketiga (kemarau, sumur asat) lan mangsa rendheng (penghujan).',
      'Unggah-ungguh basa ing pacelathon marang wong tuwa nganggo Krama Alus (tuladha: mangan -> dhahar, turu -> sare, lunga -> tindak) lan maragakake kudu nggatekake pocapan, polatan (mimik), solah bawa, lan ekspresi.',
    ],
    tables: [
      {
        title: 'Tabel Tumindak Gemi Energi & Unggah-Ungguh Ngoko–Krama',
        headers: ['Materi', 'Tuladha Ngoko / Tumindak Boros', 'Tuladha Krama / Tumindak Gemi'],
        rows: [
          ['Gemi Listrik', 'Nguripake lampu nalika awan padhang', 'Mateni lampu lan TV yen ora digunakake'],
          ['Gemi Banyu', 'Njarake kran banyu mili terus', 'Nutup kran banyu sawise dienggo'],
          ['Unggah-ungguh', 'Mangan, turu, lunga, omah (Ngoko)', 'Dhahar, sare, tindak, griya/dalem (Krama)'],
        ],
      },
    ],
    questionNumbers: [19, 20, 28, 30],
  },
];

export const META_BASA_JAWA = mapChapter(
  CHAPTERS_BASA_JAWA,
  {
    1: 'Crita Kancil lan Baya paragane kewan kang bisa guneman lan tumindak kaya manungsa, mula kalebu jinise dongeng fabel.',
    2: 'Ing wacan kasebut, Kancil dadi tokoh utama (paraga utama) kang mimpin lakune crita saka wiwitan nganti pungkasan.',
    3: 'Ukara katelu nyethakake "Baya sing gampang diapusi gelem jejer", mula watake Baya yaiku gampang diapusi.',
    4: 'Pitutur luhur (amanat) saka crita Kancil lan Baya yaiku kita aja seneng ngapusi wong liya kaya tumindake Kancil.',
    5: 'Dongeng minangka crita rakyat kang diwarisake kanthi lisan saka generasi siji menyang generasi sabanjure.',
    6: 'Titikan utama dongeng yaiku critane fiktif (rekaan/imajinasi) utawa ora nyata kedadeyane.',
    7: 'Legenda yaiku dongeng kang nyritakake asal-usul sawijining papan panggonan utawa kedadeyan alam (tuladha: Asal-usul Rawa Pening).',
    8: 'Sage yaiku dongeng kang adhedhasar crita sejarah nanging dicampuri unsur rekaan utawa kapercayan rakyat.',
    9: 'Latar (setting) ing crita yaiku katrangan babagan wektu, papan panggonan, lan swasana kedadeyan.',
    10: 'Intonasi yaiku munggah-mudhuning lagu swara nalika nyritakake dongeng miturut swasana crita, dene polatan iku ekspresi rai.',
    11: 'Tembung aran yaiku tembung kang nyebutake jeneng barang, papan, kewan, utawa uwong (kata benda).',
    12: '"Mlaku", "mangan", lan "nulis" nuduhake pakaryan utawa tumindak, mula diarani tembung kriya (kata kerja).',
    13: '"Gedhe", "apik", lan "sregep" nuduhake kahanan utawa sipat barang/wong, mula diarani tembung kahanan (kata sifat).',
    14: 'Tembung wilangan yaiku tembung kang nuduhake jumlah utawa cacah (tuladha: siji, loro, sepuluh).',
    15: '"Aku", "kowe", lan "dheweke" minangka kata ganti wong kang diarani tembung sesulih.',
    16: 'Ing ukara "Ibu masak sayur ing pawon", "Ibu" minangka pelaku sing nindakake pakaryan, mula dadi Jejer (subjek).',
    17: 'Ing ukara "Bapak maca buku", tembung "maca" nuduhake pakaryan sing ditindakake Jejer, mula dadi Wasesa (predikat).',
    18: 'Perangan ukara kang nerangake wektu, papan panggonan, utawa cara diarani Katrangan (tuladha: ing pawon, esuk-esuk).',
    19: 'Gemi listrik ing omah katon saka pakulinan mateni lampu utawa piranti listrik nalika ora digunakake.',
    20: 'Kanggo jarak cedhak, mlaku utawa numpak sepedha luwih gemi energi (ora ngentekake BBM) lan nyehatake awak.',
    21: 'Teks eksposisi yaiku teks kang njlentrehake informasi utawa kawruh kanthi cetha lan logis.',
    22: 'Ancase (tujuane) teks eksposisi yaiku menehi informasi utawa njlentrehake fakta supaya pamaca tambah kawruhe.',
    23: 'Struktur baku teks eksposisi dumadi saka pambuka (bab kang dirembug), isi (panjelasan lan fakta), lan panutup (dudutan).',
    24: 'Teks prosedur yaiku teks kang isine langkah-langkah nindakake sawijining kegiatan kanthi urut.',
    25: 'Teks prosedur migunakake tembung panuduh urutan kayata "pisanan" (pertama), "banjur" (lalu), lan "pungkasan" (terakhir).',
    26: '"Cara nandur kembang" ngemot langkah-langkah urut wiwit nyiapake pot nganti nyiram tanduran, mula kalebu teks prosedur.',
    27: 'Bedane teks prosedur lan teks eksposisi yaiku teks prosedur isine urutan cara nindakake sawijining kegiatan saka wiwitan nganti rampung.',
    28: 'Nutup kran banyu nalika ora digunakake kalebu tumindak gemi (ngirit) banyu supaya banyu ora mubazir.',
    29: 'Ing ukara "Adhik nyapu latar", "Adhik" = Jejer (pelaku), "nyapu" = Wasesa (pakaryan), lan "latar" = Lesan (objek kang disapu, dudu katrangan papan amarga ora nganggo tembung ancer-ancer "ing").',
    30: 'Nalika maragakake pacelathon ing ngarep kelas, kita kudu nggatekake pocapan kang cetha, polatan (mimik rai), solah bawa (gerak awak), lan ekspresi kang trep.',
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

// 4. IPAS (Buku Paket Kemendikbud Kurikulum Merdeka IPAS Kelas 3 SD & Modul Guru Sidoarjo)
export const CHAPTERS_IPAS: SubjectChapter[] = [
  {
    id: 'ipas-bab-1',
    number: 1,
    title: 'Pancaindra Manusia & Cara Merawatnya',
    summary:
      'Bab ini mempelajari lima alat indra manusia (mata, telinga, hidung, lidah, dan kulit), bagian utama beserta fungsinya masing-masing, serta cara menjaga kesehatan pancaindra dalam kehidupan sehari-hari.',
    keyPoints: [
      'Mata (indra penglihatan): melihat benda, warna, bentuk, dan gerakan; rawat dengan membaca di tempat terang serta menjaga jarak layar.',
      'Telinga (indra pendengaran): daun telinga berbentuk corong untuk menangkap gelombang suara.',
      'Hidung (indra penciuman): mencium bau; jaga kebersihan hidung dengan lembut dan hindari bau menyengat.',
      'Lidah (indra pengecap): memiliki bintil-bintil pengecap (papila) di permukaannya untuk merasakan manis, asin, asam, pahit, dan gurih (umami).',
      'Kulit (indra peraba): memiliki ujung saraf perasa panas, dingin, kasar, halus, dan nyeri; dirawat dengan mandi teratur serta menghindari paparan sinar matahari terik berlebihan.',
    ],
    tables: [
      {
        title: 'Tabel 5 Pancaindra Manusia, Bagian Penting & Cara Merawatnya',
        headers: ['Pancaindra', 'Bagian Utama', 'Fungsi Utama', 'Cara Merawat'],
        rows: [
          ['Mata', 'Kornea, lensa, pupil, retina', 'Melihat benda, warna, bentuk, gerakan', 'Membaca di tempat terang, jaga jarak pandang'],
          ['Telinga', 'Daun telinga (bentuk corong), gendang telinga', 'Menangkap gelombang suara & keseimbangan', 'Bersihkan telinga luar secara lembut, hindari suara bising'],
          ['Hidung', 'Lubang hidung, selaput lendir, saraf pembau', 'Mencium aroma/bau & menyaring udara', 'Jaga kebersihan, hindari bau menyengat/asap'],
          ['Lidah', 'Papila pengecap di seluruh permukaan lidah', 'Mengecap manis, asin, asam, pahit, dan gurih (umami)', 'Sikat gigi/lidah lembut, hindari makanan terlalu panas'],
          ['Kulit', 'Saraf-saraf perasa pada lapisan kulit', 'Merasakan sentuhan, panas, dingin, kasar, halus', 'Mandi teratur dan lindungi dari terik berlebih'],
        ],
      },
    ],
    questionNumbers: [1, 2, 5, 6, 7, 8, 9, 10, 26],
  },
  {
    id: 'ipas-bab-2',
    number: 2,
    title: 'Sejarah, Peran & Interaksi dalam Keluarga',
    summary:
      'Bab ini mengajak siswa mengenal sejarah dan silsilah keluarga melalui penuturan orang tua atau kakek-nenek, memahami peran serta tanggung jawab anggota keluarga, dan membangun interaksi yang rukun.',
    keyPoints: [
      'Sejarah dan silsilah keluarga dapat diketahui dengan bertanya kepada orang tua, kakek, atau nenek serta mengamati foto dan catatan keluarga.',
      'Orang tua (ayah dan ibu) berperan memberi kasih sayang, mendidik, melindungi, dan mencari nafkah untuk kebutuhan keluarga.',
      'Kakek dan nenek sering berperan memberi nasihat bijak serta mewariskan kisah pengalaman masa lalu keluarga.',
      'Anak menunjukkan kepedulian di rumah dengan belajar sungguh-sungguh, membantu pekerjaan rumah sesuai kemampuan, saling menyapa, dan makan bersama.',
    ],
    tables: [
      {
        title: 'Tabel Peran Anggota Keluarga dalam Kehidupan Sehari-hari',
        headers: ['Anggota Keluarga', 'Peran dan Tanggung Jawab'],
        rows: [
          ['Ayah & Ibu (Orang Tua)', 'Memberi kasih sayang, mendidik karakter, melindungi, dan mencari nafkah'],
          ['Kakek & Nenek', 'Memberi nasihat bijak dan menceritakan sejarah serta tradisi keluarga'],
          ['Anak', 'Belajar sungguh-sungguh, menghormati orang tua, dan membantu pekerjaan rumah'],
        ],
      },
    ],
    questionNumbers: [11, 17, 18, 25, 28],
  },
  {
    id: 'ipas-bab-3',
    number: 3,
    title: 'Siklus Hidup Makhluk Hidup (Manusia, Hewan & Tumbuhan)',
    summary:
      'Sesuai Buku Paket IPAS Kelas 3 Kurikulum Merdeka Kemendikbud Bab "Ayo, Mengenal Siklus pada Makhluk Hidup", bab ini membahas pertumbuhan manusia (bayi hingga lansia), daur hidup hewan (metamorfosis sempurna, tidak sempurna, metamorfosis katak, serta tanpa metamorfosis), dan siklus hidup tumbuhan berbiji.',
    keyPoints: [
      'Siklus hidup manusia: bayi -> anak-anak (mulai sekolah, bermain, dan belajar hal baru) -> remaja -> dewasa -> lanjut usia (lansia).',
      'Metamorfosis sempurna pada serangga (kupu-kupu, nyamuk) memiliki 4 tahap termasuk fase kepompong (pupa): telur -> ulat/larva -> kepompong/pupa -> dewasa.',
      'Metamorfosis tidak sempurna pada serangga (belalang, kecoak) tidak melewati fase kepompong: telur -> nimfa -> dewasa.',
      'Metamorfosis katak (amfibi): telur -> berudu/kecebong (bernapas dengan insang) -> katak muda -> katak dewasa (bernapas dengan paru-paru dan kulit), mengalami perubahan bentuk drastis tanpa fase kepompong.',
      'Hewan tanpa metamorfosis (kucing, ayam, kambing) bentuk anaknya sejak lahir/menetas sudah menyerupai induknya; tumbuhan berbiji (kacang hijau, jagung) tumbuh dari biji -> kecambah -> tumbuhan muda -> tumbuhan dewasa berbunga dan menghasilkan biji baru.',
    ],
    tables: [
      {
        title: 'Tabel Klasifikasi Siklus Hidup Hewan & Tumbuhan (Ilmiah & Kurikulum Merdeka)',
        headers: ['Kelompok Makhluk Hidup', 'Jenis Siklus Hidup', 'Urutan Tahapan'],
        rows: [
          ['Kupu-kupu, Nyamuk', 'Metamorfosis Sempurna (4 tahap, ada kepompong/pupa)', 'Telur -> Ulat (Larva) -> Kepompong (Pupa) -> Dewasa'],
          ['Belalang, Kecoak', 'Metamorfosis Tidak Sempurna (3 tahap, tanpa kepompong)', 'Telur -> Nimfa -> Dewasa'],
          ['Katak (Amfibi)', 'Metamorfosis Amfibi (perubahan drastis tanpa kepompong)', 'Telur -> Berudu -> Katak muda -> Katak dewasa'],
          ['Kucing, Kambing, Ayam', 'Tanpa Metamorfosis (bentuk muda mirip induk)', 'Anak / Anakan -> Muda -> Dewasa'],
          ['Kacang Hijau, Jagung', 'Siklus Hidup Tumbuhan Berbiji', 'Biji -> Kecambah -> Tumbuhan muda -> Dewasa berbunga & berbiji'],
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
      'Bab ini membantu siswa mengenali perubahan sosial dan budaya di masyarakat—seperti perkembangan alat komunikasi, alat transportasi, dan permainan anak—serta menumbuhkan sikap bijak menghadapi perkembangan zaman.',
    keyPoints: [
      'Perubahan alat komunikasi: dahulu banyak memakai surat kertas atau kentongan, kini memakai telepon genggam (HP) dan pesan daring.',
      'Transportasi masa lalu yang masih dikenal hingga kini antara lain sepeda kayuh, becak, dan delman; kini dilengkapi kereta cepat dan pesawat modern.',
      'Permainan anak berubah dari permainan tradisional (petak umpet, engklek, congklak) ke permainan digital di gawai karena perkembangan teknologi.',
      'Cara hidup masyarakat berubah seiring kemajuan teknologi, pendidikan, dan kebutuhan hidup; kita harus menghargai warisan masa lalu sekaligus beradaptasi dengan bijak.',
    ],
    tables: [
      {
        title: 'Tabel Perbandingan Kehidupan Masa Lalu vs Masa Kini',
        headers: ['Bidang Kehidupan', 'Masa Lalu', 'Masa Kini'],
        rows: [
          ['Komunikasi', 'Surat kertas, telegram, kentongan', 'Telepon genggam (HP), pesan daring'],
          ['Transportasi', 'Sepeda, becak, delman', 'Sepeda motor, mobil listrik, kereta cepat'],
          ['Permainan Anak', 'Petak umpet, congklak, engklek', 'Permainan digital di gawai (tetap lestarikan permainan tradisional)'],
        ],
      },
    ],
    questionNumbers: [12, 13, 14, 27, 29],
  },
];

export const META_IPAS = mapChapter(
  CHAPTERS_IPAS,
  {
    1: 'Hidung berfungsi sebagai indra penciuman (pembau) untuk menangkap aroma di udara.',
    2: 'Telinga merupakan indra pendengaran yang menangkap getaran suara burung berkicau.',
    3: 'Berdasarkan teks bacaan, Dina melihat ulat (fase larva kupu-kupu) menempel pada daun di kebun belakang.',
    4: 'Daur hidup kupu-kupu termasuk metamorfosis sempurna dengan empat tahap: telur – ulat (larva) – kepompong (pupa) – kupu-kupu dewasa.',
    5: 'Mata adalah indra penglihatan yang berfungsi mengenali benda, warna, bentuk, cahaya, dan gerakan.',
    6: 'Membaca di tempat dengan penerangan cukup dan menjaga jarak pandang layar mencegah mata lelah dan menjaga kesehatan penglihatan.',
    7: 'Daun telinga berbentuk seperti corong untuk mengumpulkan dan mengarahkan gelombang suara masuk ke saluran telinga.',
    8: 'Permukaan lidah memiliki bintil pengecap (papila) yang peka terhadap lima rasa dasar: manis, asin, asam, pahit, dan gurih (umami).',
    9: 'Kulit berfungsi sebagai indra peraba karena dilengkapi ujung-ujung saraf perasa yang peka terhadap sentuhan, suhu, dan tekanan.',
    10: 'Merawat hidung dilakukan dengan membersihkan secara lembut (tidak mengorek keras) dan menghindari paparan bau menyengat atau asap berbahaya.',
    11: 'Sejarah keluarga dapat diketahui dari penuturan orang tua, kakek, atau nenek serta dokumentasi keluarga.',
    12: 'Perkembangan teknologi mengubah komunikasi jarak jauh dari surat tertulis yang membutuhkan waktu lama menjadi pesan instan melalui telepon genggam.',
    13: 'Becak dan sepeda merupakan alat transportasi tradisional masa lalu yang masih dikenal dan digunakan hingga masa kini.',
    14: 'Kemajuan teknologi, meningkatnya pendidikan, dan berkembangnya kebutuhan hidup mendorong perubahan cara hidup masyarakat.',
    15: 'Dalam siklus hidup manusia, setelah melewati masa bayi, individu tumbuh memasuki masa anak-anak.',
    16: 'Ciri masa anak-anak adalah mulai bersekolah, aktif bermain, serta belajar berbagai pengetahuan dan keterampilan baru.',
    17: 'Orang tua berperan mendidik, memberikan kasih sayang, melindungi, serta memenuhi kebutuhan nafkah keluarga.',
    18: 'Anak menunjukkan sikap peduli di keluarga dengan belajar sungguh-sungguh dan membantu pekerjaan rumah sesuai kemampuannya.',
    19: 'Kupu-kupu adalah serangga yang mengalami metamorfosis sempurna karena melalui 4 tahap lengkap termasuk fase kepompong (pupa): telur – ulat – kepompong – dewasa.',
    20: 'Siklus hidup katak dimulai dari telur di air, menetas menjadi berudu (kecebong) yang bernapas dengan insang, tumbuh menjadi katak muda berkaki, lalu menjadi katak dewasa.',
    21: 'Kucing melahirkan anak dengan bentuk tubuh yang sejak lahir sudah menyerupai induknya, sehingga tidak mengalami metamorfosis.',
    22: 'Tumbuhan berbiji seperti kacang hijau dan jagung memulai siklus hidupnya dari biji yang ditanam di media tanah lembap.',
    23: 'Setelah biji berkecambah menumbuhkan akar dan tunas daun pertama, tumbuhan berkembang ke tahap tumbuhan muda.',
    24: 'Tumbuhan dewasa mampu berbunga dan menghasilkan biji baru untuk memperbanyak keturunan dan melanjutkan siklus hidupnya.',
    25: 'Interaksi harmonis di rumah terwujud melalui kebiasaan saling menyapa, makan bersama, dan bekerja sama membantu pekerjaan rumah.',
    26: 'Mandi secara teratur menjaga kebersihan kulit dari keringat dan kuman, serta tabir surya/pakaian melindungi kulit dari paparan terik berlebih.',
    27: 'Kemajuan teknologi membuat banyak anak kini memainkan permainan digital di gawai, sementara permainan tradisional seperti petak umpet dan congklak tetap perlu dilestarikan.',
    28: 'Kakek dan nenek di keluarga berperan memberikan nasihat bijak serta membagikan kisah sejarah keluarga di masa lalu.',
    29: 'Sikap bijak terhadap perubahan zaman adalah menghargai nilai baik dari masa lalu sekaligus mau belajar dan beradaptasi secara positif dengan perkembangan masa kini.',
    30: 'Kacang hijau dan jagung adalah tumbuhan berbiji yang siklus hidupnya berawal dari biji.',
  },
  {
    4: {
      type: 'flow',
      title: 'Ilustrasi Alur Metamorfosis Sempurna Kupu-kupu',
      steps: [
        { label: 'Telur' },
        { label: 'Ulat (Larva)' },
        { label: 'Kepompong (Pupa)' },
        { label: 'Kupu-kupu (?)' },
      ],
    },
    20: {
      type: 'flow',
      title: 'Ilustrasi Siklus Hidup Katak (Amfibi)',
      steps: [
        { label: 'Telur' },
        { label: 'Berudu (Insang)' },
        { label: 'Katak Muda' },
        { label: 'Katak Dewasa (Paru-paru & Kulit)' },
      ],
    },
  }
);
