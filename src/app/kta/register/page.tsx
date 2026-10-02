"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { DOKU_JOKUL_SCRIPT_URL, openDokuCheckout } from "@/lib/doku-popup";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";
import { 
  UserPlus, 
  ShieldCheck, 
  ChevronRight, 
  CreditCard, 
  CheckCircle2, 
  Sparkles,
  QrCode,
  ArrowLeft
} from "lucide-react";
import { toast } from "sonner";

export default function KtaRegisterPage() {
  const [clubs, setClubs] = useState<any[]>([]);
  const [selectedClubId, setSelectedClubId] = useState<string>("");
  const [isCustomClub, setIsCustomClub] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    email: "",
    birthDate: "",
    gender: "L",
    clubId: "",
    kontingen: "",
    provinsi: "Jawa Barat",
    kabupatenKota: "Garut",
    alamat: "",
    nisn: "",
    asalSekolah: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentSession, setPaymentSession] = useState<any>(null);

  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "https://api.sangsakala.com"}/kta/clubs`);
        const result = await res.json();
        if (result.success) {
          setClubs(result.data);
        }
      } catch (err) {
        console.error("Gagal memuat daftar klub", err);
      }
    };
    fetchClubs();
  }, []);

  const handleClubChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedClubId(val);
    if (val === "CUSTOM") {
      setIsCustomClub(true);
      setFormData({ ...formData, clubId: "", kontingen: "" });
    } else {
      setIsCustomClub(false);
      const selectedClub = clubs.find(c => c.id === val);
      setFormData({ ...formData, clubId: val, kontingen: selectedClub ? selectedClub.name : "" });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.whatsapp.trim()) {
      toast.error("Nama lengkap dan nomor WhatsApp wajib diisi.");
      return;
    }
    
    if (!isCustomClub && selectedClubId) {
      const selectedClub = clubs.find(c => c.id === selectedClubId);
      if (selectedClub && selectedClub.status !== "ACTIVE") {
        toast.error(`Klub ${selectedClub.name} berstatus TIDAK AKTIF. Harap perpanjang SK terlebih dahulu.`);
        return;
      }
    }

    setIsSubmitting(true);
    const apiUrl =
      process.env.NEXT_PUBLIC_SANGSAKALA_API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "https://api.sangsakala.com";

    try {
      // 1. Simpan data calon anggota ke /kta/register
      const regRes = await fetch(`${apiUrl}/kta/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const regJson = await regRes.json();
      if (!regRes.ok || !regJson.success) {
        throw new Error(regJson.message || "Gagal menyimpan pendaftaran KTA");
      }

      const createdMember = regJson.data;

      // 2. Buat sesi pembayaran DOKU Checkout ke /payments/kta-checkout
      const payRes = await fetch(`${apiUrl}/payments/kta-checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ktaMemberId: createdMember.id,
          isRenewal: false,
          callbackUrlResult: window.location.origin + "/kta",
        }),
      });

      const payJson = await payRes.json();
      if (!payRes.ok || !payJson.success) {
        throw new Error(payJson.message || "Gagal membuat sesi pembayaran DOKU");
      }

      setPaymentSession({
        member: createdMember,
        paymentUrl: payJson.paymentUrl,
        invoiceNumber: payJson.invoiceNumber,
        amount: payJson.amount || 125000,
      });

      // 3. Buka popup DOKU modal
      openDokuCheckout(payJson.paymentUrl);
      toast.success("Formulir tersimpan! Membuka popup pembayaran...");
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Terjadi kesalahan saat memproses pendaftaran.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B10] text-[#ECE8E1] relative overflow-hidden select-none pb-24">
      {/* Script Jokul JS */}
      <Script src={DOKU_JOKUL_SCRIPT_URL} strategy="afterInteractive" />

      {/* Background Grid & Watermark */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-3xl relative z-10 space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-white/50">
          <Link href="/kta" className="hover:text-[#FF4655] transition-colors flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>PORTAL KTA</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/30" />
          <span className="text-[#FF4655] font-bold uppercase">PENDAFTARAN KTA BARU</span>
        </div>

        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-display font-bold uppercase text-white tracking-tight">
            FORMULIR REGISTRASI KTA RESMI
          </h1>
          <p className="text-white/60 text-xs sm:text-sm font-mono leading-relaxed">
            Pendaftaran tanda anggota FESPATI Kabupaten Garut. Berlaku selama 1 tahun sejak diaktifkan secara resmi oleh pengurus.
          </p>
        </div>

        {/* Jika belum checkout, tampilkan form */}
        {!paymentSession ? (
          <form onSubmit={handleSubmit} className="bg-[#0F141E]/95 border border-white/15 p-6 sm:p-8 clip-chamfer-card relative space-y-5">
            <TacticalOutline variant="card" className="text-white/15" />

            <div className="relative z-10 space-y-5">
              {/* Biaya Banner */}
              <div className="p-4 bg-[#FF4655]/10 border border-[#FF4655]/30 flex flex-wrap justify-between items-center gap-2">
                <div>
                  <div className="text-xs font-mono text-[#FF4655] font-bold uppercase">
                    BIAYA PENDAFTARAN KTA BARU
                  </div>
                  <div className="text-[11px] font-mono text-white/60">
                    Durasi: 1 Tahun (Termasuk proses pengajuan nomor resmi ke Pengurus Pusat)
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-display font-bold text-[#FF4655]">
                  Rp 125.000
                </div>
              </div>

              {/* Data Pribadi */}
              <div className="space-y-3">
                <div className="text-xs font-mono text-white/50 uppercase tracking-widest border-b border-white/10 pb-1">
                  1. IDENTITAS PEMOHON
                </div>

                <div>
                  <label className="text-xs font-mono text-white/70 block mb-1">
                    Nama Lengkap (Sesuai KTP / Akta): *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Contoh: Muhammad Iqbal Pratama"
                    className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-[#FF4655]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-mono text-white/70 block mb-1">
                      Nomor WhatsApp: *
                    </label>
                    <input
                      type="tel"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      required
                      placeholder="08123456789"
                      className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-[#FF4655]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-white/70 block mb-1">
                      Email Address:
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="email@anda.com"
                      className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-[#FF4655]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-mono text-white/70 block mb-1">
                      Jenis Kelamin:
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-[#FF4655]"
                    >
                      <option value="L">Laki-laki</option>
                      <option value="P">Perempuan</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-mono text-white/70 block mb-1">
                      Tanggal Lahir:
                    </label>
                    <input
                      type="date"
                      name="birthDate"
                      value={formData.birthDate}
                      onChange={handleChange}
                      className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-[#FF4655]"
                    />
                  </div>
                </div>
              </div>

              {/* Afiliasi */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-mono text-white/50 uppercase tracking-widest border-b border-white/10 pb-1">
                  2. AFILIASI KLUB & ALAMAT
                </div>

                <div>
                  <label className="text-xs font-mono text-white/70 block mb-1">
                    Klub / Sasana Panahan:
                  </label>
                  <select
                    className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-[#FF4655] mb-2"
                    value={selectedClubId}
                    onChange={handleClubChange}
                  >
                    <option value="">-- Pilih Klub Anda --</option>
                    {clubs.map(c => (
                      <option 
                        key={c.id} 
                        value={c.id} 
                        disabled={c.status !== "ACTIVE"}
                        className={c.status !== "ACTIVE" ? "text-gray-500 bg-gray-900" : ""}
                      >
                        {c.name} {c.status !== "ACTIVE" ? "(TIDAK AKTIF - Perlu Perpanjang SK)" : ""}
                      </option>
                    ))}
                    <option value="CUSTOM">[LAINNYA] - Klub Luar Garut / Sekolah / Mandiri</option>
                  </select>

                  {isCustomClub && (
                    <input
                      type="text"
                      name="kontingen"
                      value={formData.kontingen}
                      onChange={handleChange}
                      placeholder="Ketik nama klub / sekolah Anda..."
                      className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-[#FF4655] border-l-4 border-l-yellow-500"
                      required={isCustomClub}
                    />
                  )}
                </div>

                <div>
                  <label className="text-xs font-mono text-white/70 block mb-1">
                    Alamat Lengkap Domisili:
                  </label>
                  <textarea
                    name="alamat"
                    rows={2}
                    value={formData.alamat}
                    onChange={handleChange}
                    placeholder="Alamat jalan, kelurahan, kecamatan..."
                    className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2 text-sm font-mono outline-none focus:border-[#FF4655]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-mono text-white/70 block mb-1">
                      NISN (Khusus Pelajar):
                    </label>
                    <input
                      type="text"
                      name="nisn"
                      value={formData.nisn}
                      onChange={handleChange}
                      placeholder="Nomor Induk Siswa Nasional..."
                      className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-[#FF4655]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-white/70 block mb-1">
                      Asal Sekolah (Khusus Pelajar):
                    </label>
                    <input
                      type="text"
                      name="asalSekolah"
                      value={formData.asalSekolah}
                      onChange={handleChange}
                      placeholder="Nama SD/SMP/SMA..."
                      className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-[#FF4655]"
                    />
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#FF4655] hover:bg-[#FF5E6D] disabled:opacity-40 text-white font-heading font-bold text-xs uppercase tracking-widest clip-chamfer-btn transition-all shadow-[0_0_25px_rgba(255,70,85,0.3)] flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>MENYIMPAN DATA & MEMBUKA PEMBAYARAN...</>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      LANJUTKAN KE PEMBAYARAN (RP 125.000)
                    </>
                  )}
                </button>
                <p className="text-[11px] font-mono text-white/40 text-center">
                  Pembayaran diproses instan via DOKU Checkout Popup (QRIS & Virtual Account).
                </p>
              </div>
            </div>
          </form>
        ) : (
          /* Tampilan Setelah Checkout Session Dibuat */
          <div className="bg-[#0F141E]/95 border border-white/15 p-6 sm:p-8 clip-chamfer-card relative space-y-5">
            <TacticalOutline variant="card" className="text-white/15" />

            <div className="relative z-10 space-y-4">
              <div className="p-4 bg-emerald-950/30 border border-emerald-500/40 text-xs font-mono text-emerald-300 space-y-1">
                <div className="flex items-center gap-2 font-bold uppercase text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>PENDAFTARAN TERCATAT // MENUNGGU PEMBAYARAN</span>
                </div>
                <p>
                  Data pemohon a.n <strong className="text-white">{paymentSession.member.name}</strong> telah tersimpan dalam sistem.
                </p>
              </div>

              <div className="bg-[#141A24] p-5 border border-white/10 space-y-2 text-xs font-mono">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-white/50">INVOICE:</span>
                  <span className="font-bold text-[#FF4655]">{paymentSession.invoiceNumber}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-white/50">TOTAL BIAYA:</span>
                  <span className="font-bold text-white text-base">
                    Rp {paymentSession.amount.toLocaleString("id-ID")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50">DURASI:</span>
                  <span className="text-white">1 Tahun Keanggotaan</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openDokuCheckout(paymentSession.paymentUrl)}
                className="w-full py-4 bg-[#FF4655] hover:bg-[#FF5E6D] text-white font-heading font-bold text-xs uppercase tracking-widest clip-chamfer-btn transition-all shadow-[0_0_25px_rgba(255,70,85,0.3)] flex items-center justify-center gap-2"
              >
                <QrCode className="w-5 h-5" />
                BUKA POPUP PEMBAYARAN DOKU (QRIS / VA)
              </button>

              <div className="text-center pt-2">
                <Link href="/kta" className="text-xs font-mono text-white/50 hover:text-white transition-colors">
                  ← Kembali ke Halaman Portal KTA
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
