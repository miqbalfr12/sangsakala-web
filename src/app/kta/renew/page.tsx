"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { DOKU_JOKUL_SCRIPT_URL, openDokuCheckout } from "@/lib/doku-popup";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";
import { verifyKtaApi, type KtaVerificationResult } from "@/lib/kta";
import { 
  RefreshCw, 
  ShieldCheck, 
  ChevronRight, 
  CreditCard, 
  CheckCircle2, 
  Sparkles,
  QrCode,
  ArrowLeft,
  AlertTriangle,
  Search
} from "lucide-react";
import { toast } from "sonner";

export default function KtaRenewPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#080B10] flex items-center justify-center text-white/50 font-mono text-sm">
          MEMUAT FORMULIR PERPANJANGAN KTA...
        </div>
      }
    >
      <KtaRenewContent />
    </Suspense>
  );
}

function KtaRenewContent() {
  const searchParams = useSearchParams();
  const ktaFromQuery = searchParams.get("kta") || "";

  const [ktaNumber, setKtaNumber] = useState(ktaFromQuery);
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [isLoadingMember, setIsLoadingMember] = useState(false);
  const [memberInfo, setMemberInfo] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentSession, setPaymentSession] = useState<any>(null);

  // Auto-search jika ada query kta
  useEffect(() => {
    if (ktaFromQuery) {
      handleLookup(ktaFromQuery);
    }
  }, [ktaFromQuery]);

  const handleLookup = async (kta: string) => {
    const clean = kta.trim();
    if (!clean) return;

    setIsLoadingMember(true);
    try {
      const res = await verifyKtaApi(clean, "");
      if (res.member) {
        setMemberInfo(res.member);
      } else {
        setMemberInfo(null);
        toast.error("Nomor KTA tidak ditemukan dalam database.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingMember(false);
    }
  };

  const handleRenewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ktaNumber.trim()) {
      toast.error("Nomor KTA wajib diisi.");
      return;
    }

    setIsSubmitting(true);
    const apiUrl =
      process.env.NEXT_PUBLIC_SANGSAKALA_API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "https://api.sangsakala.com";

    try {
      // 1. Submit renewal
      const renewRes = await fetch(`${apiUrl}/kta/renew`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ktaNumber: ktaNumber.trim(),
          whatsapp: whatsapp.trim() || undefined,
          email: email.trim() || undefined,
        }),
      });

      const renewJson = await renewRes.json();
      if (!renewRes.ok || !renewJson.success) {
        throw new Error(renewJson.message || "Gagal memproses perpanjangan KTA");
      }

      const member = renewJson.data;

      // 2. Buat sesi pembayaran DOKU Checkout
      const payRes = await fetch(`${apiUrl}/payments/kta-checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ktaMemberId: member.id,
          isRenewal: true,
          callbackUrlResult: window.location.origin + "/kta",
        }),
      });

      const payJson = await payRes.json();
      if (!payRes.ok || !payJson.success) {
        throw new Error(payJson.message || "Gagal membuat invoice pembayaran");
      }

      setPaymentSession({
        member,
        paymentUrl: payJson.paymentUrl,
        invoiceNumber: payJson.invoiceNumber,
        amount: payJson.amount || 80000,
      });

      // 3. Buka popup DOKU modal
      openDokuCheckout(payJson.paymentUrl);
      toast.success("Sesi pembayaran dibuat! Membuka popup pembayaran...");
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Terjadi kesalahan saat memproses perpanjangan.");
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
          <span className="text-amber-400 font-bold uppercase">PERPANJANGAN KTA RESMI</span>
        </div>

        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-display font-bold uppercase text-white tracking-tight">
            PERPANJANGAN MASA BERLAKU KTA
          </h1>
          <p className="text-white/60 text-xs sm:text-sm font-mono leading-relaxed">
            Perpanjangan keanggotaan 1 tahun untuk atlet dan pengurus FESPATI Kabupaten Garut.
          </p>
        </div>

        {!paymentSession ? (
          <form onSubmit={handleRenewSubmit} className="bg-[#0F141E]/95 border border-white/15 p-6 sm:p-8 clip-chamfer-card relative space-y-5">
            <TacticalOutline variant="card" className="text-white/15" />

            <div className="relative z-10 space-y-5">
              {/* Biaya Banner */}
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 flex flex-wrap justify-between items-center gap-2">
                <div>
                  <div className="text-xs font-mono text-amber-400 font-bold uppercase">
                    BIAYA PERPANJANGAN KTA
                  </div>
                  <div className="text-[11px] font-mono text-white/60">
                    Durasi: 1 Tahun tambahan (Pengajuan perpanjangan ke Pengurus Pusat FESPATI)
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-display font-bold text-amber-400">
                  Rp 80.000
                </div>
              </div>

              {/* Cari Nomor KTA */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-white/70 block">
                  Nomor KTA yang Akan Diperpanjang: *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={ktaNumber}
                    onChange={(e) => setKtaNumber(e.target.value)}
                    required
                    placeholder="Contoh: 2011502340"
                    className="flex-1 bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-amber-400"
                  />
                  <button
                    type="button"
                    onClick={() => handleLookup(ktaNumber)}
                    disabled={isLoadingMember || !ktaNumber.trim()}
                    className="px-4 bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>CARI DATA</span>
                  </button>
                </div>
              </div>

              {/* Tampilan Data Anggota Ditemukan */}
              {memberInfo && (
                <div className="p-4 bg-[#141A24] border border-white/10 space-y-2 text-xs font-mono animate-in fade-in">
                  <div className="text-white/50 text-[10px] uppercase border-b border-white/10 pb-1">
                    DATA ANGGOTA TERVERIFIKASI
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <span className="text-white/40 block">Nama Anggota:</span>
                      <span className="font-bold text-white text-sm">{memberInfo.nama}</span>
                    </div>
                    <div>
                      <span className="text-white/40 block">Klub / Kontingen:</span>
                      <span className="text-white">{memberInfo.klub || "-"}</span>
                    </div>
                    <div>
                      <span className="text-white/40 block">Status Saat Ini:</span>
                      <span className="text-amber-400 font-bold">{memberInfo.status}</span>
                    </div>
                    <div>
                      <span className="text-white/40 block">Masa Berlaku Sebelumnya:</span>
                      <span className="text-white/80">{memberInfo.masaBerlaku || "-"}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Update Kontak Pemohon */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-mono text-white/50 uppercase tracking-widest border-b border-white/10 pb-1">
                  KONTAK KONFIRMASI PEMOHON
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-mono text-white/70 block mb-1">
                      Nomor WhatsApp Aktif:
                    </label>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="08123456789"
                      className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-white/70 block mb-1">
                      Email Address:
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@anda.com"
                      className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-black font-heading font-bold text-xs uppercase tracking-widest clip-chamfer-btn transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>MEMPROSES PERPANJANGAN...</>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      BAYAR PERPANJANGAN SEKARANG (RP 80.000)
                    </>
                  )}
                </button>
                <p className="text-[11px] font-mono text-white/40 text-center">
                  Pembayaran instan QRIS / Virtual Account melalui DOKU Checkout Popup.
                </p>
              </div>
            </div>
          </form>
        ) : (
          /* Sesi Pembayaran Dibuat */
          <div className="bg-[#0F141E]/95 border border-white/15 p-6 sm:p-8 clip-chamfer-card relative space-y-5">
            <TacticalOutline variant="card" className="text-white/15" />

            <div className="relative z-10 space-y-4">
              <div className="p-4 bg-amber-950/30 border border-amber-500/40 text-xs font-mono text-amber-300 space-y-1">
                <div className="flex items-center gap-2 font-bold uppercase text-amber-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>PERMOHONAN TERCATAT // MENUNGGU PEMBAYARAN</span>
                </div>
                <p>
                  Perpanjangan KTA No. <strong className="text-white">{paymentSession.member.ktaNumber}</strong> a.n{" "}
                  <strong className="text-white">{paymentSession.member.name}</strong> siap dibayar.
                </p>
              </div>

              <div className="bg-[#141A24] p-5 border border-white/10 space-y-2 text-xs font-mono">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-white/50">INVOICE:</span>
                  <span className="font-bold text-amber-400">{paymentSession.invoiceNumber}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-white/50">TOTAL BIAYA:</span>
                  <span className="font-bold text-white text-base">
                    Rp {paymentSession.amount.toLocaleString("id-ID")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50">PERPANJANGAN:</span>
                  <span className="text-white">1 Tahun Keanggotaan</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openDokuCheckout(paymentSession.paymentUrl)}
                className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-black font-heading font-bold text-xs uppercase tracking-widest clip-chamfer-btn transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] flex items-center justify-center gap-2"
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
