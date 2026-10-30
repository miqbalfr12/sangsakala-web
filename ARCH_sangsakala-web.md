# 🏹 ARCH: `sangsakala-web` — Dokumen Arsitektur Internal

> **Status**: Aktif (Living Document)  
> **Versi SemVer**: `v2.33.1`  
> **Tanggal Dibuat**: 25 September 2026  
> **Terakhir Diperbarui**: 30 Oktober 2026 (Gen-2 SSOT: Banner Status Alpha & Pre-Event Simulator `/kalkulator`)  
> **Penulis Analisis**: Senior Frontend Developer (AI Agent)  
> **Scope**: HANYA `sangsakala-web`. Sub-project lain diabaikan penuh.  
> **Referensi Kode**: Seluruh analisis merujuk kode aktual yang dibaca dari filesystem.  
> **Branch Git**: **`main`** (SATU-SATUNYA sub-project yang menggunakan `main`, bukan `master`)

---

## 📌 1. Gambaran Umum Service

`sangsakala-web` adalah **website publik utama** ekosistem Sangsakala — pintu masuk pertama bagi pendaftar, atlet, dan penonton sebelum hari H. Berlokasi di `https://www.sangsakala.com`.

Berbeda dari `score-viewer` (operasional lapangan + live score), `sangsakala-web` fokus pada:

1. **Landing Page** — showcase turnamen dengan visual "Tactical/VALORANT-inspired" dark theme
2. **Katalog Agenda Kejuaraan** — daftar event aktif dan arsip yang sudah selesai
3. **Formulir Pendaftaran Atlet** — multi-step form untuk Individu dan Kolektif (Klub)
4. **Checkout & Konfirmasi Pembayaran** — instruksi transfer bank + WA link generation

### Stack Teknologi

| Komponen | Teknologi | Versi |
|:---|:---|:---|
| **Framework** | Next.js (App Router) | 16.3.1 |
| **Runtime** | React | 19.2.8 |
| **Language** | TypeScript | ^5 |
| **Port** | `3003` (`next start -p 3003`) | |
| **Styling** | Tailwind CSS v4 + tw-animate-css | ^4 |
| **Form** | React Hook Form + Zod | ^7.85.0 + ^4.4.3 |
| **UI Components** | shadcn/ui (`@base-ui/react`) | ^1.7.0 |
| **Theme** | next-themes (dark/light/system) | ^0.4.6 |
| **Toast** | Sonner | ^2.0.8 |
| **Icons** | Lucide React | ^1.33.0 |
| **Package Manager** | Bun (lockfile: `bun.lock`) | |

### Perbedaan Krusial vs `score-viewer`

| Aspek | `sangsakala-web` | `score-viewer` |
|:---|:---|:---|
| **Pengguna** | Publik, pendaftar, klub | Panitia lapangan, penonton |
| **Auth** | Tidak ada (publik penuh) | PIN per halaman operasional |
| **Socket.io** | Tidak ada | Ada (live score + mutex) |
| **State Management** | React Hook Form + localStorage | `useState` murni |
| **Data Source** | `lib/data.ts` (hardcoded JSON) | `sangsakala-api` REST |
| **Server Actions** | Ada (`submitOrder.ts`) | Tidak ada |
| **Tema** | Dark/Light/System toggle | Dark fixed |

---

## 🗂️ 2. Struktur Folder & Tanggung Jawab

```
sangsakala-web/
├── .env.local                         # URL_WABOT, URL_script_google, GOOGLE_API_KEY
├── bun.lock                           # Bun package lock
├── components.json                    # shadcn/ui config
├── ProductRequirementsDocument.md     # PRD lengkap
├── ProductRequirementsDocumentMVP.md  # PRD MVP
│
├── src/
│   ├── app/                           # Next.js App Router
│   │   ├── layout.tsx                 # Root Layout: ThemeProvider + TacticalHeader + TacticalFooter + MaintenanceOverlay
│   │   ├── page.tsx                   # / → Landing Page (SERVER COMPONENT, force-dynamic)
│   │   ├── globals.css                # Tailwind CSS global + custom tactical clip-path CSS vars
│   │   ├── opengraph-image.tsx        # OG Image dinamis
│   │   │
│   │   ├── about/                     # /about → Halaman tentang platform
│   │   ├── events/
│   │   │   ├── page.tsx               # /events → Katalog agenda kejuaraan
│   │   │   ├── opengraph-image.tsx    # OG Image /events
│   │   │   └── [slug]/
│   │   │       └── page.tsx           # /events/[slug] → Detail event + Countdown + Registration Card
│   │   ├── checkout/
│   │   │   ├── registration/
│   │   │   │   └── page.tsx           # /checkout/registration?event= → Host MultiStepForm (SERVER COMPONENT)
│   │   │   ├── review/
│   │   │   │   └── page.tsx           # /checkout/review → Ringkasan + Instruksi Bayar (CLIENT)
│   │   │   ├── success/
│   │   │   │   └── page.tsx           # /checkout/success → Halaman sukses + WA Link Generator (CLIENT)
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx           # /checkout/[id] → Detail order by ID
│   │   │   └── donation/
│   │   │       └── page.tsx           # /checkout/donation → Alur donasi
│   │   ├── actions/
│   │   │   └── submitOrder.ts         # "use server" — Server Action: WA bot + sangsakala-api + GAS
│   │   ├── donasi/                    # /donasi → Halaman donasi
│   │   ├── sambutan/                  # /sambutan → Pesan sambutan
│   │   ├── privacy-policy/            # /privacy-policy → Kebijakan Privasi (UU PDP)
│   │   ├── terms-and-conditions/      # /terms-and-conditions → S&K
│   │   └── refund-policy/             # /refund-policy → Kebijakan Pengembalian Dana
│   │
│   ├── components/
│   │   ├── registration/
│   │   │   ├── MultiStepForm.tsx      # 🔥 Komponen terbesar (1442 baris, 67KB) — Core form pendaftaran
│   │   │   └── KtaVerificationField.tsx # 🔐 KTA lookup real-time offline (198 baris)
│   │   ├── tactical/                  # 🎨 Design System "VALORANT-inspired"
│   │   │   ├── TacticalHeader.tsx     # Navbar dengan Logo + Nav links + Theme toggle
│   │   │   ├── TacticalFooter.tsx     # Footer dengan links legal + sosial media
│   │   │   ├── TacticalHero.tsx       # Hero section landing page
│   │   │   ├── TacticalEventSection.tsx # Grid event aktif + arsip
│   │   │   ├── TacticalFeaturesSection.tsx # Section fitur teknologi (video, animasi)
│   │   │   ├── TacticalFounderSection.tsx  # Sambutan founder
│   │   │   ├── TacticalEventGallery.tsx    # 📸 Galeri dokumentasi resmi foto bergulir & HUD Lightbox
│   │   │   ├── TacticalOutline.tsx    # SVG clip-path chamfer outline decorator
│   │   │   └── ScrambleText.tsx       # Text scramble animation (hacker effect)
│   │   ├── EventCountdown.tsx         # ⏱️ Countdown timer real-time ke hari H event
│   │   ├── EventRegistrationCard.tsx  # 📋 Card info & tombol daftar / SK Pemenang per event (sidebar kanan)
│   │   ├── EventTimeline.tsx          # 📅 Timeline jadwal acara (currently disabled)
│   │   ├── EventPhaseBadge.tsx        # 🏷️ Badge status: Buka / Persiapan / Bertanding / Completed
│   │   ├── SponsorMarquee.tsx         # 🎞️ Marquee sponsor (IHC only)
│   │   ├── MaintenanceOverlay.tsx     # 🔧 Maintenance overlay (mirror dari score-viewer)
│   │   ├── theme-provider.tsx         # next-themes wrapper
│   │   └── ui/                        # shadcn/ui primitives (Input, Select, Label, Button, etc.)
│   │
│   ├── hooks/
│   │   └── useInView.ts               # IntersectionObserver hook untuk lazy animasi section
│   │
│   └── lib/
│       ├── data.ts                    # 📊 SINGLE SOURCE OF TRUTH: EventData[], EventCategory[], donations[], getEventPhase()
│       ├── kta.ts                     # 🔐 KTA verification engine (checkKta() — pure function, no network)
│       ├── utils.ts                   # clsx + tailwind-merge cn() helper
│       ├── og-generator.tsx           # OG Image JSX template
│       └── data/
│           └── fespati-garut-members.json  # 📦 Database anggota FESPATI Garut (~42KB, bundled)
```

### Halaman per Kategori

| Kategori | URL | Tipe Komponen | Keterangan |
|:---|:---|:---|:---|
| **Landing Page** | `/` | Server Component | force-dynamic, data dari `lib/data.ts` |
| **Agenda** | `/events` | Server Component | Daftar semua event |
| **Detail Event** | `/events/[slug]` | Server Component | Countdown + Registration Card |
| **Form Pendaftaran** | `/checkout/registration?event=` | Server Component (host) + Client (form) | MultiStepForm dimuat di dalamnya |
| **Review Pesanan** | `/checkout/review` | Client Component | Baca localStorage, tampilkan ringkasan |
| **Sukses** | `/checkout/success` | Client Component | WA link generator, instruksi bayar |
| **Donasi** | `/checkout/donation` | Client Component | Alur donasi |
| **Kalkulator Waktu** | `/kalkulator` | Client Component (`use client`) | Pre-Event Time & Logistics Simulator (FESPATI THB 2026 7 Kategori, Gantt Timeline, Rundown Kronologis, Target Face & Anggaran) |
| **Legal (UU PDP)** | `/privacy-policy`, `/terms-and-conditions`, `/refund-policy` | Server Component | Halaman statis legalitas |
| **Tentang** | `/about`, `/sambutan` | Server Component | Informasi platform |

---

## 📊 3. Data Layer — `lib/data.ts` sebagai Single Source of Truth

Berbeda dari `sangsakala-api` (PostgreSQL dinamis), seluruh data event di `sangsakala-web` adalah **hardcoded TypeScript** di `lib/data.ts`. Tidak ada API call saat build atau runtime untuk data katalog event.

### Struktur `EventData`

```typescript
interface EventData {
  id: string;
  title: string;
  slug: string;
  date: string;                    // Format: "2026-09-19" (YYYY-MM-DD)
  registrationEndDate?: string;    // Batas daftar
  registrationEndTime?: string;    // Jam tutup (default "23:59")
  location: string;
  description: string;
  status: "upcoming" | "ongoing" | "completed";
  scoreUrl?: string;               // Link ke score-viewer subdomain
  imageUrl: string;                // Path ke /public/images/
  thbUrl?: string;                 // PDF Technical Handbook (bisa Google Drive atau /documents/)
  wagUrl?: string;                 // Link grup WhatsApp peserta
  apresiasiJuara?: string;
  allowMultipleCategories?: boolean; // true=checkbox, false=radio button
  requireKta?: boolean;              // Aktifkan field KTA FESPATI
  ktaLabel?: string;                 // Label field KTA (default: "No. KTA FESPATI Garut")
  isRegistrationLocked?: boolean;    // Kunci tombol daftar sementara
  registrationLockMessage?: string;
  spreadsheetId?: string;            // ID Google Sheets (legacy, masih ada)
  categories: EventCategory[];       // Daftar kategori + harga
  bankInfo?: { bank, accountName, accountNumber };
  contacts?: { name, phone }[];      // Kontak admin + nomor WA grup panitia
  skPemenangUrl?: string;            // Link akses Surat Keputusan (SK) Pemenang resmi (PDF)
  documentationPhotos?: EventDocumentationPhoto[]; // Foto dokumentasi resmi (galeri & lightbox)
}
```

### `getEventPhase()` — Kalkulasi Status Real-Time

Fungsi ini dijalankan di Server Component setiap request, membandingkan `Date.now()` dengan tanggal event dan batas pendaftaran:

```typescript
function getEventPhase(event): EventPhaseInfo {
  // 4 fase berurutan:
  "buka"       // Sebelum batas pendaftaran → badge hijau
  "persiapan"  // Setelah batas pendaftaran, sebelum hari H → badge amber
  "bertanding" // Hari H (00:00 - 23:59 WIB) → badge merah + pulse
  "completed"  // Setelah hari H → badge abu-abu
}
```

### KTA Database Lokal (`fespati-garut-members.json`, ~42KB)

Database anggota FESPATI Garut di-bundle sebagai JSON statis, diimport langsung di `lib/kta.ts`:
```typescript
import membersData from "./data/fespati-garut-members.json";
```

Setiap entri: `{ no, nia, nama, status: "AKTIF"|"BERAKHIR", masaBerlaku, klub, pengcab, jabatan?, noTelp? }`

> [!IMPORTANT]
> Database KTA ini **tidak dinamis** — harus diupdate manual setiap ada perubahan anggota FESPATI Garut. Pembaruan dilakukan dengan mengganti file JSON dan melakukan `git push` + rebuild Next.js.

---

## 🔄 4. Alur Proses Utama (Function Tracing)

### 4.1 Full Registration Flow — Pendaftaran Atlet

```mermaid
sequenceDiagram
    autonumber
    actor User as Pendaftar (Browser)
    participant EventPage as /events/[slug]
    participant RegPage as /checkout/registration
    participant Form as MultiStepForm.tsx
    participant KtaLib as lib/kta.ts + JSON
    participant LS as localStorage
    participant Review as /checkout/review
    participant SA as Server Action: submitOrder.ts
    participant WaBot as sangsakala-wabot :3000
    participant API as sangsakala-api :4000
    participant GAS as Google Apps Script

    User->>EventPage: GET /events/scoring-day-selekcab-garut-2026
    EventPage->>EventPage: events.find(slug) dari lib/data.ts
    EventPage->>EventPage: getEventPhase() → phase: "buka"
    EventPage-->>User: Server-render: poster, deskripsi, EventRegistrationCard
    User->>EventPage: Klik "DAFTAR SEKARANG"
    EventPage-->>User: router.push("/checkout/registration?event=scoring-day-...")

    User->>RegPage: GET /checkout/registration?event=scoring-day-...
    RegPage->>RegPage: events.find(slug) → validasi event ada & tidak completed
    RegPage-->>User: Server-render: layout + <MultiStepForm eventData={event} />
    Note over Form: isRegistrationLocked? → tampilkan pesan kunci, sembunyikan form

    User->>Form: STEP 1 — Pilih Tipe: "Individu" atau "Kolektif"
    Note over Form: form.setValue("registrationType", "Individu")

    User->>Form: STEP 2 — Isi Data Koordinator/Diri
    Note over Form: Zod validation: koordinatorName, email, klub, provinsi, kabupatenKota, whatsapp
    Form->>KtaLib: checkKta(noKta, nama) — jika event.requireKta
    KtaLib->>KtaLib: Cari NIA di fespati-garut-members.json
    KtaLib-->>Form: { code, isValid, eligibleSelekcab, member, badgeLabel }
    Note over Form: Jika isValid=false → setError + toast.error → BLOKIR nextStep

    User->>Form: STEP 3 — Tambah Peserta (Kolektif only)
    Note over Form: useFieldArray: append({name:"", categoryIds:[], ...})
    Note over Form: Setiap peserta: inputKTA → KtaVerificationField (real-time useMemo)
    Note over Form: renderCategorySelector: filter gender+ageMax terhadap profil peserta

    User->>Form: STEP 4 — Review (Ringkasan sebelum submit)
    Form->>Form: onSubmit(data): enrichedParticipants = checkKta() ulang → tambah ktaStatus + selekcabStatus
    Form->>LS: localStorage.setItem("sangsakala_pending_order", JSON.stringify(orderData))
    Form-->>User: router.push("/checkout/review")

    User->>Review: GET /checkout/review
    Review->>LS: localStorage.getItem("sangsakala_pending_order")
    Review-->>User: Render ringkasan: data pendaftar, rincian tagihan, rekening bank
    User->>Review: Centang checkbox S&K → klik "SELESAIKAN PENDAFTARAN"
    Review->>Review: generateUniqueId per peserta (P-XXXXX)
    Review->>SA: submitRegistration(orderData) — Server Action

    SA->>SA: SECURITY: recalculate totalPrice dari server (override client data)
    SA->>WaBot: POST /webhook-kirim { nomor: whatsapp, pesan: waMessage }
    WaBot-->>SA: { success: true } atau { error: "Nomor tidak valid" }
    Note over SA: Jika WaBot GAGAL → return error → BLOKIR penyimpanan ke DB!

    SA->>API: POST /register { ...orderData }
    API-->>SA: { success: true }
    Note over SA: Jika API offline → fallback ke GAS

    SA->>GAS: POST URL_script_google { ...data } [FALLBACK]
    SA-->>Review: { success: true }

    Review->>LS: localStorage.setItem("sangsakala_success_order", data)
    Review->>LS: localStorage.removeItem("sangsakala_pending_order")
    Review-->>User: router.push("/checkout/success")

    SA-->>WaBot: [Background] Kirim notifikasi ke semua contacts admin (Promise.all, fire-forget)
```

---

### 4.2 Multi-Step Form — State & Validasi Detail

**`MultiStepForm.tsx`** (1442 baris, 67KB) adalah komponen Client paling kompleks di `sangsakala-web`.

#### State Architecture

```typescript
// State form utama — dikelola React Hook Form
const form = useForm<FormValues>({
  resolver: zodResolver(formSchema),   // Validasi dijalankan via Zod schema
  defaultValues: { registrationType: "Individu", participants: [{ categoryIds: [] }], ... }
});

// Untuk daftar peserta dinamis (Kolektif)
const { fields, append, remove } = useFieldArray({
  control: form.control,
  name: "participants",          // Array di dalam FormValues
});

// State UI (di luar React Hook Form)
const [step, setStep] = useState(1);        // Step aktif (1-4)
const [agreed, setAgreed] = useState(false); // Checkbox persetujuan di Step 4
const [alertModal, setAlertModal] = useState({ isOpen, title, message });
const watchAll = form.watch();              // Reactive: re-render saat form berubah
```

#### Zod Schema

```typescript
const formSchema = z.object({
  registrationType: z.enum(["Individu", "Kolektif"]),
  koordinatorName: z.string().min(2),
  email: z.string().email(),
  klub: z.string().min(2),
  provinsi: z.string().min(2),
  kabupatenKota: z.string().min(2),
  whatsapp: z.string().min(9),
  participants: z.array(z.object({
    name: z.string().min(2),
    noKta: z.string().optional(),
    categoryIds: z.array(z.string()).min(1, "Minimal pilih satu kategori"),
    gender: z.string().optional(),
    birthDate: z.string().optional(),
    // ... nisn, asalSekolah, email, whatsapp, ktaStatus, selekcabStatus
  })).min(1),
});
```

#### Step Navigation Logic

| Step | Kondisi | Validasi yang ditrigger |
|:---|:---|:---|
| 1 | Selalu valid (pilihan tipe) | — |
| 2 → 4 | Jika `registrationType === "Individu"` | `koordinatorName, email, klub, provinsi, kabupatenKota, whatsapp, participants` → **lompat langsung ke Step 4** |
| 2 → 3 | Jika `registrationType === "Kolektif"` | `koordinatorName, email, klub, provinsi, kabupatenKota, whatsapp` |
| 3 → 4 | Kolektif: tambah peserta | `participants` + KTA check per peserta jika `requireKta` |
| 4 → Submit | Review final | `agreed === true` |
| Back: 4 → 2 | Jika `Individu` | Lompat langsung skip Step 3 |

**Gender & BirthDate Validation (Extra):**
Selain validasi Zod, `nextStep` memiliki validasi extra: jika peserta memilih kategori non-official, gender dan birthDate wajib diisi (dicek secara manual dengan `form.setError()`).

#### Kategori Selector — Filtering Canggih

```typescript
const renderCategorySelector = (index: number) => {
  const availableCategories = eventData.categories.filter(cat => {
    // Sembunyikan demo di VPS
    if (cat.isDemo && process.env.NEXT_PUBLIC_SHOW_DEMO !== "true") return false;

    // Sembunyikan Official di form Individu (atlet tidak bisa Official)
    if (watchAll.registrationType === "Individu" && index === 0 && cat.isOfficial) return false;

    // Official tidak butuh profil → selalu tampil jika Kolektif
    if (cat.isOfficial) return true;

    // Sembunyikan semua kategori sebelum gender+birthDate diisi
    if (!hasProfile) return false;

    // Filter gender
    if (cat.gender && cat.gender !== "All" && cat.gender !== p.gender) return false;

    // Filter usia maksimal: hitung umur saat hari H event
    if (cat.maxAge !== undefined && age !== null && age > cat.maxAge) return false;

    return true;
  });
};
```

Tipe input kategori (checkbox vs radio) ditentukan oleh `eventData.allowMultipleCategories`:
- **IHC 2026**: `allowMultipleCategories: true` → **checkbox** (multi-kategori per peserta)
- **SELEKCAB 2026**: `allowMultipleCategories: false` → **radio** (satu kategori per peserta)

---

### 4.3 KTA Verification — Offline Real-Time

```mermaid
flowchart LR
    A[User ketik KTA] --> B[KtaVerificationField useMemo]
    B --> C[checkKta(value, participantName)]
    C --> D{Kosong atau '-' ?}
    D -->|Ya| E[EMPTY_OR_DASH: Peserta Scoring Day]
    D -->|Tidak| F{KTA ada di JSON?}
    F -->|Tidak| G[NOT_FOUND: Badge merah ❌]
    F -->|Ya: found| H{Nama match?}
    H -->|Tidak| I[NAME_MISMATCH: Badge amber ⚠️ + Quick Fix button]
    H -->|Ya| J{Status AKTIF?}
    J -->|Tidak| K[EXPIRED: Badge amber ⚠️ isValid=true eligibleSelekcab=false]
    J -->|Ya| L[ACTIVE_MATCH: Badge emerald ✅ isValid=true eligibleSelekcab=true]
```

**Key:** Verifikasi KTA sepenuhnya **offline** — tidak ada API call, tidak ada network request. Database di-bundle ke JavaScript bundle saat build. Ini memastikan verifikasi tetap berjalan bahkan jika internet tidak stabil di tempat pendaftaran.

**Algoritma Name Matching:**
```typescript
const isNameMatch =
  normInputName === normMemberName ||          // Exact match
  normInputName.includes(normMemberName) ||    // Input lebih panjang (nama lengkap vs singkatan)
  normMemberName.includes(normInputName);      // Input lebih pendek (singkatan)
```

`normalizeString()` menghapus tanda baca dan trim sebelum perbandingan — toleran terhadap perbedaan penulisan nama.

**`NAME_MISMATCH` — UX Flow Khusus:**

Saat KTA ditemukan tapi nama tidak cocok, komponen menampilkan dua tombol aksi:
1. **"Samakan Nama Jadi `[nama di KTA]`"** → memanggil `onApplyKtaName(result.member.nama)` yang mengisi field nama peserta dengan nama dari database KTA
2. **"Hapus KTA & Lanjut Scoring Day"** → memanggil `onChange("-")` yang mengisi input KTA dengan strip

---

### 4.4 Server Action `submitOrder.ts` — Alur 3-Tahap

Server Action ini (`"use server"`) berjalan di server Next.js setelah tombol "Selesaikan Pendaftaran" ditekan di halaman `/checkout/review`.

```
submitRegistration(data)
    │
    ├─ TAHAP 1: Security Patch
    │   └─ Recalculate totalPrice dari server (lookup kategori × harga dari lib/data.ts)
    │      Mencegah manipulasi harga di client-side sebelum submit
    │
    ├─ TAHAP 2: Kirim WhatsApp via sangsakala-wabot
    │   ├─ Format waMessage (teks konfirmasi + list peserta + nominal + link upload bukti)
    │   ├─ POST URL_WABOT { nomor: whatsapp, pesan: waMessage, x-api-key }
    │   │   ├─ WaBot OK → lanjut ke Tahap 3
    │   │   └─ WaBot ERROR → return { success: false, message: errData.error }
    │   │      (BLOKIR simpan ke DB! Nomor tidak valid = data tidak tersimpan)
    │   │
    │   └─ [Fire-and-forget] Kirim ke semua contacts admin via Promise.all
    │      (tidak memblokir response ke client)
    │
    └─ TAHAP 3: Simpan Data ke Database
        ├─ PRIORITAS 1: POST sangsakala-api/register
        │   ├─ OK → return { success: true }
        │   └─ Error/offline → fallback ke GAS
        │
        └─ FALLBACK: POST URL_script_google (Google Apps Script)
            └─ Error → return { success: true } (silent fail, data mungkin hilang)
```

**Link Upload Bukti Bayar yang di-embed di WA message:**
```typescript
const dashboardBaseUrl = data.eventSlug
  ? `https://${data.eventSlug}.sangsakala.com`
  : `http://localhost:3000`;

waMessage += `👉 ${dashboardBaseUrl}/dashboard?peserta=${uniqueId}\n\n`;
```
Link ini mengarahkan pendaftar ke `score-viewer` (subdomain event) halaman `/dashboard?peserta=P-XXXXX` untuk mengupload bukti transfer.

---

### 4.5 WA Link Generator — Client-Side

Di halaman `/checkout/success`, fungsi `generateWhatsAppLink()` membangun `https://wa.me/` link yang sudah berisi pesan konfirmasi pre-filled:

```typescript
const generateWhatsAppLink = () => {
  // Pilih kontak: cari nomor personal (bukan @g.us dan bukan nomor WAG yang dimulai "120363")
  const personal = order.contacts.find(
    (c) => c.phone && !c.phone.includes("@g.us") && !c.phone.startsWith("120363")
  );

  // Normalisasi nomor telepon Indonesia
  const waPhone = cleanPhone.startsWith("0")
    ? "62" + cleanPhone.substring(1)   // 0895... → 62895...
    : cleanPhone.startsWith("62")
    ? cleanPhone                        // Sudah +62
    : "62" + cleanPhone;               // Fallback

  return `https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`;
};
```

Pesan WA berisi: nama pendaftar, Order ID, klub/wilayah, nomor KTA (jika ada), jalur SELEKCAB/Scoring Day, total tagihan, nama bank + nomor rekening. Semua di-format sebagai WhatsApp markdown (bold dengan `*`, quote dengan `>`).

---

## 🎨 5. Design System "Tactical" — Identitas Visual

`sangsakala-web` menggunakan estetika dark military/VALORANT-inspired dengan nama internal **"Tactical Design System"**.

### Komponen Visual Utama

| Komponen | CSS Class | Deskripsi |
|:---|:---|:---|
| **Background** | `bg-[#080B10]` | Hitam kebiruan gelap |
| **Text Accent** | `text-[#FF4655]` | Merah VALORANT-inspired |
| **Card Container** | `.clip-chamfer-card` | Clip-path chamfer (sudut terpotong 45°) |
| **Button** | `.clip-chamfer-btn` | Chamfer lebih kecil untuk tombol |
| **Tactical Grid** | `.tactical-grid` | Grid dot pattern sebagai background texture |
| **Chip** | `.tactical-chip-chamfer` | Chip info dengan chamfer |

### `TacticalOutline.tsx` — SVG Decorator

Komponen khusus yang merender SVG outline mengikuti chamfer clip-path setiap container, memberikan efek "holographic frame". Dipakai di hampir semua card:
```tsx
<TacticalOutline variant="card" className="text-white/20" zIndex="z-20" />
```

### `ScrambleText.tsx` — Text Scramble Animation

Animasi huruf acak lalu resolve ke teks asli — memperkuat estetika hacker/military:
```tsx
<ScrambleText text="SANGSAKALA" speed={80} />
```

### Font Stack

```typescript
// layout.tsx
const inter = Inter({ variable: "--font-inter" });        // Body text
const montserrat = Montserrat({ variable: "--font-montserrat" }); // Sub-heading
const oswald = Oswald({ variable: "--font-display", weight: ["500", "600", "700"] }); // Display/heading (BOLD CAPS)
```

---

## 🔒 6. Kepatuhan Legalitas — DOKU & UU PDP

### Halaman Legal

`sangsakala-web` memiliki 3 halaman legal yang wajib disetujui saat checkout:
- `/privacy-policy` — Kebijakan Privasi (mengacu UU PDP No. 27 Tahun 2022)
- `/terms-and-conditions` — Syarat & Ketentuan pendaftaran event FESPATI
- `/refund-policy` — Kebijakan Pengembalian Dana

### Implementasi Persetujuan

Di halaman `/checkout/review`, user wajib mencentang:
```tsx
<input type="checkbox" id="terms" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
<label htmlFor="terms">
  ...menyetujui{" "}
  <Link href="/terms-and-conditions">Terms & Conditions</Link>,{" "}
  <Link href="/privacy-policy">Privacy Policy</Link>, dan{" "}
  <Link href="/refund-policy">Refund Policy</Link> Sangsakala.com.
</label>
```

Tombol "Selesaikan Pendaftaran" `disabled={isSubmitting || !agreed}` — secara teknis tidak bisa disubmit tanpa persetujuan.

### Data Sensitif yang Dikumpulkan

Per `formSchema` dan `lib/data.ts`, form mengumpulkan:
- Nama lengkap, email, nomor WhatsApp, tanggal lahir, jenis kelamin
- NISN (Nomor Induk Siswa Nasional) — untuk pelajar
- Nomor KTA FESPATI
- Asal sekolah/klub, provinsi, kabupaten/kota

**Alur data:** `Client form → Server Action → sangsakala-wabot (WA message) → sangsakala-api (PostgreSQL)`

> [!WARNING]
> Data sensitif (NISN, KTA, tanggal lahir) sementara disimpan di `localStorage` sebagai `sangsakala_pending_order` selama user di halaman review. Data ini dihapus (`removeItem`) setelah order berhasil disubmit. Perlu diperhatikan: localStorage bisa dibaca oleh script pihak ketiga jika ada XSS vulnerability.

---

## ⚙️ 7. Server Components vs Client Components

`sangsakala-web` membagi komponen secara selektif:

| Komponen | Tipe | Alasan |
|:---|:---|:---|
| `app/page.tsx` | **Server** (force-dynamic) | Data dari `lib/data.ts`, tidak butuh interaktivitas |
| `app/events/[slug]/page.tsx` | **Server** | Metadata OG dinamis, data event statis |
| `app/checkout/registration/page.tsx` | **Server** | Validasi event slug, generate metadata |
| `MultiStepForm.tsx` | **Client** (`"use client"`) | useState, useForm, interaktivitas form kompleks |
| `KtaVerificationField.tsx` | **Client** | useMemo real-time, onChange handlers |
| `app/checkout/review/page.tsx` | **Client** | Baca localStorage (tidak tersedia di Server) |
| `app/checkout/success/page.tsx` | **Client** | Baca localStorage, generate WA link |
| `TacticalHeader.tsx` | **Client** | Theme toggle, mobile menu state |
| `EventCountdown.tsx` | **Client** | setInterval countdown timer |
| `MaintenanceOverlay.tsx` | **Client** | Polling API maintenance, cookie read |

### Pola Hibrida di Halaman Registrasi

```tsx
// app/checkout/registration/page.tsx — SERVER COMPONENT
export default async function RegistrationPage({ searchParams }) {
  const event = events.find(e => e.slug === resolvedParams.event); // ← data di server
  if (!event || event.status === "completed") notFound();

  return (
    <div>
      {/* JSX statis di-render server */}
      <MultiStepForm eventData={event} /> {/* ← Client Component */}
    </div>
  );
}
```

Server Component memvalidasi event, lalu melempar `eventData` sebagai prop ke Client Component `MultiStepForm`. Data event di-serialize dari server ke client via React Server Component protocol (RSC payload).

---

## 🔗 8. Integrasi Antar-Service

```mermaid
flowchart TD
    subgraph Web["sangsakala-web :3003"]
        Form[MultiStepForm.tsx]
        SA["Server Action\nsubmitOrder.ts"]
        KTA["lib/kta.ts\nfespati-garut-members.json"]
        Data["lib/data.ts\n(hardcoded events)"]
    end

    subgraph External["Services Eksternal"]
        WaBot["sangsakala-wabot :3000\nPOST /webhook-kirim"]
        API["sangsakala-api :4000\nPOST /register"]
        GAS["Google Apps Script\n(fallback)"]
        SV["score-viewer subdomain\n/dashboard?peserta=ID"]
    end

    Form -->|onSubmit → localStorage| SA
    Form -->|checkKta()| KTA
    Form -->|verifyWaNumber()| SA_Verify[Server Action: verifyWaNumber.ts]
    SA_Verify -->|POST /cek-nomor (Rate Limited)| WaBot
    SA -->|WA notification| WaBot
    SA -->|POST /register| API
    API -->|fallback jika offline| GAS
    SA -->|link di WA message| SV
    Data -->|events[]| Form
```

### 8.1 Pertahanan Spam & Verifikasi WhatsApp

`sangsakala-web` menerapkan lapisan pertahanan ganda berbasis *In-Memory Rate Limiting* yang dieksekusi di *Server Action* (menggunakan IP dari header `x-forwarded-for`):
1. **`verifyWaNumber.ts`**: Membatasi pengecekan Ketersediaan Nomor WhatsApp (real-time ke `sangsakala-wabot /cek-nomor`) maksimal **5 request per 10 menit** per IP.
2. **`submitOrder.ts`**: Membatasi finalisasi pendaftaran/submit ke database maksimal **5 request per 1 jam** per IP.

### `.env.local` Key Variables

```env
URL_WABOT=https://wabot.sangsakala.com/webhook-kirim   # Endpoint WA bot di VPS
URL_script_google=https://script.google.com/...        # GAS fallback URL
GOOGLE_API_KEY=AIzaSyD_...                             # Google API (legacy, untuk GAS auth)
NEXT_PUBLIC_SHOW_DEMO=true                             # Tampilkan kategori demo (lokal saja)
```

> [!NOTE]
> `sangsakala-web` **tidak memiliki** `SANGSAKALA_API_URL` atau `NEXT_PUBLIC_API_URL` di `.env.local`-nya. Artinya di lokal, `submitOrder.ts` menggunakan `http://localhost:4000` sebagai default. Di VPS produksi, perlu dipastikan variabel ini ada atau fallback langsung ke GAS.

---

## 📊 9. Peta Hubungan Komponen Krusial

```mermaid
flowchart TD
    A[app/events/<slug>/page.tsx\nServer Component] --> B[EventRegistrationCard.tsx\nClient Component]
    B -->|router.push| C[app/checkout/registration/page.tsx\nServer Component]
    C --> D[MultiStepForm.tsx\nClient Component - 1442 baris]
    D --> E[KtaVerificationField.tsx\nuseMemo → checkKta]
    D --> F[renderCategorySelector\ngender+age filter]
    D -->|onSubmit| G[localStorage.setItem\nsangsakala_pending_order]
    G -->|router.push| H[app/checkout/review/page.tsx\nClient Component]
    H -->|handleSubmit| I[submitRegistration\nServer Action]
    I --> J[sangsakala-wabot\nWA notification]
    I --> K[sangsakala-api\nPOST /register]
    H --> L[localStorage.setItem\nsangsakala_success_order]
    L -->|router.push| M[app/checkout/success/page.tsx\nClient Component]
    M --> N[generateWhatsAppLink\nwa.me/... pre-filled]
```

---

## 🎯 10. Metadata Multi-Target Face & Format Rambahan (Pasca-Selekcab Garut 2026)

Mulai versi 2.32.16, `sangsakala-web` mendukung penyajian metadata spesifikasi sasaran dan format pertandingan langsung pada kartu kategori:
1. **Model Data (`lib/data.ts`)**:
   - `targetFaceType`: `"RING_6"` | `"RING_5"` | `"MEGA_MENDUNG"` | `"RING_PUTA"` | `"PUTA"`.
   - `panahPerRambahan`: Jumlah anak panah resmi per rambahan (misal 6 untuk FESPATI standard, 4 untuk Jemparingan).
2. **Komponen Visual**:
   - **`EventRegistrationCard.tsx`**: Menampilkan badge sasaran taktikal (contoh: `🎯 Mega Mendung` / `🎯 Ring 6`) dan jumlah panah (`🏹 6 Panah`) pada daftar kategori lomba.
   - **`MultiStepForm.tsx`**: Menampilkan chip sasaran di samping harga kategori saat calon atlet/kontingen memilih nomor lomba.

## 🌓 11. Sistem Tema Taktikal Adaptif (Light / Dark Mode & Device Default)

Mulai versi 2.34.0, `sangsakala-web` mengaktifkan switch tema adaptif di seluruh halaman utama dan landing page:
1. **Device Preference Default**: Pengunjung secara otomatis disajikan skema tema perangkat (`system`) melalui `ThemeProvider` (`enableSystem`, `defaultTheme="system"`).
2. **Komponen ThemeToggle**: Ditempatkan pada `TacticalHeader` (baik versi desktop baris kanan maupun mobile menu bar) dan dapat diakses fleksibel untuk rotasi:
   - `system` (Otomatis perangkat dengan indikator aktif)
   - `light` (Mode terang kontras tinggi)
   - `dark` (Mode gelap khas Tactical Valorant Sangsakala)
3. **Penyelarasan Warna Adaptif**: Class utilitas taktikal (`.tactical-card-chamfer-tr`, `.tactical-btn-chamfer`, `.tactical-chip-chamfer`, `.tactical-grid`, dan scrollbar) merespons transisi tema secara otomatis via selector `:is(.dark)` dan `:root`.

---

*Dokumen ini dimutakhirkan secara konsisten dengan arsitektur ekosistem Sangsakala (Next.js 16, React 19, branch: `main`) pada Oktober 2026.*

