export default function PrivacyPage() {
 return (
  <div className="container mx-auto px-4 py-12 max-w-4xl">
   <h1 className="text-4xl font-bold mb-6">Kebijakan Privasi</h1>
   <div className="prose dark:prose-invert max-w-none space-y-4 text-muted-foreground">
    <p>Terakhir diperbarui: {new Date().toLocaleDateString("id-ID")}</p>
    <p>
     Sangsakala.com dibawah pengawasan Yayasan WALUYA RAHMAT INSANI NUSANTARA.
     Kami menghormati privasi Anda. Kebijakan ini menjelaskan bagaimana kami
     mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda melalui
     situs Sangsakala.com.
    </p>

    <h2 className="text-xl font-semibold text-foreground mt-6">
     1. Pengumpulan Data
    </h2>
    <p>
     Kami mengumpulkan informasi yang Anda berikan secara sukarela saat
     mendaftar event atau melakukan donasi, seperti: Nama, Nomor
     Telepon/WhatsApp, Klub, dan Alamat Email.
    </p>

    <h2 className="text-xl font-semibold text-foreground mt-6">
     2. Penggunaan Data
    </h2>
    <p>
     Data yang dikumpulkan hanya akan digunakan untuk keperluan manajemen event
     (registrasi, live scoring, sertifikat), verifikasi pembayaran, serta
     memberikan informasi terkait program yayasan.
    </p>

    <h2 className="text-xl font-semibold text-foreground mt-6">
     3. Perlindungan Data
    </h2>
    <p>
     Kami berkomitmen untuk menjaga keamanan data pribadi Anda dan tidak akan
     memperjualbelikannya kepada pihak ketiga mana pun.
    </p>
   </div>
  </div>
 );
}
