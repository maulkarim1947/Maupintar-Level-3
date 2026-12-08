import { OptionKey, Question, QuestionVisual, SubjectChapter } from '../types';

const PASSAGE_BTQ_1 =
  'Membaca Al-Qur\'an dengan baik dan benar menuntut pengetahuan tentang huruf hijaiyah bersambung serta tanda baca (harakat). Huruf hijaiyah memiliki bentuk yang berubah ketika berada di posisi awal, tengah, dan akhir kata. Selain itu, harakat dasar seperti fathah, kasrah, dan dhammah menghasilkan bunyi bunyi vokal a, i, u, yang apabila diikuti tanwin menjadi an, in, un.';

const PASSAGE_BTQ_2 =
  'Selain harakat dasar, dalam membaca Al-Qur\'an kita mengenal bacaan panjang (Mad Thobi\'i) serta tanda tasydid (syaddah) yang menunjukkan huruf ganda atau ditekan saat dilafalkan. Surat-surat pendek dalam Juz Amma seperti Surah An-Nas, Al-Falaq, dan Al-Ikhlas harus dibaca dengan makhraj huruf yang fasih dan adab yang suci.';

export const CHAPTERS_BTQ: SubjectChapter[] = [
  {
    id: 'btq-bab-1',
    number: 1,
    title: 'Huruf Hijaiyah Bersambung (Awal, Tengah & Akhir)',
    summary: 'Mengenal aturan menyambung huruf hijaiyah, huruf yang dapat disambung setelahnya, serta bentuk huruf di posisi awal, tengah, dan akhir.',
    keyPoints: [
      'Huruf hijaiyah ada yang bisa disambung depan-belakang (seperti ba, ta, sa) dan ada yang tidak bisa disambung ke depan (Alif, Dal, Dzal, Ra, Zai, Waw).',
      'Posisi awal (bentuk terpotong menyambung ke kiri), posisi tengah (menyambung kanan-kiri), posisi akhir (bentuk kembali penuh tersambung dari kanan).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 1: Huruf Hijaiyah Bersambung',
        headers: ['Materi', 'Pengertian, Ciri-Ciri & Perbedaan', 'Contoh Baku'],
        rows: [
          [
            'Huruf Tidak Bisa Disambung ke Kiri',
            'Daftar 6 Huruf Hijaiyah:\n• Alif (ا), Dal (د), Dzal (ذ), Ra (ر), Zai (ز), Waw (و).\n\nAturan:\n• Huruf-huruf ini hanya boleh disambung dari sebelah kanan, tetapi tidak boleh menyambung huruf di sebelah kirinya.',
            'Contoh: دَرَسَ (huruf dal tidak menyambung ra)',
          ],
          [
            'Bentuk Posisi (Awal, Tengah, Akhir)',
            'Perubahan Bentuk Huruf:\n1. Posisi Awal: bentuk dipotong dan menyambung ke huruf sebelah kiri.\n2. Posisi Tengah: menyambung di sisi kanan dan sisi kiri sekaligus.\n3. Posisi Akhir: bentuk huruf kembali sempurna dan tersambung dari sisi kanan.',
            '• Huruf Ba (ب) di awal (بـ), tengah (ـبـ), akhir (ـب)',
          ],
        ],
      },
    ],
    questionNumbers: [1, 2, 3, 4, 5, 6, 7],
  },
  {
    id: 'btq-bab-2',
    number: 2,
    title: 'Harakat, Tanwin, Sukun & Tasydid (Tanda Baca Al-Qur\'an)',
    summary: 'Memahami bunyi dan cara membaca harakat dasar (fathah, kasrah, dhammah), tanwin (an, in, un), sukun (mati), dan tasydid (ganda/tekan).',
    keyPoints: [
      'Fathah (bunyi a), Kasrah (bunyi i), Dhammah (bunyi u); Tanwin adalah harakat ganda penambah huruf nun mati di akhir (-an, -in, -un).',
      'Sukun mematikan bunyi huruf asal; Tasydid (syaddah) menebalkan dan menekan bacaan karena huruf tersebut dibaca rangkap dua.',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 2: Harakat, Tanwin & Tanda Baca',
        headers: ['Tanda Baca', 'Pengertian, Bunyi & Perbedaan', 'Contoh Baku'],
        rows: [
          [
            'Harakat Dasar (Fathah, Kasrah, Dhammah)',
            'Bunyi Vokal Dasar:\n1. Fathah (garis atas): berbunyi "a".\n2. Kasrah (garis bawah): berbunyi "i".\n3. Dhammah (depan di atas): berbunyi "u".',
            'بَ (ba), بِ (bi), بُ (bu)',
          ],
          [
            'Tanwin (Fathatain, Kasratain, Dammatain)',
            'Pengertian & Bunyi:\n• Harakat ganda yang menghasilkan bunyi tambahan huruf nun mati (n) di akhir bacaan.\n• Fathatain (-ً : -an), Kasratain (-ٍ : -in), Dammatain (-ٌ : -un).',
            'بًا (ban), بِن (bin), بُن (bun)',
          ],
          [
            'Sukun & Tasydid (Syaddah)',
            'Perbedaan:\n1. Sukun ( ْ ): tanda mati, membuat huruf dibaca tanpa vokal.\n2. Tasydid ( ّ ): tanda gemar/tekan, melafalkan huruf rangkap dua (seolah ada 2 huruf berdampingan).',
            '• Sukun: اَبْ (ab)\n• Tasydid: رَبّ (rabba)',
          ],
        ],
      },
    ],
    questionNumbers: [8, 9, 10, 11, 12, 13, 14, 15],
  },
  {
    id: 'btq-bab-3',
    number: 3,
    title: 'Mad Thobi\'i (Bacaan Panjang 1 Alif / 2 Harakat)',
    summary: 'Mengenal hukum bacaan Mad Thobi\'i (Mad Asli) sebagai dasar membaca panjang 1 alif atau 2 harakat dengan fasih.',
    keyPoints: [
      'Mad Thobi\'i terjadi apabila huruf berharakat Fathah diikuti Alif (ا), Kasrah diikuti Ya sukun (ي), atau Dhammah diikuti Waw sukun (و).',
      'Panjang bacaan Mad Thobi\'i adalah 1 alif atau 2 harakat (ketukan suara sedang).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 3: Hukum Bacaan Mad Thobi\'i',
        headers: ['Kategori Mad Thobi\'i', 'Syarat & Ketentuan Bacaan', 'Contoh Baku'],
        rows: [
          [
            'Fathah diikuti Alif ( ا )',
            'Huruf berharakat Fathah bertemu dengan huruf Alif sukun (mati).',
            'قَالَ (qāla — dibaca panjang qa)',
          ],
          [
            'Kasrah diikuti Ya Sukun ( ي )',
            'Huruf berharakat Kasrah bertemu dengan huruf Ya sukun (mati).',
            'قِيْلَ (qīla — dibaca panjang qī)',
          ],
          [
            'Dhammah diikuti Waw Sukun ( و )',
            'Huruf berharakat Dhammah bertemu dengan huruf Waw sukun (mati).',
            'يَقُوْلُ (yaqūlu — dibaca panjang qū)',
          ],
        ],
      },
    ],
    questionNumbers: [16, 17, 18, 19, 20, 21],
  },
  {
    id: 'btq-bab-4',
    number: 4,
    title: 'Adab Membaca Al-Qur\'an & Surat Pendek Pilihan (An-Nas, Al-Falaq, Al-Ikhlas)',
    summary: 'Mempelajari adab mulia saat membaca Al-Qur\'an serta pokok kandungan Surah An-Nas, Al-Falaq, dan Al-Ikhlas.',
    keyPoints: [
      'Adab: berwudu (suci), menghadap kiblat, membaca Ta\'awuz & Basmalah, tartil dengan suara merdu.',
      'An-Nas (perlindungan dari bisikan setan), Al-Falaq (perlindungan dari kejahatan makhluk), Al-Ikhlas (keesaan Allah Swt.).',
    ],
    tables: [
      {
        title: 'Tabel Hafalan Inti Bab 4: Adab & Surat Pendek Pilihan',
        headers: ['Materi', 'Aturan, Arti & Kandungan Pokok', 'Keterangan'],
        rows: [
          [
            'Adab Membaca Al-Qur\'an',
            'Ketentuan Sopan Santun:\n1. Suci dari najis dan berwudu terlebih dahulu.\n2. Menghadap kiblat dengan pakaian bersih dan duduk tenang.\n3. Membaca Ta\'awuz (أعوذ بالله) dan Basmalah (بسم الله).',
            'Membaca dengan tartil dan suara merdu',
          ],
          [
            'Surah An-Nas & Al-Falaq',
            'Kandungan Pokok:\n• An-Nas (Manusia): memohon perlindungan Allah dari bisikan jahat jin dan manusia.\n• Al-Falaq (Waktu Subuh): memohon perlindungan dari kejahatan makhluk, malam gelap, dan tukang sihir.',
            'Termasuk surat Mu\'awwidzatain (perlindungan)',
          ],
          [
            'Surah Al-Ikhlas',
            'Kandungan Pokok:\n• Menegaskan Keesaan Allah Swt. (Katakanlah: Dialah Allah Yang Maha Esa).\n• Allah tempat bergantung segala sesuatu, tidak beranak dan tidak pula diperanakkan.',
            'Pahala sepertiga Al-Qur\'an',
          ],
        ],
      },
    ],
    questionNumbers: [22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
];

interface RawQuestionBtq {
  n: number;
  passage?: string;
  passageTitle?: string;
  q: string;
  a: string;
  b: string;
  c: string;
  d: string;
  description?: string;
}

const RAW_QUESTIONS_BTQ: RawQuestionBtq[] = [
  {
    n: 1,
    passageTitle: 'Teks Bacaan 1 untuk Soal Nomor 1–4',
    passage: PASSAGE_BTQ_1,
    q: 'Di antara huruf hijaiyah berikut ini, manakah kelompok huruf yang TIDAK BOLEH menyambung huruf di sebelah kirinya?',
    a: 'Ba, Ta, Sa, Jim',
    b: 'Alif, Dal, Dzal, Ra, Zai, Waw',
    c: 'Mim, Nun, Ha, Ya',
    d: 'Sin, Syin, Sad, Dad',
  },
  {
    n: 2,
    passageTitle: 'Teks Bacaan 1 untuk Soal Nomor 1–4',
    passage: PASSAGE_BTQ_1,
    q: 'Bentuk huruf hijaiyah Ba ( ب ) ketika berada di posisi tengah kata berubah menjadi ....',
    a: 'بـ',
    b: 'ـبـ',
    c: 'ـب',
    d: 'ب',
  },
  {
    n: 3,
    passageTitle: 'Teks Bacaan 1 untuk Soal Nomor 1–4',
    passage: PASSAGE_BTQ_1,
    q: 'Huruf Alif ( ا ) apabila berada di awal kata dan bersambung dengan huruf sesudahnya ditulis dengan cara ....',
    a: 'menyambung ke huruf di sebelah kiri',
    b: 'terpisah atau berdiri sendiri karena Alif tidak bisa menyambung ke kiri',
    c: 'melengkung ke bawah seperti huruf ra',
    d: 'diberi tanda tasydid di atasnya',
  },
  {
    n: 4,
    passageTitle: 'Teks Bacaan 1 untuk Soal Nomor 1–4',
    passage: PASSAGE_BTQ_1,
    q: 'Perhatikan rangkaian huruf berikut: س + م + ح. Apabila dirangkai dengan benar menjadi kata ....',
    a: 'سَمَحَ',
    b: 'مَسَحَ',
    c: 'حَسَمَ',
    d: 'حَمَسَ',
  },
  {
    n: 5,
    q: 'Huruf yang terletak di akhir kata dan tersambung dengan huruf di sebelah kanannya menggunakan bentuk ....',
    a: 'bentuk awal terpotong',
    b: 'bentuk tengah tersambung dua sisi',
    c: 'bentuk akhir utuh tersambung dari kanan',
    d: 'bentuk berdiri sendiri terpisah',
  },
  {
    n: 6,
    q: 'Manakah di antara huruf berikut yang memiliki sifat sama dengan Dal ( د ) yaitu tidak bisa menyambung ke kiri?',
    a: 'Mim ( م )',
    b: 'Ra ( ر )',
    c: 'Ha ( ه )',
    d: 'Lam ( ل )',
  },
  {
    n: 7,
    q: 'Ketika merangkai kata dalam Al-Qur\'an, huruf Nun ( ن ) yang berada di posisi awal kata ditulis dengan bentuk ....',
    a: 'نـ',
    b: 'ـنـ',
    c: 'ـن',
    d: 'ن',
  },
  {
    n: 8,
    passageTitle: 'Teks Bacaan 1 untuk Soal Nomor 8–11',
    passage: PASSAGE_BTQ_1,
    q: 'Harakat garis atas ( َ ) yang menghasilkan bunyi vokal "a" dinamakan harakat ....',
    a: 'Kasrah',
    b: 'Dhammah',
    c: 'Fathah',
    d: 'Sukun',
  },
  {
    n: 9,
    passageTitle: 'Teks Bacaan 1 untuk Soal Nomor 8–11',
    passage: PASSAGE_BTQ_1,
    q: 'Huruf Mim ( م ) yang berharakat kasrah ( مِ ) dibaca dengan bunyi ....',
    a: 'Ma',
    b: 'Mi',
    c: 'Mu',
    d: 'Min',
  },
  {
    n: 10,
    passageTitle: 'Teks Bacaan 1 untuk Soal Nomor 8–11',
    passage: PASSAGE_BTQ_1,
    q: 'Harakat ganda di akhir huruf yang berbunyi "-un" (dhammah diikuti nun mati) dinamakan ....',
    a: 'Fathatain',
    b: 'Kasratain',
    c: 'Dammatain',
    d: 'Tasydid',
  },
  {
    n: 11,
    passageTitle: 'Teks Bacaan 1 untuk Soal Nomor 8–11',
    passage: PASSAGE_BTQ_1,
    q: 'Tanda baca berbentuk bulatan kecil di atas huruf ( ْ ) yang berfungsi mematikan bunyi vokal huruf asal disebut ....',
    a: 'Sukun',
    b: 'Tasydid',
    c: 'Mad',
    d: 'Tanwin',
  },
  {
    n: 12,
    q: 'Tanda baca Tasydid ( ّ ) di atas huruf hijaiyah menunjukkan bahwa huruf tersebut dibaca dengan cara ....',
    a: 'dipantulkan dengan keras',
    b: 'ditekan atau dibaca rangkap dua',
    c: 'dihilangkan bunyinya',
    d: 'dibaca sangat panjang 3 alif',
  },
  {
    n: 13,
    q: 'Apabila huruf Ta ( ت ) diberi harakat fathatain ( تًا ), maka cara membacanya adalah ....',
    a: 'Tan',
    b: 'Tin',
    c: 'Tun',
    d: 'Tat',
  },
  {
    n: 14,
    q: 'Harakat kasratain ( ٍ ) terletak di bagian ... huruf hijaiyah.',
    a: 'atas',
    b: 'bawah',
    c: 'samping kiri',
    d: 'tengah-tengah',
  },
  {
    n: 15,
    q: 'Perhatikan penulisan tanwin fathah (fathatain). Biasanya huruf berfathatain di akhir kalimat diikuti oleh tambahan huruf ....',
    a: 'Alif ( ا )',
    b: 'Waw ( و )',
    c: 'Ya ( ي )',
    d: 'Ha ( ه )',
  },
  {
    n: 16,
    passageTitle: 'Teks Bacaan 2 untuk Soal Nomor 16–19',
    passage: PASSAGE_BTQ_2,
    q: 'Hukum bacaan Mad Thobi\'i (Mad Asli) memiliki panjang bacaan standar yaitu ....',
    a: '1 harakat (setengah ketukan)',
    b: '2 harakat atau 1 alif',
    c: '5 harakat penuh',
    d: '6 harakat sampai dengung',
    description: 'Mad Thobi\'i dibaca sepanjang 1 alif atau 2 harakat.',
  },
  {
    n: 17,
    passageTitle: 'Teks Bacaan 2 untuk Soal Nomor 16–19',
    passage: PASSAGE_BTQ_2,
    q: 'Syarat terjadinya bacaan Mad Thobi\'i pada huruf berharakat kasrah adalah apabila diikuti oleh huruf ....',
    a: 'Alif sukun ( ا )',
    b: 'Waw sukun ( و )',
    c: 'Ya sukun ( ي )',
    d: 'Nun mati ( ن )',
  },
  {
    n: 18,
    passageTitle: 'Teks Bacaan 2 untuk Soal Nomor 16–19',
    passage: PASSAGE_BTQ_2,
    q: 'Pada lafaz قِيْلَ (qīla), huruf Qaf berharakat kasrah diikuti Ya sukun merupakan contoh bacaan ....',
    a: 'Qalqalah Kubra',
    b: 'Mad Thobi\'i',
    c: 'Idgham Bighunnah',
    d: 'Iqlab',
  },
  {
    n: 19,
    passageTitle: 'Teks Bacaan 2 untuk Soal Nomor 16–19',
    passage: PASSAGE_BTQ_2,
    q: 'Manakah di antara contoh berikut yang merupakan bacaan Mad Thobi\'i dengan harakat dhammah diikuti Waw sukun?',
    a: 'قَالَ',
    b: 'قِيْلَ',
    c: 'يَقُوْلُ',
    d: 'كَتَبَ',
  },
  {
    n: 20,
    q: 'Kata "Alif" dalam istilah ilmu Tajwid ketika menjadi huruf Mad pendukung fathah tidak berharakat dan berposisi sebagai ....',
    a: 'Alif sukun (mati) setelah fathah',
    b: 'huruf berharakat tasydid',
    c: 'huruf qafiah di akhir ayat',
    d: 'tanda wakaf berhenti',
  },
  {
    n: 21,
    q: 'Panjang bacaan 1 alif setara dengan ketukan suara sedang sebanyak ... harakat.',
    a: '1 harakat',
    b: '2 harakat',
    c: '4 harakat',
    d: '6 harakat',
  },
  {
    n: 22,
    passageTitle: 'Teks Bacaan 2 untuk Soal Nomor 22–26',
    passage: PASSAGE_BTQ_2,
    q: 'Sebelum mulai membaca Al-Qur\'an, dianjurkan untuk bersuci dari najis dan berwudu terlebih dahulu. Hal ini termasuk dalam ....',
    a: 'adab membaca Al-Qur\'an',
    b: 'hukum tajwid wajib',
    c: 'rukun shalat fardhu',
    d: 'syarat sah puasa',
  },
  {
    n: 23,
    passageTitle: 'Teks Bacaan 2 untuk Soal Nomor 22–26',
    passage: PASSAGE_BTQ_2,
    q: 'Kalimat perlindungan yang dibaca sebelum membaca Surah Al-Qur\'an (أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ) dinamakan bacaan ....',
    a: 'Basmalah',
    b: 'Ta\'awuz (Istiadzah)',
    c: 'Hamdalah',
    d: 'Tahlil',
  },
  {
    n: 24,
    passageTitle: 'Teks Bacaan 2 untuk Soal Nomor 22–26',
    passage: PASSAGE_BTQ_2,
    q: 'Surah pendek pertama dalam susunan mushaf Al-Qur\'an yang terdiri dari 7 ayat adalah Surah ....',
    a: 'An-Nas',
    b: 'Al-Ikhlas',
    c: 'Al-Fatihah',
    d: 'Al-Falaq',
  },
  {
    n: 25,
    passageTitle: 'Teks Bacaan 2 untuk Soal Nomor 22–26',
    passage: PASSAGE_BTQ_2,
    q: 'Surah An-Nas diturunkan untuk memohon perlindungan kepada Allah Swt. dari kejahatan bisikan ....',
    a: 'malaikat pencatat amal',
    b: 'setan dan manusia yang menyesatkan',
    c: 'binatang buas di hutan',
    d: 'angin kencang dan badai',
  },
  {
    n: 26,
    passageTitle: 'Teks Bacaan 2 untuk Soal Nomor 22–26',
    passage: PASSAGE_BTQ_2,
    q: 'Surah Al-Ikhlas menegaskan keesaan Allah Swt. Kalimat "Qul huwallahu ahad" artinya adalah ....',
    a: 'Katakanlah: Dialah Allah, Yang Maha Esa',
    b: 'Segala puji bagi Allah, Tuhan semesta alam',
    c: 'Katakanlah: Aku berlindung kepada Tuhan manusia',
    d: 'Dengan menyebut nama Allah Yang Maha Pemurah',
  },
  {
    n: 27,
    q: 'Membaca Al-Qur\'an dengan tartil artinya membaca secara perlahan, fasih, sesuai makhraj, dan memperhatikan ....',
    a: 'kecepatan maksimal tanpa jeda',
    b: 'kaidah hukum tajwid',
    c: 'lagu dangdut atau pop',
    d: 'nada tinggi tanpa aturan',
  },
  {
    n: 28,
    q: 'Surah Al-Falaq berisi permohonan perlindungan kepada Allah dari kejahatan makhluk, malam apabila telah gelap, dan kejahatan ....',
    a: 'tukang sihir yang meniup pada buhul',
    b: 'orang kaya yang dermawan',
    c: 'pedagang di pasar',
    d: 'musafir yang kelaparan',
  },
  {
    n: 29,
    q: 'Berapakah jumlah ayat yang terdapat di dalam Surah Al-Ikhlas?',
    a: '3 ayat',
    b: '4 ayat',
    c: '5 ayat',
    d: '6 ayat',
  },
  {
    n: 30,
    q: 'Sikap yang benar ketika mendengar orang lain sedang membaca Al-Qur\'an dengan tartil adalah ....',
    a: 'berbicara keras dan gaduh',
    b: 'mendengarkan dengan tenang dan penuh khidmat',
    c: 'meninggalkan ruangan sambil berlari',
    d: 'bertepuk tangan sambil bernyanyi',
  },
];

const KEYS_BTQ: OptionKey[] = [
  'B', 'B', 'B', 'A', 'C', 'B', 'A', 'C', 'B', 'C',
  'A', 'B', 'A', 'B', 'A', 'B', 'C', 'B', 'C', 'A',
  'B', 'A', 'B', 'C', 'B', 'A', 'B', 'A', 'B', 'B',
];

const EXPLANATIONS_BTQ: Record<number, string> = {
  1: 'Enam huruf hijaiyah yang tidak dapat menyambung huruf di sebelah kirinya adalah Alif, Dal, Dzal, Ra, Zai, dan Waw.',
  2: 'Huruf Ba di posisi tengah kata ditulis dengan menyambung di kedua sisinya menjadi ـبـ.',
  3: 'Huruf Alif di awal kata tidak bisa menyambung ke huruf kiri, sehingga penulisannya tetap terpisah berdiri sendiri.',
  4: 'Rangkaian huruf س + م + ح yang disambung dengan benar membentuk kata سَمَحَ.',
  5: 'Huruf di akhir kata yang tersambung dari sisi kanan menggunakan bentuk akhir utuh tersambung.',
  6: 'Huruf Ra ( ر ) termasuk kelompok 6 huruf yang tidak bisa menyambung ke sebelah kiri.',
  7: 'Huruf Nun di posisi awal kata ditulis dengan bentuk terpotong menyambung ke kiri (نـ).',
  8: 'Harakat garis atas ( َ ) dinamakan Fathah dengan bunyi dasar vokal "a".',
  9: 'Huruf Mim berharakat kasrah ( مِ ) dibaca dengan bunyi "Mi".',
  10: 'Harakat ganda di akhir huruf berbunyi "-un" (dhammah tanwin) dinamakan Dammatain.',
  11: 'Sukun ( ْ ) adalah tanda baca mati yang menghilangkan atau mematikan bunyi vokal asli huruf.',
  12: 'Tasydid ( ّ ) berfungsi menekan bacaan dan menunjukkan bahwa huruf tersebut dibaca rangkap dua.',
  13: 'Ta berfathatain ( تًا ) dibaca dengan bunyi "Tan".',
  14: 'Harakat kasratain ( ٍ ) selalu diletakkan di bagian bawah huruf hijaiyah.',
  15: 'Fathatain di akhir kata umumnya diikuti oleh tambahan huruf Alif ( ا ) sebagai penanda bantu.',
  16: 'Mad Thobi\'i (Mad Asli) dibaca dengan panjang 1 alif atau setara dengan 2 harakat.',
  17: 'Syarat Mad Thobi\'i untuk kasrah adalah apabila berharakat kasrah diikuti oleh huruf Ya sukun ( ي ).',
  18: 'Lafaz قِيْلَ adalah contoh Mad Thobi\'i karena huruf Qaf berkasrah diikuti Ya sukun.',
  19: 'Lafaz يَقُوْلُ adalah contoh Mad Thobi\'i karena huruf Qaf berdhammah diikuti Waw sukun ( و ).',
  20: 'Huruf Alif dalam kaidah Mad Thobi\'i berfungsi sebagai pemanjang suara harakat fathah sebelumnya.',
  21: 'Panjang 1 alif dalam ilmu tajwid setara dengan ketukan suara sedang sebanyak 2 harakat.',
  22: 'Bersuci dan berwudu sebelum memegang dan membaca Al-Qur\'an merupakan adab mulia pembaca Al-Qur\'an.',
  23: 'Bacaan perlindungan أَعُوذُ بِاللَّهِ dinamakan Ta\'awuz atau Istiadzah.',
  24: 'Surah pertama dalam Al-Qur\'an yang wajib dibaca dalam shalat adalah Surah Al-Fatihah (7 ayat).',
  25: 'Surah An-Nas memohon perlindungan dari kejahatan bisikan setan (was-was) dan manusia.',
  26: 'Arti ayat "Qul huwallahu ahad" adalah "Katakanlah: Dialah Allah, Yang Maha Esa".',
  27: 'Membaca tartil berarti membaca secara perlahan sesuai kaidah makhraj dan hukum tajwid.',
  28: 'Surah Al-Falaq memohon perlindungan dari kejahatan makhluk, malam gelap, dan tukang sihir.',
  29: 'Surah Al-Ikhlas terdiri atas 4 ayat pendek yang padat makna.',
  30: 'Adab mendengar Al-Qur\'an dibaca adalah mendengarkan dengan tenang dan khidmat.',
};

const VISUALS_BTQ: Record<number, QuestionVisual> = {
  1: {
    type: 'table',
    title: 'Tabel Kelompok Huruf Tidak Bisa Menyambung ke Kiri',
    headers: ['Nama Huruf', 'Bentuk Huruf', 'Keterangan Aturan'],
    rows: [
      ['Alif, Dal, Dzal', 'ا, د, ذ', 'Hanya bisa disambung dari kanan'],
      ['Ra, Zai, Waw (?)', 'ر, ز, و', '... (?)'],
    ],
    highlightCell: { row: 1, col: 0 },
  },
  8: {
    type: 'table',
    title: 'Tabel Harakat Dasar Al-Qur\'an',
    headers: ['Nama Harakat', 'Posisi Tanda', 'Bunyi Vokal'],
    rows: [
      ['Fathah (?)', 'Di atas huruf', '... (?)'],
      ['Kasrah', 'Di bawah huruf', 'i'],
      ['Dhammah', 'Di atas huruf', 'u'],
    ],
    highlightCell: { row: 0, col: 0 },
  },
  16: {
    type: 'table',
    title: 'Tabel Hukum Bacaan Mad Thobi\'i',
    headers: ['Jenis Mad Thobi\'i', 'Syarat Huruf', 'Panjang Bacaan'],
    rows: [
      ['Fathah diikuti Alif', 'Fathah + ا', '1 alif / 2 harakat'],
      ['Kasrah diikuti Ya sukun (?)', 'Kasrah + ي', '... (?)'],
      ['Dhammah diikuti Waw sukun', 'Dhammah + و', '1 alif / 2 harakat'],
    ],
    highlightCell: { row: 1, col: 0 },
  },
};

function mapBtqQuestions(): Question[] {
  const chapterByQ = new Map<number, SubjectChapter>();
  for (const ch of CHAPTERS_BTQ) {
    for (const qn of ch.questionNumbers) {
      chapterByQ.set(qn, ch);
    }
  }

  return RAW_QUESTIONS_BTQ.map((item, idx) => {
    const ch = chapterByQ.get(item.n) || CHAPTERS_BTQ[0];
    return {
      id: `btq-${item.n}`,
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
      correctAnswer: KEYS_BTQ[idx],
      explanation: EXPLANATIONS_BTQ[item.n] || `Materi dibahas pada ${ch.title}.`,
      visual: VISUALS_BTQ[item.n],
    };
  });
}

export const QUESTIONS_BTQ: Question[] = mapBtqQuestions();
