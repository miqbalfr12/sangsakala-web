"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Script from "next/script";
import { DOKU_JOKUL_SCRIPT_URL, openDokuCheckout } from "@/lib/doku-popup";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";
import { CheckCircle2, Copy, Check, ChevronRight, Home, UploadCloud, MessageCircle, QrCode, RefreshCw } from "lucide-react";
import { toast } from "sonner";

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B10] flex items-center justify-center text-white/50 font-mono text-sm">
          MEMUAT STATUS INVOICE...
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}

function CheckoutSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const invoiceParam = searchParams.get("invoice") || searchParams.get("inv");
  const orderParam = searchParams.get("order");
  const successParam = searchParams.get("success");

  const [order, setOrder] = useState<any>(null);
  const [copiedBank, setCopiedBank] = useState(false);
  const [dokuStatus, setDokuStatus] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const sp = new URLSearchParams(window.location.search).get("success");
      if (sp) return "SUCCESS";
    }
    return "WAITING_PAYMENT";
  });
  const [checkingStatus, setCheckingStatus] = useState(false);

  const isOrderSettled =
    dokuStatus === "SUCCESS" ||
    order?.statusTagihan?.toUpperCase() === "LUNAS" ||
    order?.orderStatus?.toUpperCase() === "LUNAS" ||
    Boolean(successParam);

  const checkPaymentStatus = (activeLookup: string) => {
    if (!activeLookup) return;
    setCheckingStatus(true);
    const apiUrl =
      process.env.NEXT_PUBLIC_SANGSAKALA_API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "https://api.sangsakala.com";

    fetch(`${apiUrl}/payments/check-doku/${activeLookup}`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) {
          setDokuStatus(json.data.status);
          if (json.data.status === "SUCCESS") {
            setOrder((prev: any) =>
              prev ? { ...prev, statusTagihan: "LUNAS", orderStatus: "LUNAS" } : prev
            );
            toast.success("Pembayaran terverifikasi lunas!");
          }
        }
      })
      .catch(() => {})
      .finally(() => setCheckingStatus(false));
  };

  const [openingCheckout, setOpeningCheckout] = useState(false);

  const handleOpenDokuPopup = async () => {
    if (order?.dokuPaymentUrl && !order?.isDokuExpired) {
      openDokuCheckout(order.dokuPaymentUrl);
      return;
    }

    setOpeningCheckout(true);
    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_SANGSAKALA_API_URL ||
        process.env.NEXT_PUBLIC_API_URL ||
        "https://api.sangsakala.com";

      const payableAmount = (order?.totalBelumBayar !== undefined && Number(order?.totalBelumBayar) > 0)
        ? Number(order.totalBelumBayar)
        : Number(order?.totalPrice ?? order?.totalTagihan ?? order?.total ?? 0);

      const unpaidKtaBundles = (order?.ktaBundles || []).filter(
        (kb: any) => !kb.isPaid && kb.ktaStatus !== "DALAM_PENGAJUAN" && kb.ktaStatus !== "ACTIVE"
      );
      const isBundle = unpaidKtaBundles.length > 0;
      const endpoint = isBundle ? `${apiUrl}/payments/bundle-checkout` : `${apiUrl}/payments/checkout`;

      const body: any = {
        orderId: order?.orderId || orderParam,
        amount: payableAmount,
      };
      if (isBundle) {
        body.bundleItems = unpaidKtaBundles.map((kb: any) => ({
          ...kb,
          noKta: kb.ktaNumber || kb.noKta,
          bundleFee: kb.fee,
        }));
        body.eventAmount = payableAmount - unpaidKtaBundles.reduce((acc: number, k: any) => acc + (k.fee || 0), 0);
      }

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();

      if (json.success && json.paymentUrl) {
        setOrder((prev: any) => ({
          ...prev,
          dokuPaymentUrl: json.paymentUrl,
          dokuInvoiceNumber: json.invoiceNumber,
          isDokuExpired: false,
        }));
        openDokuCheckout(json.paymentUrl);
      } else {
        if (order?.dokuPaymentUrl) {
          openDokuCheckout(order.dokuPaymentUrl);
        } else {
          toast.error(json.message || "Gagal memperbarui sesi pembayaran.");
        }
      }
    } catch (err: any) {
      if (order?.dokuPaymentUrl) {
        openDokuCheckout(order.dokuPaymentUrl);
      } else {
        toast.error("Gagal memuat sesi pembayaran: " + err.message);
      }
    } finally {
      setOpeningCheckout(false);
    }
  };

  useEffect(() => {
    const data = localStorage.getItem("sangsakala_success_order");
    let parsed: any = data ? JSON.parse(data) : null;

    // Jika URL memiliki orderParam dan data di localStorage milik order ID yang BERBEDA,
    // jangan gunakan data stale tersebut!
    if (parsed && orderParam && parsed.orderId && parsed.orderId !== orderParam) {
      parsed = null;
    }

    const activeLookup = invoiceParam || orderParam || parsed?.invoiceNumber || parsed?.orderId;

    if (orderParam) {
      // Jika data localStorage cocok dengan orderParam, pakai sementara sebagai fast render
      if (parsed && parsed.orderId === orderParam) {
        setOrder(parsed);
      }

      const apiUrl =
        process.env.NEXT_PUBLIC_SANGSAKALA_API_URL ||
        process.env.NEXT_PUBLIC_API_URL ||
        "https://api.sangsakala.com";

      // Selalu fetch data resmi dari database untuk akurasi nominal, status, dan rincian peserta
      fetch(`${apiUrl}/register/dashboard-data`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: orderParam }),
      })
        .then((res) => res.json())
        .then((json) => {
          if (json.success && json.data) {
            const apiOrder = {
              ...(parsed || {}),
              ...json.data,
              orderId: json.data.orderId || orderParam,
              totalPrice: json.data.totalPrice ?? json.data.totalTagihan ?? json.data.total ?? 0,
              registrationType: json.data.registrationType ?? (json.data.participants?.length > 1 ? "Kolektif" : "Individu"),
            };
            setOrder(apiOrder);
            if (json.data.statusTagihan === "LUNAS") {
              setDokuStatus("SUCCESS");
            }
            try {
              localStorage.setItem("sangsakala_success_order", JSON.stringify(apiOrder));
            } catch (_) {}
          } else if (parsed) {
            setOrder(parsed);
          }
        })
        .catch(() => {
          if (parsed) setOrder(parsed);
        });
    } else if (parsed) {
      setOrder(parsed);
    } else {
      router.push("/events");
      return;
    }

    if (activeLookup) {
      checkPaymentStatus(activeLookup);
    }
  }, [router, invoiceParam, orderParam]);

  if (!order) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B10] flex items-center justify-center text-white/50 font-mono text-sm">
        <span className="inline-block w-2 h-2 bg-[#FF4655] animate-ping mr-3" />
        MEMUAT STATUS INVOICE...
      </div>
    );
  }

  const handleCopyAccount = (accNo: string) => {
    navigator.clipboard.writeText(accNo);
    setCopiedBank(true);
    toast.success("Nomor rekening berhasil disalin");
    setTimeout(() => setCopiedBank(false), 2000);
  };

  const generateWhatsAppLink = () => {
    const bank = order.bankInfo;
    const contact = order.contacts?.[0]?.phone || "082115975090";

    let text = "";

    if (order.type === "donation") {
      text = `Halo Admin, saya mau konfirmasi donasi untuk program Sangsakala.

*Data Donatur:*
Nama: ${order.namaDonatur}
Nominal Donasi: *Rp ${(order.totalPrice ?? order.totalTagihan ?? order.total ?? 0).toLocaleString("id-ID")}*
Doa/Catatan: ${order.catatan || "-"}

Saya sudah mentransfer ke rekening ${bank?.bank} ${bank?.accountNumber} a.n ${bank?.accountName}.
Berikut saya lampirkan bukti transfernya. Terima kasih!`;
      const selekcabLabel =
        order.participants?.[0]?.selekcabStatus === "SELEKCAB"
          ? "SELEKCAB & SCORING DAY (KTA Aktif)"
          : order.participants?.[0]?.ktaStatus === "BERAKHIR"
          ? "SCORING DAY (KTA Tidak Aktif)"
          : "SCORING DAY (Umum / Non-KTA)";

      text = `Halo Kak, saya mau konfirmasi pendaftaran event *${order.eventName}*.

*Data Pendaftaran:*
Order ID: ${order.orderId}
Tipe: ${order.registrationType}
${order.registrationType === "Individu" ? "Nama Pendaftar" : "Nama Koordinator"}: ${order.koordinatorName}
Klub: ${order.klub}
Wilayah: ${order.kabupatenKota}, ${order.provinsi}
${order.participants?.[0]?.noKta && order.participants[0].noKta !== "-" ? `No. KTA: ${order.participants[0].noKta}\nJalur: *${selekcabLabel}*\n` : ""}Total Tagihan: *Rp ${(order.totalPrice ?? order.totalTagihan ?? order.total ?? 0).toLocaleString("id-ID")}*

Saya sudah mentransfer ke rekening ${bank?.bank} ${bank?.accountNumber} a.n ${bank?.accountName}.
Berikut saya lampirkan bukti transfernya. Terima kasih!`;
    }

    // Khusus konfirmasi pendaftaran/pembayaran diarahkan ke admin resmi: +6289524284811
    let rawContact = "6289524284811";
    if (order.contacts && Array.isArray(order.contacts)) {
      const personal = order.contacts.find(
        (c: any) => c.phone && !c.phone.includes("@g.us") && !c.phone.startsWith("120363")
      );
      if (personal?.phone) {
        rawContact = personal.phone;
      }
    }

    const encodedText = encodeURIComponent(text);
    const cleanPhone = rawContact.replace(/\D/g, "");
    const waPhone = cleanPhone.startsWith("0")
      ? "62" + cleanPhone.substring(1)
      : cleanPhone.startsWith("62")
      ? cleanPhone
      : "62" + cleanPhone;

    return `https://wa.me/${waPhone}?text=${encodedText}`;
  };

  const participantCount = order.participants?.length || 0;
  const isSingle = participantCount === 1 || (participantCount <= 1 && order.registrationType === "Individu");
  const singleId = order.participants?.[0]?.uniqueId || order.participants?.[0]?.['ID Peserta'];
  const queryParam = isSingle && singleId
    ? `peserta=${encodeURIComponent(singleId)}`
    : `kolektif=${encodeURIComponent(order.orderId || orderParam || "")}`;
  const domain = order.eventSlug
    ? `https://${order.eventSlug}.sangsakala.com`
    : "https://scoring-day-selekcab-garut-2026.sangsakala.com";
  const dashboardUrl = `${domain}/dashboard?${queryParam}`;

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B10] text-[#0F172A] dark:text-[#ECE8E1] relative overflow-hidden select-none pb-24 transition-colors duration-200">
      {/* Background Grid & Watermark */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute right-6 top-20 hidden lg:block text-right pointer-events-none">
        <span className="text-9xl font-display font-bold text-white/[0.03] tracking-widest uppercase block">
          SUCCESS
        </span>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 max-w-2xl relative z-10 text-center">
        {/* Glowing Tactical Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative p-4 border border-emerald-500/40 bg-emerald-500/10 rounded-full shadow-[0_0_30px_rgba(16,185,129,0.3)] animate-in zoom-in duration-500">
            <CheckCircle2 className="h-16 w-16 text-emerald-400" />
          </div>
        </div>

        <div className="inline-block text-xs font-mono text-[#FF4655] tracking-widest uppercase border border-[#FF4655]/30 bg-[#FF4655]/10 px-3 py-1 mb-3">
          // STATUS REGISTRASI: BERHASIL DICATAT // SYS.OK
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold uppercase text-white tracking-tight mb-2">
          {order.type === "donation"
            ? "NIAT DONASI BERHASIL DICATAT"
            : "PENDAFTARAN BERHASIL DISIMPAN"}
        </h1>
        <p className="text-white/60 text-xs sm:text-sm font-mono max-w-md mx-auto mb-8">
          Langkah terakhir: silakan lakukan transfer dan unggah bukti pembayaran atau konfirmasi via WhatsApp.
        </p>

        {/* Script DOKU Jokul Checkout Modal Popup */}
        <Script src={DOKU_JOKUL_SCRIPT_URL} strategy="afterInteractive" />

        {/* Tactical Payment Amount Card */}
        <div className="relative bg-[#0F141E]/95 clip-chamfer-card p-6 sm:p-8 mb-8 shadow-2xl border border-white/10 text-left">
          <TacticalOutline variant="card" className="text-white/20" zIndex="z-20" />
          
          <div className="relative z-10 space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <span className="text-xs font-mono text-white/50 uppercase">
                // ORDER ID: {order.orderId}
              </span>
              <span
                className={`text-[10px] font-mono px-2 py-0.5 border ${
                  isOrderSettled
                    ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/30"
                    : "text-amber-400 bg-amber-500/10 border-amber-500/30"
                }`}
              >
                {isOrderSettled
                  ? "LUNAS // TERVERIFIKASI OTOMATIS"
                  : order.dokuPaymentUrl
                  ? "MENUNGGU PEMBAYARAN ONLINE"
                  : "MENUNGGU TRANSFER"}
              </span>
            </div>

            <div>
              <div className="text-xs font-mono text-white/50 mb-1">
                NOMINAL TAGIHAN RESMI:
              </div>
              <div className="text-3xl sm:text-4xl font-display font-bold text-[#FF4655] tracking-tight">
                Rp {(order.totalPrice ?? order.totalTagihan ?? order.total ?? 0).toLocaleString("id-ID")}
              </div>
            </div>

            {/* Rincian Tagihan Resmi (Line Items Detail) */}
            <div className="pt-3 border-t border-white/10 text-left space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Rincian Pembayaran:</span>
                <span className="text-[10px] text-white/40">// DETAIL ITEMS</span>
              </div>
              <div className="space-y-2 bg-[#0A0E17] border border-white/10 p-3.5 clip-chamfer-btn">
                {(() => {
                  const parts = order.participants || [];
                  const items: { label: string; desc?: string; price: number }[] = [];

                  parts.forEach((p: any) => {
                    const pName = p.name || p.Name || p["Nama Peserta"] || "Peserta";
                    if (Array.isArray(p.categoriesDetail) && p.categoriesDetail.length > 0) {
                      p.categoriesDetail.forEach((cd: any) => {
                        items.push({
                          label: `${pName} - ${cd.name}`,
                          desc: "Kategori Lomba",
                          price: Number(cd.price) || 0,
                        });
                      });
                    } else if (p.categories && Array.isArray(p.categories)) {
                      p.categories.forEach((cat: any) => {
                        items.push({
                          label: `${pName} - ${cat.name || cat.label || "Kategori"}`,
                          desc: "Kategori Lomba",
                          price: Number(cat.price) || 30000,
                        });
                      });
                    } else {
                      const catName = p.Kategori || p.categoryName || "Kategori Lomba";
                      items.push({
                        label: `${pName} - ${catName}`,
                        desc: "Kategori Lomba",
                        price: Number(p.price || p.categoryPrice || 30000),
                      });
                    }

                    // KTA dari participant jika ada
                    if (p.bundleKta && (p.bundleFee || p.ktaFee)) {
                      const fee = Number(p.bundleFee || p.ktaFee || (p.bundleType === "RENEWAL" ? 80000 : 125000));
                      const label = p.ktaActionLabel || (p.bundleType === "RENEWAL" ? "Perpanjangan KTA FESPATI" : "Pembuatan KTA Baru FESPATI");
                      items.push({
                        label: `${pName} - ${label}`,
                        desc: "Layanan Keanggotaan KTA",
                        price: fee,
                      });
                    }
                  });

                  // Jika ada order.ktaBundles dan belum masuk di items
                  if (Array.isArray(order.ktaBundles) && order.ktaBundles.length > 0) {
                    order.ktaBundles.forEach((kb: any) => {
                      const exists = items.some((it) => it.label.includes(kb.name) && it.desc?.includes("KTA"));
                      if (!exists) {
                        items.push({
                          label: `${kb.name} - ${kb.actionLabel || (kb.bundleType === "RENEWAL" ? "Perpanjangan KTA FESPATI" : "Pembuatan KTA Baru FESPATI")}`,
                          desc: "Layanan Keanggotaan KTA",
                          price: Number(kb.fee || (kb.bundleType === "RENEWAL" ? 80000 : 125000)),
                        });
                      }
                    });
                  }

                  if (items.length === 0) {
                    return (
                      <div className="text-xs font-mono text-slate-400 py-1">
                        Pendaftaran Event {order.eventName || order.orderId}
                      </div>
                    );
                  }

                  return (
                    <div className="divide-y divide-white/5 space-y-2">
                      {items.map((it, idx) => (
                        <div key={idx} className={`flex items-start justify-between gap-3 text-xs font-mono ${idx > 0 ? "pt-2" : ""}`}>
                          <div className="min-w-0 pr-2">
                            <div className="text-slate-200 font-medium truncate">{it.label}</div>
                            {it.desc && <div className="text-[10px] text-slate-400 mt-0.5">{it.desc}</div>}
                          </div>
                          <div className="text-right shrink-0 text-white font-bold">
                            Rp {it.price.toLocaleString("id-ID")}
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* DOKU Online Payment Action */}
            {(order.dokuPaymentUrl || order.paymentMode === "PAYMENT_GATEWAY" || order.paymentMethod === "PAYMENT_GATEWAY") && !isOrderSettled && (
              <div className="pt-3 border-t border-white/10 space-y-3">
                <div className="p-3 bg-[#FF4655]/10 border border-[#FF4655]/30 text-xs font-mono text-white/80">
                  <div className="font-bold text-[#FF4655] uppercase tracking-wide flex items-center gap-1.5 mb-1">
                    <QrCode className="w-4 h-4" />
                    <span>Pembayaran Online Terbuka</span>
                  </div>
                  Klik tombol di bawah jika jendela popup pembayaran tertutup atau sesi pembayaran telah kedaluwarsa.
                </div>

                <button
                  type="button"
                  disabled={openingCheckout}
                  onClick={handleOpenDokuPopup}
                  className="w-full py-4 font-heading uppercase tracking-widest text-xs sm:text-sm font-bold text-white bg-[#FF4655] hover:bg-[#FF5E6D] shadow-[0_0_25px_rgba(255,70,85,0.3)] transition-all clip-chamfer-btn flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <QrCode className="w-4 h-4" />
                  {openingCheckout
                    ? "MEMPERBARUI SESI PEMBAYARAN..."
                    : order.isDokuExpired
                    ? "PERBARUI & BUKA POPUP PEMBAYARAN (QRIS / VA)"
                    : "BUKA POPUP PEMBAYARAN DOKU (QRIS / VA)"}
                </button>
              </div>
            )}

            {/* Rekening Transfer Manual jika paymentMode MANUAL */}
            {order.paymentMode === "MANUAL" && (
              <div className="pt-3 border-t border-white/10 space-y-2">
                <div className="text-xs font-mono text-white/50">
                  REKENING TUJUAN TRANSFER:
                </div>
                <div className="flex items-center justify-between bg-[#141A24] p-3 border border-white/10">
                  <div>
                    <div className="font-heading font-bold text-white uppercase text-base">
                      {order.bankInfo?.bank}
                    </div>
                    <div className="font-mono text-xl sm:text-2xl font-bold text-white tracking-widest mt-0.5">
                      {order.bankInfo?.accountNumber}
                    </div>
                    <div className="text-xs font-mono text-white/60 mt-0.5">
                      a.n {order.bankInfo?.accountName}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyAccount(order.bankInfo?.accountNumber || "")}
                    className="p-2.5 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 transition-colors"
                    title="Salin Rekening"
                  >
                    {copiedBank ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 max-w-md mx-auto">
          {order.type === "donation" ? (
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 font-heading uppercase tracking-widest text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all clip-chamfer-btn flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              KONFIRMASI VIA WHATSAPP
            </a>
          ) : (
            <a
              href={dashboardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 font-heading uppercase tracking-widest text-xs sm:text-sm font-bold text-white bg-[#FF4655] hover:bg-[#FF5E6D] shadow-[0_0_25px_rgba(255,70,85,0.3)] transition-all clip-chamfer-btn flex items-center justify-center gap-2"
            >
              {order.paymentMode === "MANUAL" ? (
                <>
                  <UploadCloud className="w-4 h-4" />
                  UPLOAD BUKTI PEMBAYARAN
                </>
              ) : (
                <>
                  <ChevronRight className="w-4 h-4" />
                  BUKA DASHBOARD {isSingle ? "PESERTA" : "KONTINGEN"}
                </>
              )}
            </a>
          )}

          {/* Tombol Re-check status manual jika masih belum lunas */}
          {!isOrderSettled && (
            <button
              type="button"
              onClick={() => checkPaymentStatus(invoiceParam || orderParam || order?.invoiceNumber || order?.orderId)}
              disabled={checkingStatus}
              className="w-full py-3 border border-white/10 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all clip-chamfer-btn cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${checkingStatus ? "animate-spin text-[#FF4655]" : ""}`} />
              {checkingStatus ? "MEMERIKSA STATUS GATEWAY..." : "CEK ULANG STATUS PEMBAYARAN"}
            </button>
          )}

          <a
            href={generateWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-full py-3.5 font-heading uppercase tracking-wider text-xs sm:text-sm font-bold text-white/80 bg-white/5 hover:bg-white/10 transition-all clip-chamfer-btn flex items-center justify-center gap-2"
          >
            <TacticalOutline variant="btn" className="text-white/20" />
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            KONFIRMASI MANUAL VIA WA ADMIN
          </a>

          <button
            onClick={() => router.push("/")}
            className="w-full py-3 text-xs font-mono text-white/50 hover:text-white transition-colors flex items-center justify-center gap-1.5"
          >
            <Home className="w-3.5 h-3.5" />
            KEMBALI KE BERANDA UTAMA
          </button>
        </div>
      </div>
    </div>
  );
}
