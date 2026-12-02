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

// 1. BAHASA INDONESIA (Buku Paket Kemendikbud "Kawan Seiring" Kelas 3 SD Semester 1 + EYD V + Modul Sidoarjo)
export const CHAPTERS_BAHASA_INDONESIA: SubjectChapter[] = [
  {
    id: 'bi-bab-1',
    number: 1,
    title: 'Ayo, Main! (Ide Pokok, Kata Sifat, Denah vs Peta & EYD V)',
    summary: 'Menguasai gagasan paragraf, kata sifat (sinonim-antonim), perbedaan denah-peta, serta ejaan kapital dan tanda baca EYD V.',
    keyPoints: [
      'Ide pokok inti paragraf ada pada kalimat utama (awal/akhir); kata sifat menerangkan keadaan (sinonim = sama, antonim >< lawan).',
      'Denah menggambarkan letak ruang sempit, peta menggambarkan wilayah luas berskala; gunakan huruf kapital & tanda baca (. ? ! ,) sesuai EYD V.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 1: Gagasan, Kosakata, Denah & EYD V',
        headers: ['Materi', 'Pengertian & Aturan (Hafalan 1 Tarikan Napas)', 'Contoh Baku'],
        rows: [
          ['Ide Pokok', 'Gagasan inti pembahas seluruh paragraf (termuat di kalimat utama).', 'Raka & adik bermain lompat tali.'],
          ['Kalimat Utama', 'Kalimat berisi topik pokok paragraf (umumnya di awal paragraf).', 'Kalimat pertama pada bacaan 1.'],
          ['Kata Sifat', 'Kata yang menerangkan keadaan, sifat, atau perasaan tokoh.', 'gembira, cepat, rajin, ramah'],
          ['Sinonim & Antonim', 'Sinonim = persamaan makna (=) | Antonim = lawan kata (><).', 'gembira = senang | rajin >< malas'],
          ['Permainan Tradisional', 'Permainan ketangkasan & kerja sama yang dimainkan secara aman.', 'Engklek (1 kaki), lompat tali, Pulau Kursi'],
          ['Denah vs Peta', 'Denah = gambar letak area sempit | Peta = wilayah luas berskala.', 'Denah ruang kelas vs Peta Pulau Jawa'],
          ['Huruf Kapital (EYD V)', 'Dipakai di awal kalimat, nama orang, nama kota, nama hari/bulan.', 'Dino pergi ke Surabaya hari Senin.'],
          ['Tanda Baca (. ? ! ,)', 'Berita (.), tanya (?), perintah/seru (!), rincian (,).', '"Ambilkan buku cerita di meja itu!"'],
        ],
      },
    ],
    questionNumbers: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11],
  },
  {
    id: 'bi-bab-2',
    number: 2,
    title: 'Kawan Seiring (Puisi, Cerita Naratif & Kalimat Tunggal)',
    summary: 'Memahami teknik baca puisi, unsur cerita naratif (tokoh, latar, alur, konflik), kalimat tunggal S-P-O-K, dan tegak bersambung.',
    keyPoints: [
      'Baca puisi dengan lafal, intonasi, jeda, irama, dan ekspresi; cerita naratif memiliki tokoh, latar, alur maju (awal-tengah-akhir), dan konflik.',
      'Kalimat tunggal hanya punya 1 klausa (1 Subjek + 1 Predikat + O/K) tanpa konjungsi gabung dua peristiwa.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 2: Puisi, Teks Naratif & Struktur Kalimat',
        headers: ['Materi', 'Pengertian & Ciri Utama (Hafalan 1 Tarikan Napas)', 'Contoh Baku'],
        rows: [
          ['Membaca Puisi', 'Perhatikan lafal jelas, intonasi, jeda, irama, dan ekspresi wajah.', 'Puisi "Lagu Istimewa" (Eugenia Rakhma)'],
          ['Teks Naratif', 'Cerita berurutan berisi tokoh, watak, latar tempat-waktu, & amanat.', 'Cerpen persahabatan "Istana Kue"'],
          ['Alur Maju & Konflik', 'Alur maju: awal – tengah – akhir | Konflik: masalah penggerak cerita.', 'Kue hampir rusak lalu dibuat bersama'],
          ['Kalimat Tunggal', '1 klausa (1 Subjek + 1 Predikat, boleh + Objek/Keterangan).', 'Siti membaca buku cerita di ruang tamu.'],
          ['Kalimat Majemuk', '2 klausa digabung kata hubung (dan, sambil, karena).', 'Ibu memasak sayur dan kakak menyapu.'],
          ['Tegak Bersambung', 'Huruf bersambung rapi dengan ukuran konsisten dan spasi jelas.', 'Menulis rapi di buku tulis bergaris'],
        ],
      },
    ],
    questionNumbers: [12, 14, 19, 20, 21, 22],
  },
  {
    id: 'bi-bab-3',
    number: 3,
    title: 'Pengobar Semangat (ADiKSiMBa, Wawancara, Fakta-Fiksi & Pasif)',
    summary: 'Menguasai kata tanya ADiKSiMBa, wawancara, fakta vs fiksi, teks prosedur, tanda kutip, majas hiperbola, dan kalimat pasif.',
    keyPoints: [
      'ADiKSiMBa (Apa, Di mana, Kapan, Siapa, Mengapa = sebab, Bagaimana); wawancara = pewawancara + narasumber + 4 kata ajaib.',
      'Fakta = nyata | Fiksi = khayalan; tanda kutip ("...") apit ucapan langsung; kalimat aktif (me-) berubah jadi pasif (di-).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 3: ADiKSiMBa, Fakta-Fiksi, Majas & Pasif',
        headers: ['Materi', 'Pengertian & Aturan (Hafalan 1 Tarikan Napas)', 'Contoh Baku'],
        rows: [
          ['Kalimat Pendukung', 'Kalimat penjelas yang memerinci gagasan ide pokok paragraf.', 'Menjelaskan cara Raka mengayun tali'],
          ['Kata Tanya ADiKSiMBa', 'Apa, Di mana, Kapan, Siapa, Mengapa (sebab), Bagaimana (cara).', 'Mengapa tanaman harus disiram tiap hari?'],
          ['Wawancara & Kata Ajaib', 'Pewawancara (penanya) vs Narasumber (pemberi info) + santun.', 'Tolong, maaf, permisi, terima kasih'],
          ['Fakta vs Fiksi', 'Fakta = kenyataan terbukti | Fiksi = kisah khayalan pengarang.', 'Nelayan mendayung (fakta) vs Semut kapten'],
          ['Teks Prosedur', 'Teks berisi urutan langkah kegiatan dari awal sampai selesai.', 'Cara mencuci tangan memakai sabun'],
          ['Tanda Kutip ("...")', 'Mengapit ucapan langsung tokoh setelah pengiring bertanda koma.', 'Ayah berkata, "Ayo segera sarapan."'],
          ['Majas Hiperbola', 'Gaya bahasa melebih-lebihkan kenyataan agar terdengar kuat.', '"Suaranya menggelegar membelah angkasa."'],
          ['Aktif (me-) -> Pasif (di-)', 'Objek jadi subjek dan predikat berimbuhan me- berubah menjadi di-.', 'Buku cerita dibaca oleh Dina.'],
        ],
      },
    ],
    questionNumbers: [7, 13, 15, 16, 17, 18, 23, 24, 25, 29],
  },
  {
    id: 'bi-bab-4',
    number: 4,
    title: 'Senyum di Sekitarku (Bahri Nelayan Cilik, Peta Pikiran & Poster)',
    summary: 'Memahami kosakata bahari "Bahri Nelayan Cilik", menyusun peta pikiran dan kerangka tulisan, serta mengapresiasi poster.',
    keyPoints: [
      'Nakhoda berarti pemimpin/kapten kapal, dayung berarti alat pengayuh perahu; peta pikiran & kerangka menjaga karangan runtut.',
      'Apresiasi poster dilakukan dengan bahasa santun sambil mencermati pesan ajakan, gambar, warna, dan informasi singkat.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 4: Kosakata Bahari, Rancangan Teks & Poster',
        headers: ['Materi', 'Pengertian & Fungsi Utama (Hafalan 1 Tarikan Napas)', 'Contoh / Penerapan'],
        rows: [
          ['Kosakata Bahari', 'Nakhoda = pemimpin/kapten kapal | Dayung = pengayuh perahu.', 'Bacaan "Bahri Nelayan Cilik"'],
          ['Peta Pikiran (Mind Map)', 'Bagan bercabang dengan ide utama di tengah untuk rencana karangan.', 'Menentukan topik dan cabang subtopik'],
          ['Kerangka Tulisan', 'Rancangan urutan isi paragraf agar tulisan runtut dan terarah.', 'Menjaga pembuka, isi, dan penutup padu'],
          ['Poster & Apresiasi', 'Cermati pesan ajakan, gambar, warna; beri pujian santun & objektif.', '"Poster ini menarik dan pesannya jelas."'],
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

// 2. BAHASA INGGRIS (Buku Paket Kemendikbud "My Next Words Grade 3" Semester 1 + Modul Guru Sidoarjo)
export const CHAPTERS_BAHASA_INGGRIS: SubjectChapter[] = [
  {
    id: 'eng-unit-1',
    number: 1,
    title: 'Greetings, Introductions & Partings',
    summary: 'Menguasai sapaan sesuai waktu, menanyakan kabar, memperkenalkan nama diri, dan salam perpisahan santun.',
    keyPoints: [
      'Good morning (pagi), Good afternoon (siang/sore), Good evening (malam sapa), Good night (pamit tidur).',
      '"How are you?" -> "I\'m fine, thank you."; "Nice to meet you." -> "Nice to meet you, too."; "See you tomorrow" (sampai jumpa besok).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 1: Greetings, Introductions & Partings',
        headers: ['Expression', 'Meaning & Usage (Hafalan 1 Tarikan Napas)', 'Response / Example'],
        rows: [
          ['Good morning / afternoon', 'Sapaan pagi hari (morning) & siang/sore (afternoon).', 'Good morning, Teacher!'],
          ['Good evening / night', 'Evening = sapa malam | Night = berpisah hendak tidur.', 'Good night, Mom. (mau tidur)'],
          ['How are you?', 'Menanyakan kabar seseorang dengan sopan.', '"I\'m fine, thank you."'],
          ['My name is ...', 'Memperkenalkan nama diri kepada teman baru.', 'Hello! My name is Nisa.'],
          ['Nice to meet you.', 'Ungkapan senang bertemu atau berkenalan.', '"Nice to meet you, too."'],
          ['See you tomorrow.', 'Salam berpisah untuk bertemu lagi keesokan hari.', 'Goodbye! See you tomorrow.'],
        ],
      },
    ],
    questionNumbers: [5, 6, 7, 8, 25, 29],
  },
  {
    id: 'eng-unit-2',
    number: 2,
    title: 'Food, Drinks, Like/Likes, Do/Does, Hobbies & Days (My Next Words 1–5)',
    summary: 'Menguasai kosakata makanan-minuman, aturan like/likes & Do/Does, waktu makan, hobi, dan 7 nama hari.',
    keyPoints: [
      'I/You/They/We pakai "like"; He/She/Nama orang pakai "likes"; tanya "Does Aisyah like...?" dijawab "Yes, she does."',
      'Breakfast (sarapan), lunch (siang), dinner (malam); urutan 7 hari: Sunday–Saturday.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 2: My Next Words Units 1–5',
        headers: ['Topic', 'Grammar Rule / Vocabulary (Hafalan 1 Tarikan Napas)', 'Example'],
        rows: [
          ['Food & Drinks', 'Mi Aceh, fried rice, satay (sate), meatballs (bakso), milk, tea.', 'Made likes Mi Aceh very much.'],
          ['Like vs Likes', 'I/You/They/We + like | He/She/Nama tunggal + likes (+s).', 'Aisyah likes fried rice.'],
          ['Do / Does Question', 'Do you..? -> Yes, I do | Does he/she..? -> Yes, he/she does.', 'Does Aisyah like meatballs? Yes, she does.'],
          ['Mealtimes (Unit 3)', 'Breakfast (pagi), lunch (siang), dinner (malam).', 'Fried chicken & milk for breakfast.'],
          ['Hobbies (Unit 4)', 'Swimming, riding a bike, play football, reading, cooking.', 'I ride a bicycle after school.'],
          ['7 Days of Week', 'Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.', 'After Sunday is Monday.'],
        ],
      },
    ],
    questionNumbers: [9, 10, 15, 16, 17, 24, 26, 28],
  },
  {
    id: 'eng-unit-3',
    number: 3,
    title: 'My Family & Pronouns',
    summary: 'Menguasai kosakata anggota keluarga inti-besar serta kata ganti he, she, dan they dengan tepat.',
    keyPoints: [
      'Grandmother (nenek = mother of father/mother), uncle (paman = brother of father/mother), aunt (bibi), cousin (sepupu).',
      'She = 1 perempuan (aunt/mother), He = 1 laki-laki (uncle/father), They = jamak (grandparents).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 3: Family Members & Pronouns',
        headers: ['English Word', 'Arti & Hubungan Keluarga (Hafalan 1 Tarikan Napas)', 'Pronoun & Sentence'],
        rows: [
          ['Nuclear Family', 'Father (ayah), mother (ibu), brother (sdr lk), sister (sdr pr).', 'I live with my parents.'],
          ['Grandmother / -father', 'Nenek (ibu ayah/ibu) & Kakek | Jamak: Grandparents.', 'They are my grandparents.'],
          ['Uncle & Aunt', 'Uncle = paman (sdr lk orang tua) | Aunt = bibi (sdr pr).', 'She is my aunt.'],
          ['Cousin', 'Anak dari paman atau bibi (sepupu).', 'He is my cousin from Sidoarjo.'],
        ],
      },
    ],
    questionNumbers: [11, 12, 13, 14, 27],
  },
  {
    id: 'eng-unit-4',
    number: 4,
    title: 'Rooms in My House & Present Continuous Activities',
    summary: 'Mengenal nama ruangan rumah beserta fungsinya serta kalimat aktivitas yang sedang berlangsung (am/is + V-ing).',
    keyPoints: [
      'Living room (ruang tamu), bedroom (tidur), dining room (makan bersama), kitchen (dapur), bathroom, garage (mobil), garden.',
      'Present Continuous ("What are you doing?"): I am / She is + Verb-ing (reading, cooking, sweeping, watering).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Unit 4: House Rooms & Activities (V-ing)',
        headers: ['Room / Grammar', 'Meaning & Function (Hafalan 1 Tarikan Napas)', 'Example Activity'],
        rows: [
          ['Living Room & Bedroom', 'Ruang tamu/keluarga (nonton TV) & Kamar tidur (beristirahat).', 'Father is watching TV in living room.'],
          ['Dining Room & Kitchen', 'Ruang makan (makan bersama) & Dapur (memasak/cuci piring).', 'Mother is cooking soup in kitchen.'],
          ['Bathroom, Garage, Garden', 'Kamar mandi, Garasi (parkir mobil), Taman/halaman rumah.', 'We park the car in the garage.'],
          ['Present Continuous', 'Sedang dilakukan sekarang: Subject + am/is/are + Verb-ing.', '"I am reading a book."'],
          ['Daily Chores', 'Sweeping the floor (sapu lantai), watering plants (siram tanaman).', 'Washing the dishes (cuci piring).'],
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

// 3. BASA JAWA (Tantri Basa Klas 3 Jatim & Modul Kurikulum Merdeka Jawa Timur / Sidoarjo)
export const CHAPTERS_BASA_JAWA: SubjectChapter[] = [
  {
    id: 'jawa-bab-1',
    number: 1,
    title: 'Welas Asih & Jinise Dongeng (Tantri Basa Wulangan 1)',
    summary: 'Nyinaoni sikap welas asih marang kewan-tanduran, pangerten dongeng fiktif, 4 jinise dongeng, unsur crita, lan intonasi maca.',
    keyPoints: [
      'Dongeng = crita lisan turun-temurun asipat fiktif (rekaan): Fabel (kewan), Legenda (asal papan), Mite (gaib/dewa), Sage (sejarah rekaan).',
      'Unsur crita: paraga, watak, latar (wektu, papan, swasana), pitutur luhur; maca dongeng nganggo intonasi trep.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Wulangan 1: Welas Asih & Jinise Dongeng',
        headers: ['Materi', 'Tegese & Titikan Baku (Apalan 1 Tarikan Napas)', 'Tuladha'],
        rows: [
          ['Welas Asih', 'Tresna lan ngopeni kewan/tanduran (pakan teratur & resik kandhang).', 'Ngingu kucing anggora (Wulangan 1)'],
          ['Dongeng (Titikan)', 'Crita rakyat lisan turun-temurun kang asipat fiktif (ora nyata).', 'Maca nganggo intonasi (lagu swara)'],
          ['Fabel', 'Dongeng kang paragane kewan bisa guneman kaya manungsa.', 'Kancil lan Baya'],
          ['Legenda', 'Dongeng nyritakake asal-usul sawijining papan utawa alam.', 'Asal-usul Rawa Pening'],
          ['Mite & Sage', 'Mite = alam gaib/dewa | Sage = sejarah campur rekaan rakyat.', 'Dewi Sri (mite) | Jaka Tingkir (sage)'],
          ['Latar & Intonasi', 'Latar = papan, wektu, swasana | Intonasi = munggah-mudhun swara.', 'Swasana kali ing esuk hari'],
        ],
      },
    ],
    questionNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
  {
    id: 'jawa-bab-2',
    number: 2,
    title: 'Jinise Tembung & Pola Ukara J–W–L–K (Tantri Basa Wulangan 2)',
    summary: 'Nyinaoni 5 jinise tembung baku (aran, kriya, kahanan, wilangan, sesulih) lan pola ukara Jejer–Wasesa–Lesan–Katrangan.',
    keyPoints: [
      'Tembung aran (benda), kriya (pakaryan), kahanan (sipat), wilangan (cacah), sesulih (kata ganti wong: aku, kowe, dheweke).',
      'Pola ukara baku: Jejer (pelaku) – Wasesa (pakaryan) – Lesan (objek tanpa preposisi) – Katrangan (papan/wektu/cara).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Wulangan 2: Jinise Tembung & Ukara J–W–L–K',
        headers: ['Materi', 'Tegese & Ciri Baku (Apalan 1 Tarikan Napas)', 'Tuladha'],
        rows: [
          ['Tembung Aran', 'Tembung kang nyebutake jeneng barang, papan, kewan, utawa wong.', 'buku, Ibu, latar, kucing'],
          ['Tembung Kriya', 'Tembung kang nuduhake pakaryan utawa tumindak.', 'mlaku, mangan, nulis, nyapu'],
          ['Tembung Kahanan', 'Tembung kang nerangake sipat, watak, utawa kahanan barang.', 'gedhe, apik, sregep, adhem'],
          ['Tembung Wilangan', 'Tembung kang nuduhake jumlah utawa cacahing barang.', 'siji, loro, telu, sepuluh'],
          ['Tembung Sesulih', 'Tembung minangka kata ganti wong ing ukara.', 'aku, kowe, dheweke'],
          ['Pola J–W–L–K', 'Jejer (pelaku), Wasesa (pakaryan), Lesan (objek), Katrangan (papan).', 'Ibu (J) masak (W) sayur (L) ing pawon (K)'],
        ],
      },
    ],
    questionNumbers: [11, 12, 13, 14, 15, 16, 17, 18, 29],
  },
  {
    id: 'jawa-bab-3',
    number: 3,
    title: 'Mangsa, Eksposisi, Prosedur & Geguritan (Tantri Basa Wulangan 3–4)',
    summary: 'Mbedakake mangsa ketiga-rendheng, teks eksposisi-teks prosedur, lan ngenal geguritan sarta tata cara macane (4W).',
    keyPoints: [
      'Mangsa ketiga (kemarau panas) vs mangsa rendheng (udan deres adhem); Teks eksposisi (Pambuka–Isi–Panutup) vs Prosedur (urutan).',
      'Geguritan = puisi Jawa modern bebas tanpa guru gatra/wilangan/lagu; maca nggatekake 4W (wirama, wirasa, wicara, wiraga).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Wulangan 3: Mangsa, Jenis Teks & Geguritan',
        headers: ['Materi', 'Tegese & Struktur Baku (Apalan 1 Tarikan Napas)', 'Tuladha'],
        rows: [
          ['Mangsa Ketiga-Rendheng', 'Ketiga = panas, arang udan | Rendheng = kerep udan deres, adhem.', 'Nganggo payung ing mangsa rendheng'],
          ['Teks Eksposisi', 'Menehi informasi/fakta kanthi struktur Pambuka – Isi – Panutup.', 'Teks manfaat ngirit energi listrik'],
          ['Teks Prosedur', 'Urutan langkah tumindak nganggo tembung panuduh urutan.', 'pisanan, banjur, pungkasan'],
          ['Geguritan & 4W', 'Puisi Jawa bebas (tanpa guru gatra/wilangan/lagu); wirama-wirasa-wicara-wiraga.', 'Geguritan tema endahing alam'],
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
      'Gemi = irit (mateni lampu/TV ora dienggo, nutup kran banyu, mlaku/sepedhaan jarak cedhak).',
      '4 Ragam: Ngoko Lugu, Ngoko Alus, Krama Lugu, Krama Alus (mangan->dhahar, turu->sare, lunga->tindak, omah->dalem).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Wulangan 4: Gemi Energi & Unggah-Ungguh',
        headers: ['Materi', 'Aturan & Kosa Kata Baku (Apalan 1 Tarikan Napas)', 'Tuladha'],
        rows: [
          ['Gemi Listrik & Banyu', 'Mateni lampu/TV yen ora dienggo & nutup kran banyu sawise rampung.', 'Mateni lampu kelas ing awan padhang'],
          ['Gemi BBM (Transportasi)', 'Milih transportasi tanpa bahan bakar kanggo jarak cedhak.', 'Mlaku utawa numpak sepedha'],
          ['4 Ragam Unggah-Ungguh', 'Ngoko Lugu, Ngoko Alus, Krama Lugu, Krama Alus (paling sopan).', 'Krama Alus marang wong tuwa/guru'],
          ['Kamus Krama Alus', 'mangan->dhahar | turu->sare | lunga->tindak | omah->dalem | maca->maos.', '"Bapak tindak menyang kantor."'],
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

// 4. IPAS (Buku Paket IPAS Kelas 3 SD Kemendikbudristek 2022 + Prediksi SAS Sidoarjo)
export const CHAPTERS_IPAS: SubjectChapter[] = [
  {
    id: 'ipas-bab-1',
    number: 1,
    title: 'Mari Kenali Hewan di Sekitar Kita & Pancaindra Manusia',
    summary: 'Mengklasifikasikan hewan (rangka, makanan, alat napas) serta mengenal bagian penting dan cara merawat 5 pancaindra.',
    keyPoints: [
      'Vertebrata bertulang belakang vs invertebrata tanpa tulang belakang; ikan bernapas insang sedangkan paus/lumba-lumba bernapas paru-paru.',
      '5 Pancaindra: Mata (pupil & retina), Telinga (daun telinga & koklea), Hidung (pembau), Lidah (papila 5 rasa), Kulit (saraf peraba).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 1: Hewan & 5 Pancaindra Manusia',
        headers: ['Materi', 'Pengertian & Bagian Penting (Hafalan 1 Tarikan Napas)', 'Contoh / Fungsi'],
        rows: [
          ['Vertebrata vs Invertebrata', 'Vertebrata = bertulang belakang | Invertebrata = tanpa tulang.', 'Kucing, ikan vs Siput, cacing, kupu-kupu'],
          ['Kelompok Makanan Hewan', 'Herbivora (tumbuhan), Karnivora (daging), Omnivora (keduanya).', 'Sapi | Elang, harimau | Ayam'],
          ['Alat Pernapasan Hewan', 'Ikan (insang), Paus/Kucing (paru-paru), Burung (pundi hawa).', 'Serangga trakea; Katak paru-paru & kulit'],
          ['Mata (Indra Penglihat)', 'Pupil (atur masuk cahaya), Lensa (fokus), Retina (tangkap gambar).', 'Baca tempat terang & jaga jarak'],
          ['Telinga (Indra Dengar)', 'Daun telinga (corong tangkap suara), Gendang & Koklea (rumah siput).', 'Hindari suara terlalu bising'],
          ['Hidung, Lidah & Kulit', 'Hidung (pembau), Lidah (papila 5 rasa), Kulit (saraf peraba).', 'Rasa manis-gurih & peka panas-kasar'],
        ],
      },
    ],
    questionNumbers: [1, 2, 5, 6, 7, 8, 9, 10, 11, 13],
  },
  {
    id: 'ipas-bab-2',
    number: 2,
    title: 'Ayo, Mengenal Siklus pada Makhluk Hidup',
    summary: 'Memahami tahapan siklus hidup manusia, metamorfosis sempurna-tidak sempurna-amfibi, hewan tanpa metamorfosis, dan tumbuhan berbiji.',
    keyPoints: [
      'Metamorfosis sempurna (4 tahap via pupa/kepompong: kupu-kupu, nyamuk) vs tidak sempurna (3 tahap via nimfa: belalang, kecoak).',
      'Katak: telur -> berudu (insang) -> katak muda -> dewasa; kucing/ayam tidak bermetamorfosis; tumbuhan dimulai dari biji.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 2: Siklus Hidup Makhluk Hidup',
        headers: ['Makhluk Hidup', 'Jenis Siklus & Urutan Tahapan (Hafalan 1 Tarikan Napas)', 'Ciri Khusus'],
        rows: [
          ['Manusia', 'Bayi -> Anak-anak -> Remaja -> Dewasa -> Lanjut Usia (Lansia).', 'Siswa SD pada tahap anak-anak'],
          ['Metamorfosis Sempurna', 'Telur -> Ulat (Larva) -> Kepompong (Pupa) -> Dewasa (4 tahap).', 'Ada fase kepompong (kupu-kupu, nyamuk)'],
          ['Metamorfosis Tak Sempurna', 'Telur -> Nimfa (muda tanpa sayap) -> Imago/Dewasa (3 tahap).', 'Tanpa kepompong (belalang, kecoak)'],
          ['Metamorfosis Katak', 'Telur -> Berudu (insang) -> Katak muda -> Dewasa (paru-paru).', 'Hidup di air lalu darat (amfibi)'],
          ['Tanpa Metamorfosis', 'Anak saat lahir atau menetas bentuknya sudah mirip induk.', 'Kucing, ayam, sapi, kambing'],
          ['Tumbuhan Berbiji', 'Biji -> Kecambah -> Tumbuhan muda -> Dewasa berbunga/berbuah.', 'Kacang hijau, jagung, mangga'],
        ],
      },
    ],
    questionNumbers: [3, 4, 15, 16, 17, 18, 26, 27],
  },
  {
    id: 'ipas-bab-3',
    number: 3,
    title: 'Hidup Bersama Alam (Ekosistem, Habitat & Simbiosis)',
    summary: 'Memahami hubungan timbal balik komponen biotik dan abiotik dalam ekosistem, simbiosis, serta kerukunan keluarga.',
    keyPoints: [
      'Ekosistem = interaksi makhluk hidup (biotik: padi, katak) dan benda tak hidup (abiotik: air, batu, cahaya matahari, udara).',
      'Simbiosis mutualisme = hubungan dua makhluk saling untung (kupu-kupu menghisap nektar & membantu penyerbukan bunga).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 3: Ekosistem, Simbiosis & Keluarga',
        headers: ['Materi', 'Pengertian & Ciri Baku (Hafalan 1 Tarikan Napas)', 'Contoh Nyata'],
        rows: [
          ['Ekosistem & Habitat', 'Ekosistem = timbal balik alam | Habitat = tempat tinggal alami.', 'Sawah, kolam sekolah, hutan'],
          ['Komponen Biotik', 'Semua komponen berupa makhluk hidup dalam ekosistem.', 'Tanaman padi, ikan, katak, belalang'],
          ['Komponen Abiotik', 'Semua komponen benda tak hidup pendukung kehidupan.', 'Air, tanah, batu, udara, cahaya'],
          ['3 Jenis Simbiosis', 'Mutualisme (saling untung), Komensalisme (netral), Parasitisme (rugi).', 'Kupu-kupu & bunga (mutualisme)'],
          ['Interaksi Keluarga', 'Saling menyapa, makan bersama, & membantu pekerjaan ringan rumah.', 'Menjaga kerukunan di rumah'],
        ],
      },
    ],
    questionNumbers: [12, 14, 19, 20, 21],
  },
  {
    id: 'ipas-bab-4',
    number: 4,
    title: 'Energi, Wujud Benda, Perubahannya & Perubahan Sosial',
    summary: 'Mengenal sumber & perubahan energi, sifat 3 wujud benda, 6 perubahan wujud (serap vs lepas kalor), dan adaptasi sosial.',
    keyPoints: [
      'Matahari (fotosintesis), makanan (kimia tubuh), air (PLTA memutar turbin), kipas angin (listrik->gerak); 3 wujud: padat, cair, gas.',
      'Serap panas: mencair, menguap, menyublim | Lepas panas: membeku, mengembun (titik air di luar gelas es), mengkristal.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 4: Energi, Wujud Zat & Sosial',
        headers: ['Materi', 'Sifat & Proses Baku (Hafalan 1 Tarikan Napas)', 'Contoh Nyata'],
        rows: [
          ['Sumber Energi Utama', 'Matahari (fotosintesis), Makanan (energi kimia), Air (PLTA).', 'Turbin PLTA & energi tubuh'],
          ['Perubahan Energi', 'Listrik berubah menjadi gerak, cahaya, panas, atau bunyi.', 'Kipas angin (listrik->gerak), Lampu'],
          ['3 Wujud Benda', 'Padat (tetap), Cair (volume tetap, bentuk ikut wadah), Gas (isi ruang).', 'Kayu (padat), Air (cair), Udara (gas)'],
          ['Serap Kalor (Panas)', 'Mencair (padat->cair), Menguap (cair->gas), Menyublim (padat->gas).', 'Es meleleh, jemuran kering, kamper'],
          ['Lepas Kalor (Dingin)', 'Membeku (cair->padat), Mengembun (gas->cair), Mengkristal.', 'Air jadi es, embun luar gelas es'],
          ['Perubahan Sosial', 'Teknologi transportasi & komunikasi makin cepat; sikapi beretika.', 'Surat kertas -> pesan gawai'],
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
