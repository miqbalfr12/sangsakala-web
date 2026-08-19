import Image from "next/image";

export const metadata = {
 title: "Sambutan Founder | Sangsakala",
 description: "Sambutan Founder dan Initiator Sangsakala.com",
 openGraph: {
  title: "Sambutan Founder | Sangsakala",
  description: "Sambutan Founder dan Initiator Sangsakala.com",
  images: ["/images/opengraph-sambutan.jpeg"],
 },
};

export default function SambutanPage() {
 return (
  <div className="min-h-screen bg-background">
   {/* Banner / Image Section */}
   <div className="w-full bg-[#060706]">
    <div className="container mx-auto px-4 py-8">
     <div className="relative w-full max-w-3xl mx-auto rounded-xl overflow-hidden shadow-2xl">
      <Image
       src="/images/sambutan.jpeg"
       alt="Sambutan Founder Sangsakala (Mobile)"
       width={1200}
       height={800}
       className="w-full h-auto object-cover md:hidden"
       priority
      />
      <Image
       src="/images/hero-section-sambutan.jpeg"
       alt="Sambutan Founder Sangsakala (Desktop)"
       width={1200}
       height={800}
       className="w-full h-auto object-cover hidden md:block"
       priority
      />
     </div>
    </div>
   </div>

   {/* Content Section */}
   <div className="container mx-auto px-4 py-12 lg:py-16">
    <article className="max-w-3xl mx-auto prose prose-slate md:prose-lg lg:prose-xl">
     <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-primary">
      Sambutan Founder Sangsakala.com
     </h1>

     <div className="space-y-6 text-muted-foreground leading-relaxed">
      <p className="font-semibold text-foreground">
       Assalamu'alaikum warahmatullahi wabarakatuh.
      </p>

      <p>
       Selamat datang di{" "}
       <span className="font-semibold text-foreground">Sangsakala.com</span>.
      </p>

      <p className="text-justify">
       Kami hadir bukan sekadar untuk membangun sebuah website, melainkan untuk
       menciptakan sebuah ekosistem digital yang mampu mengubah cara kompetisi
       olahraga dikelola di Indonesia.
      </p>

      <p className="text-justify">
       Selama bertahun-tahun, banyak penyelenggara kompetisi masih dihadapkan
       pada berbagai kendala, mulai dari pendataan peserta yang tidak
       terintegrasi, proses penilaian yang lambat, hingga penyajian hasil
       pertandingan yang kurang transparan. Kami menilai bahwa kondisi tersebut
       tidak boleh terus dipertahankan.
      </p>

      <p>
       <strong className="text-foreground">
        Sangsakala.com lahir untuk menjawab tantangan tersebut.
       </strong>
      </p>

      <p className="text-justify">
       Kami percaya bahwa teknologi bukan hanya alat bantu, tetapi juga
       merupakan instrumen yang mampu mempercepat transformasi. Oleh karena itu,
       kami membangun sebuah sistem yang mengintegrasikan pendaftaran, manajemen
       pertandingan, penilaian, pemeringkatan, dan publikasi hasil dalam satu
       platform yang efisien, transparan, dan akuntabel.
      </p>

      <blockquote className="border-l-4 border-primary pl-6 italic text-foreground my-8">
       "Kami tidak hadir untuk mengikuti perkembangan zaman. Kami hadir untuk
       memimpin perubahan."
      </blockquote>

      <p className="text-justify">
       Kami menolak budaya kerja yang lambat, sistem yang rumit, dan pola
       pengelolaan yang tidak lagi relevan. Era digital menuntut kecepatan,
       ketepatan, dan keterbukaan. Sangsakala.com berdiri di garis depan untuk
       menjawab tantangan tersebut.
      </p>

      <p className="text-justify">
       Kami juga meyakini bahwa olahraga, khususnya panahan tradisional,
       memiliki potensi besar untuk berkembang menjadi olahraga yang lebih
       profesional, modern, dan berdaya saing tinggi. Karena itu, kami
       berkomitmen untuk terus menghadirkan inovasi yang mampu mendukung para
       atlet, pelatih, klub, penyelenggara, dan seluruh pemangku kepentingan.
      </p>

      <p>Perjalanan ini masih panjang.</p>

      <p className="text-justify">
       Namun, satu hal yang pasti, kami tidak akan pernah berhenti berinovasi.
       Kami akan terus bergerak, terus berkembang, dan terus menghadirkan solusi
       yang memberikan dampak nyata bagi dunia olahraga di Indonesia.
      </p>

      <p className="text-justify">
       Terima kasih kepada seluruh pihak yang telah memberikan dukungan,
       kepercayaan, serta kesempatan kepada kami untuk terus bertumbuh dan
       berkarya.
      </p>

      <p className="text-justify">
       Kami berharap setiap langkah yang kami tempuh mendapatkan ridha Allah
       SWT, serta seluruh ikhtiar yang dilakukan melalui Sangsakala.com dapat
       menjadi jalan kebaikan, memberikan manfaat bagi banyak orang, dan
       menghadirkan keberkahan bagi kita semua.
      </p>

      <p className="font-semibold text-foreground text-center my-8 text-xl">
       Mari bersama-sama membangun masa depan olahraga Indonesia yang lebih maju
       melalui teknologi.
      </p>

      <p className="text-justify">
       Semoga Allah SWT senantiasa meridhai setiap niat baik, memudahkan setiap
       langkah, dan menjadikan seluruh perjuangan ini sebagai amal yang bernilai
       ibadah serta membawa keberkahan bagi semua.
      </p>

      <p className="font-semibold text-foreground pb-4">
       Wassalamu'alaikum warahmatullahi wabarakatuh.
      </p>

      <div className="pt-8 border-t border-muted-foreground/20">
       <p className="text-xl font-bold text-foreground mb-1">Alif Firmansyah</p>
       <p className="text-sm uppercase tracking-wider text-primary font-semibold">
        Founder & Initiator Sangsakala.com
       </p>
      </div>
     </div>
    </article>
   </div>
  </div>
 );
}
