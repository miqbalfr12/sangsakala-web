import Link from "next/link";
import { Shield, RefreshCw, AlertTriangle, CheckCircle2, Clock, CreditCard, Building, HelpCircle } from "lucide-react";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";

export const metadata = {
  title: "Kebijakan Refund | Sangsakala",
  description:
    "Ketentuan pengembalian dana dan pembatalan tiket turnamen Sangsakala.com di bawah naungan Yayasan Waluya Rahmat Insani Nusantara.",
};

export default function RefundPage() {
  const lastUpdated = "25 September 2026";

  const legalNav = [
    { label: "Syarat & Ketentuan", href: "/terms-and-conditions", active: false },
    { label: "Kebijakan Privasi", href: "/privacy-policy", active: false },
    { label: "Kebijakan Refund", href: "/refund-policy", active: true },
  ];

  return (
    <div className="min-h-screen bg-[#080B10] text-[#ECE8E1] relative overflow-hidden select-none pb-24">
      {/* Background Grid & Watermark */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute right-6 top-16 hidden lg:block text-right pointer-events-none">
        <span className="text-9xl font-display font-bold text-white/[0.03] tracking-widest uppercase block">
          REFUND
        </span>
      </div>

      {/* Hero Header */}
      <div className="border-b border-white/10 bg-[#0B0E14] relative z-10 pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-3">
            <span className="w-2 h-2 bg-[#FF4655]" />
            <span>// 03_LEGAL_FRAMEWORK // REFUND_&_CANCELLATION</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase text-white">
            KEBIJAKAN PENGEMBALIAN DANA
          </h1>
          <p className="mt-2 text-sm text-white/60 max-w-3xl font-sans leading-relaxed">
            Ketentuan resmi pembatalan tiket, pengembalian dana (refund), serta penyelesaian kendala transaksi pembayaran pada platform <strong>Sangsakala.com</strong> dan <strong>Yayasan Waluya Rahmat Insani Nusantara</strong>.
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
            <RefreshCw className="w-4 h-4 text-[#FF4655]" />
            <span className="text-white/80">STANDAR KLAIM: <strong className="text-white">TRANSPARANSI GERBANG PEMBAYARAN DOKU &amp; KELAYAKAN RESMI</strong></span>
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

        {/* Clause 1 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-[#FF4655] bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-[#FF4655]/40" />
            KLAUSUL 01
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <AlertTriangle className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>PRINSIP DASAR TIKET TURNAMEN</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            1. Kebijakan Non-Refundable Pembatalan Sepihak
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              1.1. Seluruh biaya pendaftaran turnamen panahan yang telah berhasil dibayarkan bersifat <strong>FINAL DAN TIDAK DAPAT DIKEMBALIKAN (NON-REFUNDABLE)</strong> apabila pembatalan dilakukan atas kehendak sepihak dari peserta atau klub.
            </p>
            <div className="border-l-2 border-[#FF4655] bg-black/40 p-4 clip-chamfer text-xs font-mono text-white/80">
              <span className="text-white font-bold block mb-1">DASAR PERTIMBANGAN NON-REFUNDABLE:</span>
              Biaya pendaftaran langsung dialokasikan untuk pemesanan kuota target bantalan kompetisi, persiapan medali, piagam e-sertifikat, ID Card atlet, asuransi kegiatan, serta pembiayaan logistik arena yang tidak dapat dibatalkan kembali kepada pihak vendor.
            </div>
            <p>
              1.2. Alasan pembatalan pribadi seperti perubahan jadwal pribadi, ketidakhadiran di lokasi acara (no-show), cedera mandiri sebelum bertanding, atau keterlambatan daftar ulang tidak memenuhi kualifikasi pengembalian dana.
            </p>
            <p>
              1.3. <strong>Opsi Penggantian Atlet (Substitusi):</strong> Klub atau peserta diperkenankan mengajukan pergantian nama pemanah (substitusi) pada kategori dan divisi yang sama selambat-lambatnya H-2 sebelum Technical Meeting dengan menghubungi panitia resmi.
            </p>
          </div>
        </div>

        {/* Clause 2 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-white/50 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-white/15" />
            KLAUSUL 02
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>PEMBATALAN TOTAL OLEH PANITIA</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            2. Pengembalian Penuh (100% Refund)
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              2.1. Apabila suatu kejuaraan atau event resmi <strong>dibatalkan sepenuhnya secara permanen oleh Panitia Penyelenggara atau Yayasan WALUYA RAHMAT INSANI NUSANTARA</strong> karena satu dan lain hal teknis di luar Keadaan Kahar (Force Majeure), maka seluruh peserta yang telah terdaftar berhak mendapatkan <strong>pengembalian dana 100% dari biaya pendaftaran yang telah dibayarkan</strong>.
            </p>
            <p>
              2.2. Panitia akan mengumumkan proses refund massal secara terbuka melalui website resmi dan kanal WhatsApp kepada seluruh nomor perwakilan pendaftar yang terdata di sistem.
            </p>
          </div>
        </div>

        {/* Clause 3 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-white/50 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-white/15" />
            KLAUSUL 03
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <Clock className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>RESCHEDULE &amp; KEADAAN KAHAR</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            3. Penjadwalan Ulang (Reschedule) &amp; Force Majeure
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              3.1. Jika terjadi keadaan kahar (force majeure) seperti cuaca ekstrem di lapangan terbuka (hujan lebat disertai petir berbahaya), bencana alam, atau larangan darurat dari otoritas keamanan pemerintah, panitia berhak melakukan <strong>penjadwalan ulang waktu dan/atau pengalihan lokasi pertandingan</strong>.
            </p>
            <p>
              3.2. Dalam kondisi penjadwalan ulang ini, seluruh slot tiket pendaftaran yang telah terbit tetap berlaku penuh (valid) untuk jadwal pengganti yang ditetapkan, dan tidak berlaku pengembalian dana tunai.
            </p>
          </div>
        </div>

        {/* Clause 4 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-[#FF4655] bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-[#FF4655]/40" />
            KLAUSUL 04
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <CreditCard className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>KENDALA PAYMENT GATEWAY (DOKU)</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            4. Kelebihan Bayar, Pendebetan Ganda, &amp; Galat Gateway
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-3">
            <p>
              Kami berkomitmen menjamin hak finansial setiap peserta. Pengembalian dana dapat diproses pada kondisi-kondisi teknis berikut:
            </p>
            <ul className="space-y-2 text-xs font-mono text-white/80">
              <li className="flex items-start gap-2">
                <span className="text-[#FF4655] font-bold">»</span>
                <span><strong>Pendebetan Ganda (Double Charge):</strong> Saldo rekening bank atau e-wallet peserta terpotong lebih dari satu kali untuk satu nomor pesanan (Order ID) yang sama melalui sistem DOKU.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF4655] font-bold">»</span>
                <span><strong>Kelebihan Nominal Transfer:</strong> Peserta mentransfer nominal yang melebihi jumlah tagihan resmi yang tertera pada invoice.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF4655] font-bold">»</span>
                <span><strong>Kuota Penuh Sesaat Sebelum Penyelesaian:</strong> Terjadi kondisi langka di mana kuota peserta habis pada detik yang bersamaan ketika transaksi gateway berhasil dibukukan.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Clause 5 */}
        <div className="relative bg-[#121820] clip-chamfer-card p-6 sm:p-8 shadow-xl">
          <TacticalOutline variant="card" className="text-white/15" />
          <div className="absolute top-3 right-8 font-mono text-[10px] text-white/50 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10">
            <TacticalOutline variant="btn" className="text-white/15" />
            KLAUSUL 05
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <HelpCircle className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>SOP &amp; PROSEDUR KLAIM</span>
          </div>
          <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">
            5. Alur &amp; Syarat Pengajuan Klaim Refund
          </h2>
          <div className="text-sm text-white/70 leading-relaxed space-y-4">
            <p>
              Untuk memproses klaim kelebihan bayar atau pembatalan sah sesuai ketentuan di atas, pemohon wajib mengikuti prosedur berikut:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <div className="bg-black/40 border border-white/10 p-4 clip-chamfer">
                <span className="text-[#FF4655] font-bold block mb-1">LANGKAH 1 // LAPOR</span>
                <p className="text-white/70">Kirim pesan ke Hotline WhatsApp maksimal <strong>3 x 24 jam</strong> sejak transaksi terjadi.</p>
              </div>
              <div className="bg-black/40 border border-white/10 p-4 clip-chamfer">
                <span className="text-[#FF4655] font-bold block mb-1">LANGKAH 2 // DOKUMEN</span>
                <p className="text-white/70">Lampirkan Order ID / Kode Invoice, bukti transfer mutasi rekening, dan nama bank penerima refund.</p>
              </div>
              <div className="bg-black/40 border border-white/10 p-4 clip-chamfer">
                <span className="text-[#FF4655] font-bold block mb-1">LANGKAH 3 // PENCAIRAN</span>
                <p className="text-white/70">Verifikasi 1–3 hari kerja. Pencairan dana diproses 3–14 hari kerja perbankan ke rekening asal.</p>
              </div>
            </div>

            <div className="p-4 bg-black/50 border border-white/10 clip-chamfer font-mono text-xs text-white/80 space-y-1">
              <div className="text-white font-bold">PUSAT RESOLUSI &amp; KLAIM KEUANGAN:</div>
              <div>Pengelola: Yayasan WALUYA RAHMAT INSANI NUSANTARA</div>
              <div>WhatsApp Finance: <span className="text-[#FF4655]">+62 895-2428-4811</span></div>
              <div>Format Pengajuan: <code>[REFUND] - [Kode Order] - [Nama Pendaftar] - [Keterangan]</code></div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
