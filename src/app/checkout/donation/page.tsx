"use client";

import {useState, use} from "react";
import {useRouter} from "next/navigation";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {submitToGoogleSheets} from "@/app/actions/submitOrder";
import { toast } from 'sonner';

export default function DonationCheckoutPage({
 searchParams,
}: {
 searchParams: Promise<{amount?: string}>;
}) {
 const router = useRouter();
 const resolvedParams = use(searchParams);

 const initialAmount =
  resolvedParams.amount === "custom" ? "" : resolvedParams.amount || "";
 const isCustom = resolvedParams.amount === "custom" || !resolvedParams.amount;

 const [formData, setFormData] = useState({
  namaDonatur: "",
  nominal: initialAmount,
  catatan: "",
 });

 const [isSubmitting, setIsSubmitting] = useState(false);

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!formData.namaDonatur || !formData.nominal) return;

  setIsSubmitting(true);

  const bankInfo = {
   bank: "Bank BJB",
   accountName: "WALUYA RAHMAT INSANI NUSANTARA",
   accountNumber: "0157830880100", // Default yayasan bank
  };

  const orderData = {
   type: "donation",
   namaDonatur: formData.namaDonatur,
   nominal: parseInt(formData.nominal),
   catatan: formData.catatan,
   totalPrice: parseInt(formData.nominal),
   bankInfo: bankInfo,
  };

  const response = await submitToGoogleSheets(orderData);

  if (response && response.success === false) {
   toast.error(response.message || "Terjadi kesalahan saat memproses donasi.");
   setIsSubmitting(false);
   return;
  }

  localStorage.setItem("sangsakala_success_order", JSON.stringify(orderData));
  router.push("/checkout/success");
 };

 return (
  <div className="container mx-auto px-4 py-12 max-w-lg">
   <h1 className="text-3xl font-bold mb-8 text-center">
    Selesaikan Donasi Anda
   </h1>

   <Card>
    <CardHeader>
     <CardTitle>Informasi Donatur</CardTitle>
    </CardHeader>
    <CardContent>
     <form
      onSubmit={handleSubmit}
      className="space-y-6">
      <div className="space-y-2">
       <Label htmlFor="namaDonatur">Nama Lengkap (Atau Hamba Allah)</Label>
       <Input
        id="namaDonatur"
        required
        placeholder="Masukkan nama Anda..."
        value={formData.namaDonatur}
        onChange={(e) =>
         setFormData({...formData, namaDonatur: e.target.value})
        }
       />
      </div>

      <div className="space-y-2">
       <Label htmlFor="nominal">Nominal Donasi (Rp)</Label>
       <Input
        id="nominal"
        type="number"
        required
        min="10000"
        placeholder="Contoh: 50000"
        value={formData.nominal}
        disabled={!isCustom && !!initialAmount}
        onChange={(e) => setFormData({...formData, nominal: e.target.value})}
       />
      </div>

      <div className="space-y-2">
       <Label htmlFor="catatan">Doa / Catatan (Opsional)</Label>
       <Input
        id="catatan"
        placeholder="Tuliskan doa atau pesan Anda..."
        value={formData.catatan}
        onChange={(e) => setFormData({...formData, catatan: e.target.value})}
       />
      </div>

      <Button
       type="submit"
       disabled={isSubmitting}
       size="lg"
       className="w-full h-14 text-lg">
       {isSubmitting ? "Memproses..." : "Lanjutkan Pembayaran"}
      </Button>
     </form>
    </CardContent>
   </Card>
  </div>
 );
}
