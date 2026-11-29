import { OptionKey, Question } from '../types';
import {
  META_BAHASA_INDONESIA,
  META_BAHASA_INGGRIS,
  META_BASA_JAWA,
  META_IPAS,
  QuestionEnrichment,
} from './chaptersPart1';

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

function buildQuestions(
  prefix: string,
  items: RawQuestion[],
  keys: OptionKey[],
  metaMap: Record<number, QuestionEnrichment>
): Question[] {
  return items.map((item, idx) => {
    const meta = metaMap[item.n];
    return {
      id: `${prefix}-${item.n}`,
      number: item.n,
      chapterId: meta?.chapterId || `${prefix}-bab-1`,
      chapterTitle: meta?.chapterTitle || 'Bab 1',
      passage: item.passage,
      passageTitle: item.passageTitle,
      prompt: item.q,
      options: {
        A: item.a,
        B: item.b,
        C: item.c,
        D: item.d,
      },
      correctAnswer: keys[idx],
      explanation: meta?.explanation || '',
      visual: meta?.visual,
    };
  });
}

const PASSAGE_BI =
  'Pada hari Minggu pagi, Raka dan adiknya bermain lompat tali di halaman rumah. Raka mengayunkan tali dengan cepat, sedangkan adiknya melompat dengan gembira. Setelah selesai bermain, Raka berkata, "Tolong rapikan tali ini ke teras ya, Dik." Adik pun mengangguk dan menjawab, "Baik, Kak, terima kasih sudah mengajak bermain."';

const KEYS_BI: OptionKey[] = [
  'B', 'A', 'C', 'B', 'B', 'B', 'C', 'A', 'C', 'B',
  'D', 'B', 'B', 'B', 'B', 'B', 'B', 'A', 'B', 'B',
  'B', 'B', 'B', 'A', 'B', 'A', 'A', 'B', 'B', 'A',
];

export const QUESTIONS_BAHASA_INDONESIA: Question[] = buildQuestions(
  'bi',
  [
    { n: 1, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_BI, q: 'Ide pokok paragraf pada teks bacaan di atas adalah ....', a: 'Raka mengayunkan tali dengan sangat cepat', b: 'Raka dan adiknya bermain lompat tali di halaman rumah', c: 'Adik merapikan tali ke teras rumah', d: 'Raka mengucapkan terima kasih kepada adiknya' },
    { n: 2, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_BI, q: 'Kalimat utama pada teks bacaan tersebut terletak pada ....', a: 'kalimat pertama', b: 'kalimat kedua', c: 'kalimat ketiga', d: 'kalimat terakhir' },
    { n: 3, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_BI, q: 'Kata sifat yang terdapat pada kalimat kedua teks bacaan adalah ....', a: 'tali', b: 'halaman', c: 'gembira', d: 'mengayunkan' },
    { n: 4, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_BI, q: 'Kata ajaib yang diucapkan oleh Raka pada teks bacaan adalah ....', a: 'maaf', b: 'tolong', c: 'permisi', d: 'terima kasih' },
    { n: 5, q: 'Permainan anak tradisional yang dimainkan dengan cara melompat di kotak-kotak yang digambar di lantai disebut ....', a: 'congklak', b: 'engklek', c: 'petak umpet', d: 'ular naga' },
    { n: 6, q: 'Lawan kata (antonim) dari kata sifat "rajin" adalah ....', a: 'pandai', b: 'malas', c: 'cepat', d: 'tinggi' },
    { n: 7, q: 'Kalimat pendukung dalam sebuah paragraf berfungsi untuk ....', a: 'mengganti judul bacaan secara keseluruhan', b: 'mengubah topik utama di setiap kalimat', c: 'menjelaskan atau memberi contoh tentang ide pokok', d: 'menghapus gagasan utama penulis' },
    { n: 8, q: 'Perhatikan ilustrasi denah ruangan di atas! Letak Perpustakaan pada denah tersebut berada di ....', a: 'antara Ruang Guru dan Kelas 3', b: 'sebelah kiri Ruang Guru', c: 'sebelah kanan Kelas 3', d: 'belakang halaman sekolah' },
    { n: 9, q: 'Kalimat petunjuk yang tepat untuk mengarahkan teman mengambil buku di atas meja adalah ....', a: '"Wah, buku cerita ini tebal sekali!"', b: '"Apakah kamu sudah membaca buku itu?"', c: '"Ambilkan buku cerita yang ada di atas meja itu!"', d: '"Kemarin aku meminjam buku di perpustakaan."' },
    { n: 10, q: 'Penulisan huruf kapital yang paling tepat sesuai EYD V terdapat pada kalimat ....', a: 'dino pergi ke surabaya hari senin.', b: 'Dino pergi ke Surabaya hari Senin.', c: 'Dino pergi ke surabaya hari Senin.', d: 'dino pergi ke Surabaya hari senin.' },
    { n: 11, q: 'Tanda baca yang tepat untuk mengakhiri kalimat perintah adalah ....', a: 'titik (.)', b: 'koma (,)', c: 'tanya (?)', d: 'seru (!)' },
    { n: 12, q: 'Ketika membacakan atau menyimak pembacaan puisi, hal yang perlu diperhatikan adalah ....', a: 'jumlah halaman dalam buku kumpulan puisi', b: 'lafal, intonasi, jeda, irama, dan ekspresi', c: 'jenis kertas dan warna sampul buku', d: 'nomor urut bab di daftar isi' },
    { n: 13, q: 'Setelah menyimak sebuah puisi tentang jasa ibu, pendengar dapat memahami ....', a: 'jumlah bait dan daftar pustaka buku', b: 'tema, perasaan penyair, dan pesan dalam puisi', c: 'aturan penulisan teks laporan percobaan', d: 'langkah-langkah membuat teks prosedur' },
    { n: 14, q: 'Unsur pembangun yang terdapat di dalam teks naratif (cerita) adalah ....', a: 'daftar alat, bahan, dan takaran memasak', b: 'tokoh, latar tempat dan waktu, serta alur cerita', c: 'tabel jadwal piket dan daftar hadir siswa', d: 'pengertian kata baku dari kamus' },
    { n: 15, q: 'Kalimat berikut yang merupakan fakta adalah ....', a: 'Kelinci raksasa itu terbang ke awan membawa wortel emas.', b: 'Matahari terbit dari arah timur pada pagi hari.', c: 'Pohon beringin bisa bernyanyi setiap malam purnama.', d: 'Naga hijau menjaga puncak gunung di negeri dongeng.' },
    { n: 16, q: 'Kalimat berikut yang termasuk fiksi adalah ....', a: 'Air mengalir dari tempat yang tinggi ke tempat yang rendah.', b: 'Semut kecil itu memakai topi daun dan berbicara dengan kupu-kupu.', c: 'Kabupaten Sidoarjo terletak di Provinsi Jawa Timur.', d: 'Siswa kelas 3 belajar membaca dan menulis di ruang kelas.' },
    { n: 17, q: 'Teks yang berisi langkah-langkah melakukan atau membuat sesuatu secara berurutan disebut teks ....', a: 'naratif', b: 'prosedur', c: 'puisi', d: 'deskripsi' },
    { n: 18, q: 'Topik berikut yang paling tepat ditulis dalam bentuk teks prosedur adalah ....', a: 'cara mencuci tangan dengan sabun secara benar', b: 'kisah persahabatan kancil dan kura-kura di hutan', c: 'ungkapan rasa syukur dalam sebait puisi', d: 'gambaran suasana pasar pagi yang ramai' },
    { n: 19, q: 'Kalimat berikut yang termasuk kalimat tunggal (hanya memiliki satu klausa dengan satu subjek dan satu predikat) adalah ....', a: 'Ibu memasak sayur dan kakak menyapu teras.', b: 'Siti membaca buku cerita di ruang tamu.', c: 'Ayah membaca koran sambil minum kopi.', d: 'Adik menangis karena mainannya terjatuh.' },
    { n: 20, q: 'Menulis huruf tegak bersambung yang baik harus memperhatikan ....', a: 'ukuran huruf yang berubah-ubah di setiap kata', b: 'bentuk huruf yang saling bersambung, rapi, dan konsisten', c: 'pencampuran huruf kapital di tengah setiap kata', d: 'jarak antarkata yang disatukan tanpa spasi' },
    { n: 21, q: 'Urutan alur maju dalam sebuah cerita umumnya terdiri atas ....', a: 'akhir – tengah – awal', b: 'awal – tengah – akhir', c: 'tengah – akhir – awal', d: 'penyelesaian – konflik – pengenalan' },
    { n: 22, q: 'Masalah atau pertentangan yang dialami tokoh dalam sebuah cerita disebut ....', a: 'latar', b: 'konflik', c: 'judul', d: 'amanat' },
    { n: 23, q: 'Penggunaan tanda kutip ("...") pada kalimat langsung yang paling tepat terdapat pada kalimat ....', a: '"Ayah berkata, ayo segera sarapan."', b: 'Ayah berkata, "Ayo segera sarapan."', c: 'Ayah berkata "Ayo segera sarapan".', d: '"Ayah berkata" ayo segera sarapan.' },
    { n: 24, q: 'Kalimat berikut yang menggunakan majas hiperbola (ungkapan melebih-lebihkan) adalah ....', a: '"Suaranya menggelegar membelah angkasa."', b: '"Adik minum segelas air putih setelah olahraga."', c: '"Burung pipit hinggap di dahan pohon mangga."', d: '"Budi memakai sepatu berwarna hitam ke sekolah."' },
    { n: 25, q: 'Jika kita hendak berjalan lewat di depan orang yang sedang duduk berbincang, kata ajaib yang santun diucapkan adalah ....', a: 'terima kasih', b: 'permisi', c: 'tolong', d: 'selamat' },
    { n: 26, q: 'Manfaat membuat kerangka tulisan sebelum mengarang adalah ....', a: 'tulisan menjadi runtut, jelas, dan tidak keluar dari topik', b: 'menghilangkan bagian pembuka dan penutup cerita', c: 'menggabungkan dua cerita yang berbeda topiknya', d: 'mengganti tanda baca titik menjadi tanda koma' },
    { n: 27, q: 'Saat menyimak sebuah poster ajakan membuang sampah pada tempatnya, hal yang perlu kita perhatikan adalah ....', a: 'pesan ajakan, gambar pendukung, warna, dan informasi yang disampaikan', b: 'urutan abjad seluruh kata dalam kamus bahasa daerah', c: 'daftar riwayat hidup pencetak kertas poster', d: 'jumlah kalimat pasif yang terdapat di buku pelajaran' },
    { n: 28, q: 'Tanggapan apresiasi yang santun terhadap poster yang rapi dan jelas adalah ....', a: '"Poster ini kurang berwarna sehingga sulit untuk dibaca."', b: '"Poster ini menarik, warnanya cerah, dan pesannya mudah dipahami."', c: '"Poster ini sebaiknya dihapus seluruh gambarnya."', d: '"Poster ini tidak perlu dipasang karena tulisannya terlalu singkat."' },
    { n: 29, q: 'Kalimat berikut yang merupakan kalimat pasif adalah ....', a: 'Dina membaca buku cerita.', b: 'Buku cerita dibaca oleh Dina.', c: 'Rudi menyiram bunga mawar.', d: 'Sinta menggambar pemandangan.' },
    { n: 30, q: 'Bagan yang berisi gagasan utama di tengah beserta cabang-cabangnya untuk merencanakan tulisan disebut ....', a: 'peta pikiran', b: 'teks prosedur', c: 'kalimat langsung', d: 'denah ruangan' },
  ],
  KEYS_BI,
  META_BAHASA_INDONESIA
);

const PASSAGE_ENG =
  'Hello! My name is Nisa. I am nine years old. I live in Sidoarjo. After school, I usually read a book and help my mother in the kitchen. My mother is cooking soup, and my father is watching TV in the living room.';

const KEYS_ENG: OptionKey[] = [
  'C', 'C', 'C', 'C', 'A', 'B', 'A', 'C', 'A', 'B',
  'C', 'A', 'D', 'B', 'A', 'A', 'C', 'A', 'A', 'B',
  'B', 'B', 'A', 'B', 'B', 'B', 'C', 'A', 'B', 'A',
];

export const QUESTIONS_BAHASA_INGGRIS: Question[] = buildQuestions(
  'eng',
  [
    { n: 1, passageTitle: 'Reading Text for Questions 1–4', passage: PASSAGE_ENG, q: 'How old is Nisa?', a: 'Seven years old', b: 'Eight years old', c: 'Nine years old', d: 'Ten years old' },
    { n: 2, passageTitle: 'Reading Text for Questions 1–4', passage: PASSAGE_ENG, q: 'Where does Nisa live?', a: 'Malang', b: 'Surabaya', c: 'Sidoarjo', d: 'Jakarta' },
    { n: 3, passageTitle: 'Reading Text for Questions 1–4', passage: PASSAGE_ENG, q: "What is Nisa's mother doing in the kitchen?", a: 'Reading a book', b: 'Watching TV', c: 'Cooking soup', d: 'Sweeping the floor' },
    { n: 4, passageTitle: 'Reading Text for Questions 1–4', passage: PASSAGE_ENG, q: "Where is Nisa's father?", a: 'In the kitchen', b: 'In the bedroom', c: 'In the living room', d: 'In the garage' },
    { n: 5, q: 'We say "Good morning" in the ....', a: 'morning', b: 'afternoon', c: 'evening', d: 'night' },
    { n: 6, q: 'When someone asks, "How are you?", the polite answer is ....', a: 'Goodbye', b: "I'm fine, thank you", c: 'See you tomorrow', d: 'I live in Sidoarjo' },
    { n: 7, q: 'To introduce your name in English, you say ....', a: 'My name is ...', b: 'Where are you from?', c: 'Good night', d: 'Who is she?' },
    { n: 8, q: 'When you go to bed at night, you say ....', a: 'Good morning', b: 'Good afternoon', c: 'Good night', d: 'See you later' },
    { n: 9, q: 'The English phrase for "bermain sepak bola" is ....', a: 'play football', b: 'read a book', c: 'ride a bicycle', d: 'draw pictures' },
    { n: 10, q: '"I ride a bicycle after school." In Indonesian, it means ....', a: 'Saya menggambar setelah pulang sekolah.', b: 'Saya bersepeda setelah pulang sekolah.', c: 'Saya menonton TV setelah pulang sekolah.', d: 'Saya membantu ibu setelah pulang sekolah.' },
    { n: 11, q: "My father's mother is my ....", a: 'aunt', b: 'sister', c: 'grandmother', d: 'cousin' },
    { n: 12, q: "My mother's brother is my ....", a: 'uncle', b: 'grandfather', c: 'brother', d: 'father' },
    { n: 13, q: '"Who is she?" "She is my ...."', a: 'father', b: 'brother', c: 'uncle', d: 'aunt' },
    { n: 14, q: '"Who are they?" "They are my ...."', a: 'mother', b: 'grandparents', c: 'sister', d: 'grandfather' },
    { n: 15, q: 'To ask about someone\'s family origin, we ask, "Where is your grandfather ...?"', a: 'from', b: 'in', c: 'at', d: 'to' },
    { n: 16, q: 'We eat our meal in the morning before going to school. It is called ....', a: 'breakfast', b: 'lunch', c: 'dinner', d: 'snack' },
    { n: 17, q: 'The room where we sleep is called a ....', a: 'kitchen', b: 'bathroom', c: 'bedroom', d: 'garage' },
    { n: 18, q: 'We park the car in the ....', a: 'garage', b: 'dining room', c: 'bedroom', d: 'living room' },
    { n: 19, q: 'We usually eat meals together with our family in the ....', a: 'dining room', b: 'bathroom', c: 'garage', d: 'backyard' },
    { n: 20, q: '"My sister is sweeping the floor." The activity is ....', a: 'memasak', b: 'menyapu lantai', c: 'menyiram tanaman', d: 'mencuci piring' },
    { n: 21, q: '"Watering the plants" in Indonesian means ....', a: 'mencuci piring', b: 'menyiram tanaman', c: 'merapikan tempat tidur', d: 'mengepel lantai' },
    { n: 22, q: '"My brother is washing the dishes in the kitchen." Where is the brother?', a: 'In the living room', b: 'In the kitchen', c: 'In the bedroom', d: 'In the garden' },
    { n: 23, q: '"What are you doing?" "I am ... a book."', a: 'reading', b: 'cooking', c: 'sleeping', d: 'sweeping' },
    { n: 24, q: '"Gardening" is usually done in the ....', a: 'bathroom', b: 'garden / backyard', c: 'bedroom', d: 'kitchen' },
    { n: 25, q: '"See you tomorrow" means ....', a: 'Sampai jumpa nanti', b: 'Sampai jumpa besok', c: 'Selamat pagi', d: 'Selamat tidur' },
    { n: 26, q: 'Aisyah ... fried rice for breakfast, so she eats it happily.', a: 'like', b: 'likes', c: "don't like", d: "doesn't like" },
    { n: 27, q: 'The Indonesian meaning of "cousin" is ....', a: 'paman', b: 'bibi', c: 'sepupu', d: 'kakek' },
    { n: 28, q: 'Look at the days sequence above! Today is Sunday. Tomorrow is ....', a: 'Monday', b: 'Saturday', c: 'Friday', d: 'Wednesday' },
    { n: 29, q: '"Nice to meet you." The best response is ....', a: 'I am nine years old.', b: 'Nice to meet you, too.', c: 'I am in the kitchen.', d: 'Good afternoon.' },
    { n: 30, q: 'Which one is a part of the house?', a: 'Living room', b: 'Play football', c: 'Good evening', d: 'Fried chicken' },
  ],
  KEYS_ENG,
  META_BAHASA_INGGRIS
);

const PASSAGE_JAWA =
  'Ing sawijining dina, Kancil mlaku ing pinggir kali. Dheweke kepengin nyabrang menyang sabrange kali amarga akeh woh-wohan sing mateng. Kancil banjur ngapusi Baya supaya gelem dijejeri gegere. Baya sing gampang diapusi gelem jejer, mula Kancil bisa mlaku ing gegere Baya nganti tekan sabrang.';

const KEYS_JAWA: OptionKey[] = [
  'B', 'B', 'A', 'B', 'A', 'B', 'B', 'C', 'B', 'A',
  'B', 'B', 'A', 'B', 'A', 'A', 'B', 'B', 'B', 'B',
  'A', 'A', 'A', 'B', 'A', 'A', 'A', 'B', 'C', 'A',
];

export const QUESTIONS_BASA_JAWA: Question[] = buildQuestions(
  'jawa',
  [
    { n: 1, passageTitle: 'Wacan kanggo Soal Nomer 1–4', passage: PASSAGE_JAWA, q: 'Crita ing ndhuwur kalebu jinise dongeng ....', a: 'legenda', b: 'fabel', c: 'mite', d: 'sage' },
    { n: 2, passageTitle: 'Wacan kanggo Soal Nomer 1–4', passage: PASSAGE_JAWA, q: 'Paraga utama ing wacan kasebut yaiku ....', a: 'Baya', b: 'Kancil', c: 'Kethek', d: 'Manuk' },
    { n: 3, passageTitle: 'Wacan kanggo Soal Nomer 1–4', passage: PASSAGE_JAWA, q: 'Watake Baya ing crita kasebut yaiku ....', a: 'gampang diapusi', b: 'sregep sinau', c: 'wicaksana', d: 'dermawan' },
    { n: 4, passageTitle: 'Wacan kanggo Soal Nomer 1–4', passage: PASSAGE_JAWA, q: 'Pitutur luhur saka crita kasebut yaiku kita aja seneng ....', a: 'tulung-tinulung', b: 'ngapusi wong liya', c: 'sinau sregep', d: 'njaga resik' },
    { n: 5, q: 'Tegese dongeng yaiku crita rakyat kang diwarisake kanthi ....', a: 'lisan saka generasi siji menyang generasi sabanjure', b: 'cathetan resmi laporan pengamatan alam', c: 'daftar urutan aturan tata tertib sekolah', d: 'laporan berita kedadeyan saben esuk' },
    { n: 6, q: 'Salah siji titikan (ciri) dongeng yaiku critane ....', a: 'nyata kedadeyan miturut laporan sejarah', b: 'fiktif utawa ora nyata (rekaan)', c: 'ngemot tabel ukuran panjang lan berat', d: 'isining aturan upacara bendera' },
    { n: 7, q: 'Dongeng kang gegayutan karo asal-usul sawijining papan utawa kedadeyan alam diarani ....', a: 'fabel', b: 'legenda', c: 'mite', d: 'sage' },
    { n: 8, q: 'Dongeng kang adhedhasar crita sejarah nanging dicampur rekaan diarani ....', a: 'legenda', b: 'mite', c: 'sage', d: 'fabel' },
    { n: 9, q: 'Wektu, papan, lan swasana ing sajrone crita diarani ....', a: 'amanat', b: 'latar', c: 'watak', d: 'tema' },
    { n: 10, q: 'Nalika nyritakake isine dongeng, munggah-mudhuning lagu swara miturut swasana diarani ....', a: 'intonasi', b: 'polatan', c: 'paraga', d: 'amanat' },
    { n: 11, q: 'Tembung kang nyebutake jeneng barang, papan, kewan, utawa wong diarani tembung ....', a: 'kriya', b: 'aran', c: 'kahanan', d: 'wilangan' },
    { n: 12, q: 'Tembung "mlaku", "mangan", lan "nulis" kalebu tembung ....', a: 'aran', b: 'kriya', c: 'kahanan', d: 'wilangan' },
    { n: 13, q: 'Tembung "gedhe", "apik", lan "sregep" nuduhake tembung ....', a: 'kahanan', b: 'kriya', c: 'aran', d: 'wilangan' },
    { n: 14, q: 'Tembung wilangan yaiku tembung kang nuduhake ....', a: 'sipat utawa watak', b: 'jumlah utawa cacah', c: 'jeneng kewan', d: 'pakaryan utawa tumindak' },
    { n: 15, q: 'Tembung "aku", "kowe", lan "dheweke" kalebu tembung ....', a: 'sesulih', b: 'aran', c: 'kahanan', d: 'wilangan' },
    { n: 16, q: 'Ing ukara "Ibu masak sayur ing pawon", tembung "Ibu" dadi ....', a: 'jejer', b: 'wasesa', c: 'lesan', d: 'katrangan' },
    { n: 17, q: 'Ing ukara "Bapak maca buku", tembung "maca" dadi ....', a: 'jejer', b: 'wasesa', c: 'lesan', d: 'katrangan' },
    { n: 18, q: 'Perangan ukara kang nerangake wektu, papan, utawa cara diarani ....', a: 'lesan', b: 'katrangan', c: 'wasesa', d: 'jejer' },
    { n: 19, q: 'Cara gemi (irit) migunakake energi listrik ing omah yaiku ....', a: 'nguripake lampu nalika awan padhang', b: 'mateni lampu yen ora digunakake', c: 'mbukak lawang kulkas suwe-suwe', d: 'nguripake televisi senajan ora ditonton' },
    { n: 20, q: 'Kanggo jarak cedhak, luwih gemi energi yen milih ....', a: 'numpak mobil dhewe', b: 'mlaku utawa numpak sepedha', c: 'numpak sepedha motor kanthi banter', d: 'numpak angkutan jarak adoh' },
    { n: 21, q: 'Teks kang njlentrehake informasi utawa kawruh kanthi cetha lan logis diarani teks ....', a: 'eksposisi', b: 'dongeng', c: 'tembang', d: 'geguritan' },
    { n: 22, q: 'Ancase (tujuane) teks eksposisi yaiku ....', a: 'menehi informasi utawa njlentrehake fakta', b: 'ngarang crita khayalan kewan', c: 'nembangake lagu macapat tradisional', d: 'nggambarake wujud bunder lan kothak' },
    { n: 23, q: 'Struktur umum teks eksposisi dumadi saka ....', a: 'pambuka – isi – panutup', b: 'judul – pupuh – cengkok', c: 'bait – guru lagu – purwakanthi', d: 'pambuka crita – konflik – paraga' },
    { n: 24, q: 'Teks kang isine langkah-langkah nindakake sawijining kegiatan kanthi urut diarani teks ....', a: 'eksposisi', b: 'prosedur', c: 'legenda', d: 'mite' },
    { n: 25, q: 'Tembung panuduh urutan ing teks prosedur biasane nganggo tembung ....', a: 'pisanan, banjur, pungkasan', b: 'wingi, sesuk, emben', c: 'alon, banter, lirih', d: 'esuk, awan, wengi' },
    { n: 26, q: 'Conto teks prosedur ing urip saben dina yaiku ....', a: 'cara nandur kembang ing pot', b: 'crita asal-usul Rawa Pening', c: 'manfaat ngirit energi listrik', d: 'watake tokoh Kancil lan Baya' },
    { n: 27, q: 'Bedane teks eksposisi lan teks prosedur yaiku teks prosedur isine ....', a: 'urutan cara nindakake kegiatan', b: 'crita rekaan jaman biyen', c: 'khayalan tokoh kewan alas', d: 'tembang macapat lan gancaran' },
    { n: 28, q: 'Yen krungu banyu kran mili nanging ora digunakake, tumindak kang becik yaiku ....', a: 'njarake banyu mili terus nganti luber', b: 'nutup kran supaya gemi banyu', c: 'nambah iline banyu luwih banter', d: 'lunga ninggalake kran tetep mbukak' },
    { n: 29, q: 'Ing ukara "Adhik nyapu latar", tembung "latar" dadi ....', a: 'jejer', b: 'wasesa', c: 'lesan', d: 'katrangan' },
    { n: 30, q: 'Nalika maragakake pacelathon ing ngarep kelas, kita kudu nggatekake ....', a: 'pocapan, polatan, solah bawa, lan ekspresi kang becik', b: 'mlaku-mlayu ing sajroning kelas nalika giliran maca', c: 'ngomong lirih banget nganti ora keprungu kancane', d: 'ndelok buku terus tanpa nggatekake kanca pacelathon' },
  ],
  KEYS_JAWA,
  META_BASA_JAWA
);

const PASSAGE_IPAS =
  'Dina adalah siswa kelas 3 SD. Setiap pagi ia menyiram tanaman kacang hijau di halaman rumahnya. Daun telinga Dina membantu menangkap suara burung berkicau di pagi hari, sedangkan hidungnya mencium aroma segar udara pagi. Di kebun belakang, ia melihat ulat yang menempel pada daun dan tahu bahwa kelak ulat tersebut akan berubah menjadi kupu-kupu.';

const KEYS_IPAS: OptionKey[] = [
  'C', 'A', 'B', 'A', 'B', 'C', 'A', 'B', 'C', 'B',
  'A', 'A', 'B', 'A', 'C', 'A', 'A', 'A', 'A', 'A',
  'C', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A',
];

export const QUESTIONS_IPAS: Question[] = buildQuestions(
  'ipas',
  [
    { n: 1, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_IPAS, q: 'Pancaindra yang digunakan Dina untuk mencium aroma segar udara pagi adalah ....', a: 'mata', b: 'telinga', c: 'hidung', d: 'lidah' },
    { n: 2, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_IPAS, q: 'Bagian tubuh yang membantu Dina mendengar suara burung berkicau adalah ....', a: 'telinga', b: 'kulit', c: 'lidah', d: 'hidung' },
    { n: 3, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_IPAS, q: 'Tahapan hewan yang dilihat Dina pada daun di kebun belakang adalah ....', a: 'kepompong', b: 'ulat', c: 'kupu-kupu dewasa', d: 'telur' },
    { n: 4, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_IPAS, q: 'Ulat yang dilihat Dina akan mengalami metamorfosis sempurna menjadi kupu-kupu melalui urutan ....', a: 'telur – ulat – kepompong – kupu-kupu', b: 'telur – berudu – katak muda – katak dewasa', c: 'telur – nimfa – kupu-kupu dewasa', d: 'biji – kecambah – tumbuhan muda' },
    { n: 5, q: 'Fungsi utama mata sebagai pancaindra penglihatan adalah ....', a: 'mencium bau harum bunga', b: 'melihat benda, warna, bentuk, dan gerakan', c: 'mengecap rasa manis dan asin', d: 'merasakan panas dan dingin' },
    { n: 6, q: 'Cara merawat mata agar tetap sehat adalah ....', a: 'membaca di tempat yang kurang cahaya', b: 'menatap layar terlalu dekat dalam waktu lama', c: 'membaca di tempat terang dan menjaga jarak pandang layar', d: 'mengucek mata dengan tangan yang kotor' },
    { n: 7, q: 'Daun telinga berbentuk seperti corong agar mudah ....', a: 'menangkap dan mengarahkan gelombang suara', b: 'mengecap berbagai rasa makanan', c: 'mencium aroma asap dan debu', d: 'merasakan suhu panas dan dingin' },
    { n: 8, q: 'Lidah memiliki permukaan berotot dan bintil pengecap (papila) untuk merasakan ....', a: 'tinggi dan rendahnya nada suara', b: 'manis, asin, asam, pahit, dan gurih (umami)', c: 'kasar dan halusnya permukaan benda', d: 'terang dan gelapnya cahaya lampu' },
    { n: 9, q: 'Kulit berfungsi sebagai indra peraba karena memiliki ....', a: 'lensa dan retina mata', b: 'gendang telinga', c: 'saraf-saraf perasa', d: 'selaput pembau' },
    { n: 10, q: 'Cara merawat hidung yang benar adalah ....', a: 'membersihkan dengan benda keras atau tajam', b: 'menjaga kebersihan hidung dan menghindari bau menyengat', c: 'menghirup asap kendaraan secara sengaja', d: 'menutup kedua lubang hidung terlalu lama' },
    { n: 11, q: 'Cara mengetahui sejarah keluarga dari masa lalu antara lain dengan ....', a: 'bertanya kepada orang tua, kakek, atau nenek', b: 'mengabaikan kisah perjalanan hidup keluarga', c: 'menghapus foto dan catatan lama keluarga', d: 'menebak tanpa mencari tahu sumbernya' },
    { n: 12, q: 'Contoh perubahan sosial dalam cara berkomunikasi dari masa lalu ke masa kini adalah ....', a: 'dahulu mengirim surat tertulis, kini menggunakan telepon genggam dan pesan daring', b: 'dahulu berbicara langsung, kini manusia tidak pernah berkomunikasi lagi', c: 'dahulu menulis di buku, kini tidak ada tulisan sama sekali', d: 'dahulu mengirim pesan lewat radio, kini hanya lewat kentongan kayu' },
    { n: 13, q: 'Contoh alat transportasi dari masa lalu yang masih kita kenal hingga sekarang adalah ....', a: 'pesawat jet supersonik', b: 'becak dan sepeda', c: 'kereta cepat listrik', d: 'mobil otonom modern' },
    { n: 14, q: 'Perubahan cara hidup masyarakat dari waktu ke waktu terjadi karena perkembangan ....', a: 'teknologi, pendidikan, dan kebutuhan hidup', b: 'pergantian siang dan malam setiap hari', c: 'arah terbitnya matahari di pagi hari', d: 'bentuk bulan sabit dan bulan purnama' },
    { n: 15, q: 'Tahapan siklus hidup manusia tepat setelah masa bayi adalah ....', a: 'lansia', b: 'dewasa', c: 'anak-anak', d: 'remaja' },
    { n: 16, q: 'Ciri khas tahap anak-anak pada siklus hidup manusia adalah ....', a: 'mulai bersekolah, bermain, dan belajar banyak hal baru', b: 'baru lahir dan hanya dapat meminum susu ibu', c: 'telah bekerja mencari nafkah untuk keluarga sendiri', d: 'memiliki rambut memutih dan kekuatan fisik menurun' },
    { n: 17, q: 'Peran utama orang tua di dalam keluarga antara lain ....', a: 'memberi kasih sayang, mendidik, dan mencari nafkah', b: 'menyerahkan seluruh tanggung jawab rumah kepada anak kecil', c: 'membiarkan anak belajar tanpa bimbingan apa pun', d: 'mengabaikan kesehatan dan pendidikan anak' },
    { n: 18, q: 'Peran anak di rumah yang menunjukkan sikap peduli adalah ....', a: 'belajar dengan sungguh-sungguh dan membantu orang tua', b: 'menolak membantu pekerjaan ringan di rumah', c: 'mengotori ruang belajar bersama di rumah', d: 'mengabaikan nasihat baik ayah dan ibu' },
    { n: 19, q: 'Hewan berikut yang mengalami metamorfosis sempurna (memiliki tahap kepompong/pupa) adalah ....', a: 'kupu-kupu', b: 'ayam', c: 'kucing', d: 'kambing' },
    { n: 20, q: 'Urutan siklus hidup katak (amfibi) yang tepat adalah ....', a: 'telur – berudu – katak muda – katak dewasa', b: 'telur – ulat – kepompong – katak dewasa', c: 'katak muda – telur – berudu – katak dewasa', d: 'berudu – telur – katak muda – katak dewasa' },
    { n: 21, q: 'Hewan berikut yang tidak mengalami metamorfosis karena sejak lahir bentuknya sudah mirip induknya adalah ....', a: 'nyamuk', b: 'kupu-kupu', c: 'kucing', d: 'katak' },
    { n: 22, q: 'Tahap awal siklus hidup tumbuhan berbiji yang ditanam di tanah adalah ....', a: 'biji', b: 'buah matang', c: 'bunga mekar', d: 'batang tua' },
    { n: 23, q: 'Setelah biji berkecambah serta menumbuhkan akar dan tunas daun awal, tumbuhan memasuki tahap ....', a: 'tumbuhan muda', b: 'biji kering', c: 'gugur daun', d: 'bunga layu' },
    { n: 24, q: 'Tumbuhan dewasa pada siklus hidup tumbuhan berbiji mampu ....', a: 'berbunga dan menghasilkan biji baru', b: 'kembali menyusut menjadi biji kecil', c: 'hidup tanpa memerlukan air dan cahaya matahari', d: 'berubah sifat menjadi makhluk hidup pemakan daging' },
    { n: 25, q: 'Cara berinteraksi yang baik di dalam keluarga adalah ....', a: 'saling menyapa, makan bersama, dan membantu pekerjaan rumah', b: 'selalu berdiam diri dan enggan menyapa anggota keluarga', c: 'mudah marah saat dimintai tolong oleh adik atau kakak', d: 'menyalahkan orang lain ketika terjadi kesalahan di rumah' },
    { n: 26, q: 'Merawat kulit agar tetap sehat dapat dilakukan dengan ....', a: 'mandi teratur dan melindungi kulit dari paparan terik berlebih', b: 'menggosok kulit terlalu keras menggunakan benda kasar', c: 'bermain di bawah terik matahari siang tanpa pelindung', d: 'membiarkan kulit kotor setelah beraktivitas di luar ruangan' },
    { n: 27, q: 'Perubahan permainan anak dari masa lalu ke masa kini terlihat pada ....', a: 'dahulu banyak bermain petak umpet atau congklak, kini banyak bermain permainan digital di gawai', b: 'dahulu anak bermain gawai canggih, kini hanya bermain kelereng tanah', c: 'permainan anak tidak pernah berubah seiring kemajuan teknologi', d: 'permainan tradisional kini dilarang dimainkan oleh siapa pun' },
    { n: 28, q: 'Kakek dan nenek di lingkungan keluarga sering berperan memberikan ....', a: 'nasihat bijak dan cerita pengalaman masa lalu', b: 'nilai ujian rapor di sekolah dasar', c: 'daftar jadwal pelajaran harian kelas 3', d: 'seragam olahraga sekolah setiap pagi' },
    { n: 29, q: 'Sikap yang bijak terhadap perubahan zaman adalah ....', a: 'menghargai warisan baik masa lalu sambil beradaptasi dengan masa kini', b: 'melupakan seluruh nilai dan sejarah keluarga di masa lalu', c: 'menolak seluruh teknologi baru tanpa mau belajar memanfaatkannya', d: 'mengabaikan etika pergaulan saat memakai alat komunikasi modern' },
    { n: 30, q: 'Contoh tumbuhan yang siklus hidupnya dimulai dari biji adalah ....', a: 'kacang hijau dan jagung', b: 'kucing dan kelinci', c: 'katak dan nyamuk', d: 'ayam dan burung pipit' },
  ],
  KEYS_IPAS,
  META_IPAS
);
