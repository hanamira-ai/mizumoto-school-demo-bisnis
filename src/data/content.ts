export interface NavLinkItem {
  to: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export type ProgramIconKey = 'science' | 'language' | 'entrepreneurship';

export interface ProgramItem {
  id: string;
  icon: ProgramIconKey;
  title: string;
  description: string;
  details: string[];
}

export type FacilityIconKey =
  | 'scienceLab'
  | 'computerLab'
  | 'library'
  | 'sportsField'
  | 'classroom'
  | 'prayerRoom';

export interface FacilityItem {
  id: string;
  icon: FacilityIconKey;
  title: string;
  description: string;
  detail: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  thumb: string;
  full: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface RegistrationStep {
  number: string;
  title: string;
  description: string;
}

export const SITE_TEXT = {
  schoolName: 'SMA Nusa Cendekia',
  city: 'Pekalongan, Jawa Tengah',
  tagline: 'Berpikir Jernih, Berkarya Nyata',
  footerDisclaimer:
    'SMA Nusa Cendekia adalah sekolah fiktif untuk contoh tampilan. Dibuat oleh Mizumoto Creative Studio.',
  demoWaNote:
    'Demo: tombol ini tersambung ke WhatsApp Mizumoto Creative Studio.',
  whatsappCta: 'Hubungi via WhatsApp',
  whatsappAriaLabel: 'Hubungi via WhatsApp (buka di tab baru)',
  openMenuAriaLabel: 'Buka menu navigasi',
  closeMenuAriaLabel: 'Tutup menu navigasi',
  homeAriaLabel: 'Kembali ke beranda SMA Nusa Cendekia',
  navAriaLabel: 'Navigasi utama',
  footerNavAriaLabel: 'Navigasi kaki halaman',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { to: '/', label: 'Beranda' },
  { to: '/profil', label: 'Profil' },
  { to: '/program', label: 'Program' },
  { to: '/fasilitas', label: 'Fasilitas' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/pendaftaran', label: 'Pendaftaran' },
  { to: '/kontak', label: 'Kontak' },
];

export const HERO_CONTENT = {
  eyebrow: 'SMA Nusa Cendekia • Pekalongan',
  headline: 'Tempat siswa belajar berpikir jernih dan berkarya nyata',
  intro:
    'SMA swasta di Pekalongan dengan ruang kelas lega dan jumlah siswa terbatas, guru yang dekat dengan siswa, serta program yang menyiapkan langkah setelah lulus.',
  primaryCta: 'Hubungi via WhatsApp',
  secondaryCta: 'Lihat Program',
  image: '/images/hero.webp?v=2',
  imageAlt:
    'Suasana kegiatan belajar di ruang kelas SMA yang lega dan terang oleh cahaya jendela, terlihat seorang guru menjelaskan di depan papan tulis putih kepada para siswa yang duduk rapi',
  illustrationAriaLabel:
    'Ilustrasi geometris abstrak bertema pendidikan dan pertumbuhan siswa',
} as const;

export const ABOUT_CONTENT = {
  heading: 'Tentang Kami',
  text: 'SMA Nusa Cendekia adalah sekolah menengah atas swasta di Pekalongan. Kami percaya siswa belajar paling baik di kelas yang tidak terlalu ramai, bersama guru yang mengenal mereka satu per satu.',
  visionLabel: 'Visi Sekolah',
  vision:
    'Melahirkan lulusan yang berpikir jernih, berkarakter, dan siap berkarya di masyarakat.',
  stats: [
    { value: '2012', label: 'Mulai beroperasi' },
    { value: '24', label: 'Guru dan staf pengajar' },
    { value: 'Maks. 24', label: 'Siswa per kelas' },
  ] satisfies StatItem[],
} as const;

export const PROGRAMS_CONTENT = {
  heading: 'Program Pendidikan',
  intro:
    'Tiga fokus pembelajaran untuk membantu siswa membangun pemahaman, keterampilan, dan kebiasaan baik.',
  detailsLabel: 'Kegiatan utama',
  teaserCta: 'Lihat detail program',
  items: [
    {
      id: 'sains-teknologi',
      icon: 'science',
      title: 'Sains dan Teknologi',
      description:
        'Belajar lewat percobaan dan proyek, dari praktikum sampai pengenalan pemrograman.',
      details: [
        'Praktikum rutin di laboratorium',
        'Proyek sains dan pengenalan pemrograman',
        'Pendampingan persiapan kuliah di bidang sains dan teknik',
      ],
    },
    {
      id: 'bahasa-komunikasi',
      icon: 'language',
      title: 'Bahasa dan Komunikasi',
      description:
        'Melatih menulis, berdebat, dan presentasi dalam bahasa Indonesia dan Inggris.',
      details: [
        'Menulis esai dan artikel',
        'Debat dan presentasi',
        'Bahasa Inggris untuk percakapan dan akademik',
      ],
    },
    {
      id: 'kewirausahaan-karakter',
      icon: 'entrepreneurship',
      title: 'Kewirausahaan dan Karakter',
      description:
        'Proyek usaha kecil dan kegiatan kepemimpinan yang dikelola siswa.',
      details: [
        'Proyek usaha kecil setiap semester',
        'Kepemimpinan lewat organisasi siswa',
        'Kegiatan sosial di lingkungan sekitar',
      ],
    },
  ] satisfies ProgramItem[],
} as const;

export const FACILITIES_CONTENT = {
  heading: 'Fasilitas Sekolah',
  intro:
    'Ruang belajar yang sederhana, terawat, dan mendukung kegiatan harian siswa.',
  items: [
    {
      id: 'lab-ipa',
      icon: 'scienceLab',
      title: 'Laboratorium IPA',
      description: 'Praktikum dengan peralatan yang cukup untuk satu kelas.',
      detail:
        'Setiap kelompok mendapat meja kerja sendiri agar seluruh siswa bisa terlibat langsung dalam pengamatan.',
    },
    {
      id: 'lab-komputer',
      icon: 'computerLab',
      title: 'Laboratorium Komputer',
      description: 'Komputer untuk belajar pemrograman dan desain.',
      detail:
        'Perangkat dirawat secara berkala dan dipakai untuk tugas praktik, pengetikan laporan, serta pengenalan logika pemrograman.',
    },
    {
      id: 'perpustakaan',
      icon: 'library',
      title: 'Perpustakaan',
      description: 'Ruang baca yang tenang dengan koleksi buku dan referensi.',
      detail:
        'Area duduk ditata agar siswa dapat membaca mandiri maupun berdiskusi pelan dalam kelompok kecil.',
    },
    {
      id: 'lapangan-olahraga',
      icon: 'sportsField',
      title: 'Lapangan Olahraga',
      description: 'Lapangan serbaguna untuk olahraga dan upacara.',
      detail:
        'Permukaan lapangan dibersihkan rutin supaya aman digunakan untuk kegiatan pagi dan latihan kelas.',
    },
    {
      id: 'ruang-kelas',
      icon: 'classroom',
      title: 'Ruang Kelas Nyaman',
      description: 'Kelas dengan sirkulasi udara baik dan cahaya cukup.',
      detail:
        'Jumlah meja dibatasi untuk kelas kecil sehingga guru mudah menjangkau setiap siswa saat belajar.',
    },
    {
      id: 'ruang-ibadah',
      icon: 'prayerRoom',
      title: 'Ruang Ibadah',
      description: 'Tempat ibadah yang bersih dan mudah dijangkau.',
      detail:
        'Disediakan tempat wudu terpisah dan perlengkapan dasar agar siswa dapat beribadah dengan tenang.',
    },
  ] satisfies FacilityItem[],
} as const;

export const REGISTRATION_CONTENT = {
  heading: 'Alur Pendaftaran',
  intro:
    'Empat langkah sederhana untuk mengenal sekolah kami dan memulai proses pendaftaran.',
  steps: [
    {
      number: '1',
      title: 'Hubungi admin',
      description: 'Tanyakan informasi lewat WhatsApp.',
    },
    {
      number: '2',
      title: 'Kunjungi sekolah',
      description: 'Lihat fasilitas dan bertemu guru.',
    },
    {
      number: '3',
      title: 'Serahkan berkas',
      description:
        'Berkas diserahkan langsung di sekolah, tidak diunggah lewat website.',
    },
    {
      number: '4',
      title: 'Konfirmasi',
      description: 'Admin mengonfirmasi dan menjelaskan langkah berikutnya.',
    },
  ] satisfies RegistrationStep[],
  checklist: {
    heading: 'Berkas yang disiapkan',
    items: [
      'Fotokopi rapor terakhir',
      'Fotokopi akta kelahiran',
      'Fotokopi Kartu Keluarga',
      'Pas foto terbaru',
    ],
    note: 'Semua berkas diserahkan langsung di sekolah, tidak diunggah lewat website.',
    adminInfo: 'Jadwal dan biaya dijelaskan oleh admin lewat WhatsApp.',
  },
} as const;

export const CONTACT_CONTENT = {
  heading: 'Kontak',
  intro:
    'Silakan hubungi kami untuk pertanyaan seputar kegiatan belajar, kunjungan sekolah, atau pendaftaran siswa baru.',
  addressLabel: 'Alamat',
  address:
    'Jl. Contoh Pendidikan No. 1, Pekalongan, Jawa Tengah (alamat fiktif untuk contoh)',
  hoursLabel: 'Jam Layanan',
  hours: 'Senin sampai Jumat, 07.30 sampai 15.00 WIB',
  whatsappCta: 'Hubungi via WhatsApp',
  formTitle: 'Kirim Pesan',
  fields: {
    name: {
      label: 'Nama',
      placeholder: 'Masukkan nama lengkap Anda',
      requiredError: 'Mohon isi nama Anda.',
    },
    whatsapp: {
      label: 'Nomor WhatsApp',
      placeholder: 'Contoh: 081234567890',
      requiredError: 'Mohon isi nomor WhatsApp Anda.',
      invalidError: 'Mohon masukkan nomor WhatsApp yang valid (minimal 8 digit).',
    },
    message: {
      label: 'Pesan',
      placeholder: 'Tuliskan pertanyaan atau kebutuhan Anda',
      requiredError: 'Mohon tuliskan pesan Anda.',
    },
  },
  submitLabel: 'Kirim Pesan',
  fallback: {
    notice:
      'Jika tab WhatsApp tidak terbuka otomatis, salin nomor berikut atau tekan tombol untuk membuka WhatsApp langsung.',
    copyLabel: 'Salin nomor',
    copiedLabel: 'Nomor disalin',
    openLinkLabel: 'Buka WhatsApp',
    copyError: 'Gagal menyalin otomatis. Silakan salin nomor di atas secara manual.',
  },
  map: {
    heading: 'Lokasi Sekolah',
    iframeTitle: 'Peta lokasi SMA Nusa Cendekia di Pekalongan, Jawa Tengah',
    placeholderText: 'Peta belum dipasang',
    placeholderHint:
      'Alamat lokasi ditampilkan di atas sebagai contoh wilayah Pekalongan, Jawa Tengah.',
    openMapsLabel: 'Buka di Google Maps',
    openMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Pekalongan%2C+Jawa+Tengah',
  },
} as const;

export const PROFIL_PAGE = {
  title: 'Profil',
  intro: 'Mengenal perjalanan, arah, dan nilai yang kami pegang di SMA Nusa Cendekia.',
  historyHeading: 'Sejarah Singkat',
  history:
    'SMA Nusa Cendekia mulai beroperasi pada 2012 di Pekalongan. Dari beberapa kelas kecil, kami tumbuh dengan satu prinsip: siswa berkembang paling baik ketika gurunya mengenal mereka.',
  missionHeading: 'Misi',
  mission: [
    'Menyediakan kelas kecil agar setiap siswa mendapat perhatian guru.',
    'Membiasakan belajar lewat percobaan, proyek, dan diskusi.',
    'Menumbuhkan karakter melalui kegiatan yang dikelola siswa.',
  ],
  valuesHeading: 'Nilai Sekolah',
  values: [
    {
      title: 'Jujur',
      description: 'Menyampaikan fakta dan hasil kerja apa adanya.',
    },
    {
      title: 'Ingin tahu',
      description: 'Terbiasa bertanya, mencoba, dan mencari pemahaman yang utuh.',
    },
    {
      title: 'Peduli',
      description: 'Saling membantu dan menjaga kenyamanan lingkungan sekolah.',
    },
    {
      title: 'Bertanggung jawab',
      description: 'Menyelesaikan tugas tepat waktu dan siap menerima masukan.',
    },
  ] satisfies ValueItem[],
} as const;

export const BERANDA_GALLERY_TEASER = {
  heading: 'Sekilas Lingkungan Sekolah',
  intro: 'Lihat gambaran ruang belajar dan fasilitas harian siswa kami.',
  cta: 'Lihat galeri',
} as const;

export const BERANDA_CTA = {
  heading: 'Ingin melihat sekolah langsung? Hubungi admin lewat WhatsApp.',
  buttonLabel: 'Hubungi via WhatsApp',
} as const;

export const GALERI_PAGE = {
  title: 'Galeri',
  intro:
    'Dokumentasi ruang belajar, fasilitas, dan lingkungan SMA Nusa Cendekia di Pekalongan.',
  aiIllustrationNote:
    'Gambar pada halaman ini adalah ilustrasi buatan AI untuk contoh tampilan.',
  missingPhotoLabel: 'Foto belum tersedia',
  viewerAriaLabel: 'Penampil foto galeri',
  prevLabel: 'Foto sebelumnya',
  nextLabel: 'Foto berikutnya',
  closeLabel: 'Tutup penampil foto',
  openItemPrefix: 'Lihat foto',
  items: [
    {
      id: 'gedung',
      thumb: '/images/gallery/thumb/01-gedung.webp',
      full: '/images/gallery/01-gedung.webp',
      width: 600,
      height: 450,
      alt: 'Gedung sekolah dilihat dari depan',
      caption: 'Gedung Utama',
    },
    {
      id: 'kelas',
      thumb: '/images/gallery/thumb/02-kelas.webp',
      full: '/images/gallery/02-kelas.webp',
      width: 600,
      height: 450,
      alt: 'Ruang kelas dengan meja dan kursi tertata',
      caption: 'Ruang Kelas',
    },
    {
      id: 'lab-ipa',
      thumb: '/images/gallery/thumb/03-lab-ipa.webp',
      full: '/images/gallery/03-lab-ipa.webp',
      width: 600,
      height: 450,
      alt: 'Laboratorium IPA dengan meja praktikum',
      caption: 'Laboratorium IPA',
    },
    {
      id: 'lab-komputer',
      thumb: '/images/gallery/thumb/04-lab-komputer.webp',
      full: '/images/gallery/04-lab-komputer.webp',
      width: 600,
      height: 450,
      alt: 'Laboratorium komputer dengan deretan komputer',
      caption: 'Laboratorium Komputer',
    },
    {
      id: 'perpustakaan',
      thumb: '/images/gallery/thumb/05-perpustakaan.webp',
      full: '/images/gallery/05-perpustakaan.webp',
      width: 600,
      height: 450,
      alt: 'Rak buku dan meja baca di perpustakaan',
      caption: 'Perpustakaan',
    },
    {
      id: 'lapangan',
      thumb: '/images/gallery/thumb/06-lapangan.webp',
      full: '/images/gallery/06-lapangan.webp',
      width: 600,
      height: 450,
      alt: 'Lapangan olahraga di halaman sekolah',
      caption: 'Lapangan Olahraga',
    },
    {
      id: 'ruang-ibadah',
      thumb: '/images/gallery/thumb/07-ruang-ibadah.webp',
      full: '/images/gallery/07-ruang-ibadah.webp',
      width: 600,
      height: 450,
      alt: 'Ruang ibadah yang bersih dan rapi',
      caption: 'Ruang Ibadah',
    },
    {
      id: 'taman',
      thumb: '/images/gallery/thumb/08-taman.webp',
      full: '/images/gallery/08-taman.webp',
      width: 600,
      height: 450,
      alt: 'Area duduk di taman sekolah',
      caption: 'Taman Sekolah',
    },
    {
      id: 'koridor',
      thumb: '/images/gallery/thumb/09-koridor.webp',
      full: '/images/gallery/09-koridor.webp',
      width: 600,
      height: 450,
      alt: 'Koridor sekolah yang terang',
      caption: 'Koridor Sekolah',
    },
  ] satisfies GalleryItem[],
} as const;

export const NOT_FOUND_CONTENT = {
  code: '404',
  title: 'Halaman Tidak Ditemukan',
  description: 'Alamat halaman yang Anda buka tidak tersedia atau telah dipindahkan.',
  backLabel: 'Kembali ke Beranda',
} as const;

export const PAGE_META = {
  beranda: {
    pageName: 'Beranda',
    path: '/',
    description:
      'SMA Nusa Cendekia adalah SMA swasta di Pekalongan dengan kelas kecil, program terarah, dan pendampingan siswa. Hubungi kami lewat WhatsApp.',
  },
  profil: {
    pageName: 'Profil',
    path: '/profil',
    description:
      'Mengenal sejarah singkat, visi, misi, dan empat nilai utama SMA Nusa Cendekia di Pekalongan yang mengutamakan perhatian guru di kelas kecil.',
  },
  program: {
    pageName: 'Program',
    path: '/program',
    description:
      'Tiga program pembelajaran SMA Nusa Cendekia di Pekalongan: Sains dan Teknologi, Bahasa dan Komunikasi, serta Kewirausahaan dan Karakter siswa.',
  },
  fasilitas: {
    pageName: 'Fasilitas',
    path: '/fasilitas',
    description:
      'Fasilitas SMA Nusa Cendekia di Pekalongan meliputi laboratorium IPA dan komputer, perpustakaan, lapangan olahraga, ruang kelas, dan ibadah.',
  },
  galeri: {
    pageName: 'Galeri',
    path: '/galeri',
    description:
      'Kumpulan foto dokumentasi gedung, ruang kelas, laboratorium, perpustakaan, lapangan olahraga, ruang ibadah, taman, dan koridor sekolah kami.',
  },
  pendaftaran: {
    pageName: 'Pendaftaran',
    path: '/pendaftaran',
    description:
      'Alur pendaftaran siswa baru SMA Nusa Cendekia di Pekalongan beserta daftar berkas yang disiapkan untuk diserahkan langsung di sekolah kami.',
  },
  kontak: {
    pageName: 'Kontak',
    path: '/kontak',
    description:
      'Hubungi admin SMA Nusa Cendekia di Pekalongan melalui formulir pesan atau WhatsApp, lengkap dengan alamat sekolah dan jam layanan harian.',
  },
  notFound: {
    pageName: 'Halaman Tidak Ditemukan',
    path: '/404',
    description:
      'Halaman yang Anda cari di website contoh SMA Nusa Cendekia tidak ditemukan. Silakan kembali ke beranda untuk melihat informasi sekolah kami.',
  },
} as const;



