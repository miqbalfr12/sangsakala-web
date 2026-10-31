import { Shield, Target, Award, HeartHandshake, Phone, Mail, MapPin, ExternalLink, Cpu } from "lucide-react";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";

export const metadata = {
  title: "Tentang Kami | Sangsakala",
  description: "Profil Yayasan WALUYA RAHMAT INSANI NUSANTARA dan Platform Sangsakala.com",
};

export default function AboutPage() {
  const missions = [
    {
      code: "01",
      title: "DIGITALISASI & PROFESIONALISME",
      desc: "Menghadirkan sistem pendaftaran dinamis, pencatatan live-scoring tanpa jeda, dan otomasi bracket yang modern, efisien, serta transparan bagi seluruh atlet maupun perkumpulan klub panahan.",
      icon: Cpu,
    },
    {
      code: "02",
      title: "PEMBINAAN KOMPETITIF",
      desc: "Menyelenggarakan ekosistem kompetisi panahan horsebow berstandar tinggi yang berjenjang untuk melahirkan atlet-atlet tradisional berprestasi tingkat daerah, nasional, hingga internasional.",
      icon: Award,
    },
    {
      code: "03",
      title: "SYIAR OLAHRAGA SUNNAH",
      desc: "Mengkampanyekan dan melestarikan olahraga panahan horsebow ke berbagai lapisan masyarakat luas sebagai sarana pendidikan budi pekerti, fokus mental, dan pembentukan fisik yang tangguh.",
      icon: Target,
    },
    {
      code: "04",
      title: "SINERGI SOSIAL & KESEHATAN",
      desc: "Memfasilitasi integrasi langsung antara event olahraga dengan program kesejahteraan umat—termasuk donasi publik dan kepedulian sosial—sesuai amanat Yayasan Waluya Rahmat Insani Nusantara.",
      icon: HeartHandshake,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B10] text-[#0F172A] dark:text-[#ECE8E1] relative overflow-hidden select-none pb-24 transition-colors duration-200">
      {/* Background Grid & Watermark */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute right-6 top-16 hidden lg:block text-right pointer-events-none">
        <span className="text-9xl font-display font-bold text-slate-900/[0.03] dark:text-white/[0.03] tracking-widest uppercase block">
          DOSSIER
        </span>
      </div>

      {/* Hero Header */}
      <div className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0E14] relative z-10 pt-16 pb-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-3">
            <span className="w-2 h-2 bg-[#FF4655]" />
            <span>// 00_DOSSIER // ORGANIZATIONAL_INTEL</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase text-slate-900 dark:text-white">
            TENTANG SANGSAKALA
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-white/60 max-w-2xl font-sans leading-relaxed">
            Inisiatif transformasi digital ekosistem panahan tradisional horsebow Nusantara, didukung oleh integritas kelembagaan Yayasan Waluya Rahmat Insani Nusantara.
          </p>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 relative z-10 space-y-16">
        {/* ================= 1. PROFILES DUAL GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card: Yayasan */}
          <div className="relative bg-white dark:bg-[#121820] border border-slate-200/80 dark:border-transparent clip-chamfer-card p-8 flex flex-col justify-between shadow-md dark:shadow-xl">
            <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
            <div className="absolute top-3 right-8 font-mono text-[10px] text-slate-600 dark:text-white/50 bg-slate-100 dark:bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10 border border-slate-200/80 dark:border-transparent">
              <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
              YYS
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-3">
                <Shield className="w-3.5 h-3.5 text-[#FF4655]" />
                <span>LEGAL ENTITY // PARENT FOUNDATION</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-slate-900 dark:text-white tracking-wide mb-4">
                Yayasan Waluya Rahmat Insani Nusantara
              </h2>
              <p className="text-sm text-slate-600 dark:text-white/70 font-sans leading-relaxed space-y-4">
                Organisasi sosial kemasyarakatan nirlaba yang hadir dengan pendekatan holistik untuk membangun generasi berkualitas. Kami berdedikasi mengintegrasikan program edukasi kesehatan fisik, serta pembentukan karakter berbasis budaya melalui pelestarian olahraga sunnah, khususnya panahan tradisional (horsebow).
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-white/40">
              <span>STATUS: BADAN HUKUM RESMI</span>
              <span>NON-PROFIT INITIATIVE</span>
            </div>
          </div>

          {/* Card: Platform Sangsakala.com */}
          <div className="relative bg-white dark:bg-[#121820] border border-slate-200/80 dark:border-transparent clip-chamfer-card p-8 flex flex-col justify-between shadow-md dark:shadow-[0_0_30px_rgba(255,70,85,0.06)]">
            <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
            <div className="absolute top-3 right-8 font-mono text-[10px] text-[#FF4655] bg-red-50 dark:bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-10 border border-red-200 dark:border-transparent">
              <TacticalOutline variant="btn" className="text-[#FF4655]/40" />
              CMS
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-amber-500 dark:text-amber-400 tracking-widest uppercase mb-3">
                <Cpu className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                <span>DIGITAL ARCHERY ENGINE // SANGSAKALA.COM</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-slate-900 dark:text-white tracking-wide mb-4">
                Portal Manajemen Kejuaraan Panahan Tradisional
              </h2>
              <p className="text-sm text-slate-600 dark:text-white/70 font-sans leading-relaxed">
                Sebagai perwujudan misi pelestarian olahraga sunnah dan pembinaan karakter, Yayasan menghadirkan <strong>Sangsakala.com</strong>. Platform ini merupakan portal digital terpadu yang memfasilitasi manajemen pendaftaran dinamis, verifikasi atlet, eliminasi otomatis, dan pusat live scoring transparan bagi peserta, official, maupun publik panahan tradisional.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-white/40">
              <span>REAL-TIME CAPABLE</span>
              <span>CLOUD-CONNECTED</span>
            </div>
          </div>
        </div>

        {/* ================= 2. VISI STRATEGIS ================= */}
        <div className="relative bg-gradient-to-r from-slate-100 to-slate-200 dark:from-[#121820] dark:to-[#0e131b] border border-slate-200/80 dark:border-transparent p-8 sm:p-10 clip-chamfer overflow-hidden shadow-sm dark:shadow-none">
          <TacticalOutline variant="chamfer" className="text-slate-300 dark:text-white/15" />
          <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-[#FF4655] z-30" />
          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
            <span>// STRATEGIC_VISION</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl text-slate-900 dark:text-white font-bold uppercase tracking-wider mb-4">
            VISI SANGSAKALA
          </h3>
          <p className="text-base sm:text-xl text-slate-800 dark:text-[#ECE8E1] font-sans leading-relaxed italic">
            "Menjadi platform manajemen kejuaraan panahan horsebow dan wadah pembinaan olahraga tradisional paling terpercaya, inovatif, dan profesional di Nusantara, guna mencetak generasi yang tangguh dan berkarakter unggul."
          </p>
        </div>

        {/* ================= 3. 4 PILAR MISI ================= */}
        <div>
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-6 bg-[#FF4655]" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wide uppercase text-slate-900 dark:text-white">
                4 PILAR MISI STRATEGIS
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-white/40 hidden sm:inline-block">
              FRAMEWORK EKSEKUSI
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {missions.map((m) => {
              const IconComp = m.icon;
              return (
                <div
                  key={m.code}
                  className="group relative bg-white dark:bg-[#121820] border border-slate-200/80 dark:border-transparent p-6 clip-chamfer transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md dark:shadow-none"
                >
                  <TacticalOutline variant="chamfer" className="text-slate-300 dark:text-white/10 group-hover:text-[#FF4655]/50" />
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="relative w-10 h-10 bg-slate-100 dark:bg-white/5 flex items-center justify-center text-[#FF4655] group-hover:bg-[#FF4655] group-hover:text-white transition-colors clip-chamfer-btn">
                        <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-slate-400 dark:text-white/30 tracking-widest">
                        // {m.code}
                      </span>
                    </div>

                    <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2 group-hover:text-[#FF4655] transition-colors">
                      {m.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-white/60 font-sans leading-relaxed">
                      {m.desc}
                    </p>
                  </div>

                  <div className="w-0 group-hover:w-full h-0.5 bg-[#FF4655] transition-all duration-300 mt-4" />
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= 4. KONTAK & SEKRETARIAT INTEL ================= */}
        <div>
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-6 bg-[#FF4655]" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wide uppercase text-slate-900 dark:text-white">
                KONTAK & MARKAS SEKRETARIAT
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-white/40 hidden sm:inline-block">
              COMMUNICATION CHANNELS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* WhatsApp */}
            <div className="relative bg-white dark:bg-[#121820] border border-slate-200/80 dark:border-transparent clip-chamfer-card p-6 flex flex-col justify-between shadow-md dark:shadow-xl">
              <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase mb-3">
                  <Phone className="w-4 h-4" />
                  <span>DIRECT DISPATCH // WA</span>
                </div>
                <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white uppercase mb-2">
                  Layanan WhatsApp
                </h4>
                <p className="text-xs text-slate-600 dark:text-white/60 font-sans mb-4">
                  Hubungi tim operasional untuk bantuan pendaftaran, registrasi kontingen, atau sponsor.
                </p>
                <div className="font-mono text-sm text-slate-900 dark:text-white font-bold bg-slate-100 dark:bg-white/5 py-2 px-3 border border-slate-300 dark:border-white/10 mb-4 inline-block">
                  +62 895-2428-4811
                </div>
              </div>

              <a
                href="https://wa.me/6289524284811"
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-white text-xs font-bold uppercase tracking-wider tactical-btn-chamfer-green transition-colors cursor-pointer"
              >
                <span>Buka WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Email */}
            <div className="relative bg-white dark:bg-[#121820] border border-slate-200/80 dark:border-transparent clip-chamfer-card p-6 flex flex-col justify-between shadow-md dark:shadow-xl">
              <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-amber-600 dark:text-amber-400 uppercase mb-3">
                  <Mail className="w-4 h-4" />
                  <span>OFFICIAL EMAIL // INBOX</span>
                </div>
                <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white uppercase mb-2">
                  Surat & Kolaborasi
                </h4>
                <p className="text-xs text-slate-600 dark:text-white/60 font-sans mb-4">
                  Pengiriman proposal kerja sama kejuaraan daerah, surat mandat FESPATI, dan kemitraan.
                </p>
                <div className="font-mono text-xs text-slate-900 dark:text-white font-bold bg-slate-100 dark:bg-white/5 py-2 px-3 border border-slate-300 dark:border-white/10 mb-4 break-all inline-block">
                  officialsangsakala@gmail.com
                </div>
              </div>

              <a
                href="mailto:officialsangsakala@gmail.com"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-slate-700 hover:text-slate-950 dark:text-white text-xs font-bold uppercase tracking-wider tactical-btn-chamfer transition-colors cursor-pointer"
              >
                <span>Kirim Email</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Sekretariat */}
            <div className="relative bg-white dark:bg-[#121820] border border-slate-200/80 dark:border-transparent clip-chamfer-card p-6 flex flex-col justify-between shadow-md dark:shadow-xl">
              <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] uppercase mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>PHYSICAL HEADQUARTERS</span>
                </div>
                <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white uppercase mb-2">
                  Alamat Sekretariat
                </h4>
                <p className="text-xs text-slate-600 dark:text-white/70 font-sans leading-relaxed mb-4">
                  Jalan Raya Samarang, Perum Permata Hijau Land Blok E-26, RT03 RW20 Kel. Sukagalih, Kec. Tarogong Kidul, Kab. Garut, Jawa Barat 44151.
                </p>
              </div>

              <div className="relative py-2 px-3 bg-slate-100 dark:bg-white/5 text-[10px] font-mono text-slate-600 dark:text-white/40 text-center clip-chamfer-btn border border-slate-200/80 dark:border-transparent">
                <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/10" />
                GARUT REGENCY // WEST JAVA
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
