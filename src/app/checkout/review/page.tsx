"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { events } from "@/lib/data";
import { submitRegistration } from "@/app/actions/submitOrder";
import { toast } from "sonner";
import Script from "next/script";
import { DOKU_JOKUL_SCRIPT_URL, openDokuCheckout } from "@/lib/doku-popup";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";
import { 
  ChevronRight, 
  ChevronLeft, 
  CreditCard, 
  ShieldCheck, 
  CheckCircle2, 
  User, 
  Building2, 
  MapPin, 
  Phone, 
  Mail,
  Copy,
  Check,
  QrCode,
  Sparkles
} from "lucide-react";

const DEFAULT_FESPATI_GARUT_CLUBS = [
  "AL AQSHA",
  "BADAHIYAH ARCHERY CLUB",
  "BBB",
  "D'RAAS STABLE",
  "DADANG JAYA ARCHERY",
  "GARUT HORSEBOW ARCHERY",
  "JANNISARY ARCHERY CLUB",
  "JEMPARING GARUT CLUB",
  "KAHFI ARCHERY",
  "NGAJAGO ARCHERY CLUB",
  "OJOL ARCHERY CLUB",
  "OTW ARCHERY CLUB",
  "RUMAH ARCHERY GARUT ( RAGA )",
  "SCOUT ARCHERY COMMUNITY",
  "SUDIRMAN ARCHERY",
  "TUAH HORSEBOW ACRHERY",
  "WALID IBRAHIM SUNNAH SPORT (WISS)"
];

export default function CheckoutReviewPage() {
  const router = useRouter();
  const [order, setOrder] = useState<any>(null);
  const [eventData, setEventData] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [copiedBank, setCopiedBank] = useState(false);
  const [selectedKtaBundles, setSelectedKtaBundles] = useState<Record<number, boolean>>({});
  const [paymentMode, setPaymentMode] = useState<"DOKU" | "MANUAL">("DOKU");
  const [clubs, setClubs] = useState<any[]>([]);

  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const apiUrl =
          process.env.NEXT_PUBLIC_SANGSAKALA_API_URL ||
          process.env.NEXT_PUBLIC_API_URL ||
          "https://api.sangsakala.com";
        const res = await fetch(`${apiUrl}/kta/clubs`);
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setClubs(json.data);
        }
      } catch (e) {
        // Fallback to DEFAULT_FESPATI_GARUT_CLUBS
      }
    };
    fetchClubs();
  }, []);

  const isOfficialFespatiClub = (clubName: string | undefined | null) => {
    if (!clubName) return false;
    const clean = clubName.trim().toLowerCase().replace(/[\s\-_().]/g, "");
    if (!clean || clean.length < 2 || clean === "test") return false;

    const activeClubs = clubs.length > 0
      ? clubs.filter((c: any) => c.status === "ACTIVE" || !c.status)
      : DEFAULT_FESPATI_GARUT_CLUBS.map((name) => ({ name }));

    return activeClubs.some((c: any) => {
      const rawTarget = (c.name || "").trim().toLowerCase();
      const cleanTarget = rawTarget.replace(/[\s\-_().]/g, "");
      if (cleanTarget === clean) return true;

      // Toleransi singkatan/akronim resmi dalam tanda kurung
      const matchParen = rawTarget.match(/\((.*?)\)/);
      if (matchParen && matchParen[1]) {
        const parenClean = matchParen[1].trim().toLowerCase().replace(/[\s\-_().]/g, "");
        if (parenClean === clean) return true;
      }
      return false;
    });
  };

  const toggleKtaBundle = (idx: number) => {
    setSelectedKtaBundles((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  useEffect(() => {
    const data = localStorage.getItem("sangsakala_pending_order");
    if (!data) {
      router.push("/events");
      return;
    }
    const parsed = JSON.parse(data);
    setOrder(parsed);

    // Ambil detail event live dari API dengan fallback ke data.ts
    const loadEventDetails = async () => {
      const apiUrl =
        process.env.NEXT_PUBLIC_SANGSAKALA_API_URL ||
        process.env.NEXT_PUBLIC_API_URL ||
        "https://api.sangsakala.com";
      let liveEvent = null;
      try {
        const res = await fetch(`${apiUrl}/events/public/${parsed.eventId}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            liveEvent = json.data;
          }
        }
      } catch (err) {
        console.warn("Gagal fetch live event, using fallback data.ts:", err);
      }

      const finalEv = liveEvent || events.find((e) => e.slug === parsed.eventId);
      setEventData(finalEv);

      const method = finalEv?.paymentMethod || "HYBRID";
      if (method === "PAYMENT_GATEWAY") {
        setPaymentMode("DOKU");
      } else if (method === "MANUAL") {
        setPaymentMode("MANUAL");
      } else {
        setPaymentMode("DOKU");
      }
    };

    loadEventDetails();
  }, [router]);

  if (!order || !eventData) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B10] flex items-center justify-center text-white/50 font-mono text-sm">
        <span className="inline-block w-2 h-2 bg-[#FF4655] animate-ping mr-3" />
        MEMUAT RINGKASAN DOSSIER...
      </div>
    );
  }

  const event = eventData;

  if (!event) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B10] flex items-center justify-center text-[#FF4655] font-mono text-sm">
        EVENT TIDAK DITEMUKAN.
      </div>
    );
  }

  const handleCopyAccount = (accNo: string) => {
    navigator.clipboard.writeText(accNo);
    setCopiedBank(true);
    toast.success("Nomor rekening berhasil disalin");
    setTimeout(() => setCopiedBank(false), 2000);
  };

  const participants = order?.participants || [];
  const isKtaEvent = event.requireKta || event.ktaRequirement === "HYBRID" || event.ktaRequirement === "REQUIRED";
  const effectivePaymentMethod = event.paymentMethod || "HYBRID";

  // Hitung total biaya KTA berdasarkan pilihan per peserta (Khusus klub resmi FESPATI Garut)
  let totalKtaFee = 0;
  let totalBundleCount = 0;
  participants.forEach((p: any, idx: number) => {
    const participantClub = p.klub || order.klub || "";
    const isFespatiClub = isOfficialFespatiClub(participantClub);
    const pStatus = p.ktaStatus || "NON_KTA";
    const isRenewal = pStatus === "BERAKHIR" || pStatus === "EXPIRED" || Boolean(p.noKta && p.noKta !== "-" && p.noKta !== "--");
    const isEligible = isRenewal || isFespatiClub;

    if (selectedKtaBundles[idx] && isEligible) {
      const fee = isRenewal ? 80000 : 125000;
      totalKtaFee += fee;
      totalBundleCount += 1;
    }
  });

  const finalPrice = (order?.totalPrice || 0) + totalKtaFee;

  const handleSubmit = async () => {
    if (!agreed) return;
    setIsSubmitting(true);

    const orderId = `ORD-${Date.now()}`;
    const updatedParticipants =
      order.participants?.map((p: any, idx: number) => {
        const participantClub = p.klub || order.klub || "";
        const isFespatiClub = isOfficialFespatiClub(participantClub);
        const pStatus = p.ktaStatus || "NON_KTA";
        const isRenewal = pStatus === "BERAKHIR" || pStatus === "EXPIRED" || Boolean(p.noKta && p.noKta !== "-" && p.noKta !== "--");
        const isEligible = isRenewal || isFespatiClub;
        const isBundled = !!selectedKtaBundles[idx] && isEligible;
        const bType = isBundled ? (isRenewal ? "RENEWAL" : "NEW") : null;
        const bFee = isBundled ? (isRenewal ? 80000 : 125000) : 0;
        
        let safeNoKta = p.noKta;
        if (isBundled && !isRenewal && (!safeNoKta || safeNoKta === "-" || safeNoKta === "--" || safeNoKta === "0")) {
          safeNoKta = "member-auto";
        }

        return {
          ...p,
          uniqueId:
            p.uniqueId ||
            `P-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
          bundleKta: isBundled,
          bundleType: bType,
          bundleFee: bFee,
          noKta: safeNoKta,
        };
      }) || [];

    // Kirim data ke API via Server Action
    const response = await submitRegistration({
      type: "registration",
      orderId: orderId,
      registrationType: order.registrationType,
      koordinatorName: order.koordinatorName,
      email: order.email,
      klub: order.klub,
      provinsi: order.provinsi,
      kabupatenKota: order.kabupatenKota,
      categoryIds: order.categoryIds,
      whatsapp: order.whatsapp,
      participants: updatedParticipants,
      totalPrice: finalPrice,
      eventName: event.title,
      eventSlug: event.slug,
      spreadsheetId: order.spreadsheetId,
      contacts: event.contacts,
      totalKtaFee,
      totalBundleCount,
    });

    if (response && response.success === false) {
      toast.error(response.message || "Terjadi kesalahan saat memproses pendaftaran.");
      setIsSubmitting(false);
      return;
    }

    const apiUrl =
      process.env.NEXT_PUBLIC_SANGSAKALA_API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "https://api.sangsakala.com";

    let dokuPaymentUrl = "";
    let invoiceNumber = "";

    if (paymentMode === "DOKU") {
      try {
        const hasAnyKtaBundle = totalBundleCount > 0;
        const checkoutEndpoint = hasAnyKtaBundle
          ? `${apiUrl}/payments/bundle-checkout`
          : `${apiUrl}/payments/checkout`;

        const checkoutPayload = hasAnyKtaBundle
          ? {
              orderId,
              bundleItems: updatedParticipants
                .filter((p: any) => p.bundleKta)
                .map((p: any) => ({
                  uniqueId: p.uniqueId,
                  name: p.name,
                  noKta: p.noKta,
                  bundleType: p.bundleType,
                  bundleFee: p.bundleFee,
                  whatsapp: p.whatsapp || order.whatsapp,
                  email: p.email || order.email,
                  klub: p.klub || order.klub,
                  provinsi: p.provinsi || order.provinsi,
                  kabupatenKota: p.kabupatenKota || order.kabupatenKota,
                  asalSekolah: p.asalSekolah,
                  nisn: p.nisn,
                })),
              eventAmount: order.totalPrice,
              totalBundleFee: totalKtaFee,
              callbackUrlResult: window.location.origin + `/checkout/success?order=${orderId}`,
            }
          : {
              orderId,
              amount: finalPrice,
              callbackUrlResult: window.location.origin + `/checkout/success?order=${orderId}`,
            };

        const res = await fetch(checkoutEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(checkoutPayload),
        });

        const json = await res.json();
        if (json.success && json.paymentUrl) {
          dokuPaymentUrl = json.paymentUrl;
          invoiceNumber = json.invoiceNumber;
          // Buka popup DOKU modal langsung di atas layar
          openDokuCheckout(json.paymentUrl);
        } else {
          console.error("DOKU session creation failed:", json);
          toast.error(json.message || "Gagal membuat sesi pembayaran DOKU.");
          setIsSubmitting(false);
          return;
        }
      } catch (dokuErr: any) {
        console.error("Gagal inisialisasi DOKU Checkout:", dokuErr);
        toast.error("Gagal terhubung ke layanan pembayaran DOKU. Silakan coba lagi.");
        setIsSubmitting(false);
        return;
      }
    }

    // Simpan data untuk halaman sukses
    localStorage.setItem(
      "sangsakala_success_order",
      JSON.stringify({
        ...order,
        orderId: orderId,
        participants: updatedParticipants,
        bankInfo: event.bankInfo,
        contacts: event.contacts,
        eventName: event.title,
        eventSlug: event.slug,
        totalPrice: finalPrice,
        paymentMode,
        dokuPaymentUrl,
        invoiceNumber,
        totalKtaFee,
        totalBundleCount,
      })
    );

    // Hapus sesi order yang pending
    localStorage.removeItem("sangsakala_pending_order");

    // Arahkan ke Halaman Sukses
    router.push(`/checkout/success?order=${orderId}${invoiceNumber ? `&invoice=${invoiceNumber}` : ""}`);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B10] text-[#0F172A] dark:text-[#ECE8E1] relative overflow-hidden select-none pb-24 transition-colors duration-200">
      {/* Script DOKU Jokul Checkout Modal Popup */}
      <Script src={DOKU_JOKUL_SCRIPT_URL} strategy="afterInteractive" />

      {/* Background Grid & Watermark */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute right-6 top-20 hidden lg:block text-right pointer-events-none">
        <span className="text-9xl font-display font-bold text-white/[0.03] tracking-widest uppercase block">
          SUMMARY
        </span>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-4xl relative z-10">
        {/* Tactical Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-mono text-white/50 mb-8 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-[#FF4655] transition-colors">
            BERANDA
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/30" />
          <Link href={`/events/${event.slug}`} className="hover:text-[#FF4655] transition-colors truncate max-w-[200px] sm:max-w-none">
            {event.title.toUpperCase()}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/30" />
          <span className="text-[#FF4655] font-bold uppercase">
            RINGKASAN PEMBAYARAN
          </span>
        </div>

        {/* Tactical Header Card */}
        <div className="relative bg-[#0F141E]/95 clip-chamfer-card p-6 sm:p-8 mb-8 shadow-2xl border border-white/10 backdrop-blur-md">
          <TacticalOutline variant="card" className="text-white/20" zIndex="z-20" />
          
          <div className="relative z-10 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase">
              <span className="inline-block w-2 h-2 bg-[#FF4655] animate-ping" />
              // PROTOKOL TRANSAKSI // FINAL REVIEW
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold uppercase tracking-tight text-white">
              RINGKASAN & INSTRUKSI PEMBAYARAN
            </h1>
            <p className="text-xs sm:text-sm text-white/60 font-mono">
              Event: <strong className="text-white">{event.title}</strong>
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Card 1: Data Pendaftar */}
          <div className="relative bg-[#0F141E]/95 clip-chamfer-card p-6 shadow-xl border border-white/10">
            <TacticalOutline variant="card" className="text-white/20" zIndex="z-20" />
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-heading text-base font-bold uppercase text-white tracking-wide">
                  DATA IDENTITAS PENDAFTAR
                </span>
                <span className="text-[10px] font-mono text-[#FF4655] bg-[#FF4655]/10 border border-[#FF4655]/30 px-2 py-0.5">
                  {order.registrationType.toUpperCase()}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="space-y-1">
                  <span className="text-white/40 block">// NAMA PENANGGUNG JAWAB</span>
                  <span className="text-white font-bold text-sm">{order.koordinatorName}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-white/40 block">// ASAL KLUB / UTUSAN</span>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-white font-bold text-sm">{order.klub}</span>
                    {isOfficialFespatiClub(order.klub) ? (
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-1.5 py-0.5 font-bold">
                        NAUNGAN FESPATI GARUT
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-white/50 bg-white/5 border border-white/10 px-1.5 py-0.5">
                        LUAR FESPATI GARUT
                      </span>
                    )}
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-white/40 block">// WILAYAH DOMISILI</span>
                  <span className="text-white">{order.kabupatenKota}, {order.provinsi}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-white/40 block">// WHATSAPP & EMAIL</span>
                  <span className="text-white">{order.whatsapp} • {order.email}</span>
                </div>
                {order.registrationType === "Individu" && (
                  <>
                    {order.participants[0]?.asalSekolah && (
                      <div className="space-y-1">
                        <span className="text-white/40 block">// ASAL SEKOLAH</span>
                        <span className="text-white">{order.participants[0].asalSekolah}</span>
                      </div>
                    )}
                    {order.participants[0]?.nisn && (
                      <div className="space-y-1">
                        <span className="text-white/40 block">// NISN</span>
                        <span className="text-white">{order.participants[0].nisn}</span>
                      </div>
                    )}
                    {order.participants[0]?.noKta && (
                      <div className="space-y-1">
                        <span className="text-white/40 block">// STATUS JALUR & NO. KTA</span>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[#FF4655] font-bold font-mono">
                            KTA: {order.participants[0].noKta}
                          </span>
                          {order.participants[0]?.selekcabStatus === "SELEKCAB" ? (
                            <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-400 px-2 py-0.5 border border-emerald-500/40 font-bold">
                              ELIGIBLE SELEKCAB & SCORING DAY
                            </span>
                          ) : order.participants[0]?.ktaStatus === "BERAKHIR" ? (
                            <span className="text-[10px] font-mono bg-amber-500/20 text-amber-300 px-2 py-0.5 border border-amber-500/40">
                              SCORING DAY (KTA TIDAK AKTIF)
                            </span>
                          ) : (
                            <span className="text-[10px] font-mono bg-white/10 text-white/60 px-2 py-0.5 border border-white/15">
                              SCORING DAY ONLY
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Card 2: Rincian Tagihan */}
          <div className="relative bg-[#0F141E]/95 clip-chamfer-card p-6 shadow-xl border border-white/10">
            <TacticalOutline variant="card" className="text-white/20" zIndex="z-20" />
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-heading text-base font-bold uppercase text-white tracking-wide">
                  RINCIAN KEPESERTAAN & BIAYA
                </span>
                <span className="text-[10px] font-mono text-white/50">
                  {order.participants?.length || 0} PESERTA
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {order.participants?.map((p: any, i: number) => {
                  const displayName =
                    order.registrationType === "Individu" ? order.koordinatorName : p.name;
                  const participantClub = p.klub || order.klub || "";
                  const isFespatiClub = isOfficialFespatiClub(participantClub);
                  const pKtaStatus = p.ktaStatus || "NON_KTA";
                  const pBundleType: "RENEWAL" | "NEW" | null =
                    pKtaStatus === "BERAKHIR" ? "RENEWAL" : (pKtaStatus === "AKTIF" || !isFespatiClub) ? null : "NEW";
                  const isBundled = !!selectedKtaBundles[i] && (pBundleType !== null);

                  return (
                    <div key={i} className="py-4 space-y-3">
                      {p.categoryIds?.map((catId: string, catIdx: number) => {
                        const cat = (event.categories || []).find((c: any) => c.id === catId);
                        return (
                          <div
                            key={`${i}-${catIdx}`}
                            className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm gap-2 sm:gap-4"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-bold text-white break-words text-sm sm:text-base">
                                  {displayName || "-"}
                                </span>
                                {p.asalSekolah && (
                                  <span className="text-xs font-mono text-white/60">
                                    ({p.asalSekolah})
                                  </span>
                                )}
                                {p.noKta && p.noKta !== "-" && (
                                  <span className="text-[10px] font-mono bg-[#FF4655]/20 text-[#FF4655] px-1.5 py-0.5 border border-[#FF4655]/30 shrink-0">
                                    KTA: {p.noKta}
                                  </span>
                                )}
                                {p.selekcabStatus === "SELEKCAB" ? (
                                  <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 border border-emerald-500/40 shrink-0 font-bold">
                                    SELEKCAB & SCORING
                                  </span>
                                ) : p.ktaStatus === "BERAKHIR" ? (
                                  <span className="text-[10px] font-mono bg-amber-500/20 text-amber-300 px-1.5 py-0.5 border border-amber-500/40 shrink-0">
                                    SCORING (KTA TIDAK AKTIF)
                                  </span>
                                ) : (
                                  <span className="text-[10px] font-mono bg-white/10 text-white/60 px-1.5 py-0.5 border border-white/15 shrink-0">
                                    SCORING DAY
                                  </span>
                                )}
                              </div>
                              <div className="text-xs font-mono text-white/50 mt-1">
                                {cat?.name || "-"}
                              </div>
                            </div>
                            <div className="font-mono font-bold text-white text-sm sm:text-base shrink-0 self-start sm:self-center whitespace-nowrap flex items-center justify-between sm:justify-end w-full sm:w-auto pt-1 sm:pt-0 border-t border-white/5 sm:border-t-0">
                              <span className="text-xs font-mono text-white/40 sm:hidden">Biaya:</span>
                              <span className="text-[#ECE8E1]">Rp {cat?.price.toLocaleString("id-ID") || 0}</span>
                            </div>
                          </div>
                        );
                      })}

                      {/* Opsi Bundling KTA Per Peserta (Khusus turnamen dengan ktaRequirement HYBRID / REQUIRED) */}
                      {isKtaEvent && (
                        <div className="pt-1">
                          {pKtaStatus === "AKTIF" ? (
                            <div className="p-2.5 border border-emerald-500/30 bg-emerald-500/5 flex items-center gap-2.5 text-xs font-mono">
                              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                              <span className="text-emerald-400 font-bold">KTA FESPATI Garut Terverifikasi Aktif</span>
                              <span className="text-white/50 text-[11px]">— Lolos syarat nominasi SELEKCAB & Scoring Day.</span>
                            </div>
                          ) : pBundleType === "NEW" ? (
                            <div className={`p-3 border transition-all ${
                              isBundled
                                ? "border-[#FF4655] bg-[#FF4655]/10 shadow-[0_0_12px_rgba(255,70,85,0.15)]"
                                : "border-white/10 bg-white/[0.02] hover:border-white/20"
                            }`}>
                              <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={isBundled}
                                  onChange={() => toggleKtaBundle(i)}
                                  className="mt-0.5 h-4 w-4 rounded-none border-[#FF4655]/40 bg-[#141A24] text-[#FF4655] cursor-pointer accent-[#FF4655]"
                                />
                                <div className="flex-1 min-w-0 text-xs font-mono">
                                  <div className="flex flex-wrap items-center justify-between gap-1">
                                    <div className="flex items-center gap-1.5 font-bold text-[#FF4655] uppercase tracking-wide">
                                      <Sparkles className="w-3.5 h-3.5 text-[#FF4655] shrink-0" />
                                      <span>Sekalian Buat KTA Baru FESPATI Garut (+ Rp 125.000)</span>
                                    </div>
                                    <span className="text-[11px] text-white/50 font-bold">
                                      {displayName}
                                    </span>
                                  </div>
                                  <p className="text-white/60 text-[11px] mt-0.5 leading-relaxed">
                                    Daftarkan atlet ini sebagai anggota resmi FESPATI Garut untuk masuk evaluasi nominasi seleksi cabang (SELEKCAB).
                                  </p>
                                </div>
                              </label>
                            </div>
                          ) : pBundleType === "RENEWAL" ? (
                            <div className={`p-3 border transition-all ${
                              isBundled
                                ? "border-amber-500 bg-amber-500/10 shadow-[0_0_12px_rgba(245,158,11,0.15)]"
                                : "border-white/10 bg-white/[0.02] hover:border-white/20"
                            }`}>
                              <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={isBundled}
                                  onChange={() => toggleKtaBundle(i)}
                                  className="mt-0.5 h-4 w-4 rounded-none border-amber-500/40 bg-[#141A24] text-[#FF4655] cursor-pointer accent-[#FF4655]"
                                />
                                <div className="flex-1 min-w-0 text-xs font-mono">
                                  <div className="flex flex-wrap items-center justify-between gap-1">
                                    <div className="flex items-center gap-1.5 font-bold text-amber-400 uppercase tracking-wide">
                                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                                      <span>Sekalian Perpanjang KTA FESPATI Garut (+ Rp 80.000)</span>
                                    </div>
                                    <span className="text-[11px] text-white/50 font-bold">
                                      {displayName} ({p.noKta})
                                    </span>
                                  </div>
                                  <p className="text-white/60 text-[11px] mt-0.5 leading-relaxed">
                                    Masa aktif KTA telah berakhir. Perpanjang sekarang agar atlet ini kembali berhak masuk evaluasi nominasi SELEKCAB.
                                  </p>
                                </div>
                              </label>
                            </div>
                          ) : !isFespatiClub ? (
                            <div className="p-2.5 border border-white/10 bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
                              <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-white/40 shrink-0" />
                                <span className="text-white/80">Jalur: <strong className="text-white">Scoring Day Only</strong></span>
                              </div>
                              <span className="text-[11px] text-white/50 italic">
                                Klub ({participantClub || "-"}) di luar naungan FESPATI Garut. Layanan KTA khusus klub anggota resmi FESPATI Garut.
                              </span>
                            </div>
                          ) : null}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Total Tagihan Bar */}
              <div className="p-5 flex flex-wrap justify-between items-center bg-[#FF4655]/10 border border-[#FF4655]/30 gap-2 mt-4">
                <div>
                  <div className="font-heading text-xs uppercase tracking-widest text-[#FF4655] font-bold">
                    // TOTAL TAGIHAN PEMBAYARAN
                  </div>
                  <div className="text-[11px] font-mono text-white/60">
                    {totalBundleCount > 0
                      ? `Event: Rp ${order.totalPrice.toLocaleString("id-ID")} + Bundling KTA (${totalBundleCount} Peserta): Rp ${totalKtaFee.toLocaleString("id-ID")}`
                      : "Nominal resmi tagihan transaksi Anda"}
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-display font-bold text-[#FF4655] tracking-tight">
                  Rp {finalPrice.toLocaleString("id-ID")}
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Metode Pembayaran */}
          <div className="relative bg-[#141A24]/90 p-6 border border-white/15 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#FF4655] text-xs font-mono tracking-widest uppercase">
                <CreditCard className="w-4 h-4" />
                // METODE PEMBAYARAN RESMI
              </div>
              {effectivePaymentMethod !== "HYBRID" && (
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 uppercase">
                  {effectivePaymentMethod === "PAYMENT_GATEWAY" ? "AUTOMATIC GATEWAY" : "MANUAL VERIFICATION"}
                </span>
              )}
            </div>

            <div className={`grid gap-3 pt-1 ${effectivePaymentMethod === "HYBRID" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"}`}>
              {/* Opsi DOKU: Tampil jika PAYMENT_GATEWAY atau HYBRID */}
              {(effectivePaymentMethod === "PAYMENT_GATEWAY" || effectivePaymentMethod === "HYBRID") && (
                <button
                  type="button"
                  onClick={() => setPaymentMode("DOKU")}
                  className={`p-4 border text-left transition-all ${
                    paymentMode === "DOKU"
                      ? "border-[#FF4655] bg-[#FF4655]/10 shadow-[0_0_15px_rgba(255,70,85,0.2)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-white text-xs font-mono uppercase">
                      <QrCode className="w-4 h-4 text-[#FF4655]" />
                      <span>DOKU Checkout (Instant)</span>
                    </div>
                    {paymentMode === "DOKU" && (
                      <span className="w-2 h-2 rounded-full bg-[#FF4655] animate-ping" />
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-white/60 mt-1">
                    QRIS (GoPay, OVO, Dana) & Virtual Account (BCA, Mandiri, BRI, BNI). Verifikasi otomatis seketika tanpa upload bukti.
                  </div>
                </button>
              )}

              {/* Opsi MANUAL: Tampil jika MANUAL atau HYBRID */}
              {(effectivePaymentMethod === "MANUAL" || effectivePaymentMethod === "HYBRID") && (
                <button
                  type="button"
                  onClick={() => setPaymentMode("MANUAL")}
                  className={`p-4 border text-left transition-all ${
                    paymentMode === "MANUAL"
                      ? "border-[#FF4655] bg-[#FF4655]/10 shadow-[0_0_15px_rgba(255,70,85,0.2)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-white text-xs font-mono uppercase">
                      <CreditCard className="w-4 h-4 text-amber-400" />
                      <span>Transfer Bank Manual</span>
                    </div>
                    {paymentMode === "MANUAL" && (
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-white/60 mt-1">
                    Transfer rekening manual ke panitia & wajib upload foto bukti transfer untuk validasi manual.
                  </div>
                </button>
              )}
            </div>

            {/* Info Rekening Hanya Jika Memilih MANUAL */}
            {paymentMode === "MANUAL" && (
              <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-mono text-white/60 uppercase">
                      BANK TUJUAN
                    </div>
                    <div className="text-xl font-display font-bold text-white uppercase tracking-wider">
                      {event.bankInfo?.bank}
                    </div>
                    <div className="text-xs font-mono text-white/70 mt-1">
                      Atas Nama: <strong className="text-white">{event.bankInfo?.accountName}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-[#0F141E] border border-white/20 px-4 py-3">
                    <span className="font-mono text-xl sm:text-2xl font-bold tracking-widest text-[#FF4655]">
                      {event.bankInfo?.accountNumber}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyAccount(event.bankInfo?.accountNumber || "")}
                      className="p-2 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors"
                      title="Salin Nomor Rekening"
                    >
                      {copiedBank ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Persetujuan Terms */}
          <div className="flex items-start space-x-3 p-4 border border-white/10 bg-white/[0.02]">
            <input
              type="checkbox"
              id="terms"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 h-4 w-4 rounded-none border-white/30 bg-[#141A24] text-[#FF4655] cursor-pointer accent-[#FF4655]"
            />
            <label
              htmlFor="terms"
              className="text-xs text-white/70 font-mono leading-relaxed select-none cursor-pointer"
            >
              Saya menyatakan telah memeriksa seluruh data dan siap melakukan pembayaran sesuai tagihan, serta menyetujui{" "}
              <Link href="/terms-and-conditions" target="_blank" className="text-[#FF4655] hover:underline font-bold">
                Terms & Conditions
              </Link>
              ,{" "}
              <Link href="/privacy-policy" target="_blank" className="text-[#FF4655] hover:underline font-bold">
                Privacy Policy
              </Link>
              , dan{" "}
              <Link href="/refund-policy" target="_blank" className="text-[#FF4655] hover:underline font-bold">
                Refund Policy
              </Link>{" "}
              Sangsakala.com.
            </label>
          </div>

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              onClick={() => router.back()}
              disabled={isSubmitting}
              className="relative sm:w-1/3 py-4 font-heading uppercase tracking-wider text-xs sm:text-sm font-bold text-white/80 bg-white/5 hover:bg-white/10 transition-all clip-chamfer-btn flex items-center justify-center gap-2"
            >
              <TacticalOutline variant="btn" className="text-white/20" />
              <ChevronLeft className="w-4 h-4" />
              KEMBALI EDIT DATA
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !agreed}
              className="sm:w-2/3 py-4 font-heading uppercase tracking-widest text-xs sm:text-sm font-bold text-white bg-[#FF4655] hover:bg-[#FF5E6D] disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_25px_rgba(255,70,85,0.3)] transition-all clip-chamfer-btn flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>MEMPROSES SISTEM & INVOICE...</>
              ) : (
                <>
                  SELESAIKAN PENDAFTARAN & INSTRUKSI BAYAR
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
