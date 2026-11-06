import Image from "next/image";
import { Quote, ShieldCheck, Sparkles } from "lucide-react";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";

export const metadata = {
  title: "Sambutan Founder | Sangsakala",
  description: "Sambutan Founder dan Initiator Sangsakala.com",
  openGraph: {
    title: "Sambutan Founder | Sangsakala",
    description: "Sambutan Founder dan Initiator Sangsakala.com",
  },
};

export default function SambutanPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B10] text-[#0F172A] dark:text-[#ECE8E1] relative overflow-hidden select-none pb-24 transition-colors duration-200">
      {/* Background Grid & Watermark */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute right-6 top-16 hidden lg:block text-right pointer-events-none">
        <span className="text-9xl font-display font-bold text-slate-900/[0.03] dark:text-white/[0.03] tracking-widest uppercase block">
          DISPATCH
        </span>
      </div>

      {/* Hero Header */}
      <div className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0E14] relative z-10 pt-16 pb-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-3">
            <span className="w-2 h-2 bg-[#FF4655]" />
            <span>// 00_KEYNOTE_SPEECH // FOUNDER_DISPATCH</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase text-slate-900 dark:text-white">
            SAMBUTAN FOUNDER
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-white/60 max-w-2xl font-sans leading-relaxed">
            Arah gerak, komitmen inovasi berkelanjutan, dan ikhtiar transformasi digital ekosistem panahan tradisional Indonesia.
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-12 relative z-10 space-y-12">
        {/* ================= 1. BANNER / PHOTO IN TACTICAL FRAME (TEMPORARILY HIDDEN) ================= */}
        {/* Foto Banner Sambutan di-hide sementara sesuai arahan hingga foto baru siap */}
        {false && (
          <div className="relative bg-white dark:bg-[#121820] border border-slate-200/80 dark:border-transparent p-2 sm:p-3 clip-chamfer-card shadow-md dark:shadow-2xl">
            <TacticalOutline variant="card" className="text-slate-300 dark:text-white/20" />
            {/* Top Corner Technical Accent */}
            <div className="absolute top-3 right-8 font-mono text-[10px] text-slate-600 dark:text-white/50 bg-slate-100 dark:bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-20 border border-slate-200/80 dark:border-transparent">
              <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
              01
            </div>

            <div className="relative overflow-hidden clip-chamfer aspect-[3/4] md:aspect-[21/9] bg-black">
              <Image
                src="/images/sambutan.jpeg"
                alt="Sambutan Founder Sangsakala (Mobile)"
                fill
                className="object-cover md:hidden"
                priority
              />
              <Image
                src="/images/hero-section-sambutan.jpeg"
                alt="Sambutan Founder Sangsakala (Desktop)"
                fill
                className="object-cover hidden md:block"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {/* Photo HUD Overlay */}
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-white/70">
                <span className="bg-black/60 backdrop-blur-md px-2 py-0.5 border border-white/10">
                  DISPATCH_ID // FOUNDER_ALIF_FIRMANSYAH
                </span>
                <span className="hidden sm:inline-block bg-black/60 backdrop-blur-md px-2 py-0.5 border border-white/10 text-[#FF4655]">
                  SANGSAKALA_INITIATIVE
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ================= 2. SPEECH ARTICLE ================= */}
        <article className="relative bg-white dark:bg-[#121820]/80 border border-slate-200/80 dark:border-transparent backdrop-blur-md p-6 sm:p-12 clip-chamfer-card space-y-8 font-sans leading-relaxed text-slate-700 dark:text-white/80 shadow-md dark:shadow-xl">
          <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
          {/* Greeting */}
          <div className="border-b border-slate-200 dark:border-white/10 pb-6">
            <p className="font-mono text-sm text-[#FF4655] tracking-wider uppercase mb-1">
              // OPENING_SALUTATION
            </p>
            <p className="text-xl sm:text-2xl font-display uppercase tracking-wide text-slate-900 dark:text-white font-bold">
              Assalamu'alaikum Warahmatullahi Wabarakatuh
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base leading-relaxed">
            <p className="text-lg text-slate-900 dark:text-white font-semibold">
              Selamat datang di <span className="text-[#FF4655]">Sangsakala.com</span>.
            </p>

            <p className="text-justify">
              Kami hadir bukan sekadar untuk membangun sebuah website, melainkan untuk menciptakan sebuah ekosistem digital yang mampu mengubah cara kompetisi olahraga dikelola di Indonesia.
            </p>

            <p className="text-justify">
              Selama bertahun-tahun, banyak penyelenggara kompetisi masih dihadapkan pada berbagai kendala, mulai dari pendataan peserta yang tidak terintegrasi, proses penilaian yang lambat, hingga penyajian hasil pertandingan yang kurang transparan. Kami menilai bahwa kondisi tersebut tidak boleh terus dipertahankan.
            </p>

            {/* Strategic Callout */}
            <div className="border-l-2 border-[#FF4655] pl-4 py-1 text-slate-900 dark:text-white font-semibold">
              Sangsakala.com lahir untuk menjawab tantangan tersebut.
            </div>

            <p className="text-justify">
              Kami percaya bahwa teknologi bukan hanya alat bantu, tetapi juga merupakan instrumen yang mampu mempercepat transformasi. Oleh karena itu, kami membangun sebuah sistem yang mengintegrasikan pendaftaran, manajemen pertandingan, penilaian, pemeringkatan, dan publikasi hasil dalam satu platform yang efisien, transparan, dan akuntabel.
            </p>

            {/* Iconic Quote Callout */}
            <div className="my-8 relative bg-slate-50 dark:bg-[#0B0E14] border border-slate-200/80 dark:border-transparent p-6 sm:p-8 clip-chamfer shadow-sm dark:shadow-[0_0_30px_rgba(255,70,85,0.08)]">
              <TacticalOutline variant="chamfer" className="text-slate-300 dark:text-[#FF4655]/60" />
              <Quote className="w-8 h-8 text-[#FF4655]/40 mb-2" />
              <blockquote className="font-display text-xl sm:text-2xl lg:text-3xl text-slate-900 dark:text-white font-bold uppercase tracking-wider leading-snug">
                "KAMI TIDAK HADIR UNTUK MENGIKUTI PERKEMBANGAN ZAMAN. KAMI HADIR UNTUK MEMIMPIN PERUBAHAN."
              </blockquote>
              <div className="mt-4 flex items-center gap-2 text-xs font-mono text-[#FF4655]">
                <span className="w-1.5 h-1.5 bg-[#FF4655]" />
                <span>CORE DIRECTIVE // SANGSAKALA</span>
              </div>
            </div>

            <p className="text-justify">
              Kami menolak budaya kerja yang lambat, sistem yang rumit, dan pola pengelolaan yang tidak lagi relevan. Era digital menuntut kecepatan, ketepatan, dan keterbukaan. Sangsakala.com berdiri di garis depan untuk menjawab tantangan tersebut.
            </p>

            <p className="text-justify">
              Kami juga meyakini bahwa olahraga, khususnya panahan tradisional, memiliki potensi besar untuk berkembang menjadi olahraga yang profesional, berwibawa, dan berdaya saing tinggi. Karena itu, kami berkomitmen untuk terus menghadirkan inovasi yang mampu mendukung para atlet, pelatih, klub, penyelenggara, dan seluruh pemangku kepentingan.
            </p>

            <p className="font-semibold text-slate-900 dark:text-white">
              Perjalanan ini masih panjang.
            </p>

            <p className="text-justify">
              Namun, satu hal yang pasti, kami tidak akan pernah berhenti berinovasi. Kami akan terus bergerak, terus berkembang, dan terus menghadirkan solusi yang memberikan dampak nyata bagi dunia olahraga di Indonesia.
            </p>

            <p className="text-justify">
              Terima kasih kepada seluruh pihak yang telah memberikan dukungan, kepercayaan, serta kesempatan kepada kami untuk terus bertumbuh dan berkarya.
            </p>

            <p className="text-justify">
              Kami berharap setiap langkah yang kami tempuh mendapatkan ridha Allah SWT, serta seluruh ikhtiar yang dilakukan melalui Sangsakala.com dapat menjadi jalan kebaikan, memberikan manfaat bagi banyak orang, dan menghadirkan keberkahan bagi kita semua.
            </p>

            {/* Punchline Card with Tactical Chamfer & Outline */}
            <div className="my-8 relative bg-slate-50 dark:bg-[#0B0E14] border border-slate-200/80 dark:border-transparent p-6 sm:p-8 clip-chamfer shadow-sm dark:shadow-[0_0_30px_rgba(255,70,85,0.08)] text-center">
              <TacticalOutline variant="chamfer" className="text-slate-300 dark:text-[#FF4655]/60" />
              <p className="font-display text-lg sm:text-2xl uppercase tracking-wider text-slate-900 dark:text-white font-bold leading-snug">
                Mari bersama-sama membangun masa depan olahraga Indonesia yang lebih maju melalui teknologi.
              </p>
              <div className="mt-3 flex items-center justify-center gap-2 text-xs font-mono text-[#FF4655]">
                <span className="w-1.5 h-1.5 bg-[#FF4655]" />
                <span>SHARED VISION // INDONESIA HORSEBOW</span>
              </div>
            </div>

            <p className="text-justify">
              Semoga Allah SWT senantiasa meridhai setiap niat baik, memudahkan setiap langkah, dan menjadikan seluruh perjuangan ini sebagai amal yang bernilai ibadah serta membawa keberkahan bagi semua.
            </p>

            <p className="font-semibold text-slate-900 dark:text-white">
              Wassalamu'alaikum Warahmatullahi Wabarakatuh.
            </p>
          </div>

          {/* ================= 3. SIGNATURE DISPATCH ================= */}
          <div className="pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>OFFICIALLY VERIFIED DISPATCH</span>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-slate-900 dark:text-white tracking-wide">
                Alif Firmansyah
              </h3>
              <p className="text-xs font-mono text-[#FF4655] tracking-wider uppercase">
                Founder & Initiator Sangsakala.com
              </p>
              <p className="text-[11px] font-mono text-slate-500 dark:text-white/50 tracking-tight">
                Ketua Pembina Yayasan Waluya Rahmat Insani Nusantara
              </p>
            </div>

            <div className="text-left sm:text-right text-xs font-mono text-slate-500 dark:text-white/40">
              <p>YAYASAN WALUYA RAHMAT INSANI NUSANTARA</p>
              <p>KABUPATEN GARUT, JAWA BARAT</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
