# Rencana Implementasi MVP Sangsakala.com

Dokumen ini adalah daftar pekerjaan (task list) terstruktur untuk menyelesaikan fase MVP website Sangsakala.com sesuai dengan _Product Requirements Document_ (PRD). Silakan tinjau dan setujui agar kita bisa mulai mengeksekusinya selangkah demi selangkah.

## User Review Required

> [!IMPORTANT]
> Mohon konfirmasi apakah urutan prioritas pengerjaan di bawah ini sudah sesuai dengan ekspektasi Anda, atau ada modul yang ingin didahulukan (misalnya, berfokus ke UI/UX halaman utama dulu sebelum masuk ke logika _Multi-step form_).

## Open Questions

> [!TIP]
>
> 1. Apakah Anda sudah memiliki endpoint API untuk integrasi Google Sheets (seperti Google Apps Script URL), atau apakah Anda ingin saya menyiapkan _template script_-nya?
> 2. Untuk UI komponen, apakah Anda setuju menggunakan pustaka **Shadcn UI** untuk mempercepat pembuatan _form_ dan _layout_?

## Rencana Pekerjaan (Task List)

Pekerjaan dibagi menjadi beberapa tahap (fase) agar lebih terstruktur dan mudah diverifikasi.

### Tahap 1: Setup & Konfigurasi Dasar

- [ ] Konfigurasi Tailwind CSS (warna _brand_, _font_ khusus jika ada).
- [ ] Instalasi dependensi tambahan: `react-hook-form`, `zod`, `lucide-react` (ikon), dan inisialisasi **Shadcn UI**.
- [ ] Pembuatan struktur komponen global (Header/Navbar, Footer dengan info Yayasan, Container).
- [ ] Setup _Metadata_ dan konfigurasi SEO dasar di `layout.tsx`.

### Tahap 2: Halaman Statis & Legalitas (Syarat Xendit)

- [ ] Implementasi UI `app/about/page.tsx` (Profil Yayasan WALUYA RAHMAT INSANI NUSANTARA).
- [ ] Implementasi UI `app/terms-and-conditions/page.tsx`.
- [ ] Implementasi UI `app/privacy-policy/page.tsx`.
- [ ] Implementasi UI `app/refund-policy/page.tsx`.

### Tahap 3: Halaman Utama & Katalog (Syarat Xendit)

- [ ] Implementasi UI `app/page.tsx` (Hero Section, Visi Misi singkat, Daftar Event Terdekat).
- [ ] Pembuatan UI komponen _Card_ Event.
- [ ] Implementasi UI `app/events/page.tsx` (Jadwal Event secara keseluruhan).
- [ ] Implementasi UI `app/events/[slug]/page.tsx` (Detail event statis dengan informasi harga dan tombol Daftar).
- [ ] Implementasi UI `app/donasi/page.tsx` (Katalog opsi donasi publik).

### Tahap 4: Sistem Pendaftaran (Multi-Step Form)

- [ ] Pembuatan komponen UI form pendaftaran dasar.
- [ ] Implementasi _State Management_ Form menggunakan `react-hook-form` & `zod`.
- [ ] **Langkah 1**: Pemilihan tipe daftar (Individu / Kolektif).
- [ ] **Langkah 2**: Form data Koordinator/Penanggung Jawab.
- [ ] **Langkah 3**: Form dinamis (tambah/kurang form) untuk Data Peserta & Kategori Lomba.
- [ ] **Langkah 4**: Halaman _Review_ ringkasan pendaftaran.

### Tahap 5: Checkout & Integrasi Sementara

- [ ] Implementasi UI `app/checkout/[id]/page.tsx` (Rincian tagihan akhir sebelum dibayar).
- [ ] Logika pengiriman data POST _request_ ke Google Sheets API (sementara menggunakan log konsol jika endpoint belum siap).
- [ ] Implementasi UI `app/checkout/success/page.tsx` (Halaman konfirmasi sukses).
- [ ] Pembuatan tombol/link _Redirect_ ke WhatsApp (_wa.me_) dengan pesan _template_ rincian pembayaran otomatis.

## Verification Plan

Setelah setiap tahap selesai, kita akan melakukan verifikasi lokal:

1. Memastikan desain _responsive_ di layar desktop dan _mobile_.
2. Mencoba alur klik dari _Home_ -> _Detail Event_ -> _Form_ -> _Checkout_ -> _WhatsApp_.
3. Memastikan semua halaman legalitas bisa diakses dari tautan di _Footer_.
