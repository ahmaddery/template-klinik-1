// Clinic static data - no database needed

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  image?: string;
  author: string;
}

export const clinicInfo = {
  name: "Klinik Sehat Sentosa",
  tagline: "Kesehatan Anda, Prioritas Kami",
  phone: "021-555-0123",
  emergencyPhone: "0812-3456-7890",
  whatsapp: "6281234567890",
  email: "info@kliniksehatsentosa.id",
  address: "Jl. Kesehatan No. 88, Kelurahan Sehat, Kecamatan Sentosa, Jakarta Selatan 12345",
  operationalHours: [
    { day: "Senin - Jumat", hours: "08:00 - 21:00" },
    { day: "Sabtu", hours: "08:00 - 17:00" },
    { day: "Minggu & Hari Libur", hours: "09:00 - 14:00" },
  ],
  igdHours: "24 Jam",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613507864!3d-6.194741395493371!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5390917b759%3A0x6b45e67356080477!2sMoment%20Factory%20Jakarta!5e0!3m2!1sen!2sid!4v1633023222539!5m2!1sen!2sid",
  socialMedia: {
    instagram: "https://instagram.com/kliniksehatsentosa",
    facebook: "https://facebook.com/kliniksehatsentosa",
    youtube: "https://youtube.com/@kliniksehatsentosa",
  },
};

export const services = [
  {
    id: "poli-umum",
    name: "Poli Umum",
    icon: "🩺",
    shortDesc: "Pemeriksaan kesehatan umum dan konsultasi dokter.",
    fullDesc:
      "Layanan pemeriksaan kesehatan umum meliputi konsultasi dokter, penanganan penyakit ringan hingga sedang, pemberian resep obat, surat keterangan sehat, dan rujukan ke spesialis bila diperlukan.",
    features: ["Konsultasi dokter umum", "Surat keterangan sehat", "Resep & obat", "Rujukan spesialis"],
  },
  {
    id: "poli-gigi",
    name: "Poli Gigi",
    icon: "🦷",
    shortDesc: "Perawatan gigi lengkap dari pembersihan hingga bedah minor.",
    fullDesc:
      "Layanan perawatan gigi komprehensif meliputi pembersihan karang gigi, penambalan, pencabutan, pemasangan crown & bridge, perawatan saluran akar, hingga estetika gigi seperti bleaching.",
    features: ["Pembersihan karang gigi", "Penambalan & pencabutan", "Perawatan saluran akar", "Bleaching gigi"],
  },
  {
    id: "laboratorium",
    name: "Laboratorium",
    icon: "🔬",
    shortDesc: "Pemeriksaan laboratorium lengkap dan akurat.",
    fullDesc:
      "Layanan laboratorium dengan peralatan modern untuk pemeriksaan darah lengkap, gula darah, kolesterol, fungsi hati & ginjal, urinalisis, serta tes COVID-19.",
    features: ["Hematologi lengkap", "Kimia darah", "Urinalisis", "Tes COVID-19"],
  },
  {
    id: "poli-anak",
    name: "Poli Anak",
    icon: "👶",
    shortDesc: "Pemeriksaan dan perawatan kesehatan anak.",
    fullDesc:
      "Layanan kesehatan anak meliputi pemeriksaan tumbuh kembang, imunisasi lengkap, penanganan penyakit anak, konsultasi gizi, dan pemantauan kesehatan berkala.",
    features: ["Pemeriksaan tumbuh kembang", "Imunisasi lengkap", "Konsultasi gizi anak", "Penanganan penyakit anak"],
  },
  {
    id: "poli-kandungan",
    name: "Poli Kandungan",
    icon: "🤰",
    shortDesc: "Layanan kesehatan ibu hamil dan kandungan.",
    fullDesc:
      "Layanan obstetri dan ginekologi meliputi pemeriksaan kehamilan rutin, USG 4D, konsultasi pra-nikah, program KB, papsmear, dan penanganan masalah kesehatan reproduksi wanita.",
    features: ["Pemeriksaan kehamilan", "USG 4D", "Program KB", "Papsmear"],
  },
  {
    id: "mcu",
    name: "Medical Check Up",
    icon: "📋",
    shortDesc: "Paket pemeriksaan kesehatan menyeluruh.",
    fullDesc:
      "Paket pemeriksaan kesehatan menyeluruh untuk individu maupun korporasi. Meliputi pemeriksaan fisik, laboratorium lengkap, rontgen dada, EKG, dan konsultasi dokter.",
    features: ["Paket Basic", "Paket Premium", "Paket Korporasi", "Hasil cepat 1 hari"],
  },
  {
    id: "vaksinasi",
    name: "Vaksinasi",
    icon: "💉",
    shortDesc: "Layanan vaksinasi untuk anak dan dewasa.",
    fullDesc:
      "Layanan vaksinasi lengkap untuk anak-anak dan dewasa, termasuk vaksin wajib dan vaksin tambahan seperti vaksin flu, HPV, hepatitis, dan vaksin perjalanan.",
    features: ["Vaksin anak", "Vaksin dewasa", "Vaksin flu", "Vaksin perjalanan"],
  },
  {
    id: "fisioterapi",
    name: "Fisioterapi",
    icon: "🏃",
    shortDesc: "Rehabilitasi fisik dan terapi pemulihan.",
    fullDesc:
      "Layanan fisioterapi profesional untuk pemulihan cedera, rehabilitasi pasca operasi, terapi nyeri, dan peningkatan mobilitas dengan peralatan modern.",
    features: ["Terapi nyeri", "Rehabilitasi cedera", "Pasca operasi", "Terapi gerakan"],
  },
];

export const doctors = [
  {
    id: "dr-ahmad",
    name: "dr. Ahmad Surya, Sp.PD",
    specialty: "Spesialis Penyakit Dalam",
    education: "Universitas Indonesia",
    experience: "15 tahun pengalaman",
    photo: "/doctors/doctor-1.jpg",
    bio: "Dokter spesialis penyakit dalam berpengalaman dengan keahlian khusus di bidang diabetes dan hipertensi.",
    schedule: [
      { day: "Senin", hours: "08:00 - 14:00" },
      { day: "Rabu", hours: "08:00 - 14:00" },
      { day: "Jumat", hours: "13:00 - 18:00" },
    ],
  },
  {
    id: "dr-siti",
    name: "drg. Siti Nurhaliza",
    specialty: "Dokter Gigi",
    education: "Universitas Gadjah Mada",
    experience: "10 tahun pengalaman",
    photo: "/doctors/doctor-2.jpg",
    bio: "Dokter gigi yang ahli dalam perawatan estetika gigi dan ortodonti dengan pendekatan gentle dentistry.",
    schedule: [
      { day: "Selasa", hours: "09:00 - 15:00" },
      { day: "Kamis", hours: "09:00 - 15:00" },
      { day: "Sabtu", hours: "09:00 - 13:00" },
    ],
  },
  {
    id: "dr-budi",
    name: "dr. Budi Santoso, Sp.A",
    specialty: "Spesialis Anak",
    education: "Universitas Airlangga",
    experience: "12 tahun pengalaman",
    photo: "/doctors/doctor-3.jpg",
    bio: "Dokter spesialis anak yang berdedikasi dalam tumbuh kembang anak dan imunisasi.",
    schedule: [
      { day: "Senin", hours: "14:00 - 20:00" },
      { day: "Rabu", hours: "14:00 - 20:00" },
      { day: "Sabtu", hours: "09:00 - 14:00" },
    ],
  },
  {
    id: "dr-ratna",
    name: "dr. Ratna Dewi, Sp.OG",
    specialty: "Spesialis Kandungan",
    education: "Universitas Padjadjaran",
    experience: "18 tahun pengalaman",
    photo: "/doctors/doctor-4.jpg",
    bio: "Dokter spesialis obstetri dan ginekologi berpengalaman dalam pendampingan kehamilan dan persalinan.",
    schedule: [
      { day: "Selasa", hours: "08:00 - 14:00" },
      { day: "Kamis", hours: "13:00 - 18:00" },
      { day: "Sabtu", hours: "08:00 - 12:00" },
    ],
  },
  {
    id: "dr-hendra",
    name: "dr. Hendra Wijaya",
    specialty: "Dokter Umum",
    education: "Universitas Diponegoro",
    experience: "8 tahun pengalaman",
    photo: "/doctors/doctor-5.jpg",
    bio: "Dokter umum yang ramah dan teliti dengan fokus pada kedokteran keluarga dan preventif.",
    schedule: [
      { day: "Senin", hours: "08:00 - 15:00" },
      { day: "Selasa", hours: "08:00 - 15:00" },
      { day: "Rabu", hours: "08:00 - 15:00" },
      { day: "Kamis", hours: "08:00 - 15:00" },
      { day: "Jumat", hours: "08:00 - 15:00" },
    ],
  },
  {
    id: "dr-fitri",
    name: "dr. Fitri Handayani, Sp.KFR",
    specialty: "Spesialis Fisioterapi",
    education: "Universitas Hasanuddin",
    experience: "9 tahun pengalaman",
    photo: "/doctors/doctor-6.jpg",
    bio: "Dokter spesialis kedokteran fisik dan rehabilitasi medik yang ahli dalam penanganan cedera olahraga.",
    schedule: [
      { day: "Senin", hours: "10:00 - 16:00" },
      { day: "Rabu", hours: "10:00 - 16:00" },
      { day: "Jumat", hours: "10:00 - 16:00" },
    ],
  },
];

export const testimonials = [
  {
    name: "Ibu Maria Susanti",
    text: "Pelayanan di Klinik Sehat Sentosa sangat memuaskan. Dokternya ramah dan menjelaskan kondisi saya dengan detail. Fasilitas klinik juga bersih dan nyaman.",
    rating: 5,
  },
  {
    name: "Bapak Joko Widodo",
    text: "Anak saya selalu periksa di sini. Dr. Budi sangat sabar menangani anak-anak dan selalu memberikan penjelasan yang mudah dimengerti.",
    rating: 5,
  },
  {
    name: "Ibu Anisa Rahma",
    text: "Proses pendaftaran cepat dan tidak perlu menunggu lama. Pemeriksaan lab hasilnya juga cepat keluar. Sangat recommended!",
    rating: 5,
  },
  {
    name: "Bapak Rudi Hartono",
    text: "Sudah menjadi pasien tetap selama 5 tahun. Klinik ini terus berkembang dengan fasilitas yang makin lengkap. Terima kasih atas pelayanannya!",
    rating: 4,
  },
];

export const insurancePartners = [
  "BPJS Kesehatan",
  "Prudential",
  "Allianz",
  "AXA Mandiri",
  "Manulife",
  "BNI Life",
  "Sinar Mas",
  "Cigna",
  "AIA",
  "AdMedika",
];

export const faqItems = [
  {
    question: "Bagaimana cara mendaftar sebagai pasien baru?",
    answer:
      "Anda cukup datang langsung ke klinik dengan membawa KTP/identitas diri. Atau Anda bisa melakukan reservasi terlebih dahulu melalui WhatsApp atau formulir di website kami.",
  },
  {
    question: "Apakah klinik menerima BPJS?",
    answer:
      "Ya, Klinik Sehat Sentosa menerima BPJS Kesehatan. Pastikan Anda membawa kartu BPJS dan KTP saat berkunjung. Untuk pasien BPJS, diperlukan surat rujukan dari faskes tingkat 1.",
  },
  {
    question: "Metode pembayaran apa saja yang diterima?",
    answer:
      "Kami menerima pembayaran tunai, kartu debit/kredit (Visa, Mastercard, BCA, Mandiri), QRIS, serta berbagai asuransi kesehatan rekanan.",
  },
  {
    question: "Bagaimana kebijakan pembatalan janji temu?",
    answer:
      "Pembatalan atau perubahan jadwal dapat dilakukan minimal 2 jam sebelum waktu janji temu melalui WhatsApp ke nomor admin klinik kami.",
  },
  {
    question: "Apakah tersedia layanan IGD 24 jam?",
    answer:
      "Ya, kami memiliki Unit Gawat Darurat (UGD) yang beroperasi 24 jam setiap hari, termasuk hari libur nasional, dengan dokter jaga yang selalu siap melayani.",
  },
  {
    question: "Berapa lama waktu tunggu untuk bertemu dokter?",
    answer:
      "Rata-rata waktu tunggu adalah 15-30 menit. Pasien dengan reservasi akan diprioritaskan. Kami menyarankan untuk melakukan reservasi terlebih dahulu.",
  },
  {
    question: "Apakah hasil lab bisa diambil secara online?",
    answer:
      "Untuk saat ini, hasil laboratorium dapat diambil langsung di klinik atau dikirimkan melalui WhatsApp setelah konfirmasi identitas pasien.",
  },
];

export const blogPosts = [
  {
    slug: "tips-menjaga-kesehatan-di-musim-hujan",
    title: "Tips Menjaga Kesehatan di Musim Hujan",
    category: "Tips Kesehatan",
    date: "15 Januari 2026",
    excerpt:
      "Musim hujan seringkali membawa berbagai penyakit. Simak tips dari dokter kami untuk tetap sehat selama musim hujan.",
    content: `
Musim hujan memang identik dengan peningkatan risiko berbagai penyakit, mulai dari flu, demam berdarah, hingga diare. Berikut adalah tips dari tim medis Klinik Sehat Sentosa untuk menjaga kesehatan Anda dan keluarga:

## 1. Jaga Daya Tahan Tubuh
Konsumsi makanan bergizi seimbang yang kaya vitamin C seperti jeruk, jambu biji, dan sayuran hijau. Istirahat yang cukup minimal 7-8 jam sehari dan kelola stres dengan baik.

## 2. Rajin Mencuci Tangan
Cuci tangan dengan sabun dan air mengalir selama minimal 20 detik, terutama sebelum makan dan setelah beraktivitas di luar rumah.

## 3. Hindari Genangan Air
Genangan air adalah tempat berkembang biaknya nyamuk Aedes aegypti penyebab demam berdarah. Pastikan lingkungan rumah Anda bersih dari genangan.

## 4. Gunakan Pakaian yang Tepat
Bawalah selalu jas hujan atau payung. Jika kehujanan, segera ganti pakaian yang basah untuk menghindari hipotermia.

## 5. Konsumsi Air Putih yang Cukup
Meskipun udara terasa dingin, kebutuhan cairan tubuh tetap sama. Minum minimal 8 gelas air putih per hari.

Jika Anda mengalami gejala penyakit yang tidak kunjung membaik, jangan ragu untuk berkonsultasi dengan dokter kami di Klinik Sehat Sentosa.
    `,
    image: "/blog/musim-hujan.jpg",
    author: "dr. Hendra Wijaya",
  },
  {
    slug: "pentingnya-imunisasi-anak",
    title: "Pentingnya Imunisasi Lengkap untuk Anak",
    category: "Tips Kesehatan",
    date: "10 Januari 2026",
    excerpt:
      "Imunisasi adalah langkah penting untuk melindungi anak dari berbagai penyakit berbahaya. Ketahui jadwal imunisasi yang tepat.",
    content: `
Imunisasi merupakan salah satu cara paling efektif untuk melindungi anak dari penyakit-penyakit berbahaya yang dapat mengancam jiwa.

## Mengapa Imunisasi Penting?
Imunisasi bekerja dengan cara merangsang sistem kekebalan tubuh untuk menghasilkan antibodi terhadap penyakit tertentu. Dengan demikian, ketika anak terpapar penyakit tersebut, tubuhnya sudah siap untuk melawan.

## Jadwal Imunisasi Dasar
- **Hepatitis B**: Saat lahir
- **BCG & Polio**: Usia 1 bulan
- **DPT-HB-Hib & Polio**: Usia 2, 3, 4 bulan
- **Campak/MR**: Usia 9 bulan

## Imunisasi Tambahan yang Direkomendasikan
- Vaksin Influenza (setiap tahun)
- Vaksin Varicella (cacar air)
- Vaksin Hepatitis A
- Vaksin PCV (Pneumokokus)

## Mitos vs Fakta
**Mitos**: Imunisasi menyebabkan autisme.
**Fakta**: Tidak ada bukti ilmiah yang mendukung klaim ini. Ratusan penelitian telah membuktikan keamanan vaksin.

Konsultasikan jadwal imunisasi anak Anda dengan dr. Budi Santoso, Sp.A di Klinik Sehat Sentosa.
    `,
    image: "/blog/imunisasi.jpg",
    author: "dr. Budi Santoso, Sp.A",
  },
  {
    slug: "mengenal-medical-check-up",
    title: "Mengenal Medical Check Up: Investasi Kesehatan Jangka Panjang",
    category: "Berita Klinik",
    date: "5 Januari 2026",
    excerpt:
      "Medical check up rutin bukan hanya untuk orang sakit. Ketahui mengapa pemeriksaan kesehatan berkala sangat penting.",
    content: `
Medical Check Up (MCU) adalah pemeriksaan kesehatan menyeluruh yang bertujuan untuk mendeteksi dini potensi masalah kesehatan sebelum berkembang menjadi penyakit serius.

## Siapa yang Perlu MCU?
Semua orang dewasa disarankan untuk melakukan MCU secara berkala, terutama:
- Usia di atas 40 tahun
- Memiliki riwayat penyakit keluarga (diabetes, jantung, kanker)
- Pekerja dengan tingkat stres tinggi
- Perokok atau mantan perokok

## Paket MCU di Klinik Sehat Sentosa

### Paket Basic (Rp 500.000)
- Pemeriksaan fisik lengkap
- Tekanan darah & BMI
- Darah lengkap
- Gula darah puasa
- Kolesterol total

### Paket Premium (Rp 1.500.000)
- Semua pemeriksaan Paket Basic
- Profil lipid lengkap
- Fungsi hati (SGOT/SGPT)
- Fungsi ginjal (Ureum/Kreatinin)
- Rontgen dada
- EKG
- Urinalisis

### Paket Korporasi
Tersedia paket khusus untuk perusahaan dengan harga spesial. Hubungi kami untuk penawaran.

## Persiapan Sebelum MCU
1. Puasa 10-12 jam sebelum pemeriksaan
2. Hindari alkohol 24 jam sebelumnya
3. Tidur cukup malam sebelumnya
4. Bawa hasil MCU sebelumnya (jika ada)

Jadwalkan MCU Anda sekarang di Klinik Sehat Sentosa!
    `,
    image: "/blog/mcu.jpg",
    author: "dr. Ahmad Surya, Sp.PD",
  },
  {
    slug: "pertolongan-pertama-luka-bakar",
    title: "Pertolongan Pertama pada Luka Bakar Ringan",
    category: "Penanganan Pertama",
    date: "1 Januari 2026",
    excerpt: "Ketahui langkah-langkah pertolongan pertama yang benar saat mengalami luka bakar ringan di rumah.",
    content: `
Luka bakar ringan bisa terjadi kapan saja, terutama di dapur. Mengetahui pertolongan pertama yang tepat sangat penting untuk mempercepat penyembuhan dan mencegah infeksi.

## Klasifikasi Luka Bakar
- **Derajat 1**: Kemerahan pada kulit, nyeri ringan (misal: terkena uap panas)
- **Derajat 2**: Muncul lepuhan (blister), nyeri sedang
- **Derajat 3**: Kerusakan seluruh lapisan kulit - SEGERA ke rumah sakit

## Langkah Pertolongan Pertama (Derajat 1 & 2 ringan)

### 1. Dinginkan dengan Air Mengalir
Alirkan air dingin (bukan es!) ke area luka selama 10-20 menit. Ini membantu mengurangi rasa sakit dan mencegah kerusakan jaringan lebih lanjut.

### 2. Jangan Pecahkan Lepuhan
Lepuhan adalah pelindung alami kulit. Memecahkannya justru meningkatkan risiko infeksi.

### 3. Tutup dengan Kasa Steril
Setelah didinginkan, tutup luka dengan kasa steril yang longgar. Hindari menggunakan kapas yang bisa menempel pada luka.

### 4. Minum Obat Pereda Nyeri
Paracetamol atau ibuprofen dapat membantu mengurangi rasa sakit.

## Yang TIDAK Boleh Dilakukan
- ❌ Mengoleskan pasta gigi, mentega, atau minyak
- ❌ Menggunakan es batu langsung pada luka
- ❌ Memecahkan lepuhan
- ❌ Melepas pakaian yang menempel pada luka

## Kapan Harus ke Dokter?
- Luka bakar lebih besar dari telapak tangan
- Luka bakar di wajah, tangan, kaki, atau area sendi
- Tanda-tanda infeksi (nanah, demam, bengkak bertambah)

Jika ragu, segera kunjungi UGD Klinik Sehat Sentosa yang buka 24 jam.
    `,
    image: "/blog/luka-bakar.jpg",
    author: "dr. Hendra Wijaya",
  },
];

export const facilityImages = [
  { src: "/facilities/lobby.jpg", alt: "Ruang Tunggu yang Nyaman" },
  { src: "/facilities/examination.jpg", alt: "Ruang Periksa Modern" },
  { src: "/facilities/lab.jpg", alt: "Laboratorium Berstandar Tinggi" },
  { src: "/facilities/dental.jpg", alt: "Ruang Gigi dengan Peralatan Lengkap" },
  { src: "/facilities/pharmacy.jpg", alt: "Apotek Klinik" },
  { src: "/facilities/usg.jpg", alt: "Ruang USG 4D" },
];

export const certifications = [
  { name: "Akreditasi Kemenkes RI", desc: "Terakreditasi Paripurna oleh Kementerian Kesehatan RI" },
  { name: "ISO 9001:2015", desc: "Sistem Manajemen Mutu Internasional" },
  { name: "Izin Operasional", desc: "Dinas Kesehatan DKI Jakarta" },
  { name: "PERSI", desc: "Anggota Perhimpunan Rumah Sakit Seluruh Indonesia" },
];

export const medicalEquipment = [
  {
    name: "USG 4D",
    description: "Ultrasonografi 4 dimensi untuk pemeriksaan kehamilan dengan detail tinggi dan gambar real-time.",
  },
  {
    name: "X-Ray Digital",
    description: "Rontgen digital dengan radiasi rendah dan hasil instan untuk diagnosis paru-paru dan tulang.",
  },
  {
    name: "EKG Digital",
    description: "Elektrokardiogram digital 12-lead untuk pemeriksaan jantung yang cepat dan akurat.",
  },
  {
    name: "Laboratorium Otomatis",
    description: "Mesin analisa darah otomatis untuk hasil lab yang cepat dan akurat dalam hitungan jam.",
  },
  {
    name: "Dental Unit Modern",
    description: "Kursi dan peralatan gigi berteknologi tinggi untuk kenyamanan pasien selama perawatan.",
  },
  {
    name: "Fisioterapi Unit",
    description: "Peralatan rehabilitasi lengkap termasuk TENS, ultrasound terapi, dan traksi.",
  },
];
