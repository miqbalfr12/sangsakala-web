export default function RefundPage() {
 return (
  <div className="container mx-auto px-4 py-12 max-w-4xl">
   <h1 className="text-4xl font-bold mb-6">
    Kebijakan Pengembalian Dana (Refund Policy)
   </h1>
   <div className="prose dark:prose-invert max-w-none space-y-4 text-muted-foreground">
    <p>Terakhir diperbarui: {new Date().toLocaleDateString("id-ID")}</p>

    <h2 className="text-xl font-semibold text-foreground mt-6">
     1. Pendaftaran Event
    </h2>
    <p>
     Biaya pendaftaran event yang telah dibayarkan{" "}
     <strong>tidak dapat dikembalikan (non-refundable)</strong> apabila peserta
     membatalkan keikutsertaannya secara sepihak.
    </p>

    <h2 className="text-xl font-semibold text-foreground mt-6">
     2. Pembatalan oleh Panitia
    </h2>
    <p>
     Apabila event dibatalkan sepenuhnya oleh Sangsakala.com atau Yayasan WALUYA
     RAHMAT INSANI NUSANTARA karena satu dan lain hal di luar force majeure,
     maka biaya pendaftaran akan dikembalikan 100%.
    </p>

    <h2 className="text-xl font-semibold text-foreground mt-6">
     3. Kesalahan Transfer
    </h2>
    <p>
     Jika terjadi kelebihan bayar akibat kesalahan transfer, Anda dapat
     menghubungi admin kami melalui WhatsApp dengan menyertakan bukti transfer
     untuk proses verifikasi dan pengembalian selisih dana.
    </p>

    {/* <h2 className="text-xl font-semibold text-foreground mt-6">4. Donasi</h2>
    <p>Dana donasi yang telah disalurkan tidak dapat ditarik kembali.</p> */}
   </div>
  </div>
 );
}
