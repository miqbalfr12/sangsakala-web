export default function TermsPage() {
 return (
  <div className="container mx-auto px-4 py-12 max-w-4xl">
   <h1 className="text-4xl font-bold mb-6">Syarat & Ketentuan</h1>
   <div className="prose dark:prose-invert max-w-none space-y-4 text-muted-foreground">
    <p>Terakhir diperbarui: {new Date().toLocaleDateString("id-ID")}</p>
    <p>
     Selamat datang di Sangsakala.com. Dengan mengakses dan menggunakan website
     ini, Anda dianggap telah membaca, memahami, dan menyetujui seluruh Syarat
     dan Ketentuan di bawah ini.
    </p>

    <h2 className="text-xl font-semibold text-foreground mt-6">
     1. Pendaftaran Event
    </h2>
    <p>
     Seluruh pendaftaran event yang dilakukan melalui website ini bersifat
     final. Peserta wajib mengisi data dengan benar dan jujur.
    </p>

    <h2 className="text-xl font-semibold text-foreground mt-6">
     2. Pembayaran
    </h2>
    <p>
     Biaya pendaftaran dan donasi dibayarkan ke rekening resmi Yayasan WALUYA
     RAHMAT INSANI NUSANTARA. Konfirmasi pembayaran harus dilakukan melalui
     jalur (WhatsApp) yang telah ditentukan sebelum batas waktu yang diberikan.
    </p>

    <h2 className="text-xl font-semibold text-foreground mt-6">
     3. Perubahan Jadwal
    </h2>
    <p>
     Pihak panitia (Yayasan) berhak mengubah jadwal atau membatalkan event
     karena alasan force majeure. Peserta akan diberitahu melalui kontak yang
     terdaftar.
    </p>

    {/* <h2 className="text-xl font-semibold text-foreground mt-6">4. Donasi</h2>
        <p>Donasi yang diberikan bersifat sukarela dan akan digunakan sepenuhnya untuk program-program Yayasan WALUYA RAHMAT INSANI NUSANTARA (Kesehatan dan Olahraga).</p> */}
   </div>
  </div>
 );
}
