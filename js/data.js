const REGULATIONS = [
  {
    id: "uud-1945",
    type: "UUD",
    number: "UUD NRI Tahun 1945",
    title: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
    year: 1945,
    era: "1945-1959",
    status: "Berlaku",
    statusClass: "badge-active",
    subject: "Hukum Tata Negara",
    source: "JDIH Sekretariat Negara / dpr.go.id",
    pasal: "Pasal 1 ayat (1)-(3)",
    pasalTitle: "Bentuk, Kedaulatan, dan Supremasi Hukum",
    original: [
      "(1) Negara Indonesia ialah Negara Kesatuan, yang berbentuk Republik.",
      "(2) Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar.",
      "(3) Negara Indonesia adalah negara hukum."
    ],
    explanation: "Pasal 1 menjadi fondasi negara Indonesia: bentuk negara kesatuan, kedaulatan rakyat, dan prinsip negara hukum. Ayat (3) hasil amandemen menegaskan bahwa kekuasaan negara dijalankan berdasarkan hukum, bukan kekuasaan semata.",
    example: "Kebijakan pemerintah dan tindakan penegak hukum harus memiliki dasar hukum yang sah dan dapat diuji secara hukum. Warga negara dapat menggugat tindakan negara yang melanggar hukum melalui mekanisme peradilan."
  },
  {
    id: "uud-1945-28d",
    type: "UUD",
    number: "UUD NRI Tahun 1945",
    title: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
    year: 1945,
    era: "1945-1959",
    status: "Berlaku",
    statusClass: "badge-active",
    subject: "HAM / Konstitusi",
    source: "JDIH Sekretariat Negara",
    pasal: "Pasal 28D ayat (1)",
    pasalTitle: "Hak atas Pengakuan, Jaminan, dan Perlindungan Hukum",
    original: [
      "Setiap orang berhak atas pengakuan, jaminan, perlindungan, dan kepastian hukum yang adil serta perlakuan yang sama di hadapan hukum."
    ],
    explanation: "Negara menjamin setiap orang mendapat perlindungan dan kepastian hukum yang adil, tanpa diskriminasi. Prinsip ini menjadi dasar equality before the law dalam sistem hukum Indonesia.",
    example: "Dua pihak dengan kedudukan hukum yang sama dalam perkara serupa harus diperlakukan setara dalam proses penyidikan, penuntutan, dan persidangan."
  },
  {
    id: "uu-1-1946",
    type: "UU",
    number: "UU No. 1 Tahun 1946",
    title: "Peraturan tentang Hukum Pidana (KUHP Lama)",
    year: 1946,
    era: "1945-1959",
    status: "Dicabut/Diganti",
    statusClass: "badge-amended",
    subject: "Hukum Pidana",
    source: "Peraturan.go.id / JDIH Nasional",
    pasal: "Pasal 1 (asas legalitas)",
    pasalTitle: "Asas Legalitas Pidana",
    original: [
      "Inti aturan: Suatu perbuatan tidak dapat dipidana, kecuali berdasarkan kekuatan ketentuan perundang-undangan pidana yang telah ada."
    ],
    explanation: "UU ini memberlakukan Wetboek van Strafrecht (WvS) sebagai KUHP Indonesia. Prinsip asas legalitasnya menjadi dasar bahwa tidak ada pidana tanpa aturan yang mendahului. KUHP lama ini kemudian diganti secara nasional oleh UU No. 1 Tahun 2023.",
    example: "Penegak hukum tidak dapat menjerat perbuatan seseorang dengan pasal pidana yang baru dibuat setelah perbuatan itu terjadi."
  },
  {
    id: "uu-8-1981",
    type: "UU",
    number: "UU No. 8 Tahun 1981",
    title: "Kitab Undang-Undang Hukum Acara Pidana (KUHAP)",
    year: 1981,
    era: "1980-1997",
    status: "Diubah",
    statusClass: "badge-amended",
    subject: "Hukum Acara Pidana",
    source: "JDIH Nasional / peraturan.bpk.go.id",
    pasal: "Pasal 1 angka 10",
    pasalTitle: "Pengertian Penyidikan",
    original: [
      "Penyidikan adalah serangkaian tindakan penyidik dalam hal dan menurut cara yang diatur dalam undang-undang ini untuk mencari serta mengumpulkan bukti yang dengan bukti itu membuat terang tentang tindak pidana yang terjadi dan guna menemukan tersangkanya."
    ],
    explanation: "KUHAP 1981 menjadi landasan prosedur pidana Indonesia selama puluhan tahun: penyelidikan, penyidikan, penuntutan, persidangan, hingga upaya hukum. UU ini telah diperbarui oleh UU No. 20 Tahun 2025.",
    example: "Saat seseorang dilaporkan dalam kasus pidana, penyidik harus mengikuti tahapan KUHAP: mengumpulkan bukti, menetapkan tersangka berdasarkan bukti permulaan, dan melimpahkan berkas ke penuntut umum."
  },
  {
    id: "uu-39-1999",
    type: "UU",
    number: "UU No. 39 Tahun 1999",
    title: "Hak Asasi Manusia",
    year: 1999,
    era: "1998-2004",
    status: "Berlaku",
    statusClass: "badge-active",
    subject: "HAM",
    source: "JDIH Nasional",
    pasal: "Pasal 3 ayat (2)-(3)",
    pasalTitle: "Hak atas Perlakuan Hukum yang Adil",
    original: [
      "(2) Setiap orang berhak atas pengakuan, jaminan, perlindungan dan perlakuan hukum yang adil serta mendapat kepastian hukum dan perlakuan yang sama di depan hukum.",
      "(3) Setiap orang berhak atas perlindungan hak asasi manusia dan kebebasan dasar manusia, tanpa diskriminasi."
    ],
    explanation: "UU HAM menegaskan hak-hak dasar yang tidak dapat dikurangi dalam keadaan apa pun, serta kewajiban negara menghormati, melindungi, dan menegakkan HAM.",
    example: "Dalam proses penahanan, hak tersangka untuk didampingi penasihat hukum dan diperlakukan manusiawi tetap harus dipenuhi."
  },
  {
    id: "uu-12-2011",
    type: "UU",
    number: "UU No. 12 Tahun 2011",
    title: "Pembentukan Peraturan Perundang-undangan",
    year: 2011,
    era: "2005-2014",
    status: "Diubah",
    statusClass: "badge-amended",
    subject: "Hukum Tata Negara",
    source: "peraturan.bpk.go.id / DPR RI",
    pasal: "Pasal 7 ayat (1)",
    pasalTitle: "Hierarki Peraturan Perundang-undangan",
    original: [
      "Jenis dan hierarki Peraturan Perundang-undangan terdiri atas: a. UUD NRI Tahun 1945; b. Ketetapan MPR; c. UU/Perppu; d. Peraturan Pemerintah; e. Peraturan Presiden; f. Peraturan Daerah Provinsi; g. Peraturan Daerah Kabupaten/Kota."
    ],
    explanation: "UU ini mengatur tata urutan, cara pembentukan, pembahasan, pengesahan, dan pengundangan peraturan. Hierarki ini penting agar peraturan yang lebih rendah tidak bertentangan dengan yang lebih tinggi.",
    example: "Peraturan Daerah tidak boleh bertentangan dengan Undang-Undang atau UUD 1945. Jika bertentangan, dapat diuji melalui mekanisme judicial review atau executive review."
  },
  {
    id: "kuhperdata-1365",
    type: "KUHPerdata",
    number: "KUHPerdata",
    title: "Kitab Undang-Undang Hukum Perdata (Burgerlijk Wetboek)",
    year: 1847,
    era: "Pra-1945",
    status: "Berlaku",
    statusClass: "badge-amended",
    subject: "Hukum Perdata",
    source: "peraturan.bpk.go.id / dokumen kodifikasi",
    pasal: "Pasal 1365",
    pasalTitle: "Perbuatan Melawan Hukum",
    original: [
      "Tiap perbuatan melanggar hukum, yang membawa kerugian kepada seorang lain, mewajibkan orang yang karena salahnya menerbitkan kerugian itu, mengganti kerugian tersebut."
    ],
    explanation: "Pasal ini menjadi dasar gugatan perdata atas perbuatan melawan hukum (onrechtmatige daad). Unsur utamanya: ada perbuatan melawan hukum, ada kesalahan, ada kerugian, dan ada hubungan sebab-akibat.",
    example: "Seseorang yang merusak kendaraan orang lain karena kelalaian dapat digugat secara perdata untuk membayar ganti rugi."
  },
  {
    id: "uu-19-2016-ite",
    type: "UU",
    number: "UU No. 19 Tahun 2016",
    title: "Perubahan atas UU No. 11 Tahun 2008 tentang Informasi dan Transaksi Elektronik",
    year: 2016,
    era: "2015-2019",
    status: "Berlaku",
    statusClass: "badge-active",
    subject: "Hukum Siber",
    source: "JDIH Nasional / peraturan.bpk.go.id",
    pasal: "Pasal 27 ayat (3)",
    pasalTitle: "Larangan Distribusi/Pengiriman Konten Bermuatan Pencemaran Nama Baik",
    original: [
      "Setiap Orang dengan sengaja dan tanpa hak mendistribusikan dan/atau mentransmisikan dan/atau membuat dapat diaksesnya Informasi Elektronik dan/atau Dokumen Elektronik yang memiliki muatan penghinaan dan/atau pencemaran nama baik."
    ],
    explanation: "Ketentuan ini mengatur larangan pencemaran nama baik di ruang digital. Penerapannya sering menjadi perdebatan publik, sehingga penegak hukum perlu memperhatikan unsur pidana, konteks, dan prinsip proporsionalitas.",
    example: "Mengunggah tuduhan palsu yang menyerang kehormatan seseorang di media sosial dapat berpotensi diproses, tetapi penilaian harus mempertimbangkan fakta, niat, dan batas kritik yang sah."
  },
  {
    id: "uu-6-2023-cipta-kerja",
    type: "UU",
    number: "UU No. 6 Tahun 2023",
    title: "Penetapan Perppu No. 2 Tahun 2022 tentang Cipta Kerja Menjadi Undang-Undang",
    year: 2023,
    era: "2020-2024",
    status: "Berlaku",
    statusClass: "badge-active",
    subject: "Ketenagakerjaan/Ekonomi",
    source: "JDIH Nasional / peraturan.bpk.go.id",
    pasal: "Pasal 88A (klaster ketenagakerjaan, inti)",
    pasalTitle: "Perlindungan Pekerja dan Kesejahteraan",
    original: [
      "Inti aturan: Setiap pekerja/buruh berhak memperoleh penghidupan yang layak bagi kemanusiaan. Negara mengatur kebijakan upah, perlindungan kerja, dan hubungan industrial untuk mewujudkan kesejahteraan pekerja."
    ],
    explanation: "UU Cipta Kerja mengatur banyak klaster sekaligus (perizinan, ketenagakerjaan, usaha, dsb.). Dalam konteks edukasi, penting membaca pasal per klaster dan memeriksa peraturan pelaksana serta status pengujian di Mahkamah Konstitusi.",
    example: "Pekerja dapat menggunakan ketentuan perlindungan upah minimum dan hubungan kerja sebagai dasar memahami haknya, sambil memeriksa aturan turunan yang berlaku di daerah/sektornya."
  },
  {
    id: "uu-1-2023-kuhp",
    type: "UU",
    number: "UU No. 1 Tahun 2023",
    title: "Kitab Undang-Undang Hukum Pidana (KUHP Nasional)",
    year: 2023,
    era: "2020-2024",
    status: "Berlaku",
    statusClass: "badge-active",
    subject: "Hukum Pidana",
    source: "JDIH Nasional / peraturan.bpk.go.id",
    pasal: "Pasal 2 ayat (1)",
    pasalTitle: "Pengakuan Hukum yang Hidup dalam Masyarakat",
    original: [
      "Ketentuan sebagaimana dimaksud dalam Pasal 1 ayat (1) tidak mengurangi berlakunya hukum yang hidup dalam masyarakat yang menentukan bahwa seseorang patut dipidana walaupun perbuatan tersebut tidak diatur dalam Undang-Undang ini."
    ],
    explanation: "KUHP Nasional memperbarui KUHP kolonial. Pasal 2 ayat (1) mengakui hukum yang hidup dalam masyarakat secara terbatas, dengan syarat dan batasan yang diatur lebih lanjut agar tetap menjamin kepastian hukum.",
    example: "Penerapan hukum adat dalam perkara pidana harus memenuhi syarat: berlaku di tempat hukum itu hidup, sesuai nilai Pancasila/UUD 1945, dan diakui oleh peraturan daerah/peraturan yang relevan."
  },
  {
    id: "uu-20-2025-kuhap",
    type: "UU",
    number: "UU No. 20 Tahun 2025",
    title: "Kitab Undang-Undang Hukum Acara Pidana (KUHAP Baru)",
    year: 2025,
    era: "2025-2026",
    status: "Berlaku",
    statusClass: "badge-active",
    subject: "Hukum Acara Pidana",
    source: "Kemenkum / DPR RI / JDIH Nasional",
    pasal: "Inti Pembaruan",
    pasalTitle: "Modernisasi Hukum Acara Pidana",
    original: [
      "Inti aturan: KUHAP baru memperbarui prosedur pidana dengan memperkuat perlindungan HAM, modernisasi/digitalisasi proses hukum, pengawasan perizinan hakim, keadilan restoratif, serta penyesuaian dengan KUHP Nasional."
    ],
    explanation: "UU 20/2025 menggantikan KUHAP 1981. Pembaruan penting meliputi perlindungan hak tersangka/korban, mekanisme pengawasan yang lebih ketat, dan pengakuan mekanisme penyelesaian seperti restorative justice sesuai ketentuan.",
    example: "Dalam perkara tertentu, penyelesaian dapat mempertimbangkan pemulihan korban dan tanggung jawab pelaku melalui mekanisme yang diatur, tanpa mengabaikan hak korban dan kepentingan publik."
  },
  {
    id: "uu-1-2026-penyesuaian-pidana",
    type: "UU",
    number: "UU No. 1 Tahun 2026",
    title: "Penyesuaian Pidana",
    year: 2026,
    era: "2025-2026",
    status: "Berlaku",
    statusClass: "badge-active",
    subject: "Hukum Pidana",
    source: "JDIH Nasional / DPR RI",
    pasal: "Inti Aturan",
    pasalTitle: "Penyesuaian Ancaman Pidana Denda dan Ketentuan Pidana",
    original: [
      "Inti aturan: Mengatur penyesuaian pidana denda dan ketentuan pidana tertentu agar selaras dengan perkembangan nilai ekonomi dan sistem hukum pidana nasional, termasuk harmonisasi dengan KUHP Nasional."
    ],
    explanation: "UU ini penting karena besaran denda pidana dalam banyak UU lama tidak lagi relevan. Penyesuaian membuat sanksi lebih proporsional dan konsisten antarperaturan.",
    example: "Denda pidana dalam undang-undang sektoral yang sudah lama dapat disesuaikan agar efek jera dan keadilannya tetap relevan dengan kondisi ekonomi saat ini."
  },
  {
    id: "uu-2-2026-pprt",
    type: "UU",
    number: "UU No. 2 Tahun 2026",
    title: "Pelindungan Pekerja Rumah Tangga",
    year: 2026,
    era: "2025-2026",
    status: "Berlaku",
    statusClass: "badge-active",
    subject: "Ketenagakerjaan",
    source: "JDIH Nasional / DPR RI",
    pasal: "Inti Aturan",
    pasalTitle: "Hak dan Perlindungan Pekerja Rumah Tangga",
    original: [
      "Inti aturan: Mengakui pekerja rumah tangga sebagai pekerja yang berhak atas perlindungan, kepastian hubungan kerja, hak atas upah, waktu kerja/istirahat yang wajar, dan perlindungan dari kekerasan atau perlakuan sewenang-wenang."
    ],
    explanation: "UU PPRT memberikan dasar hukum yang lebih jelas bagi hubungan kerja domestik yang selama ini rentan tidak terdokumentasi. Ini memperkuat posisi tawar dan perlindungan PRT.",
    example: "PRT dan pemberi kerja dapat membuat perjanjian kerja tertulis yang memuat hak, kewajiban, upah, dan waktu kerja sebagai dasar penyelesaian jika terjadi sengketa."
  },
  {
    id: "uu-3-2026-psk",
    type: "UU",
    number: "UU No. 3 Tahun 2026",
    title: "Pelindungan Saksi dan Korban",
    year: 2026,
    era: "2025-2026",
    status: "Berlaku",
    statusClass: "badge-active",
    subject: "Hukum Pidana / HAM",
    source: "JDIH Nasional / DPR RI",
    pasal: "Inti Aturan",
    pasalTitle: "Perlindungan dan Pemenuhan Hak Saksi/Korban",
    original: [
      "Inti aturan: Memperkuat mekanisme perlindungan fisik, prosedural, dan pemenuhan hak saksi serta korban dalam proses peradilan pidana, termasuk koordinasi lembaga pelindung."
    ],
    explanation: "UU ini memperbarui kerangka pelindungan saksi dan korban agar lebih efektif menghadapi intimidasi, ancaman, dan kerugian akibat tindak pidana. Perlindungan saksi penting untuk kualitas pembuktian.",
    example: "Korban tindak pidana tertentu dapat memperoleh perlindungan, pendampingan, dan restitusi sesuai prosedur yang ditetapkan, sehingga tidak takut melapor atau memberi kesaksian."
  },
  {
    id: "uu-4-2026-p2sk",
    type: "UU",
    number: "UU No. 4 Tahun 2026",
    title: "Pengembangan dan Penguatan Sektor Keuangan (P2SK)",
    year: 2026,
    era: "2025-2026",
    status: "Berlaku",
    statusClass: "badge-active",
    subject: "Hukum Ekonomi/Keuangan",
    source: "JDIH Nasional / DPR RI",
    pasal: "Inti Aturan",
    pasalTitle: "Penguatan Stabilitas dan Tata Kelola Sektor Keuangan",
    original: [
      "Inti aturan: Mengatur penguatan kelembagaan otoritas sektor keuangan, perlindungan konsumen, inovasi keuangan digital, dan stabilitas sistem keuangan."
    ],
    explanation: "UU P2SK adalah omnibus law sektor keuangan yang memperbarui berbagai aturan sebelumnya. Fokusnya mencakup stabilitas sistem, tata kelola, dan perlindungan konsumen di tengah perkembangan layanan keuangan digital.",
    example: "Konsumen layanan keuangan digital memiliki dasar perlindungan yang lebih kuat terkait transparansi produk, penanganan pengaduan, dan tata kelola penyelenggara."
  }
];

const TIMELINE = [
  { year: "1945", label: "UUD 1945", desc: "Fondasi konstitusi Republik Indonesia." },
  { year: "1946", label: "UU No. 1/1946", desc: "Pemberlakuan KUHP lama (WvS)." },
  { year: "1981", label: "UU No. 8/1981", desc: "KUHAP menjadi dasar acara pidana." },
  { year: "1999", label: "UU No. 39/1999", desc: "Penguatan Hak Asasi Manusia." },
  { year: "2011", label: "UU No. 12/2011", desc: "Hierarki & pembentukan peraturan." },
  { year: "2016", label: "UU ITE (19/2016)", desc: "Aturan hukum informasi elektronik." },
  { year: "2023", label: "UU No. 1/2023", desc: "KUHP Nasional disahkan." },
  { year: "2025", label: "UU No. 20/2025", desc: "KUHAP baru disahkan." },
  { year: "2026", label: "UU 2026", desc: "Penyesuaian pidana, PPRT, P2SK, dll." }
];

const GLOSSARY = [
  { term: "Asas Legalitas", latin: "Nullum delictum nulla poena sine praevia lege poenali", def: "Prinsip bahwa tidak ada perbuatan yang dapat dipidana tanpa aturan pidana yang sudah ada sebelum perbuatan dilakukan.", related: "KUHP, Kepastian Hukum" },
  { term: "Terdakwa", latin: "", def: "Seseorang yang diperiksa, diadili, dan didakwa di sidang pengadilan karena diduga melakukan tindak pidana.", related: "Tersangka, Jaksa, Hakim" },
  { term: "Tersangka", latin: "", def: "Seseorang yang karena bukti permulaan patut diduga sebagai pelaku tindak pidana dalam tahap penyidikan.", related: "Terdakwa, Penyidikan" },
  { term: "Saksi", latin: "", def: "Orang yang dapat memberikan keterangan dalam proses hukum tentang perkara yang ia dengar, lihat, atau alami sendiri.", related: "Korban, Persidangan" },
  { term: "Yurisprudensi", latin: "Jurisprudentia", def: "Putusan pengadilan berkekuatan hukum tetap yang diikuti sebagai pedoman dalam perkara serupa.", related: "Preseden, Putusan" },
  { term: "Asas Praduga Tak Bersalah", latin: "Presumption of Innocence", def: "Setiap orang dianggap tidak bersalah sebelum ada putusan pengadilan yang berkekuatan hukum tetap.", related: "Hak Tersangka, KUHAP" },
  { term: "Perppu", latin: "Peraturan Pemerintah Pengganti Undang-Undang", def: "Peraturan yang ditetapkan Presiden dalam keadaan genting yang memaksa, dan harus mendapat persetujuan DPR.", related: "Hierarki Peraturan, UU 12/2011" },
  { term: "Judicial Review", latin: "", def: "Pengujian peraturan perundang-undangan oleh lembaga peradilan; UU terhadap UUD oleh MK, peraturan di bawah UU terhadap UU oleh MA.", related: "MK, MA, UUD 1945" }
];

const CATEGORIES = [
  { num: "01", title: "Hukum Pidana", desc: "Perbuatan yang dilarang, sanksi pidana, pertanggungjawaban, dan pemidanaan.", count: "KUHP, KUHAP", level: "Dasar–Menengah" },
  { num: "02", title: "Hukum Perdata", desc: "Hubungan antarpribadi: perjanjian, wanprestasi, ganti rugi, dan harta benda.", count: "KUHPerdata", level: "Dasar–Menengah" },
  { num: "03", title: "Hukum Tata Negara", desc: "Konstitusi, lembaga negara, hierarki peraturan, dan kewenangan negara.", count: "UUD, UU 12/2011", level: "Dasar–Lanjut" },
  { num: "04", title: "Hukum Administrasi Negara", desc: "Penyelenggaraan pemerintahan, keputusan pejabat, dan sengketa administrasi.", count: "PP, Perpres", level: "Menengah" },
  { num: "05", title: "Hukum Ekonomi & Digital", desc: "Sektor keuangan, transaksi elektronik, ketenagakerjaan, dan perlindungan konsumen.", count: "ITE, P2SK", level: "Menengah" },
  { num: "06", title: "HAM & Perlindungan", desc: "Hak dasar manusia, perlindungan saksi/korban, dan kelompok rentan.", count: "UU HAM, PRT", level: "Dasar–Menengah" }
];

const ARTICLES = [
  { tag: "1945–2026", title: "Garis Besar Perkembangan Hukum Indonesia", excerpt: "Dari UUD 1945, kodifikasi kolonial, reformasi 1998, hingga pembaruan KUHP/KUHAP dan UU sektoral terbaru.", date: "2026", read: "Ringkasan" },
  { tag: "Hukum Pidana", title: "Dari KUHP Lama ke KUHP Nasional", excerpt: "UU No. 1 Tahun 2023 memperbarui pendekatan pidana Indonesia, dengan masa transisi sebelum berlaku penuh sesuai ketentuan.", date: "2023–2026", read: "6 menit baca" },
  { tag: "Hukum Acara", title: "KUHAP Baru dan Perlindungan Hak Prosesual", excerpt: "UU No. 20 Tahun 2025 membawa modernisasi acara pidana, termasuk penguatan pengawasan dan keadilan restoratif.", date: "2025", read: "5 menit baca" }
];
