import { OptionKey, Question } from '../types';
import { QuestionEnrichment } from './chaptersPart1';
import { META_MATEMATIKA, META_PAI, META_PKN, META_SENI_RUPA } from './chaptersPart2';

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

const PASSAGE_MTK =
  'Toko buku "Cerdas" memiliki persediaan 425 buku tulis. Pada hari Senin, toko menerima kiriman lagi sebanyak 180 buku tulis. Pada hari Selasa, terjual 95 buku tulis. Selain itu, toko juga menjual pita sepanjang 3 meter dan memiliki sekarung beras seberat 2 kilogram.';

const KEYS_MTK: OptionKey[] = [
  'B', 'A', 'B', 'C', 'B', 'B', 'B', 'C', 'A', 'B',
  'B', 'A', 'B', 'A', 'B', 'C', 'B', 'B', 'A', 'B',
  'B', 'A', 'A', 'A', 'C', 'C', 'B', 'C', 'A', 'A',
];

export const QUESTIONS_MATEMATIKA: Question[] = buildQuestions(
  'mtk',
  [
    { n: 1, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_MTK, q: 'Banyak buku tulis di toko setelah menerima kiriman pada hari Senin adalah ....', a: '505 buku', b: '605 buku', c: '615 buku', d: '595 buku' },
    { n: 2, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_MTK, q: 'Dari jumlah buku setelah kiriman hari Senin, setelah terjual 95 buku pada hari Selasa, sisa buku tulis adalah ....', a: '510 buku', b: '520 buku', c: '410 buku', d: '430 buku' },
    { n: 3, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_MTK, q: 'Panjang pita 3 meter jika diubah ke satuan sentimeter (cm) adalah ....', a: '30 cm', b: '300 cm', c: '3.000 cm', d: '103 cm' },
    { n: 4, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_MTK, q: 'Berat sekarung beras 2 kilogram jika diubah ke satuan gram (g) adalah ....', a: '20 g', b: '200 g', c: '2.000 g', d: '20.000 g' },
    { n: 5, q: 'Nama bilangan dari 805 adalah ....', a: 'delapan ratus lima puluh', b: 'delapan ratus lima', c: 'delapan puluh lima', d: 'delapan ribu lima' },
    { n: 6, q: 'Lambang bilangan dari "enam ratus dua puluh satu" adalah ....', a: '612', b: '621', c: '261', d: '602' },
    { n: 7, q: 'Pada bilangan 752, angka 5 menempati nilai tempat ....', a: 'ratusan', b: 'puluhan', c: 'satuan', d: 'ribuan' },
    { n: 8, q: 'Nilai angka 7 pada bilangan 752 adalah ....', a: '7', b: '70', c: '700', d: '7.000' },
    { n: 9, q: 'Bentuk panjang dari 634 adalah ....', a: '600 + 30 + 4', b: '60 + 300 + 4', c: '600 + 40 + 3', d: '6 + 30 + 40' },
    { n: 10, q: 'Tanda perbandingan yang tepat untuk mengisi titik-titik pada 456 ... 389 adalah ....', a: '<', b: '>', c: '=', d: '≠' },
    { n: 11, q: 'Tanda perbandingan yang tepat untuk melengkapi 278 ... 312 adalah ....', a: '>', b: '<', c: '=', d: '≠' },
    { n: 12, q: 'Urutan bilangan 340, 125, 510, 280 dari yang terkecil adalah ....', a: '125, 280, 340, 510', b: '510, 340, 280, 125', c: '125, 340, 280, 510', d: '280, 125, 340, 510' },
    { n: 13, q: 'Hasil dari 345 + 278 adalah ....', a: '613', b: '623', c: '523', d: '633' },
    { n: 14, q: 'Hasil dari 87 - 39 adalah ....', a: '48', b: '58', c: '52', d: '46' },
    { n: 15, q: 'Hasil dari 7 x 8 adalah ....', a: '54', b: '56', c: '64', d: '48' },
    { n: 16, q: 'Hasil dari 56 : 7 adalah ....', a: '6', b: '7', c: '8', d: '9' },
    { n: 17, q: 'Andi memiliki 15 kelereng, lalu mendapat 8 kelereng lagi dari kakaknya. Kalimat matematika yang tepat untuk menghitung seluruh kelereng Andi sekarang adalah ....', a: '15 - 8 = 7', b: '15 + 8 = 23', c: '15 x 8 = 120', d: '23 + 8 = 31' },
    { n: 18, q: 'Siti memiliki 30 permen, lalu diberikan kepada adiknya sebanyak 12 permen. Sisa permen Siti adalah ....', a: '42', b: '18', c: '22', d: '12' },
    { n: 19, q: 'Nilai yang tepat untuk mengganti titik-titik pada ... + 15 = 40 adalah ....', a: '25', b: '55', c: '15', d: '35' },
    { n: 20, q: 'Nilai yang tepat untuk mengganti titik-titik pada 28 + ... = 50 adalah ....', a: '28', b: '22', c: '78', d: '32' },
    { n: 21, q: 'Nilai yang tepat untuk mengganti titik-titik pada ... - 12 = 30 adalah ....', a: '18', b: '42', c: '30', d: '22' },
    { n: 22, q: 'Nilai yang tepat untuk mengganti titik-titik pada 65 - ... = 40 adalah ....', a: '25', b: '105', c: '35', d: '15' },
    { n: 23, q: 'Alat ukur baku yang tepat untuk mengukur panjang sebuah pensil dalam sentimeter adalah ....', a: 'penggaris', b: 'timbangan badan', c: 'stopwatch', d: 'termometer' },
    { n: 24, q: '1 cm sama dengan ....', a: '10 mm', b: '100 mm', c: '1.000 mm', d: '5 mm' },
    { n: 25, q: '2 km sama dengan ... m.', a: '20 m', b: '200 m', c: '2.000 m', d: '20.000 m' },
    { n: 26, q: '1 kg sama dengan ....', a: '10 g', b: '100 g', c: '1.000 g', d: '10.000 g' },
    { n: 27, q: '1 kuintal sama dengan ....', a: '10 kg', b: '100 kg', c: '1.000 kg', d: '50 kg' },
    { n: 28, q: '1 ton sama dengan ....', a: '10 kg', b: '100 kg', c: '1.000 kg', d: '500 kg' },
    { n: 29, q: '5 kg + 2.000 g sama dengan ... kg.', a: '7 kg', b: '3 kg', c: '5.002 kg', d: '2.005 kg' },
    { n: 30, q: '400 cm sama dengan ... m.', a: '4 m', b: '40 m', c: '400 m', d: '4.000 m' },
  ],
  KEYS_MTK,
  META_MATEMATIKA
);

const PASSAGE_PAI =
  'Pada bulan Ramadan, Faris berpuasa dengan penuh semangat. Sebelum terbit fajar ia makan sahur, lalu berniat puasa karena Allah Swt. Di sekolah, teman-temannya makan dan minum di kantin saat istirahat. Faris tetap menahan diri hingga waktu Magrib tiba. Ia meyakini Allah Swt. Maha Pemberi (Al-Wahhab) yang selalu memberikan kebaikan sehingga ia senantiasa berprasangka baik kepada Allah Swt.';

const KEYS_PAI: OptionKey[] = [
  'A', 'B', 'A', 'A', 'A', 'A', 'A', 'A', 'B', 'A',
  'A', 'B', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A',
  'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A',
];

export const QUESTIONS_PAI: Question[] = buildQuestions(
  'pai',
  [
    { n: 1, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_PAI, q: "Surah Al-'Alaq ayat 1–5 merupakan wahyu yang pertama kali diturunkan kepada Nabi Muhammad saw. di ....", a: 'Gua Hira', b: 'Gua Tsur', c: 'Kota Madinah', d: 'Bukit Uhud' },
    { n: 2, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_PAI, q: "Perintah pertama yang terdapat pada awal Surah Al-'Alaq adalah ....", a: 'berpuasa', b: 'membaca (iqra)', c: 'bersedekah', d: 'menunaikan haji' },
    { n: 3, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_PAI, q: 'Sikap Faris yang tetap menahan diri tidak makan dan minum saat berpuasa sampai waktu berbuka merupakan pelaksanaan ....', a: 'rukun puasa', b: 'hal yang membatalkan puasa', c: 'sunah sahur', d: 'keringanan musafir' },
    { n: 4, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_PAI, q: 'Keyakinan Faris bahwa Allah Swt. selalu memberikan ketetapan terbaik merupakan sikap ....', a: 'husnuzan kepada Allah Swt.', b: "su'uzan kepada sesama", c: 'takabur dan sombong', d: 'putus asa' },
    { n: 5, q: "Surah Al-'Alaq berjumlah 19 ayat. Pada lima ayat pertama yang menjadi wahyu perdana, dijelaskan bahwa Allah Swt. menciptakan manusia dari ....", a: 'segumpal darah', b: 'cahaya api', c: 'air hujan', d: 'tanah liat kering' },
    { n: 6, q: "Arti dari \"Alladzi 'allama bil-qalam\" pada Surah Al-'Alaq ayat 4 adalah ....", a: 'Yang mengajar (manusia) dengan pena', b: 'Bacalah dengan nama Tuhanmu', c: 'Dia menciptakan manusia dari segumpal darah', d: 'Tuhanmulah Yang Maha Pemurah' },
    { n: 7, q: 'Hukum bacaan tajwid dengan bunyi memantul ketika huruf ق (qaf), ط (tha), ب (ba), ج (jim), atau د (dal) berharakat sukun disebut ....', a: 'qalqalah', b: 'idgham', c: 'izhar', d: "mad thabi'i" },
    { n: 8, q: 'Sifat yang pasti dimiliki Allah Swt. dan tidak mungkin tidak ada pada-Nya disebut sifat ....', a: 'wajib', b: 'mustahil', c: 'jaiz', d: 'sunah' },
    { n: 9, q: 'Sifat yang tidak mungkin dimiliki oleh Allah Swt., seperti fana (binasa) atau lemah, disebut sifat ....', a: 'wajib', b: 'mustahil', c: 'jaiz', d: 'mubah' },
    { n: 10, q: 'Sifat jaiz bagi Allah Swt. berarti Allah berkuasa berbuat sesuatu atau meninggalkannya sesuai ....', a: 'kehendak-Nya', b: 'permintaan manusia', c: 'keinginan makhluk', d: 'perhitungan waktu' },
    { n: 11, q: 'Asmaulhusna "Al-Wahhab" memiliki arti ....', a: 'Yang Maha Pemberi', b: 'Yang Maha Besar', c: 'Yang Maha Mengetahui', d: 'Yang Maha Melihat' },
    { n: 12, q: 'Pengamalan dari Asmaulhusna "Al-Kabir" (Yang Maha Besar) dalam kehidupan sehari-hari adalah ....', a: 'bersikap sombong dan meremehkan orang lain', b: 'bersikap rendah hati dan tidak sombong', c: 'menolak nasihat baik dari teman', d: 'memamerkan kelebihan di kelas' },
    { n: 13, q: 'Lawan dari sikap husnuzan (berprasangka baik) adalah ....', a: "su'uzan", b: 'sabar', c: 'syukur', d: 'tawaduk' },
    { n: 14, q: 'Sikap husnuzan kepada diri sendiri ditunjukkan dengan cara ....', a: 'percaya diri dan berusaha dengan sungguh-sungguh', b: 'merasa gagal sebelum mencoba', c: 'menuduh teman tanpa bukti', d: 'cepat putus asa menghadapi tugas' },
    { n: 15, q: 'Pengertian puasa menurut syariat Islam adalah menahan diri dari makan, minum, dan hal yang membatalkannya mulai dari ....', a: 'terbit fajar sampai terbenam matahari', b: 'pagi sampai tengah hari saja', c: 'waktu asar sampai malam hari', d: 'setelah magrib sampai subuh' },
    { n: 16, q: 'Berikut ini yang termasuk syarat wajib puasa Ramadan adalah ....', a: 'beragama Islam, berakal sehat, dan baligh', b: 'makan sahur dan menyegerakan berbuka', c: 'makan dan minum sengaja di siang hari', d: 'membaca doa ketika azan Magrib' },
    { n: 17, q: 'Amalan yang termasuk sunah puasa antara lain ....', a: 'makan sahur dan menyegerakan berbuka saat waktunya', b: 'makan dan minum dengan sengaja di siang hari', c: 'menunda berbuka hingga larut malam', d: 'muntah dengan sengaja saat berpuasa' },
    { n: 18, q: 'Hal berikut yang dapat membatalkan ibadah puasa adalah ....', a: 'makan dan minum dengan sengaja di siang hari', b: 'lupa makan lalu segera berhenti dan melanjutkan puasa', c: 'mandi untuk menyegarkan badan', d: 'tidur siang secukupnya' },
    { n: 19, q: 'Golongan yang mendapat keringanan (rukhsah) untuk tidak berpuasa dan menggantinya di hari lain adalah ....', a: 'musafir dalam perjalanan jauh dan orang sakit', b: 'orang sehat yang malas bangun sahur', c: 'orang dewasa yang tidak punya halangan', d: 'siswa sehat yang sedang libur sekolah' },
    { n: 20, q: 'Salah satu hikmah melaksanakan ibadah puasa adalah ....', a: 'melatih kesabaran dan menumbuhkan empati', b: 'membuat tubuh boros makanan', c: 'menghindari sikap tolong-menolong', d: 'memicu pertengkaran dengan teman' },
    { n: 21, q: 'Kondisi geografis wilayah Arab pra-Islam sebagian besar didominasi oleh ....', a: 'padang pasir dan iklim panas', b: 'salju abadi sepanjang tahun', c: 'hutan hujan tropis yang lebat', d: 'pegunungan es yang membeku' },
    { n: 22, q: 'Kepercayaan mayoritas masyarakat Arab pra-Islam sebelum datangnya Islam adalah ....', a: 'menyembah berhala', b: 'tidak mengenal upacara keagamaan', c: 'beribadah di masjid bersama-sama', d: 'mengikuti ajaran Al-Qur\'an' },
    { n: 23, q: 'Nabi Muhammad saw. lahir di Kota Mekah pada tanggal ....', a: '12 Rabiul Awal Tahun Gajah', b: '17 Ramadan', c: '10 Muharam', d: '1 Syawal' },
    { n: 24, q: 'Gelar "Al-Amin" yang diberikan masyarakat Mekah kepada Nabi Muhammad saw. artinya ....', a: 'yang terpercaya', b: 'yang paling kaya', c: 'yang paling berkuasa', d: 'yang paling lantang' },
    { n: 25, q: 'Setelah kakeknya Abdul Muthalib wafat, Nabi Muhammad saw. diasuh oleh pamannya yang bernama ....', a: 'Abu Thalib', b: 'Abu Lahab', c: 'Abu Jahal', d: 'Abrahah' },
    { n: 26, q: 'Ungkapan doa dan pujian yang ditujukan kepada Nabi Muhammad saw. disebut ....', a: 'shalawat', b: 'hikayat', c: 'peribahasa', d: 'pidato' },
    { n: 27, q: 'Seni nyanyian atau lagu religius Islami yang berisi pujian serta kisah keteladanan disebut ....', a: 'qasidah', b: 'dongeng rakyat', c: 'fabel', d: 'laporan pengamatan' },
    { n: 28, q: 'Puisi lama bernuansa Islami yang bersajak a-a-a-a dan berisi nasihat atau pujian kepada Allah Swt. serta Rasul-Nya disebut ....', a: 'syair', b: 'pantun jenaka', c: 'cerita pendek', d: 'pengumuman' },
    { n: 29, q: 'Sikap berbakti kepada kedua orang tua dan menghormati guru yang benar adalah ....', a: 'mendengarkan nasihat, berbicara santun, dan mendoakan keduanya', b: 'membantah nasihat ketika sedang bermain bersama teman', c: 'menjawab panggilan orang tua dengan nada suara tinggi', d: 'mengabaikan bimbingan dan tugas dari guru di kelas' },
    { n: 30, q: "Mempelajari Surah Al-'Alaq mengingatkan umat Islam tentang pentingnya ....", a: 'membaca dan menuntut ilmu pengetahuan', b: 'bermalas-malasan saat belajar di kelas', c: 'mengejek teman yang belum lancar membaca', d: 'menghindari kegiatan membaca buku' },
  ],
  KEYS_PAI,
  META_PAI
);

const PASSAGE_PKN =
  'Di kelas 3 SD, Bagas gemar bermain sepak bola sedangkan Lani suka menggambar. Meskipun hobi dan asal daerah mereka berbeda, keduanya saling menghargai dan berteman rukun. Saat pelajaran berlangsung, mereka mematuhi kesepakatan kelas seperti mengangkat tangan sebelum berbicara dan membuang sampah pada tempatnya.';

const KEYS_PKN: OptionKey[] = [
  'A', 'A', 'A', 'B', 'A', 'A', 'A', 'A', 'A', 'A',
  'A', 'A', 'C', 'A', 'A', 'A', 'A', 'A', 'A', 'A',
  'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A',
];

export const QUESTIONS_PKN: Question[] = buildQuestions(
  'pkn',
  [
    { n: 1, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_PKN, q: 'Perbedaan kegemaran antara Bagas dan Lani pada bacaan di atas menunjukkan adanya ....', a: 'keragaman identitas dan hobi', b: 'perselisihan antar teman', c: 'pelanggaran aturan sekolah', d: 'ketidakadilan di kelas' },
    { n: 2, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_PKN, q: 'Sikap yang ditunjukkan Bagas dan Lani terhadap perbedaan adalah ....', a: 'saling menghargai dan berteman rukun', b: 'saling mengejek kegemaran masing-masing', c: 'menjauhi teman yang berbeda daerah', d: 'memaksa teman menyamakan hobi' },
    { n: 3, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_PKN, q: 'Contoh kesepakatan kelas yang disebutkan pada bacaan adalah ....', a: 'mengangkat tangan sebelum berbicara', b: 'makan makanan ringan saat guru menjelaskan', c: 'datang terlambat saat upacara bendera', d: 'mencoret-coret meja kelas' },
    { n: 4, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_PKN, q: 'Membuang sampah pada tempatnya di kelas bermanfaat agar ruang kelas menjadi ....', a: 'kotor dan berbau', b: 'bersih dan nyaman untuk belajar', c: 'penuh sampah berserakan', d: 'sempit dan pengap' },
    { n: 5, q: 'Identitas diri merupakan ciri khas yang membedakan seseorang dengan orang lain, antara lain ....', a: 'nama, jenis kelamin, usia, dan hobi', b: 'cuaca dan warna awan di langit', c: 'jumlah meja di ruang kelas', d: 'harga buku di toko alat tulis' },
    { n: 6, q: 'Jenis kelamin manusia terdiri atas ....', a: 'laki-laki dan perempuan', b: 'tinggi dan pendek', c: 'anak-anak dan lansia', d: 'kakak dan adik' },
    { n: 7, q: 'Kegiatan kegemaran yang suka dilakukan untuk mengisi waktu luang disebut ....', a: 'hobi', b: 'sanksi', c: 'pelanggaran', d: 'kewajiban' },
    { n: 8, q: 'Di Indonesia terdapat beragam suku, agama, bahasa, dan budaya. Sikap kita terhadap keberagaman tersebut adalah ....', a: 'menghormati dan menjadikannya kekayaan bangsa', b: 'menganggap budaya daerah sendiri paling unggul', c: 'menjauhi teman yang berbeda suku bangsa', d: 'meremehkan bahasa daerah lain' },
    { n: 9, q: 'Tempat tinggal kita seperti rumah, desa atau kelurahan, dan kabupaten atau kota merupakan bagian dari ....', a: 'NKRI (Negara Kesatuan Republik Indonesia)', b: 'wilayah sekolah saja', c: 'lingkungan taman bermain', d: 'bangunan balai desa' },
    { n: 10, q: 'Lingkungan terdekat di sekitar tempat tinggal kita antara lain ....', a: 'tetangga, jalan kampung, sungai, dan pasar', b: 'benua lain di seberang samudra', c: 'wilayah kutub yang tidak berpenghuni', d: 'gedung kementerian di negara lain' },
    { n: 11, q: 'Manfaat adanya aturan di sekolah adalah ....', a: 'menciptakan sekolah yang tertib, aman, dan nyaman', b: 'menimbulkan pertengkaran antarsiswa', c: 'membingungkan seluruh warga sekolah', d: 'menghambat kegiatan belajar di kelas' },
    { n: 12, q: 'Contoh sikap mematuhi aturan waktu masuk sekolah adalah ....', a: 'datang ke sekolah sebelum bel masuk berbunyi', b: 'datang setelah jam istirahat selesai', c: 'tidak masuk sekolah tanpa izin', d: 'pulang sebelum jam pelajaran usai' },
    { n: 13, q: 'Perilaku berikut yang melanggar aturan sekolah adalah ....', a: 'memakai seragam sesuai jadwal', b: 'mengerjakan tugas tepat waktu', c: 'membuang sampah sembarangan', d: 'menghormati guru dan teman' },
    { n: 14, q: 'Kesepakatan kelas dibuat melalui cara ....', a: 'musyawarah bersama seluruh warga kelas', b: 'paksaan satu orang siswa saja', c: 'keputusan diam-diam tanpa diketahui teman', d: 'mengabaikan pendapat teman sekelas' },
    { n: 15, q: 'Langkah tepat setelah kesepakatan kelas disetujui bersama adalah ....', a: 'menempelkannya di dinding kelas dan melaksanakannya', b: 'menyimpan catatan tanpa dibaca lagi', c: 'mengabaikan aturan saat guru keluar kelas', d: 'menghapus tulisan kesepakatan di papan' },
    { n: 16, q: 'Contoh sanksi ringan yang bersifat mendidik atas pelanggaran kesepakatan kelas adalah ....', a: 'teguran sopan, merapikan kelas, atau meminta maaf', b: 'memukul teman yang melakukan kesalahan', c: 'mengejek pelanggar di depan seluruh sekolah', d: 'merusak perlengkapan belajar teman' },
    { n: 17, q: 'Berikut ini yang merupakan contoh hak anak di rumah adalah ....', a: 'mendapat kasih sayang, makanan bergizi, dan pakaian', b: 'menyapu lantai halaman setiap pagi', c: 'mencuci piring seusai makan bersama', d: 'merapikan tempat tidur sendiri' },
    { n: 18, q: 'Berikut ini yang merupakan kewajiban anak di rumah adalah ....', a: 'membantu orang tua dan belajar dengan giat', b: 'menuntut mainan mahal setiap pekan', c: 'membantah nasihat orang tua', d: 'membiarkan kamar tetap berantakan' },
    { n: 19, q: 'Hak siswa di lingkungan sekolah antara lain ....', a: 'mendapat pelajaran dari guru dan menggunakan fasilitas sekolah', b: 'datang terlambat tanpa alasan jelas', c: 'bermain di kelas saat guru menerangkan', d: 'merusak buku koleksi perpustakaan' },
    { n: 20, q: 'Kewajiban siswa di lingkungan sekolah antara lain ....', a: 'menjaga kebersihan sekolah dan menghormati guru', b: 'mengganggu teman yang sedang membaca', c: 'mengabaikan jadwal piket kelas', d: 'membuang sampah di halaman sekolah' },
    { n: 21, q: 'Pelaksanaan hak dan kewajiban yang baik adalah ....', a: 'dijalankan secara seimbang', b: 'selalu menuntut hak tanpa mengerjakan kewajiban', c: 'menjalankan kewajiban hanya ketika diawasi', d: 'mengabaikan hak maupun kewajiban' },
    { n: 22, q: 'Agar berhak bermain dengan nyaman di sekolah, setiap siswa berkewajiban ....', a: 'menaati aturan bermain dan tidak menyakiti teman', b: 'merebut mainan yang sedang dipakai teman', c: 'membuang bungkus jajanan di lapangan', d: 'marah ketika kalah dalam permainan' },
    { n: 23, q: 'Mengenal karakteristik lingkungan tempat tinggal membantu kita untuk ....', a: 'mencintai dan menjaga kelestarian lingkungan sekitar', b: 'membuang limbah ke sungai dekat rumah', c: 'merusak tanaman di taman lingkungan', d: 'bersikap acuh tak acuh terhadap tetangga' },
    { n: 24, q: 'Ketika teman yang berbeda agama sedang beribadah, sikap kita adalah ....', a: 'menghormati dan tidak mengganggu ibadahnya', b: 'mengejek tata cara ibadahnya', c: 'membuat suara gaduh di dekatnya', d: 'melarangnya menjalankan ibadah' },
    { n: 25, q: 'Cara menjaga kerukunan di lingkungan tempat tinggal adalah dengan ....', a: 'saling menyapa tetangga dan ikut kerja bakti', b: 'menutup diri tanpa mengenal warga sekitar', c: 'meletakkan sampah di depan halaman tetangga', d: 'menyebarkan kabar yang belum tentu benar' },
    { n: 26, q: 'Perhatikan denah arah mata angin lingkungan tempat tinggal Dina! Dari Rumah Dina di tengah, letak Sekolah Dasar berada di sebelah ....', a: 'Timur', b: 'Barat', c: 'Utara', d: 'Selatan' },
    { n: 27, q: 'Saat guru sedang menjelaskan materi di depan kelas, sikap siswa yang tepat adalah ....', a: 'mendengarkan dengan saksama dan tidak membuat gaduh', b: 'mengobrol keras dengan teman sebangku', c: 'meletakkan kepala di meja karena mengantuk', d: 'berbicara sendiri tanpa meminta izin' },
    { n: 28, q: 'Merapikan kembali mainan setelah selesai bermain di rumah merupakan contoh ....', a: 'kewajiban anak di rumah', b: 'hak anak di rumah', c: 'aturan lalu lintas di jalan', d: 'tugas petugas kebersihan kota' },
    { n: 29, q: 'Perbedaan yang dimiliki setiap warga Indonesia adalah anugerah Tuhan untuk ....', a: 'saling melengkapi dan menghormati', b: 'memicu pertengkaran antardaerah', c: 'bersikap sombong terhadap orang lain', d: 'membatasi pertemanan di sekolah' },
    { n: 30, q: 'Siswa yang membiasakan diri patuh terhadap aturan akan tumbuh menjadi pribadi yang ....', a: 'berakhlak baik, disiplin, dan dihormati sesama', b: 'sering melanggar tata tertib sekolah', c: 'sulit diajak bekerja sama dalam kelompok', d: 'kurang bertanggung jawab atas tugasnya' },
  ],
  KEYS_PKN,
  META_PKN
);

const PASSAGE_SENI =
  'Rina ingin membuat gambar cerita tentang suasana taman pada pagi hari. Pertama, ia menyiapkan pensil, penghapus, krayon, dan kertas gambar. Ia membuat sketsa tipis berbentuk lingkaran untuk matahari dan bentuk daun organik untuk pepohonan. Agar terlihat berjarak, Rina menggambar pohon di bagian depan lebih besar dan pohon yang jauh lebih kecil, lalu mewarnainya dengan warna merah dan hijau yang kontras serta selaras.';

const KEYS_SENI: OptionKey[] = [
  'A', 'A', 'B', 'A', 'A', 'A', 'A', 'A', 'A', 'A',
  'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A',
  'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A',
];

export const QUESTIONS_SENI_RUPA: Question[] = buildQuestions(
  'seni',
  [
    { n: 1, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_SENI, q: 'Alat dan bahan yang disiapkan Rina untuk membuat gambar cerita antara lain ....', a: 'pensil, penghapus, krayon, dan kertas gambar', b: 'gunting seng, tang, dan kawat besi', c: 'jangka, busur derajat, dan kalkulator', d: 'alat musik angklung dan seruling' },
    { n: 2, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_SENI, q: 'Bentuk matahari yang digambar Rina termasuk bentuk ....', a: 'geometris', b: 'organik bebas', c: 'garis zig-zag', d: 'tekstur nyata' },
    { n: 3, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_SENI, q: 'Bentuk daun pada pepohonan yang tidak beraturan termasuk bentuk ....', a: 'geometris', b: 'organik / bebas', c: 'persegi panjang', d: 'segitiga sama sisi' },
    { n: 4, passageTitle: 'Teks Bacaan untuk Soal Nomor 1–4', passage: PASSAGE_SENI, q: 'Cara Rina menggambar pohon di depan lebih besar dan pohon di belakang lebih kecil bertujuan menciptakan ....', a: 'kesan ruang', b: 'garis tepi tebal saja', c: 'pola warna monokrom', d: 'tekstur nyata pada kertas' },
    { n: 5, q: 'Garis adalah goresan atau coretan yang ....', a: 'memanjang dari satu titik ke titik lain', b: 'berhenti pada satu titik kecil saja', c: 'tidak tampak pada permukaan bidang', d: 'selalu berupa bangun ruang tiga dimensi' },
    { n: 6, q: 'Berikut ini yang termasuk jenis-jenis garis dalam seni rupa adalah ....', a: 'lurus, lengkung, putus-putus, dan zig-zag', b: 'merah, kuning, biru, dan hijau', c: 'kasar, halus, licin, dan bergerigi', d: 'kubus, balok, bola, dan kerucut' },
    { n: 7, q: 'Contoh bentuk geometris yang beraturan ditunjukkan oleh bangun ....', a: 'lingkaran, segitiga, persegi, dan oval', b: 'awan dan gumpalan asap', c: 'bentuk daun yang tidak beraturan', d: 'batu kali dan ranting pohon' },
    { n: 8, q: 'Kesan visual yang ditimbulkan oleh pantulan cahaya pada mata sehingga benda tampak bermacam-macam disebut ....', a: 'warna', b: 'tekstur', c: 'garis', d: 'volume' },
    { n: 9, q: 'Kelompok warna primer (warna pokok) terdiri atas ....', a: 'merah, kuning, dan biru', b: 'hijau, oranye, dan ungu', c: 'hitam, putih, dan abu-abu', d: 'cokelat, krem, dan merah muda' },
    { n: 10, q: 'Warna sekunder dihasilkan dari pencampuran ....', a: 'dua warna primer', b: 'warna hitam dan putih saja', c: 'air dan kertas gambar', d: 'garis lurus dan lengkung' },
    { n: 11, q: 'Campuran warna primer merah dan kuning menghasilkan warna sekunder ....', a: 'oranye (jingga)', b: 'hijau', c: 'ungu', d: 'biru' },
    { n: 12, q: 'Campuran warna primer biru dan kuning menghasilkan warna sekunder ....', a: 'hijau', b: 'oranye (jingga)', c: 'ungu', d: 'merah' },
    { n: 13, q: 'Campuran warna primer merah dan biru menghasilkan warna sekunder ....', a: 'ungu', b: 'hijau', c: 'oranye (jingga)', d: 'kuning' },
    { n: 14, q: 'Prinsip pengulangan warna pada karya seni rupa berarti ....', a: 'mengulang warna yang sama secara teratur agar terlihat selaras', b: 'menghilangkan seluruh warna di bagian latar belakang', c: 'menggunakan satu garis tipis tanpa pewarnaan', d: 'mencampurkan semua warna sekaligus menjadi gelap' },
    { n: 15, q: 'Pasangan warna dingin yang memberi kesan selaras dan menenangkan adalah ....', a: 'biru dan hijau', b: 'merah menyala dan kuning terang acak', c: 'hitam pekat di seluruh kertas', d: 'warna saling bertabrakan tanpa pola' },
    { n: 16, q: 'Penggunaan warna yang saling berlawanan agar objek utama terlihat menonjol disebut prinsip ....', a: 'kontras', b: 'buram', c: 'monoton', d: 'pudar' },
    { n: 17, q: 'Struktur sebuah cerita secara umum tersusun atas bagian ....', a: 'awal, tengah, dan akhir', b: 'judul, daftar isi, dan indeks', c: 'sampul depan dan sampul belakang saja', d: 'catatan kaki dan lampiran' },
    { n: 18, q: 'Unsur penting yang terdapat dalam sebuah cerita bergambar antara lain ....', a: 'tokoh, latar, alur, dan amanat', b: 'warna primer dan warna sekunder saja', c: 'jenis kertas gambar dan bingkai foto', d: 'garis lurus dan garis zig-zag saja' },
    { n: 19, q: 'Langkah awal menggambar cerita setelah menyiapkan alat dan menentukan cerita adalah ....', a: 'membuat sketsa tipis dengan pensil', b: 'langsung menebalkan seluruh garis dengan spidol', c: 'menggunting kertas menjadi bagian kecil', d: 'melipat kertas berkali-kali' },
    { n: 20, q: 'Setelah membuat sketsa tipis dan menebalkan garis utama, tahap berikutnya adalah ....', a: 'mewarnai gambar dengan rapi sesuai komposisi', b: 'menghapus bagian sketsa yang sudah tepat', c: 'melipat kertas gambar menjadi dua bagian', d: 'mencoret-coret latar belakang dengan pensil' },
    { n: 21, q: 'Prinsip komposisi "kesatuan" (unity) artinya ....', a: 'semua bagian dalam gambar menyatu dan saling mendukung', b: 'objek gambar terlihat terpisah dan tidak berhubungan', c: 'hanya menggambar satu titik kecil di sudut kertas', d: 'pewarnaan dibuat tidak merata tanpa alasan' },
    { n: 22, q: 'Prinsip komposisi "keseimbangan" (balance) berkaitan dengan ....', a: 'bobot visual sisi kiri dan kanan yang terasa seimbang', b: 'penempatan seluruh objek menumpuk di satu sisi', c: 'garis yang digambar miring ke pinggir kertas', d: 'gambar sketsa yang belum diselesaikan' },
    { n: 23, q: 'Prinsip komposisi "irama" (rhythm) dalam seni rupa ditandai dengan ....', a: 'pengulangan teratur pada bentuk, warna, atau garis', b: 'goresan garis tunggal tanpa pola apa pun', c: 'bidang polos tanpa pengulangan unsur rupa', d: 'warna gelap di seluruh sudut kertas' },
    { n: 24, q: 'Komposisi simetris adalah komposisi yang bagian kiri dan kanannya ....', a: 'sama persis seperti bayangan cermin', b: 'sangat berbeda jauh ukuran dan bentuknya', c: 'hanya terisi di bagian pojok atas saja', d: 'tidak menampilkan objek utama' },
    { n: 25, q: 'Komposisi yang memusatkan objek utama tepat di tengah bidang gambar disebut komposisi ....', a: 'sentral', b: 'asimetris', c: 'diagonal', d: 'terpotong' },
    { n: 26, q: 'Tekstur nyata adalah sifat permukaan benda yang ....', a: 'dapat dirasakan langsung saat diraba (kasar atau halus sungguhan)', b: 'hanya tampak oleh mata pada gambar datar saja', c: 'berubah wujud saat dilihat dari kejauhan', d: 'hanya dapat dibayangkan tanpa wujud benda' },
    { n: 27, q: 'Contoh benda dengan tekstur nyata yang terasa kasar ketika diraba adalah ....', a: 'kulit kayu dan pasir', b: 'kaca jendela yang licin', c: 'gambar batu bata di kertas halus', d: 'permukaan cermin yang rata' },
    { n: 28, q: 'Tekstur semu adalah tekstur yang ....', a: 'tampak bertekstur di mata, tetapi terasa rata saat diraba', b: 'benar-benar kasar ketika disentuh oleh jari tangan', c: 'terbuat dari tempelan batu dan pasir asli', d: 'tidak dapat dilihat pada gambar maupun lukisan' },
    { n: 29, q: 'Contoh karya yang memiliki tekstur semu adalah ....', a: 'gambar permukaan batu bata pada kertas gambar polos', b: 'amplas kayu sungguhan', c: 'kulit buah durian asli', d: 'permukaan kain karung goni' },
    { n: 30, q: 'Dalam menciptakan kesan ruang, objek yang letaknya jauh dari pengamat digambar dengan ciri ....', a: 'ukuran lebih kecil dan warna lebih samar', b: 'ukuran lebih besar daripada objek terdepan', c: 'garis lebih tebal daripada objek terdekat', d: 'menutupi seluruh bagian depan gambar' },
  ],
  KEYS_SENI,
  META_SENI_RUPA
);
