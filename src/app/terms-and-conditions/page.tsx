import Link from "next/link";
import { Shield, FileText, CheckCircle2, AlertTriangle, CreditCard, Building, Scale, ExternalLink } from "lucide-react";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";

export const metadata = {
  title: "Syarat & Ketentuan | Sangsakala",
  description:
    "Syarat dan ketentuan resmi penggunaan platform Sangsakala.com di bawah naungan Yayasan Waluya Rahmat Insani Nusantara.",
};

export default function TermsPage() {
  const lastUpdated = "25 September 2026";

  const legalNav = [
    { label: "Syarat & Ketentuan", href: "/terms-and-conditions", active: true },
    { label: "Kebijakan Privasi", href: "/privacy-policy", active: false },
    { label: "Kebijakan Refund", href: "/refund-policy", active: false },
  ];

  return (
    <div className="min-h-screen bg-[#080B10] text-[#ECE8E1] relative overflow-hidden select-none pb-24">
      {/* Background Grid & Watermark */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute right-6 top-16 hidden lg:block text-right pointer-events-none">
        <span className="text-9xl font-display font-bold text-white/[0.03] tracking-widest uppercase block">
          TERMS
        </span>
      </div>

      {/* Hero Header */}
      <div className="border-b border-white/10 bg-[#0B0E14] relative z-10 pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-3">
            <span className="w-2 h-2 bg-[#FF4655]" />
            <span>// 01_LEGAL_FRAMEWORK // TERMS_OF_SERVICE</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase text-white">
            SYARAT & KETENTUAN
          </h1>
          <p className="mt-2 text-sm text-white/60 max-w-3xl font-sans leading-relaxed">
            Perjanjian resmi dan ketentuan hukum antara pengguna dengan platform <strong>Sangsakala.com</strong> yang beroperasi di bawah naungan <strong>Yayasan Waluya Rahmat Insani Nusantara</strong>.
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
            <Shield className="w-4 h-4 text-[#FF4655]" />
            <span className="text-white/80">ENTITAS RESMI: <strong className="text-white">YAYASAN WALUYA RAHMAT INSANI NUSANTARA</strong></span>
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
        
        {/* Article 1 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-white/50 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-white/15" />
            ART. 01
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <Building className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>IDENTITAS & KEDUDUKAN HUKUM</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            1. Ketentuan Umum & Entitas Pengelola
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              1.1. Platform <strong>Sangsakala.com</strong> merupakan sistem manajemen kejuaraan panahan tradisional (horsebow), live scoring digital, dan registrasi turnamen yang dimiliki serta dikelola secara sah di bawah badan hukum resmi <strong>Yayasan WALUYA RAHMAT INSANI NUSANTARA</strong>.
            </p>
            <p>
              1.2. Dengan mengakses, melakukan pendaftaran event, melakukan pembayaran, maupun memanfaatkan sistem live scoring pada situs ini, Pengguna secara sadar menyatakan telah membaca, memahami, dan menyetujui seluruh ketentuan yang tercantum dalam Syarat & Ketentuan ini.
            </p>
            <p>
              1.3. Jika Anda tidak menyetujui salah satu bagian dari ketentuan ini, Anda dipersilakan untuk tidak melanjutkan pendaftaran event atau penggunaan platform ini.
            </p>
          </div>
        </div>

        {/* Article 2 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-white/50 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-white/15" />
            ART. 02
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <FileText className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>REGISTRASI & INTEGRITAS DATA</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            2. Pendaftaran Event & Kewajiban Data Peserta
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              2.1. Pendaftaran dapat dilakukan secara <strong>Individu</strong> maupun <strong>Kolektif (Klub/Kontingen)</strong> melalui formulir resmi yang disediakan di Sangsakala.com.
            </p>
            <p>
              2.2. Peserta dan/atau Ofisial Klub wajib memberikan data yang valid, akurat, dan sesuai dengan identitas resmi (KTP/KIA/Kartu Keluarga serta Nomor KTA Cabang Olahraga terkait seperti FESPATI).
            </p>
            <p>
              2.3. Khusus untuk kategori turnamen berjenjang (seperti SELEKCAB / Kejuaraan Daerah), peserta wajib memenuhi kualifikasi keanggotaan aktif terverifikasi (KTA Aktif). Pengisian nomor KTA fiktif atau pemalsuan identitas akan mengakibatkan pembatalan diskualifikasi otomatis tanpa hak pengembalian dana.
            </p>
            <p>
              2.4. Setiap pendaftaran yang telah diverifikasi dan dibayarkan bersifat <strong>final</strong> dan mengikat hak slot keikutsertaan peserta pada kategori yang dipilih.
            </p>
          </div>
        </div>

        {/* Article 3 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-[#FF4655] bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-[#FF4655]/40" />
            ART. 03
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <CreditCard className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>TRANSAKSI & PAYMENT GATEWAY</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            3. Ketentuan Pembayaran & Gerbang Pembayaran Resmi (DOKU)
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              3.1. Pembayaran biaya pendaftaran event diproses melalui mitra penyedia gerbang pembayaran resmi berizin Bank Indonesia: <strong>DOKU Payment Gateway</strong> (PT Nusa Satu Inti Artha) atas nama rekening penampung resmi <strong>Yayasan WALUYA RAHMAT INSANI NUSANTARA</strong>.
            </p>
            <div className="border-l-2 border-[#FF4655] bg-black/40 p-4 clip-chamfer my-3 text-xs font-mono text-white/80 space-y-1.5">
              <div className="text-white font-bold flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-[#FF4655]" />
                METODE TRANSAKSI YANG DIDUKUNG:
              </div>
              <p>• Virtual Account Bank (BCA, Mandiri, BNI, BRI, Permata, dll.)</p>
              <p>• QRIS Nasional (GoPay, OVO, Dana, LinkAja, ShopeePay, Mobile Banking)</p>
              <p>• Transfer Bank Manual Terverifikasi ke Rekening Resmi Yayasan</p>
            </div>
            <p>
              3.2. Seluruh nominal tagihan mencakup kode unik transaksi atau biaya pemrosesan gateway sesuai ketentuan metode pembayaran yang dipilih pendaftar.
            </p>
            <p>
              3.3. Transaksi pembayaran dinyatakan sah hanya apabila sistem Sangsakala menerima notifikasi keberhasilan transaksi (HTTP Callback) dari sistem DOKU atau telah diverifikasi secara manual oleh Bendahara Yayasan melalui saluran WhatsApp resmi.
            </p>
            <p>
              3.4. Batas waktu penyelesaian pembayaran ditentukan pada masing-masing formulir pendaftaran. Kegagalan menyelesaikan pembayaran dalam batas waktu akan membatalkan reservasi slot secara otomatis oleh sistem.
            </p>
          </div>
        </div>

        {/* Article 4 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-white/50 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-white/15" />
            ART. 04
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <Scale className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>INTEGRITAS SKOR & FAIR PLAY</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            4. Aturan Kompetisi & Live Scoring Engine
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              4.1. Seluruh peserta tunduk pada Technical Handbook (THB) resmi yang diterbitkan panitia penyelenggara untuk setiap kejuaraan.
            </p>
            <p>
              4.2. Penilaian skor menggunakan Sangsakala Live Scoring Engine yang diinput oleh Scorer resmi di lapangan. Hasil scoring yang telah diverifikasi oleh Wasit/Juri bersifat mutlak dan final.
            </p>
            <p>
              4.3. Setiap bentuk intervensi digital, manipulasi jaringan, penyerangan siber terhadap API/database scoring, atau kecurangan fisik di arena pertandingan akan ditindaklanjuti dengan sanksi diskualifikasi seumur hidup serta proses hukum sesuai UU ITE.
            </p>
          </div>
        </div>

        {/* Article 5 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-white/50 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-white/15" />
            ART. 05
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <AlertTriangle className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>FORCE MAJEURE & TANGGUNG JAWAB</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            5. Pembatasan Tanggung Jawab & Keadaan Kahar
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              5.1. Olahraga panahan (horsebow) merupakan olahraga ketangkasan yang menuntut kepatuhan protokol keselamatan (safety line) yang ketat. Peserta bertanggung jawab penuh atas kelaikan peralatan panahan masing-masing (busur, anak panah, thumbring) dan keselamatan pribadi di luar kelalaian terbukti pihak panitia.
            </p>
            <p>
              5.2. Keadaan Kahar (Force Majeure): Panitia dan Yayasan berhak menunda atau menyesuaikan jadwal turnamen apabila terjadi kondisi darurat di luar kendali wajar manusia, termasuk namun tidak terbatas pada cuaca ekstrem (badai, petir berkepanjangan pada lapangan terbuka), gempa bumi, huru-hara, atau instruksi pembatasan dari otoritas keamanan pemerintah.
            </p>
            <p>
              5.3. Ketentuan terkait pembatalan akibat keadaan kahar tunduk pada <Link href="/refund-policy" className="text-[#FF4655] underline underline-offset-4 hover:text-white">Kebijakan Pengembalian Dana (Refund Policy)</Link>.
            </p>
          </div>
        </div>

        {/* Article 6 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-white/50 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-white/15" />
            ART. 06
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <Shield className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>HUKUM & SALURAN KELUHAN</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            6. Hukum yang Berlaku & Kontak Yayasan
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              6.1. Syarat dan Ketentuan ini diatur dan ditafsirkan sesuai dengan hukum yang berlaku di Negara Kesatuan Republik Indonesia.
            </p>
            <p>
              6.2. Segala bentuk sengketa yang timbul akan diutamakan penyelesaiannya melalui musyawarah untuk mufakat antara pihak peserta dan pengurus Yayasan Waluya Rahmat Insani Nusantara.
            </p>
            <p>
              6.3. Untuk pertanyaan, klarifikasi legalitas, atau kendala transaksi pembayaran DOKU, hubungi layanan resmi kami:
            </p>
            <div className="mt-4 p-4 bg-black/50 border border-white/10 clip-chamfer font-mono text-xs text-white/80 space-y-1">
              <div className="text-white font-bold">PENGELOLA: YAYASAN WALUYA RAHMAT INSANI NUSANTARA</div>
              <div>Alamat: Kabupaten Garut, Jawa Barat, Indonesia</div>
              <div>WhatsApp Layanan: <span className="text-[#FF4655]">+62 895-2428-4811</span></div>
              <div>Portal Resmi: <span className="text-white/90">https://sangsakala.com</span></div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
