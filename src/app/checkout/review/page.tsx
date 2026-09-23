"use client";

import {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import Link from "next/link";
import {events} from "@/lib/data";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {submitToGoogleSheets} from "@/app/actions/submitOrder";
import { toast } from 'sonner';

export default function CheckoutReviewPage() {
 const router = useRouter();
 const [order, setOrder] = useState<any>(null);
 const [isSubmitting, setIsSubmitting] = useState(false);
 const [agreed, setAgreed] = useState(false);

 useEffect(() => {
  const data = localStorage.getItem("sangsakala_pending_order");
  if (!data) {
   router.push("/events");
   return;
  }
  setOrder(JSON.parse(data));
 }, [router]);

 if (!order)
  return (
   <div className="text-center py-20 animate-pulse">Memuat ringkasan...</div>
  );

 const event = events.find((e) => e.slug === order.eventId);

 if (!event) return <div>Event tidak ditemukan.</div>;

 const handleSubmit = async () => {
  if (!agreed) return;
  setIsSubmitting(true);

  const orderId = `ORD-${Date.now()}`;
  const updatedParticipants =
   order.participants?.map((p: any) => ({
    ...p,
    uniqueId:
     p.uniqueId ||
     `P-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
   })) || [];

  // Kirim data ke API Google Sheets via Server Action
  const response = await submitToGoogleSheets({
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
   totalPrice: order.totalPrice,
   eventName: event.title,
   eventSlug: event.slug,
   spreadsheetId: order.spreadsheetId,
   contacts: event.contacts,
  });

  console.log("Server Action Response:", response);

  if (response && response.success === false) {
   toast.error(response.message || "Terjadi kesalahan saat memproses pendaftaran.");
   setIsSubmitting(false);
   return;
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
   }),
  );

  // Hapus sesi order yang pending
  localStorage.removeItem("sangsakala_pending_order");

  // Arahkan ke Halaman Sukses
  router.push("/checkout/success");
 };

 return (
  <div className="container mx-auto px-4 py-12 max-w-3xl">
   <h1 className="text-3xl font-bold mb-8 text-center">Ringkasan Pembayaran</h1>

   <div className="space-y-6">
    <Card>
     <CardHeader>
      <CardTitle>Data Pendaftar</CardTitle>
     </CardHeader>
     <CardContent className="space-y-2 text-sm">
      <div className="grid grid-cols-3 gap-2 border-b pb-2">
       <span className="text-muted-foreground">Tipe</span>
       <span className="col-span-2 font-medium">{order.registrationType}</span>
      </div>
      <div className="grid grid-cols-3 gap-2 border-b pb-2">
       <span className="text-muted-foreground">
        {order.registrationType === "Individu" ? "Nama" : "Koordinator"}
       </span>
       <span className="col-span-2 font-medium">{order.koordinatorName}</span>
      </div>
      <div className="grid grid-cols-3 gap-2 border-b pb-2">
       <span className="text-muted-foreground">Klub/Utusan</span>
       <span className="col-span-2 font-medium">{order.klub}</span>
      </div>
        <div className="grid grid-cols-3 gap-2 border-b pb-2">
         <span className="text-muted-foreground">Wilayah</span>
         <span className="col-span-2 font-medium">{order.kabupatenKota}, {order.provinsi}</span>
        </div>
       {order.registrationType === "Individu" && (
        <>
         {order.participants[0]?.asalSekolah && (
          <div className="grid grid-cols-3 gap-2 border-b pb-2">
           <span className="text-muted-foreground">Asal Sekolah</span>
           <span className="col-span-2 font-medium">
            {order.participants[0].asalSekolah}
           </span>
          </div>
         )}
         {order.participants[0]?.nisn && (
          <div className="grid grid-cols-3 gap-2 border-b pb-2">
           <span className="text-muted-foreground">NISN</span>
           <span className="col-span-2 font-medium">
            {order.participants[0].nisn}
           </span>
          </div>
         )}
         {order.participants[0]?.noKta && (
          <div className="grid grid-cols-3 gap-2 border-b pb-2">
           <span className="text-muted-foreground">No. KTA</span>
           <span className="col-span-2 font-medium">
            {order.participants[0].noKta}
           </span>
          </div>
         )}
        </>
       )}
      <div className="grid grid-cols-3 border-b gap-2  pb-2">
       <span className="text-muted-foreground">WhatsApp</span>
       <span className="col-span-2 font-medium">{order.whatsapp}</span>
      </div>
      <div className="grid grid-cols-3 gap-2 border-b pb-2">
       <span className="text-muted-foreground">Email</span>
       <span className="col-span-2 font-medium">{order.email}</span>
      </div>
     </CardContent>
    </Card>

    <Card>
     <CardHeader>
      <CardTitle>Rincian Tagihan - {event.title}</CardTitle>
     </CardHeader>
     <CardContent>
      <div className="space-y-3">
       {order.participants.map((p: any, i: number) => {
        const displayName =
         order.registrationType === "Individu" ? order.koordinatorName : p.name;
        return p.categoryIds?.map((catId: string, catIdx: number) => {
         const cat = event.categories.find((c) => c.id === catId);
         return (
          <div
           key={`${i}-${catIdx}`}
           className="flex justify-between items-center text-sm border-b pb-2">
           <div>
            <div className="font-medium text-base">
             {displayName || "-"} {p.asalSekolah ? `(${p.asalSekolah})` : ""} {p.nisn ? `[NISN: ${p.nisn}]` : ""} {p.noKta ? `[KTA: ${p.noKta}]` : ""}
            </div>
            <div className="text-muted-foreground">
             {cat?.name || "-"} {p.email ? `(${p.email})` : ""}
            </div>
           </div>
           <div className="font-bold">
            Rp {cat?.price.toLocaleString("id-ID")}
           </div>
          </div>
         );
        });
       })}

       <div className="flex justify-between items-center pt-4 font-bold text-lg">
        <div>TOTAL TRANSFER</div>
        <div className="text-primary text-xl">
         Rp {order.totalPrice.toLocaleString("id-ID")}
        </div>
       </div>
      </div>
     </CardContent>
    </Card>

    <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center space-y-2">
     <p className="text-sm text-muted-foreground">
      Pembayaran ditransfer ke rekening:
     </p>
     <div className="font-bold text-lg">
      {event.bankInfo?.bank} {event.bankInfo?.accountNumber}
     </div>
     <div className="font-medium">a.n {event.bankInfo?.accountName}</div>
    </div>

    <div className="flex items-start space-x-3 pt-4 px-2">
     <input
      type="checkbox"
      id="terms"
      checked={agreed}
      onChange={(e) => setAgreed(e.target.checked)}
      className="mt-1 h-5 w-5 rounded border-input bg-background text-primary shadow-sm cursor-pointer accent-primary"
     />
     <label
      htmlFor="terms"
      className="text-sm text-muted-foreground leading-relaxed select-none cursor-pointer">
      Saya menyetujui{" "}
      <Link
       href="/terms-and-conditions"
       target="_blank"
       className="text-primary hover:underline font-semibold">
       Terms & Conditions
      </Link>
      ,{" "}
      <Link
       href="/privacy-policy"
       target="_blank"
       className="text-primary hover:underline font-semibold">
       Privacy Policy
      </Link>
      , dan{" "}
      <Link
       href="/refund-policy"
       target="_blank"
       className="text-primary hover:underline font-semibold">
       Refund Policy
      </Link>{" "}
      Sangsakala.com
     </label>
    </div>

    <div className="flex flex-col gap-3 pt-2">
     <Button
      onClick={handleSubmit}
      disabled={isSubmitting || !agreed}
      size="lg"
      className="w-full text-lg h-14 shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed">
      {isSubmitting ? "Memproses..." : "Selesaikan Pendaftaran & Bayar"}
     </Button>
     <Button
      variant="outline"
      onClick={() => router.back()}
      disabled={isSubmitting}
      className="w-full h-12">
      Kembali Edit Data
     </Button>
    </div>
   </div>
  </div>
 );
}
