# 📄 Product Requirements Document (PRD) - Sangsakala.com (Fase MVP / Verifikasi Xendit)

## 1. Ringkasan Proyek

Sangsakala.com adalah platform manajemen event dan scoring panahan horsebow, yang dioperasikan di bawah Yayasan WALUYA RAHMAT INSANI NUSANTARA. Selain manajemen kompetisi, platform ini berfungsi sebagai wajah digital yayasan untuk mensosialisasikan program kesehatan, gizi, dan olahraga sunnah, serta memfasilitasi penerimaan donasi publik dan biaya pendaftaran lomba secara transparan. (Catatan Arsitektur: Sistem Live Scoring dan Admin Dashboard di-host pada subdomain terpisah per event).

Pada fase MVP ini, sistem dibangun murni berbasis Frontend (Next.js) yang terintegrasi dengan Google Sheets untuk pendataan peserta, dengan alur pembayaran manual. Tujuan utama rilis ini adalah menayangkan website (live) dengan alur registrasi yang jelas guna memenuhi syarat kepatuhan dan verifikasi akun bisnis Xendit.

## 2. Tujuan (Objectives)

- Meningkatkan visibilitas event Sangsakala melalui landing page yang SEO-friendly.

- Mempermudah proses pendaftaran peserta individu maupun klub/kolektif dengan alur form yang terstruktur (Multi-Step Wizard).

- Mengotomatisasi proses pembayaran menggunakan Xendit dan distribusi tiket via bot WhatsApp.

- Memenuhi kepatuhan legalitas Xendit untuk aktivasi payment gateway.

Pada fase MVP ini :

- Memastikan website live secepat mungkin dengan desain profesional dan struktur yang SEO-friendly.

- Memenuhi seluruh kriteria verifikasi Xendit (Profil Yayasan, Jadwal Event/Donasi, Alur Checkout, Halaman Legalitas).

- Mengimplementasikan Multi-Step Wizard untuk pendaftaran event perorangan/kolektif.

- Menggunakan Google Sheets sebagai database penampung pendaftaran.

- Menggunakan instruksi pembayaran manual via transfer bank dengan konfirmasi WhatsApp.

## 3. Fungsionalitas Utama (Core Features)

| Modul                                       | Deskripsi Fitur                                                                                                                                                                                                                                                   |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Landing Page & Profil                       | Halaman utama yang berisi informasi "Tentang Sangsakala", visi/misi, dan daftar event unggulan. Dioptimalkan dengan Metadata dan Open Graph untuk SEO.                                                                                                            |
| Event Listing & Detail                      | Halaman daftar event (aktif, akan datang, selesai). Setiap event memiliki halaman detail spesifik yang memuat deskripsi, kategori lomba, syarat, dan tombol pendaftaran.                                                                                          |
| Sistem Pendaftaran (Multi-Step)             | Pendaftaran diimplementasikan dengan arsitektur Multi-Step Wizard agar pengguna (terutama koordinator klub) tidak kewalahan saat mendaftarkan banyak orang. Proses dipecah menjadi tahapan: Pilih Tipe, Data Koordinator, Detail Peserta Dinamis, dan Review.     |
| Checkout & Pembayaran                       | Halaman ringkasan tagihan berdasarkan jumlah peserta dan kategori. Integrasi API Xendit untuk Virtual Account, E-Wallet, atau QRIS.                                                                                                                               |
| Integrasi Database Sementara (fase MVP ini) | Saat user klik "Submit Pendaftaran", aplikasi akan melakukan POST request ke Google Sheets API (via Google Apps Script / Appsheet) untuk menyimpan data peserta secara rapi dalam format baris.                                                                   |
| Pembayaran Manual & WhatsApp (fase MVP ini) | Halaman Checkout (Langkah 4) akan menampilkan nominal tagihan total dan nomor rekening bank Yayasan. Terdapat tombol "Konfirmasi via WhatsApp" yang mengarahkan user (menggunakan URL wa.me) dengan template pesan rincian tagihan untuk mengirim bukti transfer. |
| Notifikasi & Tiket                          | Setelah Xendit mengirimkan callback (pembayaran sukses), webhook akan memicu bot WhatsApp untuk mengirimkan pesan berisi Kode Peserta dan Link QR untuk informasi lanjutan saat pembayaran berstatus "PAID".                                                      |
| Legalitas & Profil Yayasan                  | Halaman khusus ("Tentang Kami") yang menjelaskan visi, misi, program gizi, dan olahraga tradisional dari Yayasan WALUYA RAHMAT INSANI NUSANTARA. Ini adalah syarat wajib agar deskripsi bisnis match dengan website untuk Xendit.                                 |
| Katalog Donasi (Produk)                     | Halaman donasi publik dengan opsi nominal tetap (misal: Rp 50.000, Rp 100.000) atau nominal terbuka, dilengkapi dengan form identitas donatur. Ini berfungsi sebagai "katalog produk" tambahan di luar event.                                                     |
| Kepatuhan Legalitas Yayasan                 | Halaman khusus profil Yayasan WALUYA RAHMAT INSANI NUSANTARA, serta halaman Terms & Conditions, Privacy Policy, dan Refund Policy.                                                                                                                                |
| Katalog Donasi (Fase MVP)                   | Halaman donasi dengan opsi nominal tetap. Alur berujung pada halaman instruksi transfer manual dan konfirmasi WhatsApp.                                                                                                                                           |
| Alur Checkout Terpadu                       | Keranjang atau halaman ringkasan (untuk pendaftaran event maupun donasi) yang merinci nama peserta/donatur, kategori, dan total biaya sebelum diarahkan ke payment link atau invoice Xendit.                                                                      |

## 4. Tech Stack Rekomendasi

- Frontend & Framework: Next.js (App Router) + TypeScript

- Styling: Tailwind CSS + Shadcn UI (untuk komponen form dinamis yang cepat)
- State Management Form: React Hook Form + Zod (Untuk validasi di setiap langkah Multi-Step Wizard)

- Payment Gateway: Xendit Node.js SDK

- Database/ORM: (Akan ditentukan - direkomendasikan PostgreSQL + Prisma atau Supabase)

- Database (BaaS) untuk fase MVP ini: Google Sheets API

- Payment & Backend: (Ditiadakan pada fase ini. Akan migrasi ke Supabase (PostgreSQL) + Xendit SDK setelah akun Xendit terverifikasi).

## 5. Strategi UI/UX untuk Verifikasi Xendit

Untuk memenuhi poin Xendit: "Website with catalogs or products that can be purchased via a checkout flow is highly preferable", kita akan memperlakukan Event dan Donasi sebagai "Katalog Produk".

- Jadwal Event: Setiap lomba akan ditampilkan seperti produk di e-commerce. Ada gambar poster, harga pendaftaran, sisa kuota (opsional), dan tombol "Daftar Sekarang" (berfungsi seperti Add to Cart).
- Checkout Flow yang Jelas:
  - Pengguna klik "Daftar Event".

  - Pengguna masuk ke sistem form Multi-Step Wizard untuk pendaftaran yang terstruktur:
    - Langkah 1: Pemilihan Tipe. Pengguna memilih: Daftar Individu, Daftar Kolektif, atau Donasi.

    - Langkah 2: Data Utama. Mengisi identitas penanggung jawab (pembayar/koordinator), informasi kontak, dan asal klub.

    - Langkah 3: Detail Peserta & Official (Dinamis). Khusus pendaftaran, di sinilah koordinator bisa mengklik "Tambah Peserta" berulang kali untuk memasukkan nama dan kategori lomba masing-masing atlet, serta mendaftarkan tenaga Official pendamping. Fokus pengguna terkunci di sini tanpa terganggu form lainnya. _Catatan Tambahan_: Detail event juga wajib memuat informasi THB (Technical Handbook), Link WAG Peserta, dan Apresiasi Juara.

    - Langkah 4: Review & Checkout. Halaman konfirmasi rincian nama pendaftar dan kalkulasi total biaya pendaftaran.

  - Pengguna klik "Bayar Sekarang" -> Redirect ke UI Xendit Checkout.

- Footer Website: Wajib mencantumkan nama "Yayasan WALUYA RAHMAT INSANI NUSANTARA", kontak resmi (Email/WhatsApp), dan alamat fisik yayasan. Ini sangat diperhatikan oleh tim compliance payment gateway.

## 6 Struktur Halaman di Next.js (App Router)

Sebagai persiapan sebelum Anda masuk ke environment Antigravity, Anda bisa menyiapkan kerangka folder (routing) di dalam folder src/app/ seperti ini:

- app/page.tsx -> Landing page (Hero banner, sekilas tentang yayasan, list event terdekat).

- app/about/page.tsx -> Profil lengkap Yayasan (Fokus pada visi, misi, dan aspek non-komersial).

- app/events/page.tsx -> Katalog daftar event (Sangat disukai Xendit).

- app/events/[slug]/page.tsx -> Detail event dan formulir pendaftaran dinamis.

- app/checkout/[id]/page.tsx -> Halaman review tagihan sebelum hit API Xendit.

- app/donasi/page.tsx -> Halaman khusus untuk donasi publik (katalog produk alternatif).

- app/checkout/success/page.tsx -> Halaman instruksi transfer bank manual dan tombol konfirmasi WhatsApp (menjadi titik akhir proses form).

- app/terms-and-conditions/page.tsx -> Halaman Syarat & Ketentuan.

- app/privacy-policy/page.tsx -> Halaman Kebijakan Privasi.

- app/refund-policy/page.tsx -> Halaman Kebijakan Pengembalian Dana.
