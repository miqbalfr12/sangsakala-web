"use client";

import {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {Button} from "@/components/ui/button";
import {Card, CardContent} from "@/components/ui/card";
import {CheckCircle2} from "lucide-react";

export default function CheckoutSuccessPage() {
 const router = useRouter();
 const [order, setOrder] = useState<any>(null);

 useEffect(() => {
  const data = localStorage.getItem("sangsakala_success_order");
  if (!data) {
   router.push("/events");
   return;
  }
  setOrder(JSON.parse(data));
 }, [router]);

 if (!order)
  return <div className="text-center py-20 animate-pulse">Memuat...</div>;

 const generateWhatsAppLink = () => {
  const bank = order.bankInfo;
  const contact = order.contacts?.[0]?.phone || "082115975090";

  let text = "";

  if (order.type === "donation") {
   text = `Halo Admin, saya mau konfirmasi donasi untuk program Sangsakala.

*Data Donatur:*
Nama: ${order.namaDonatur}
Nominal Donasi: *Rp ${order.totalPrice.toLocaleString("id-ID")}*
Doa/Catatan: ${order.catatan || "-"}

Saya sudah mentransfer ke rekening ${bank?.bank} ${bank?.accountNumber} a.n ${bank?.accountName}.
Berikut saya lampirkan bukti transfernya. Terima kasih!`;
  } else {
   text = `Halo Kak, saya mau konfirmasi pendaftaran event *${order.eventName}*.

*Data Pendaftaran:*
Tipe: ${order.registrationType}
${order.registrationType === "Individu" ? "Nama Pendaftar" : "Nama Koordinator"}: ${order.koordinatorName}
Klub: ${order.klub}
Wilayah: ${order.kabupatenKota}, ${order.provinsi}
Total Tagihan: *Rp ${order.totalPrice.toLocaleString("id-ID")}*

Saya sudah mentransfer ke rekening ${bank?.bank} ${bank?.accountNumber} a.n ${bank?.accountName}.
Berikut saya lampirkan bukti transfernya. Terima kasih!`;
  }

  const encodedText = encodeURIComponent(text);
  const cleanPhone = contact.replace(/\D/g, "");
  const waPhone = cleanPhone.startsWith("0")
   ? "62" + cleanPhone.substring(1)
   : cleanPhone;

  return `https://wa.me/${waPhone}?text=${encodedText}`;
 };

 return (
  <div className="container mx-auto px-4 py-12 max-w-2xl text-center">
   <div className="flex justify-center mb-6 animate-in zoom-in duration-500">
    <CheckCircle2 className="h-24 w-24 text-green-500" />
   </div>
   <h1 className="text-3xl font-bold mb-4">
    {order.type === "donation"
     ? "Niat Donasi Berhasil Dicatat!"
     : "Pendaftaran Berhasil Disimpan!"}
   </h1>
   <p className="text-muted-foreground mb-8 text-lg">
    Langkah terakhir, silakan lakukan transfer dan konfirmasi melalui WhatsApp
    ke admin kami.
   </p>

   <Card className="mb-8 bg-muted/30 border-primary/20 shadow-md">
    <CardContent className="pt-8">
     <p className="text-sm mb-2 text-muted-foreground">
      Silakan transfer nominal berikut:
     </p>
     <div className="text-4xl font-extrabold text-primary mb-6">
      Rp {order.totalPrice.toLocaleString("id-ID")}
     </div>

     <div className="space-y-1 mb-6">
      <p className="text-sm text-muted-foreground mb-2">
       {order.type === "donation"
        ? "Ke rekening resmi yayasan:"
        : "Ke rekening resmi penyelenggara event:"}
      </p>
      <p className="font-bold text-xl">{order.bankInfo?.bank}</p>
      <p className="font-bold text-3xl tracking-wider py-1">
       {order.bankInfo?.accountNumber}
      </p>
      <p className="font-medium text-lg">a.n {order.bankInfo?.accountName}</p>
     </div>
    </CardContent>
   </Card>

   <div className="space-y-4 max-w-md mx-auto">
    {order.type === "donation" ? (
      <a
       href={generateWhatsAppLink()}
       target="_blank"
       rel="noopener noreferrer"
       className="inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-16 w-full text-lg bg-green-600 hover:bg-green-700 text-white shadow-lg gap-2">
       <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
       Konfirmasi via WhatsApp
      </a>
    ) : (
      <a
       href={`${order.eventSlug ? `https://${order.eventSlug}.sangsakala.com` : 'http://localhost:3000'}/dashboard?${order.registrationType === "Individu" && order.participants?.length > 0 ? 'peserta=' + order.participants[0].uniqueId : 'kolektif=' + order.orderId}`}
       target="_blank"
       rel="noopener noreferrer"
       className="inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-16 w-full text-lg bg-blue-600 hover:bg-blue-700 text-white shadow-lg">
       Upload Bukti Pembayaran
      </a>
    )}
    <Button
     variant="ghost"
     className="w-full"
     onClick={() => router.push("/")}>
     Kembali ke Beranda
    </Button>
   </div>
  </div>
 );
}
