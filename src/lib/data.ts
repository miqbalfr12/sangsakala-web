export interface EventCategory {
 id: string;
 name: string;
 price: number;
 gender?: "L" | "P" | "All"; // Laki-laki, Perempuan, Semua (Official)
 maxAge?: number; // Maksimal umur saat event, undefined jika tidak ada batasan
 isOfficial?: boolean;
 isDemo?: boolean; // Hanya tampil jika NEXT_PUBLIC_SHOW_DEMO=true
 targetFaceType?: "RING_6" | "RING_5" | "MEGA_MENDUNG" | "RING_PUTA" | "PUTA" | "BANDULAN" | "ZHAMBY";
 panahPerRambahan?: number;
}

export interface EventData {
 id: string;
 title: string;
 slug: string;
 date: string;
 registrationEndDate?: string;
 registrationEndTime?: string;
 location: string;
 description: string;
 status: "upcoming" | "ongoing" | "completed";
 scoreUrl?: string; // Untuk event yang sudah selesai
 imageUrl: string;
 thbUrl?: string; // Link download Technical Handbook
 wagUrl?: string; // Link gabung grup WhatsApp peserta
 externalRegistrationUrl?: string; // Link form pendaftaran eksternal resmi (misal KORMI / Netlify)
 externalRegistrationEksebisiUrl?: string; // Link form pendaftaran eksternal khusus eksebisi
 bankInfoEksebisi?: {
  bank: string;
  accountName: string;
  accountNumber: string;
 };
 apresiasiJuara?: string; // Informasi hadiah
 allowMultipleCategories?: boolean; // Mengizinkan 1 orang daftar banyak kategori
 requireKta?: boolean; // Khusus event yang membutuhkan No. KTA
 ktaLabel?: string;
 isRegistrationLocked?: boolean; // Mengunci tombol dan form pendaftaran sementara
 registrationLockMessage?: string; // Pesan saat pendaftaran dikunci
 spreadsheetId?: string; // ID Google Sheets untuk menyimpan data event ini
 categories: EventCategory[];
 ktaRequirement?: "REQUIRED" | "HYBRID" | "NOT_REQUIRED";
 paymentMethod?: "PAYMENT_GATEWAY" | "HYBRID" | "MANUAL";
 bankInfo?: {
  bank: string;
  accountName: string;
  accountNumber: string;
 };
 contacts?: {
  name: string;
  phone: string;
 }[];
 skPemenangUrl?: string; // Link akses Surat Keputusan (SK) Pemenang resmi
 documentationPhotos?: EventDocumentationPhoto[]; // Foto dokumentasi resmi kejuaraan
 documentationDriveUrl?: string; // Link folder Google Drive dokumentasi lengkap
 lock?: {
  isLocked: boolean;
  message?: string;
  bypassKey?: string;
 };
}

export interface EventDocumentationPhoto {
 url: string;
 title?: string;
 category?: string;
}

export type EventPhaseType = "buka" | "persiapan" | "bertanding" | "completed";

export interface EventPhaseInfo {
 phase: EventPhaseType;
 label: string;
 badgeClass: string;
 pulseClass: string;
}

export function getEventPhase(event: {
 date: string;
 registrationEndDate?: string;
 registrationEndTime?: string;
 status?: string;
}): EventPhaseInfo {
 if (event.status === "completed") {
  return {
   phase: "completed",
   label: "Completed",
   badgeClass: "bg-muted/90 backdrop-blur-xs text-foreground border border-border",
   pulseClass: "",
  };
 }

 const now = Date.now();
 const regEnd = event.registrationEndDate
  ? new Date(`${event.registrationEndDate}T${event.registrationEndTime || "23:59"}:00+07:00`).getTime()
  : 0;

 // Event start (00:00:00 WIB pada hari H) & Event end (23:59:59 WIB pada hari H)
 const eventStart = new Date(`${event.date}T00:00:00+07:00`).getTime();
 const eventEnd = new Date(`${event.date}T23:59:59+07:00`).getTime();

 // 4. Selepas hari H: Completed
 if (now > eventEnd) {
  return {
   phase: "completed",
   label: "Completed",
   badgeClass: "bg-muted/90 backdrop-blur-xs text-foreground border border-border shadow-xs",
   pulseClass: "",
  };
 }

 // 3. Hari H: Bertanding
 if (now >= eventStart && now <= eventEnd) {
  return {
   phase: "bertanding",
   label: "Bertanding",
   badgeClass: "bg-red-600/95 backdrop-blur-xs text-white border border-red-400/40 shadow-md shadow-red-500/25",
   pulseClass: "bg-white animate-pulse",
  };
 }

 // 2. Setelah batas pendaftaran tutup menuju hari H: Persiapan Pertandingan
 if (regEnd && now >= regEnd) {
  return {
   phase: "persiapan",
   label: "Persiapan Pertandingan",
   badgeClass: "bg-amber-600/90 backdrop-blur-xs text-white border border-amber-400/30 shadow-md shadow-amber-500/25",
   pulseClass: "bg-white animate-pulse",
  };
 }

 // 1. Sebelum pendaftaran tutup: Pendaftaran Buka
 return {
  phase: "buka",
  label: "Pendaftaran Buka",
  badgeClass: "bg-emerald-600/90 backdrop-blur-xs text-white border border-emerald-400/30 shadow-md shadow-emerald-500/25",
  pulseClass: "bg-white animate-pulse",
 };
}

export const events: EventData[] = [
 {
  id: "1",
  title: "Indonesia Horsebow Competition 2026",
  slug: "indonesia-horsebow-competition-2026",
  date: "2026-09-19",
  registrationEndDate: "2026-09-17",
  registrationEndTime: "23:59",
  location: "Stadion Sepakbola Jayaraga, Kabupaten Garut",
  description: `Kejuaraan panahan tradisional bergengsi ini merupakan inisiatif dari Yayasan WALUYA RAHMAT INSANI NUSANTARA yang dalam pelaksanaannya dipercayakan penuh kepada FESPATI Pengcab Garut. Ajang ini bertujuan menjadi wadah silaturahmi yang erat sekaligus arena pembinaan atlet panahan horsebow berprestasi dari usia dini hingga dewasa di seluruh Nusantara. Guna memastikan kompetisi berjalan secara profesional, transparan, dan terstruktur, seluruh manajemen event mulai dari pendaftaran dinamis peserta hingga sistem pencatatan skor ( live scoring ) dikelola secara eksklusif menggunakan Sangsakala.com (Horsebow Competition Management System).`,
  status: "completed",
  scoreUrl: "https://indonesia-horsebow-competition-2026.sangsakala.com/",
  imageUrl: "/images/indonesian-horsebow.webp",
  thbUrl: "/documents/THB-INDONESIA-HORSEBOW-COMPETITION-2026.pdf",
  wagUrl: "https://chat.whatsapp.com/B6syLNyYb7W5ojCQSq09Jt",
  skPemenangUrl: "/documents/SK-PEMENANG-INDONESIA-HORSEBOW-COMPETITION-2026.pdf",
  documentationDriveUrl:
   "https://drive.google.com/drive/folders/1rxgm28Ev1HHxs3VA_lC66xsjjQtkmGq6?usp=sharing",
  documentationPhotos: [
   {
    url: "/images/events/ihc-2026/ihc-doc-01.jpeg",
    title: "Podium Juara Kategori Pelajar Putri",
    category: "Upacara Penganugerahan",
   },
   {
    url: "/images/events/ihc-2026/ihc-doc-02.jpeg",
    title: "Pemberian Penghargaan Juara Pelajar Putri bersama Official",
    category: "Upacara Penganugerahan",
   },
   {
    url: "/images/events/ihc-2026/ihc-doc-03.jpeg",
    title: "Podium Juara Kategori Pelajar Putra",
    category: "Upacara Penganugerahan",
   },
   {
    url: "/images/events/ihc-2026/ihc-doc-04.jpeg",
    title: "Penganugerahan Hadiah & Simbolis Juara Pelajar Putra",
    category: "Upacara Penganugerahan",
   },
   {
    url: "/images/events/ihc-2026/ihc-doc-05.jpeg",
    title: "Podium Kehormatan Juara Kategori Dewasa",
    category: "Upacara Penganugerahan",
   },
   {
    url: "/images/events/ihc-2026/ihc-doc-06.jpeg",
    title: "Penyerahan Uang Pembinaan & Medali Kategori Dewasa",
    category: "Upacara Penganugerahan",
   },
   {
    url: "/images/events/ihc-2026/ihc-doc-07.jpeg",
    title: "Penganugerahan Medali Top Score Bantalan",
    category: "Penghargaan Khusus",
   },
   {
    url: "/images/events/ihc-2026/ihc-doc-08.jpeg",
    title: "Atlet Muda Berprestasi IHC 2026",
    category: "Dokumentasi Atlet",
   },
   {
    url: "/images/events/ihc-2026/ihc-doc-09.jpeg",
    title: "Sesi Foto Bersama Atlet, Pelatih & Kontingen Juara",
    category: "Dokumentasi Kontingen",
   },
   {
    url: "/images/events/ihc-2026/ihc-doc-10.jpeg",
    title: "Kebanggaan Atlet Peraih Medali Kejuaraan",
    category: "Upacara Penganugerahan",
   },
   {
    url: "/images/events/ihc-2026/ihc-doc-11.jpeg",
    title: "Momen Apresiasi Prestasi & Semangat Sportivitas",
    category: "Dokumentasi Kontingen",
   },
   {
    url: "/images/events/ihc-2026/ihc-doc-12.jpeg",
    title: "Foto Bersama Kontingen & Panitia Pelaksana",
    category: "Dokumentasi Kontingen",
   },
  ],
  apresiasiJuara:
   "Medali Eksklusif, Sertifikat Nasional, dan Uang Pembinaan Total Jutaan Rupiah!",
  allowMultipleCategories: true,
  ktaRequirement: "NOT_REQUIRED",
  paymentMethod: "MANUAL",
  spreadsheetId: "1IXJWpsUVXHJ0BOEfzyFypFzgXbssNgPBEpDVG23Gi_8",
  categories: [
   {
    id: "u9-pa",
    name: "Pelajar U9 Putra",
    price: 185000,
    gender: "L",
    maxAge: 9,
    targetFaceType: "RING_6",
    panahPerRambahan: 6,
   },
   {
    id: "u9-pi",
    name: "Pelajar U9 Putri",
    price: 185000,
    gender: "P",
    maxAge: 9,
    targetFaceType: "RING_6",
    panahPerRambahan: 6,
   },
   {
    id: "u12-pa",
    name: "Pelajar U12 Putra",
    price: 185000,
    gender: "L",
    maxAge: 12,
    targetFaceType: "RING_6",
    panahPerRambahan: 6,
   },
   {
    id: "u12-pi",
    name: "Pelajar U12 Putri",
    price: 185000,
    gender: "P",
    maxAge: 12,
    targetFaceType: "RING_6",
    panahPerRambahan: 6,
   },
   {
    id: "u15-pa",
    name: "Pelajar U15 Putra",
    price: 185000,
    gender: "L",
    maxAge: 15,
    targetFaceType: "RING_6",
    panahPerRambahan: 6,
   },
   {
    id: "u15-pi",
    name: "Pelajar U15 Putri",
    price: 185000,
    gender: "P",
    maxAge: 15,
    targetFaceType: "RING_6",
    panahPerRambahan: 6,
   },
   {id: "dewasa-pa", name: "Dewasa Putra", price: 185000, gender: "L", targetFaceType: "RING_6", panahPerRambahan: 6},
   {id: "dewasa-pi", name: "Dewasa Putri", price: 185000, gender: "P", targetFaceType: "RING_6", panahPerRambahan: 6},
   {
    id: "official",
    name: "Official / Pendamping",
    price: 65000,
    gender: "All",
    isOfficial: true,
   },
   {
    id: "demo-template",
    name: "Simulasi Scoring (Demo Lokal)",
    price: 10000,
    gender: "All",
    isDemo: true,
   },
  ],
  bankInfo: {
   bank: "BCA",
   accountName: "Ratih",
   accountNumber: "4460447688",
  },
  contacts: [
   //    {name: "Ery", phone: "0821-7381-4916"},
   //    {name: "Ratih", phone: "0881-0223-99080"},
   //    {name: "Apih", phone: "082-1159-75090"},
   {name: "Grup Panitia WAG", phone: "120363413734879078@g.us"},
  ],
 },
 {
  id: "2",
  title: "Scoring Day dan SELEKCAB FESPATI Garut 2026",
  slug: "scoring-day-selekcab-garut-2026",
  date: "2026-10-17",
  registrationEndDate: "2026-10-14",
  registrationEndTime: "23:59",
  location: "Lapang Panahan FESPATI SOR Raa Adiwidjaya, Kabupaten Garut",
  description:
   "Ajang Scoring Day dan Seleksi Cabang (SELEKCAB) FESPATI Pengcab Garut 2026 sebagai sarana evaluasi, standarisasi skor, dan penjaringan atlet panahan horsebow berprestasi di Kabupaten Garut menuju kejuaraan tingkat regional dan nasional.",
  status: "upcoming",
  scoreUrl: "https://scoring-day-selekcab-garut-2026.sangsakala.com/",
  imageUrl: "/images/poster-selekcab-garut-2026.png",
  thbUrl: "/documents/THB-Scoring-Day-dan-Selekcab-FESPATI-Garut-2026.pdf",
  wagUrl: "https://chat.whatsapp.com/JWxjbkPM4ffLbKysVsRUm7",
  allowMultipleCategories: false,
  requireKta: true,
  ktaRequirement: "HYBRID",
  paymentMethod: "PAYMENT_GATEWAY",
  ktaLabel: "No. KTA FESPATI Garut",
  isRegistrationLocked: false,
  categories: [
   {id: "u9-pa", name: "Pelajar U-9 Putra", price: 30000, gender: "L", maxAge: 9, targetFaceType: "RING_6", panahPerRambahan: 6},
   {id: "u9-pi", name: "Pelajar U-9 Putri", price: 30000, gender: "P", maxAge: 9, targetFaceType: "RING_6", panahPerRambahan: 6},
   {id: "u12-pa", name: "Pelajar U-12 Putra", price: 30000, gender: "L", maxAge: 12, targetFaceType: "RING_6", panahPerRambahan: 6},
   {id: "u12-pi", name: "Pelajar U-12 Putri", price: 30000, gender: "P", maxAge: 12, targetFaceType: "RING_6", panahPerRambahan: 6},
   {id: "u15-pa", name: "Pelajar U-15 Putra", price: 30000, gender: "L", maxAge: 15, targetFaceType: "RING_6", panahPerRambahan: 6},
   {id: "u15-pi", name: "Pelajar U-15 Putri", price: 30000, gender: "P", maxAge: 15, targetFaceType: "RING_6", panahPerRambahan: 6},
   {id: "u18-pa", name: "Pelajar U-18 Putra", price: 30000, gender: "L", maxAge: 18, targetFaceType: "RING_6", panahPerRambahan: 6},
   {id: "u18-pi", name: "Pelajar U-18 Putri", price: 30000, gender: "P", maxAge: 18, targetFaceType: "RING_6", panahPerRambahan: 6},
   {id: "dewasa-pa", name: "Dewasa Putra", price: 30000, gender: "L", targetFaceType: "RING_6", panahPerRambahan: 6},
   {id: "dewasa-pi", name: "Dewasa Putri", price: 30000, gender: "P", targetFaceType: "RING_6", panahPerRambahan: 6},
   {id: "jemparing-pa", name: "Dewasa Jemparing Putra", price: 30000, gender: "L", targetFaceType: "MEGA_MENDUNG", panahPerRambahan: 4},
   {id: "jemparing-pi", name: "Dewasa Jemparing Putri", price: 30000, gender: "P", targetFaceType: "MEGA_MENDUNG", panahPerRambahan: 4},
  ],
  bankInfo: {
   bank: "MANDIRI",
   accountName: "ALIF FIRMANSYAH",
   accountNumber: "1770026066255",
  },
  contacts: [
   {name: "Admin Konfirmasi Pembayaran", phone: "0895-2428-4811"},
   {name: "Grup Panitia WAG Selekcab", phone: "120363429580179622@g.us"},
  ],
 },
 {
  id: "3",
  title: "Garut Horsebow Scoring",
  slug: "garut-horsebow-scoring",
  date: "2026-08-15",
  location: "Garut",
  description:
   "Kegiatan scoring daerah untuk para pemanah tradisional di sekitar Kabupaten Garut. Event ini telah selesai diselenggarakan dengan sukses.",
  status: "completed",
  scoreUrl: "https://Garut-Horsebow-Scoring.sangsakala.com",
  imageUrl: "/images/garut-horsebow.jpeg",
  categories: [],
 },
];

export const donations = [
 {id: "d-50k", amount: 50000, label: "Paket Kebaikan - Rp 50.000"},
 {id: "d-100k", amount: 100000, label: "Paket Peduli - Rp 100.000"},
 {id: "d-250k", amount: 250000, label: "Paket Sejahtera - Rp 250.000"},
 {id: "d-500k", amount: 500000, label: "Paket Dermawan - Rp 500.000"},
];
