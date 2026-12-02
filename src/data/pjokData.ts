import { OptionKey, Question, QuestionVisual, SubjectChapter } from '../types';

export const CHAPTERS_PJOK: SubjectChapter[] = [
  {
    id: 'pjok-bab-1',
    number: 1,
    title: 'Aktivitas Pola Gerak Dasar Lokomotor (Berpindah Tempat)',
    summary: 'Memahami pola gerak dasar berpindah tempat (jalan, lari zig-zag, melompat 1 kaki vs meloncat 2 kaki) serta pendaratan aman.',
    keyPoints: [
      'Gerak lokomotor selalu memindahkan posisi tubuh (jalan tegak/jinjit, lari zig-zag/shuttle run untuk kelincahan).',
      'Melompat bertolak 1 kaki (engklek), meloncat bertolak 2 kaki bersamaan, dan mendarat dengan kedua lutut menekuk mengeper.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 1: Pola Gerak Dasar Lokomotor',
        headers: ['Gerak Lokomotor', 'Cara Melakukan Baku (Hafalan 1 Tarikan Napas)', 'Komponen / Contoh'],
        rows: [
          ['Ciri Gerak Lokomotor', 'Gerakan seluruh tubuh berpindah posisi dari satu titik ke titik lain.', 'Jalan, lari, lompat, loncat'],
          ['Berjalan & Jalan Jinjit', 'Badan tegak pandangan ke depan; jalan jinjit bertumpu ujung kaki.', 'Keseimbangan & otot betis'],
          ['Lari Zig-Zag & Shuttle Run', 'Lari berkelok melewati kerucut kun atau lari bolak-balik cepat.', 'Melatih kelincahan ubah arah'],
          ['Melompat vs Meloncat', 'Melompat = 1 kaki (engklek) | Meloncat = 2 kaki; mendarat mengeper.', 'Meredam benturan & jaga lutut'],
        ],
      },
    ],
    questionNumbers: [1, 2, 5, 6, 7, 8, 9],
  },
  {
    id: 'pjok-bab-2',
    number: 2,
    title: 'Aktivitas Pola Gerak Dasar Nonlokomotor (Tanpa Berpindah Tempat)',
    summary: 'Memahami gerak dasar pada poros tetap di tempat tanpa memindahkan kaki untuk kelenturan sendi dan keseimbangan statis.',
    keyPoints: [
      'Gerak nonlokomotor dilakukan di tempat tanpa memindahkan kaki (memutar bahu, mengayun lengan, menekuk lutut, membungkuk, meliuk).',
      'Membungkuk mencium lutut kaki lurus & meliuk melatih kelenturan pinggang; tarik-menarik berpasangan di tempat melatih kekuatan otot.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 2: Pola Gerak Dasar Nonlokomotor',
        headers: ['Gerak Nonlokomotor', 'Teknik & Manfaat Baku (Hafalan 1 Tarikan Napas)', 'Bagian yang Dilatih'],
        rows: [
          ['Ciri Nonlokomotor', 'Gerakan anggota tubuh di tempat tanpa memindahkan posisi kaki.', 'Ayun lengan berdiri diam'],
          ['Memutar & Menekuk Lutut', 'Putar lengan pelan ke depan-belakang; tekuk 1 lutut berdiri tegak.', 'Sendi bahu & seimbang statis'],
          ['Meliuk & Membungkuk', 'Meliuk ke kiri-kanan & membungkuk raih ujung kaki (lutut lurus).', 'Kelenturan pinggang & punggung'],
          ['Tarik-Menarik di Tempat', 'Permainan berpasangan saling tarik tanpa menggeser telapak kaki.', 'Kekuatan otot lengan & bahu'],
        ],
      },
    ],
    questionNumbers: [3, 10, 11, 12, 13, 14],
  },
  {
    id: 'pjok-bab-3',
    number: 3,
    title: 'Aktivitas Pola Gerak Dasar Manipulatif (Menggunakan Bola)',
    summary: 'Menguasai keterampilan mengolah dan mengontrol bola (melempar, menangkap, menendang, dan menggiring/memantulkan bola).',
    keyPoints: [
      'Lemparan melambung (jarak jauh), mendatar (sejajar dada jarak sedang), menyusur tanah; tangkap dengan dua tangan membentuk mangkuk.',
      'Tendang kaki bagian dalam (umpan akurat), punggung kaki (keras ke gawang); dribbling memantul bola basket; mata fokus bola & arah.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 3: Pola Gerak Dasar Manipulatif',
        headers: ['Gerak Manipulatif', 'Teknik Baku (Hafalan 1 Tarikan Napas)', 'Kegunaan di Permainan'],
        rows: [
          ['Ciri Gerak Manipulatif', 'Gerakan mengolah, mengarahkan, atau menguasai alat seperti bola.', 'Lempar, tangkap, tendang, dribble'],
          ['3 Jenis Lemparan', 'Melambung (jarak jauh), Mendatar (sejajar dada), Menyusur tanah.', 'Operan cepat sejajar dada'],
          ['Menangkap Bola', 'Kedua tangan membuka seperti mangkuk menghadap arah bola datang.', 'Meredam laju agar tak terlepas'],
          ['Menendang & Dribbling', 'Kaki dalam (umpan terarah), punggung kaki (keras); dribbling pantul.', 'Mata lihat bola & rintangan'],
        ],
      },
    ],
    questionNumbers: [4, 15, 16, 17, 18, 19, 20, 21],
  },
  {
    id: 'pjok-bab-4',
    number: 4,
    title: 'Senam Irama, Keseimbangan, Kebugaran Jasmani & Pola Hidup Sehat',
    summary: 'Memahami keserasian gerak senam irama, keseimbangan sikap kapal terbang, latihan kekuatan-daya tahan, serta pola hidup sehat.',
    keyPoints: [
      'Senam irama memadukan langkah dan ayunan sesuai ketukan/musik dengan simpai; sikap kapal terbang (1 kaki) melatih keseimbangan statis.',
      'Push-up/gerobak dorong (otot lengan-bahu), sit-up (otot perut), joging (jantung-paru); pemanasan -> inti -> pendinginan; tidur 8–10 jam.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 4: Senam, Kebugaran & Hidup Sehat',
        headers: ['Materi / Aktivitas', 'Teknik & Manfaat Baku (Hafalan 1 Tarikan Napas)', 'Contoh / Aturan Sehat'],
        rows: [
          ['Senam Irama & Simpai', 'Menyerasikan langkah kaki & ayunan lengan mengikuti hitungan/musik.', 'Senam kesegaran memakai simpai'],
          ['Senam Lantai & Kapal Terbang', 'Bertumpu, bergantung, keseimbangan 1 kaki, mendarat mengeper.', 'Kapal terbang 10 detik di matras'],
          ['Latihan Kebugaran Jasmani', 'Push-up & gerobak dorong (lengan/bahu), Sit-up (perut), Joging (jantung).', 'Daya tahan kardiorespirasi'],
          ['Urutan Aman & Hidup Sehat', 'Pemanasan -> Inti -> Pendinginan; tidur 8–10 jam & ganti baju basah.', 'Gizi seimbang Isi Piringku & air'],
        ],
      },
    ],
    questionNumbers: [22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
];

const PASSAGE_PJOK_1 =
  'Pada pelajaran PJOK pagi ini, siswa kelas 3 SDN Sidoarjo berlatih di lapangan sekolah. Pertama, Pak Guru meminta siswa berlari zig-zag melewati lima kerucut kun dengan cepat. Kedua, siswa meloncat ke depan dengan tolakan kedua kaki secara bersamaan. Ketiga, siswa berdiri diam di tempat sambil mengayunkan kedua lengan ke depan dan ke belakang. Di akhir sesi, setiap pasangan siswa berlatih menendang bola dengan kaki bagian dalam menuju temannya.';

const PASSAGE_PJOK_2 =
  'Setiap hari Jumat pagi, sekolah mengadakan senam kesegaran jasmani bersama. Sebelum mulai senam irama memakai simpai mengikuti hitungan musik, seluruh siswa melakukan gerakan peregangan pemanasan terlebih dahulu. Setelah senam selesai, siswa mempraktikkan sikap kapal terbang selama sepuluh detik di atas matras tipis. Pulang ke rumah, Dika langsung mengganti seragam olahraga yang berkeringat dengan baju bersih dan tidur cukup pada malam hari.';

interface RawQuestion {
  n: number;
  passage?: string;
  passageTitle?: string;
  q: string;
  a: string;
  b: string;
  c: string;
  d: string;
}

const RAW_QUESTIONS_PJOK: RawQuestion[] = [
  {
    n: 1,
    passageTitle: 'Teks Bacaan 1 untuk Soal Nomor 1–4',
    passage: PASSAGE_PJOK_1,
    q: 'Gerakan berlari zig-zag melewati kerucut kun yang dilakukan siswa bertujuan melatih ....',
    a: 'kekuatan otot leher dan bahu',
    b: 'kelincahan mengubah arah tubuh',
    c: 'daya tahan menahan napas lama',
    d: 'kelenturan jari tangan saat menulis',
  },
  {
    n: 2,
    passageTitle: 'Teks Bacaan 1 untuk Soal Nomor 1–4',
    passage: PASSAGE_PJOK_1,
    q: 'Pada latihan kedua di lapangan, tolakan yang digunakan siswa saat melakukan gerakan meloncat adalah ....',
    a: 'bertumpu dengan satu kaki bergantian',
    b: 'bertumpu menggunakan kedua telapak tangan',
    c: 'tolakan kedua kaki secara bersamaan',
    d: 'melangkah pelan sambil memutar pinggang',
  },
  {
    n: 3,
    passageTitle: 'Teks Bacaan 1 untuk Soal Nomor 1–4',
    passage: PASSAGE_PJOK_1,
    q: 'Gerakan berdiri di tempat sambil mengayunkan kedua lengan termasuk pola gerak dasar ....',
    a: 'gerak nonlokomotor di tempat',
    b: 'gerak lokomotor berpindah tempat',
    c: 'gerak manipulatif menggunakan bola',
    d: 'gerak melayang di udara',
  },
  {
    n: 4,
    passageTitle: 'Teks Bacaan 1 untuk Soal Nomor 1–4',
    passage: PASSAGE_PJOK_1,
    q: 'Pada akhir sesi latihan, siswa menendang bola menggunakan kaki bagian dalam karena tendangan ini ....',
    a: 'membuat bola melambung jauh ke atas',
    b: 'menghasilkan umpan terarah ke teman',
    c: 'membuat bola memantul ke tembok',
    d: 'menghentikan bola dengan telapak tangan',
  },
  {
    n: 5,
    q: 'Ciri utama dari pola gerak dasar lokomotor dalam olahraga adalah ....',
    a: 'tubuh selalu menggunakan raket atau bola',
    b: 'anggota tubuh digerakkan diam di tempat',
    c: 'posisi seluruh tubuh berpindah tempat',
    d: 'gerakan hanya mengandalkan ayunan kepala',
  },
  {
    n: 6,
    q: 'Perbedaan antara gerakan melompat dan meloncat terletak pada ....',
    a: 'arah pandangan mata ketika mendarat',
    b: 'cara mengayunkan lengan saat berlari',
    c: 'jenis alas kaki yang dipakai siswa',
    d: 'jumlah kaki tumpuan saat bertolak',
  },
  {
    n: 7,
    q: 'Saat melakukan gerak berjalan ke depan dengan benar, posisi tubuh dan pandangan mata sebaiknya ....',
    a: 'membungkuk dalam dan menatap sepatu sendiri',
    b: 'miring ke belakang sambil menutup mata',
    c: 'condong ke samping dengan tangan di saku',
    d: 'tegak lurus dengan pandangan ke depan',
  },
  {
    n: 8,
    q: 'Gerakan berjalan jinjit menggunakan ujung telapak kaki sangat bermanfaat untuk melatih ....',
    a: 'keseimbangan dan kekuatan otot betis',
    b: 'kelenturan tulang leher dan bahu',
    c: 'kecepatan tangan melempar bola kasti',
    d: 'ketepatan memukul bola di lapangan',
  },
  {
    n: 9,
    q: 'Perhatikan tabel klasifikasi gerak di atas! Contoh pasangan gerak lokomotor yang paling tepat pada baris kosong adalah ....',
    a: 'memutar lengan dan menekuk lutut',
    b: 'melempar bola dan menangkap bola',
    c: 'lari bolak-balik dan lompat engklek',
    d: 'membungkuk badan dan meliukkan pinggang',
  },
  {
    n: 10,
    q: 'Berikut ini yang merupakan kelompok gerak dasar nonlokomotor adalah ....',
    a: 'berlari cepat, meloncat jauh, dan jalan santai',
    b: 'memutar bahu, menekuk lutut, dan membungkuk',
    c: 'melempar bola, menggiring bola, dan menyundul',
    d: 'melompati peti kayu dan berlari zig-zag',
  },
  {
    n: 11,
    q: 'Gerakan meliukkan badan ke samping kiri dan ke kanan di tempat bermanfaat melatih ....',
    a: 'daya tahan tubuh saat memantulkan bola basket',
    b: 'kecepatan berlari menempuh jarak seratus meter',
    c: 'kelenturan otot pinggang dan punggung',
    d: 'ketepatan mengarahkan tendangan ke gawang',
  },
  {
    n: 12,
    q: 'Saat melakukan latihan menekuk satu lutut ke depan sambil berdiri tegak tanpa berpindah tempat, kamu sedang melatih ....',
    a: 'kelenturan sendi dan keseimbangan statis',
    b: 'kecepatan berlari melewati garis finis',
    c: 'kekuatan mengumpan bola dari atas kepala',
    d: 'kelincahan menghindari bola yang dilempar',
  },
  {
    n: 13,
    q: 'Gerakan memutar kedua lengan secara perlahan ke depan dan ke belakang berguna untuk melemaskan sendi ....',
    a: 'sendi lutut dan pergelangan kaki',
    b: 'sendi pangkal paha bagian bawah',
    c: 'sendi pinggang dan tulang punggung',
    d: 'sendi bahu dan lengan atas',
  },
  {
    n: 14,
    q: 'Ketika melakukan gerak membungkuk meraih ujung kaki tanpa berpindah tempat, posisi kedua kaki yang benar adalah ....',
    a: 'kaki menendang bola ke arah dinding kelas',
    b: 'kaki berlari pelan mengitari lapangan sekolah',
    c: 'kaki meloncat tinggi ke atas matras senam',
    d: 'kaki tetap bertumpu kuat dan lutut lurus',
  },
  {
    n: 15,
    q: 'Perhatikan tabel teknik gerak manipulatif di atas! Jenis lemparan bola yang lintasannya lurus sejajar dada ke sasaran dekat disebut ....',
    a: 'lemparan melambung tinggi ke udara',
    b: 'lemparan mendatar sejajar dengan dada',
    c: 'lemparan menyusur rata di atas tanah',
    d: 'lemparan memantul jauh ke belakang',
  },
  {
    n: 16,
    q: 'Posisi jari dan telapak tangan yang tepat saat menangkap bola lambung maupun datar adalah ....',
    a: 'mengepal erat di depan dada dengan mata terpejam',
    b: 'membuka seperti mangkuk menghadap arah bola datang',
    c: 'disilangkan lurus ke belakang di bagian punggung',
    d: 'diluruskan kaku ke samping tanpa melihat bola',
  },
  {
    n: 17,
    q: 'Pada permainan bola kecil seperti kasti, lemparan bola melambung digunakan oleh pemain untuk mengoper ke sasaran yang ....',
    a: 'berada jauh atau tinggi di lapangan',
    b: 'berdiri rapat sangat dekat di samping',
    c: 'menyusur pelan di permukaan rumput basah',
    d: 'terletak tepat di bawah kaki penangkap',
  },
  {
    n: 18,
    q: 'Bagian kaki yang paling sering digunakan untuk menghasilkan tendangan keras mengarah ke gawang pada permainan sepak bola adalah ....',
    a: 'tumit kaki bagian belakang bawah',
    b: 'telapak kaki bagian tengah datar',
    c: 'punggung kaki bagian atas sepatu',
    d: 'ujung jari kaki tanpa ancang-ancang',
  },
  {
    n: 19,
    q: 'Dalam permainan bola basket, kegiatan memantul-mantulkan bola ke lantai menggunakan satu tangan secara bergantian disebut ....',
    a: 'passing atau mengoper bola datar',
    b: 'shooting atau menembak ke ring',
    c: 'heading atau menyundul bola tinggi',
    d: 'dribbling atau menggiring bola basket',
  },
  {
    n: 20,
    q: 'Semua gerakan mengolah, mengarahkan, atau menguasai benda/bola dengan anggota tubuh termasuk dalam pola gerak dasar ....',
    a: 'pola gerak dasar lokomotor',
    b: 'pola gerak dasar nonlokomotor',
    c: 'pola gerak dasar manipulatif',
    d: 'pola gerak dasar keseimbangan',
  },
  {
    n: 21,
    q: 'Saat menggiring bola dengan kaki melewati rintangan kun di lapangan, mata kita sebaiknya melihat ....',
    a: 'bola dan arah rintangan di depan',
    b: 'langit biru di atas gedung sekolah',
    c: 'ujung sepatu teman di belakang kita',
    d: 'papan tulis di dalam ruang kelas',
  },
  {
    n: 22,
    passageTitle: 'Teks Bacaan 2 untuk Soal Nomor 22–25',
    passage: PASSAGE_PJOK_2,
    q: 'Sesuai bacaan senam Jumat pagi di atas, manfaat utama siswa melakukan peregangan pemanasan sebelum senam adalah ....',
    a: 'menghemat waktu agar cepat pulang ke rumah',
    b: 'menyiapkan otot dan mencegah terjadinya cedera',
    c: 'membuat tubuh terasa lemas dan cepat mengantuk',
    d: 'menurunkan suhu tubuh hingga sangat dingin',
  },
  {
    n: 23,
    passageTitle: 'Teks Bacaan 2 untuk Soal Nomor 22–25',
    passage: PASSAGE_PJOK_2,
    q: 'Alat yang dipegang siswa pada kegiatan senam irama pagi hari sesuai bacaan di atas adalah ....',
    a: 'simpai mengikuti hitungan irama musik',
    b: 'raket bulu tangkis di dalam kelas',
    c: 'tongkat estafet dan peluru logam',
    d: 'bola voli pantai berukuran besar',
  },
  {
    n: 24,
    passageTitle: 'Teks Bacaan 2 untuk Soal Nomor 22–25',
    passage: PASSAGE_PJOK_2,
    q: 'Gerakan sikap kapal terbang selama sepuluh detik di atas matras berfungsi melatih komponen kebugaran berupa ....',
    a: 'kecepatan berlari menempuh jarak pendek',
    b: 'daya ledak melompat di bak pasir',
    c: 'keseimbangan statis tubuh bertumpu satu kaki',
    d: 'kelincahan memutar bola dengan dua tangan',
  },
  {
    n: 25,
    passageTitle: 'Teks Bacaan 2 untuk Soal Nomor 22–25',
    passage: PASSAGE_PJOK_2,
    q: 'Kebiasaan Dika mengganti baju olahraga yang berkeringat dengan baju bersih setelah berolahraga bermanfaat untuk ....',
    a: 'menambah rasa gatal pada bagian punggung tubuh',
    b: 'membuat baju olahraga tetap basah sampai besok',
    c: 'mencegah iritasi kulit dan menjaga kebersihan diri',
    d: 'mengurangi kebutuhan minum air putih setelah latihan',
  },
  {
    n: 26,
    q: 'Unsur terpenting yang membedakan senam irama dari senam biasa adalah keserasian gerakan dengan ....',
    a: 'berat matras yang dipakai saat berlatih',
    b: 'hitungan ketukan atau irama musik pengiring',
    c: 'jumlah penonton yang hadir di lapangan',
    d: 'warna seragam olahraga yang digunakan kelas',
  },
  {
    n: 27,
    q: 'Perhatikan tabel kebugaran jasmani di atas! Latihan push-up bertumpu lutut, sit-up, dan permainan gerobak dorong terutama melatih ....',
    a: 'kekuatan otot kedua lengan, bahu, dan otot perut',
    b: 'kelenturan otot leher bagian belakang saat menoleh',
    c: 'daya tahan organ pernapasan paru-paru saja',
    d: 'kecepatan menggerakkan pergelangan kaki kiri',
  },
  {
    n: 28,
    q: 'Olahraga lari santai (joging) secara teratur sangat baik untuk meningkatkan daya tahan organ ....',
    a: 'kelenturan jari-jari pada tangan kiri',
    b: 'indera pendengaran dan daun telinga',
    c: 'kekuatan gigi dan kesehatan gusi',
    d: 'jantung dan paru-paru saat bernapas',
  },
  {
    n: 29,
    q: 'Perhatikan diagram alur aktivitas olahraga aman di atas! Tahap ketiga tepat setelah latihan inti untuk menormalkan detak jantung adalah ....',
    a: 'langsung berbaring tidur di tengah lapangan',
    b: 'melakukan gerakan pendinginan secara perlahan',
    c: 'langsung berlari cepat mengelilingi sekolah lagi',
    d: 'meminum minuman bersoda dingin dengan cepat',
  },
  {
    n: 30,
    q: 'Agar tubuh siswa kelas 3 SD tetap bugar, tumbuh optimal, dan tidak mudah mengantuk di sekolah, waktu tidur malam yang dianjurkan adalah ....',
    a: 'tiga sampai empat jam saja setiap malam',
    b: 'bergadang hingga larut malam sebelum ujian',
    c: 'dua belas sampai empat belas jam siang',
    d: 'delapan sampai sepuluh jam setiap malam',
  },
];

const KEYS_PJOK: OptionKey[] = [
  'B', 'C', 'A', 'B', 'C', 'D', 'D', 'A', 'C', 'B',
  'C', 'A', 'D', 'D', 'B', 'B', 'A', 'C', 'D', 'C',
  'A', 'B', 'A', 'C', 'C', 'B', 'A', 'D', 'B', 'D',
];

const EXPLANATIONS_PJOK: Record<number, string> = {
  1: 'Berlari zig-zag berkelok-kelok melewati rintangan kun melatih kelincahan (agility) dalam mengubah arah gerak tubuh secara cepat.',
  2: 'Sesuai buku PJOK Kelas 3 Kemendikbud Unit 1, gerak meloncat dilakukan dengan tolakan kedua kaki secara bersamaan (berbeda dengan melompat yang memakai satu kaki).',
  3: 'Mengayunkan lengan sambil berdiri diam di tempat tanpa memindahkan posisi tubuh merupakan pola gerak dasar nonlokomotor.',
  4: 'Menendang bola menggunakan kaki bagian dalam menghasilkan tendangan yang paling terarah dan akurat untuk mengoper bola ke teman.',
  5: 'Gerak dasar lokomotor selalu ditandai oleh berpindahnya posisi tubuh dari satu tempat ke tempat lain.',
  6: 'Perbedaan pokok melompat dan meloncat ada pada tumpuan kakinya: melompat bertolak dengan 1 kaki, sedangkan meloncat bertolak dengan 2 kaki sekaligus.',
  7: 'Sikap baku berjalan yang baik adalah badan tegak, bahu rileks, lengan mengayun wajar, dan pandangan mata lurus ke depan.',
  8: 'Berjalan jinjit dengan ujung telapak kaki melatih keseimbangan tubuh sekaligus menguatkan otot betis dan pergelangan kaki.',
  9: 'Lari bolak-balik (shuttle run) dan lompat engklek sama-sama berpindah tempat sehingga termasuk pola gerak dasar lokomotor.',
  10: 'Memutar bahu, menekuk lutut, dan membungkuk semuanya dilakukan di tempat tanpa berpindah posisi (nonlokomotor).',
  11: 'Meliukkan badan ke kiri dan kanan melatih kelenturan (fleksibilitas) otot pinggang dan punggung.',
  12: 'Menekuk satu lutut sambil berdiri tegak melatih kelenturan sendi lutut sekaligus keseimbangan statis tubuh.',
  13: 'Memutar kedua lengan perlahan melemaskan dan melenturkan sendi bahu serta otot lengan atas.',
  14: 'Saat membungkuk meraih ujung kaki, kedua kaki bertumpu mantap dan lutut tetap lurus agar peregangan otot paha belakang berjalan baik.',
  15: 'Lemparan mendatar memiliki lintasan bola lurus sejajar tinggi dada untuk mengoper cepat pada jarak dekat atau sedang.',
  16: 'Teknik menangkap bola yang benar adalah membuka kedua telapak tangan seperti mangkuk menghadap datangnya bola untuk meredam benturan.',
  17: 'Lemparan melambung menghasilkan lintasan tinggi melengkung untuk menjangkau sasaran yang berjarak jauh.',
  18: 'Punggung kaki (bagian atas sepatu) memberikan bidang kontak paling kuat untuk melakukan tendangan keras ke arah gawang.',
  19: 'Memantul-mantulkan bola ke lantai menggunakan satu tangan dalam bola basket disebut dribbling (menggiring bola).',
  20: 'Gerak dasar manipulatif mencakup keterampilan menggerakkan atau mengontrol alat/objek seperti bola (melempar, menangkap, menendang, memantulkan).',
  21: 'Saat menggiring bola melewati kun, pandangan mata melihat bola sekaligus lintasan rintangan di depan agar tidak menabrak.',
  22: 'Pemanasan (warming up) sebelum olahraga menyiapkan kerja otot dan sendi, meningkatkan suhu tubuh bertahap, serta mencegah cedera.',
  23: 'Sesuai Bacaan 2 dan Unit 4 Kemendikbud PJOK Kelas 3, senam irama dapat memakai alat simpai atau pita mengikuti hitungan/musik.',
  24: 'Sikap kapal terbang menumpu tubuh di atas satu kaki dengan tangan terentang sehingga melatih keseimbangan statis.',
  25: 'Mengganti baju olahraga yang basah oleh keringat dengan pakaian bersih mencegah kuman berkembang dan mencegah iritasi kulit.',
  26: 'Senam irama (aktivitas gerak berirama) menekankan keserasian dan keluwesan gerak mengikuti hitungan ketukan atau irama musik.',
  27: 'Push-up lutut, sit-up, dan permainan gerobak dorong melatih kekuatan otot tubuh (lengan, bahu, dan otot perut).',
  28: 'Joging atau lari santai berdurasi teratur melatih daya tahan sistem peredaran darah dan pernapasan (jantung dan paru-paru).',
  29: 'Setelah melakukan latihan inti, siswa wajib melakukan pendinginan (cooling down) perlahan untuk menurunkan detak jantung dan merilekskan otot.',
  30: 'Anak usia sekolah dasar membutuhkan tidur malam yang cukup sekitar 8 hingga 10 jam setiap hari untuk pertumbuhan dan pemulihan tenaga.',
};

const VISUALS_PJOK: Record<number, QuestionVisual> = {
  9: {
    type: 'table',
    title: 'Tabel Klasifikasi 3 Pola Gerak Dasar PJOK',
    headers: ['Pola Gerak Dasar', 'Pengertian Singkat', 'Contoh Gerakan'],
    rows: [
      ['Lokomotor (?)', 'Berpindah tempat dari titik asal', '... (?)'],
      ['Nonlokomotor', 'Bergerak di tempat tanpa pindah', 'Memutar lengan, membungkuk'],
      ['Manipulatif', 'Mengontrol alat/benda seperti bola', 'Melempar, menangkap, menendang'],
    ],
    highlightCell: { row: 0, col: 2 },
  },
  15: {
    type: 'table',
    title: 'Tabel Variasi Teknik Melempar Bola',
    headers: ['Jenis Lemparan', 'Arah Lintasan Bola', 'Sasaran Penggunaan'],
    rows: [
      ['Melambung', 'Melengkung tinggi ke atas', 'Operan jarak jauh'],
      ['Mendatar (?)', 'Lurus sejajar tinggi dada', 'Operan cepat jarak sedang'],
      ['Menyusur tanah', 'Menggelinding rata di tanah', 'Bola rendah menyentuh tanah'],
    ],
    highlightCell: { row: 1, col: 0 },
  },
  27: {
    type: 'table',
    title: 'Tabel Bentuk Latihan Kebugaran Jasmani Kelas 3',
    headers: ['Bentuk Latihan', 'Komponen Kebugaran', 'Otot / Organ Sasaran'],
    rows: [
      ['Sikap kapal terbang', 'Keseimbangan statis', 'Otot kaki tumpu & koordinasi'],
      ['Push-up lutut & Gerobak dorong (?)', 'Kekuatan otot', '... (?)'],
      ['Joging / Lari santai', 'Daya tahan tubuh', 'Jantung dan paru-paru'],
    ],
    highlightCell: { row: 1, col: 2 },
  },
  29: {
    type: 'flow',
    title: 'Alur Tahapan Berolahraga yang Aman dan Sehat',
    steps: [
      { label: '1. Pemanasan' },
      { label: '2. Latihan Inti' },
      { label: '3. ... (?)', isUnknown: true },
      { label: '4. Minum Air & Ganti Baju' },
    ],
  },
};

function mapPjokQuestions(): Question[] {
  const chapterByQ = new Map<number, SubjectChapter>();
  for (const ch of CHAPTERS_PJOK) {
    for (const qn of ch.questionNumbers) {
      chapterByQ.set(qn, ch);
    }
  }

  return RAW_QUESTIONS_PJOK.map((item, idx) => {
    const ch = chapterByQ.get(item.n) || CHAPTERS_PJOK[0];
    return {
      id: `pjok-${item.n}`,
      number: item.n,
      chapterId: ch.id,
      chapterTitle: `Bab ${ch.number}: ${ch.title}`,
      passage: item.passage,
      passageTitle: item.passageTitle,
      prompt: item.q,
      options: {
        A: item.a,
        B: item.b,
        C: item.c,
        D: item.d,
      },
      correctAnswer: KEYS_PJOK[idx],
      explanation: EXPLANATIONS_PJOK[item.n] || `Materi dibahas pada ${ch.title}.`,
      visual: VISUALS_PJOK[item.n],
    };
  });
}

export const QUESTIONS_PJOK: Question[] = mapPjokQuestions();
