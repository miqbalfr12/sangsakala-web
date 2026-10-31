"use client";

import Image from "next/image";
import Link from "next/link";
import { Quote, ArrowRight, ShieldCheck } from "lucide-react";
import { TacticalOutline } from "./TacticalOutline";
import { useInView } from "@/hooks/useInView";
import { ScrambleText } from "./ScrambleText";

export function TacticalFounderSection() {
  const { ref: cardRef, isInView: cardVisible } = useInView();
  const { ref: keynoteRef, isInView: keynoteVisible } = useInView();

  return (
    <section className="relative w-full bg-white dark:bg-[#0B0E14] text-slate-800 dark:text-[#ECE8E1] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-slate-200 dark:border-white/10 select-none overflow-hidden transition-colors duration-200">
      {/* Background Ambience & Grid */}
      <div className="absolute inset-0 tactical-grid opacity-25 pointer-events-none" />
      <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-[#FF4655]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute -bottom-24 right-10 w-96 h-96 bg-red-950/20 rounded-full blur-[140px] pointer-events-none" />

      {/* Large Watermark Typography */}
      <div className="absolute right-4 top-12 hidden xl:block text-right pointer-events-none opacity-40">
        <span className="text-[140px] font-display font-extrabold text-slate-900/[0.02] dark:text-white/[0.02] tracking-widest uppercase block leading-none select-none">
          DIRECTIVE
        </span>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* ================= LEFT COLUMN: COMPACT TACTICAL DOSSIER CARD (TEMPORARILY HIDDEN) ================= */}
          {/* Foto Founder di-hide sementara sesuai arahan hingga foto baru siap */}
          {false && (
            <div ref={cardRef} className={`lg:col-span-5 flex flex-col items-center transition-all duration-700 ${
              cardVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}>
              <div className="relative w-full max-w-[350px] sm:max-w-[375px]">
                {/* Tactical Chamfer Card Backdrop */}
                <div className="relative bg-white dark:bg-[#121820] border border-slate-200/80 dark:border-transparent clip-chamfer-card overflow-hidden shadow-md dark:shadow-2xl">
                  <TacticalOutline variant="card" className="text-slate-300 dark:text-white/20" zIndex="z-30" />

                  {/* Subtle Radial Glow Behind Portrait */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-100 via-transparent to-transparent dark:from-[#080B10] z-10 pointer-events-none" />
                  <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-[#FF4655]/15 rounded-full blur-[70px] pointer-events-none" />

                  {/* Top Corner Technical Accent with unbroken chamfer */}
                  <div className="absolute top-3 right-8 font-mono text-[10px] text-slate-600 dark:text-white/60 bg-slate-100 dark:bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn z-30 border border-slate-200/80 dark:border-transparent">
                    <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
                    DISPATCH_01
                  </div>

                  {/* Top-Left Status Marker with unbroken chamfer */}
                  <div className="absolute top-3 left-3 z-30">
                    <span className="relative inline-flex items-center gap-1.5 px-2 py-0.5 bg-black/85 backdrop-blur-md text-[9px] font-mono tracking-widest uppercase font-bold text-white clip-chamfer-btn">
                      <TacticalOutline variant="btn" className="text-white/20" />
                      <span className="w-1.5 h-1.5 bg-[#FF4655] animate-ping" />
                      <span>FOUNDER INITIATIVE</span>
                    </span>
                  </div>

                  {/* Portrait Cutout Image: Centered with comfortable headroom */}
                  <div className="relative pt-14 px-4 flex justify-center items-end h-[440px] sm:h-[470px] overflow-hidden">
                    <Image
                      src="/images/founder.png"
                      alt="Alif Firmansyah - Founder Sangsakala.com"
                      width={814}
                      height={1054}
                      className="relative z-20 max-h-[390px] sm:max-h-[420px] w-auto object-contain object-bottom filter contrast-105 drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
                      priority
                    />
                  </div>

                  {/* Bottom HUD Identity Strip */}
                  <div className="relative z-30 p-4 sm:p-5 bg-white/95 dark:bg-[#080B10]/95 backdrop-blur-md border-t border-slate-200 dark:border-white/10 flex flex-col space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display uppercase text-lg sm:text-xl font-bold tracking-wide text-slate-900 dark:text-white">
                        ALIF FIRMANSYAH
                      </span>
                      <span className="text-[9px] font-mono text-[#FF4655] bg-[#FF4655]/10 border border-[#FF4655]/30 px-1.5 py-0.5 font-bold shrink-0">
                        LEAD ARCHITECT
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-white/70 font-sans">
                      Founder & Initiator Sangsakala.com
                    </p>
                    <p className="text-[10px] font-mono text-slate-500 dark:text-white/40 tracking-tight">
                      Ketua Pembina Yayasan Waluya Rahmat Insani Nusantara
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= RIGHT COLUMN: KEYNOTE SPEECH INTEL ================= */}
          <div ref={keynoteRef} className={`lg:col-span-12 max-w-4xl mx-auto space-y-8 transition-all duration-700 delay-200 ${
            keynoteVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
          }`}>
            {/* Header Directive Label */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-3">
                <span className="w-2 h-2 bg-[#FF4655]" />
                <span>// 04_KEYNOTE_DISPATCH // SAMBUTAN_FOUNDER</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase text-slate-900 dark:text-white leading-[1.05]">
                {keynoteVisible ? (
                  <>
                    <span className="block">
                      <ScrambleText text="MEMIMPIN TRANSFORMASI" scrambleInterval={10000} typeSpeed={35} />
                    </span>
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF4655] to-red-400">
                      <ScrambleText text="DIGITAL PANAHAN." scrambleInterval={10000} typeSpeed={35} />
                    </span>
                  </>
                ) : (
                  <>
                    MEMIMPIN TRANSFORMASI <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4655] to-red-400">
                      DIGITAL PANAHAN.
                    </span>
                  </>
                )}
              </h2>
            </div>

            {/* Iconic Quote Callout with Unbroken Chamfer Outline */}
            <div className="relative bg-slate-50 dark:bg-[#080B10] border border-slate-200/80 dark:border-transparent p-6 sm:p-7 clip-chamfer shadow-sm dark:shadow-[0_0_30px_rgba(255,70,85,0.08)]">
              <TacticalOutline variant="chamfer" className="text-slate-300 dark:text-[#FF4655]/50" />
              <Quote className="w-7 h-7 text-[#FF4655]/40 mb-3" />
              <blockquote className="font-display text-xl sm:text-2xl text-slate-900 dark:text-white font-bold uppercase tracking-wider leading-snug">
                "KAMI TIDAK HADIR UNTUK MENGIKUTI PERKEMBANGAN ZAMAN. KAMI HADIR UNTUK MEMIMPIN PERUBAHAN."
              </blockquote>
              <div className="mt-3 flex items-center gap-2 text-xs font-mono text-[#FF4655]">
                <span className="w-1.5 h-1.5 bg-[#FF4655]" />
                <span>CORE DIRECTIVE // SANGSAKALA ARCHITECTURE</span>
              </div>
            </div>

            {/* Speech Excerpt Text */}
            <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-white/70 font-sans leading-relaxed text-justify">
              <p>
                <strong className="text-slate-900 dark:text-white">Sangsakala.com</strong> hadir bukan sekadar untuk membangun sebuah website, melainkan sebuah ikhtiar mewujudkan ekosistem digital terpadu yang memodernisasi tata kelola kompetisi panahan tradisional di Indonesia.
              </p>
              <p>
                Melalui otomasi registrasi kontingen, verifikasi tiket QR digital, bagan aduan eliminasi instan, dan live scoring real-time berlatensi rendah, kami berkomitmen mengangkat marwah olahraga sunnah panahan tradisional (horsebow) menjadi cabang olahraga yang profesional, akuntabel, dan berdaya saing tinggi.
              </p>
            </div>

            {/* Action Buttons & Badges with Unbroken Chamfer */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/sambutan"
                className="group/btn inline-flex items-center gap-2.5 py-3.5 px-6 text-white text-xs font-bold uppercase tracking-wider tactical-btn-chamfer-solid shadow-lg shadow-red-950/40 cursor-pointer"
              >
                <span>Baca Sambutan Lengkap</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Link>

              {/* FESPATI Badge with unbroken chamfer outline */}
              <div className="relative inline-flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-white/60 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-transparent px-4 py-3 clip-chamfer-btn">
                <TacticalOutline variant="btn" className="text-white/15" />
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>FESPATI STANDARDIZED // RESMI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
