import Link from "next/link";
import { Shield, Lock, Eye, Database, Server, UserCheck, Building } from "lucide-react";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";

export const metadata = {
  title: "Kebijakan Privasi | Sangsakala",
  description:
    "Kebijakan privasi dan pelindungan data pribadi pengguna Sangsakala.com di bawah naungan Yayasan Waluya Rahmat Insani Nusantara sesuai UU PDP.",
};

export default function PrivacyPage() {
  const lastUpdated = "25 September 2026";

  const legalNav = [
    { label: "Syarat & Ketentuan", href: "/terms-and-conditions", active: false },
    { label: "Kebijakan Privasi", href: "/privacy-policy", active: true },
    { label: "Kebijakan Refund", href: "/refund-policy", active: false },
  ];

  return (
    <div className="min-h-screen bg-[#080B10] text-[#ECE8E1] relative overflow-hidden select-none pb-24">
      {/* Background Grid & Watermark */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute right-6 top-16 hidden lg:block text-right pointer-events-none">
        <span className="text-9xl font-display font-bold text-white/[0.03] tracking-widest uppercase block">
          PRIVACY
        </span>
      </div>

      {/* Hero Header */}
      <div className="border-b border-white/10 bg-[#0B0E14] relative z-10 pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-3">
            <span className="w-2 h-2 bg-[#FF4655]" />
            <span>// 02_LEGAL_FRAMEWORK // DATA_PROTECTION</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase text-white">
            KEBIJAKAN PRIVASI
          </h1>
          <p className="mt-2 text-sm text-white/60 max-w-3xl font-sans leading-relaxed">
            Komitmen transparansi dan pelindungan data pribadi pengguna <strong>Sangsakala.com</strong> di bawah naungan <strong>Yayasan Waluya Rahmat Insani Nusantara</strong> berlandaskan Undang-Undang Pelindungan Data Pribadi (UU PDP).
          </p>

          {/* Quick Legal Nav Tabs */}
          <div className="mt-8 flex flex-wrap gap-2 pt-6 border-t border-white/10">
            {legalNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 text-xs font-mono font-bold tracking-wider uppercase transition-all clip-chamfer-btn ${
                  item.active
                    ? "bg-[#FF4655] text-white shadow-[0_0_15px_rgba(255,70,85,0.4)]"
                    : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Document Meta Banner */}
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-[#121820]/80 border border-white/10 p-4 clip-chamfer flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-3">
            <Lock className="w-4 h-4 text-[#FF4655]" />
            <span className="text-white/80">STANDAR: <strong className="text-white">UU NO. 27/2022 (PELINDUNGAN DATA PRIBADI) & PCI-DSS</strong></span>
          </div>
          <div className="flex items-center gap-4 text-white/50">
            <span>DOKUMEN VER: 2.0.26</span>
            <span>•</span>
            <span>PEMBARUAN: {lastUpdated}</span>
          </div>
        </div>
      </div>

      {/* Articles Content */}
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-10 relative z-10 space-y-8 font-sans">

        {/* Section 1 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-white/50 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-white/15" />
            SEC. 01
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <Shield className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>PRINSIP & PENGENDALI DATA</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            1. Pengendali Data & Ruang Lingkup
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              1.1. Pengendali Data Pribadi untuk seluruh aktivitas pemrosesan data pada platform Sangsakala.com adalah <strong>Yayasan WALUYA RAHMAT INSANI NUSANTARA</strong>, sebuah badan hukum yayasan yang berkedudukan di Kabupaten Garut, Jawa Barat.
            </p>
            <p>
              1.2. Kebijakan Privasi ini menerangkan bagaimana kami menghimpun, memproses, menyimpan, melindungi, dan apabila diperlukan, membagikan data pribadi Anda sehubungan dengan partisipasi dalam turnamen panahan, registrasi event, pembayaran, maupun penayangan skor langsung.
            </p>
          </div>
        </div>

        {/* Section 2 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-white/50 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-white/15" />
            SEC. 02
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <Database className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>KLASIFIKASI DATA</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            2. Jenis Data Pribadi yang Kami Kumpulkan
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-4">
            <p>
              Kami mengumpulkan data yang diberikan oleh Anda atau ofisial klub Anda secara sukarela pada formulir registrasi dan transaksi:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-black/40 border border-white/10 p-4 clip-chamfer">
                <span className="text-xs font-mono font-bold text-[#FF4655] uppercase block mb-1">
                  [A] DATA IDENTITAS ATLET / PESERTA
                </span>
                <ul className="text-xs text-white/70 space-y-1 list-disc list-inside">
                  <li>Nama Lengkap (sesuai KTP/KTA)</li>
                  <li>Nomor Anggota KTA (misal: KTA FESPATI)</li>
                  <li>Klub Panahan / Kontingen Pengcab</li>
                  <li>Kategori Usia, Divisi Busur, &amp; Jenis Kelamin</li>
                </ul>
              </div>

              <div className="bg-black/40 border border-white/10 p-4 clip-chamfer">
                <span className="text-xs font-mono font-bold text-[#FF4655] uppercase block mb-1">
                  [B] DATA KONTAK &amp; OFISIAL
                </span>
                <ul className="text-xs text-white/70 space-y-1 list-disc list-inside">
                  <li>Nomor WhatsApp aktif pemesan/manajer</li>
                  <li>Alamat Email korespondensi</li>
                  <li>Kota / Kabupaten asal kontingen</li>
                </ul>
              </div>

              <div className="bg-black/40 border border-white/10 p-4 clip-chamfer">
                <span className="text-xs font-mono font-bold text-[#FF4655] uppercase block mb-1">
                  [C] DATA TRANSAKSI PEMBAYARAN
                </span>
                <ul className="text-xs text-white/70 space-y-1 list-disc list-inside">
                  <li>Invoice ID / Order ID pendaftaran</li>
                  <li>Metode bayar (VA Bank / QRIS via DOKU)</li>
                  <li>Status penyelesaian tagihan &amp; waktu transaksi</li>
                  <li className="text-white/40 italic">Kami TIDAK menyimpan nomor kartu kredit/PIN/CVV Anda</li>
                </ul>
              </div>

              <div className="bg-black/40 border border-white/10 p-4 clip-chamfer">
                <span className="text-xs font-mono font-bold text-[#FF4655] uppercase block mb-1">
                  [D] DATA PRESTASI &amp; SKOR KOMPETISI
                </span>
                <ul className="text-xs text-white/70 space-y-1 list-disc list-inside">
                  <li>Perolehan angka per rambahan (arrows scoring)</li>
                  <li>Peringkat kualifikasi &amp; bagan eliminasi (1v1)</li>
                  <li>Nomor bantalan (target assignment)</li>
                  <li>Riwayat sertifikasi kejuaraan digital</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-[#FF4655] bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-[#FF4655]/40" />
            SEC. 03
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <Eye className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>TUJUAN PEMROSESAN</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            3. Tujuan Penggunaan &amp; Pemrosesan Data
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              Data pribadi yang dihimpun hanya diproses untuk tujuan-tujuan yang sah berikut:
            </p>
            <ul className="space-y-2 text-xs font-mono text-white/80">
              <li className="flex items-start gap-2">
                <span className="text-[#FF4655] font-bold">»</span>
                <span><strong>Manajemen Turnamen:</strong> Verifikasi eligibility peserta, plotting bantalan, pembuatan bagan 1v1 eliminasi, dan pencetakan ID Card / E-Ticket dengan QR terenkripsi.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF4655] font-bold">»</span>
                <span><strong>Publikasi Live Scoring:</strong> Menampilkan nama atlet, klub, dan perolehan skor pada layar proyektor arena dan portal web real-time untuk transparansi pertandingan.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF4655] font-bold">»</span>
                <span><strong>Pemrosesan Gateway DOKU:</strong> Memfasilitasi penerbitan nomor Virtual Account atau QRIS dinamis dan memvalidasi pembayaran pendaftaran melalui gateway resmi DOKU.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF4655] font-bold">»</span>
                <span><strong>Notifikasi &amp; Sertifikat:</strong> Pengiriman bukti invoice pembayaran, petunjuk registrasi ulang via WhatsApp, serta penerbitan E-Sertifikat prestasi digital pasca-acara.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 4 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-white/50 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-white/15" />
            SEC. 04
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <Server className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>KEAMANAN SIBER & MITRA PEMBAYARAN</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            4. Keamanan Data &amp; Integrasi Pihak Ketiga (DOKU)
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              4.1. Kami menerapkan protokol keamanan data berlapis: enkripsi data in-transit menggunakan SSL/TLS sertifikat modern, isolasi lingkungan database cloud, dan otentikasi ketat bagi petugas juri/scorer.
            </p>
            <p>
              4.2. <strong>Integrasi Payment Gateway DOKU:</strong> Seluruh pemrosesan pembayaran kartu debit/kredit dan perbankan dilindungi oleh standar sertifikasi internasional <strong>PCI-DSS (Payment Card Industry Data Security Standard) Level 1</strong> yang dikelola langsung oleh infrastruktur DOKU. Sistem Sangsakala tidak pernah melihat ataupun menyimpan data kredensial finansial sensitif pengguna.
            </p>
            <div className="border-l-2 border-[#FF4655] bg-black/40 p-4 clip-chamfer text-xs font-mono text-white/80">
              <strong className="text-white block mb-1">KOMITMEN PERLINDUNGAN DATA TANPA KOMPROMI:</strong>
              Kami menyatakan dengan tegas bahwa <strong>Yayasan WALUYA RAHMAT INSANI NUSANTARA dan Sangsakala.com TIDAK AKAN PERNAH menjual, menyewakan, atau memperdagangkan data pribadi pengguna</strong> kepada entitas periklanan atau pihak ketiga komersial mana pun.
            </div>
          </div>
        </div>

        {/* Section 5 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-white/50 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-white/15" />
            SEC. 05
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <UserCheck className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>HAK SUBJEK DATA</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            5. Hak Pengguna atas Data Pribadi
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              Sesuai amanat UU Pelindungan Data Pribadi (UU PDP), Anda selaku pemilik data memiliki hak penuh untuk:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-xs text-white/80 font-mono">
              <li>Mendapatkan konfirmasi dan kejelasan mengenai pemrosesan data pribadi Anda.</li>
              <li>Meminta koreksi atau perbaikan data yang keliru (misal: perbaikan ejaan nama atlet atau nomor KTA).</li>
              <li>Meminta penarikan atau penghapusan data kontak pasca-berakhirnya rangkaian turnamen, sepanjang tidak bertentangan dengan arsip resmi penetapan juara keolahragaan nasional.</li>
            </ul>
          </div>
        </div>

        {/* Section 6 Contact */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <Building className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>LAYANAN DATA OFFICER</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            6. Kontak Petugas Pelindungan Data (DPO)
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              Apabila Anda memiliki pertanyaan, permohonan pembaruan data, atau keluhan privasi, Anda dapat menghubungi sekretariat pengelola kami:
            </p>
            <div className="p-4 bg-black/50 border border-white/10 clip-chamfer font-mono text-xs text-white/80 space-y-1">
              <div className="text-white font-bold">YAYASAN WALUYA RAHMAT INSANI NUSANTARA</div>
              <div>Divisi Teknologi &amp; Manajemen Data Sangsakala</div>
              <div>Hotline WhatsApp: <span className="text-[#FF4655]">+62 895-2428-4811</span></div>
              <div>Lokasi: Garut, Jawa Barat, Indonesia</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
