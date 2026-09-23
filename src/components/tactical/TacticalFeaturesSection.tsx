"use client";

import { Target, QrCode, Swords, Play } from "lucide-react";
import { TacticalOutline } from "./TacticalOutline";
import { useInView } from "@/hooks/useInView";
import { ScrambleText } from "./ScrambleText";

interface TacticalFeaturesSectionProps {
  motionVideoUrl?: string;
}

export function TacticalFeaturesSection({ motionVideoUrl }: TacticalFeaturesSectionProps) {
  const { ref: headerRef, isInView: headerVisible } = useInView();
  const { ref: cardsRef, isInView: cardsVisible } = useInView({ threshold: 0.1 });
  const { ref: videoRef, isInView: videoVisible } = useInView({ threshold: 0.1 });

  const features = [
    {
      code: "ENG.01",
      title: "REAL-TIME SCORING ENGINE",
      desc: "Skor rambahan dan perolehan poin setiap bantalan tercatat secara instan ke server cloud, memangkas waktu tunggu rekap manual.",
      icon: Target,
      tag: "LATENCY < 100MS",
    },
    {
      code: "ENG.02",
      title: "DIGITAL IDENTITY & QR TICKET",
      desc: "Setiap atlet dan kontingen mendapatkan tiket digital ber-QR code unik untuk proses check-in cepat, verifikasi wasit, dan akses e-sertifikat.",
      icon: QrCode,
      tag: "ENCRYPTED QR",
    },
    {
      code: "ENG.03",
      title: "AUTOMATED ELIMINATION BRACKET",
      desc: "Penentuan bagan aduan 1v1 dari hasil kualifikasi terpasang otomatis sesuai regulasi panahan tradisional FESPATI tanpa human error.",
      icon: Swords,
      tag: "AUTO SEEDING",
    },
  ];

  return (
    <section className="relative w-full bg-[#080B10] text-[#ECE8E1] py-28 px-4 sm:px-6 lg:px-8 border-b border-white/10 select-none overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#FF4655]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-900/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`max-w-3xl mb-20 transition-all duration-700 ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-3">
            <span className="w-2 h-2 bg-[#FF4655]" />
            <span>// 04_TECHNOLOGY_ARCHITECTURE</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight uppercase text-white leading-[0.95] mb-6">
            {headerVisible ? (
              <>
                <span className="block">
                  <ScrambleText text="DIBANGUN DENGAN" scrambleInterval={10000} typeSpeed={35} />
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF4655] to-red-400">
                  <ScrambleText text="PRESISI TINGGI." scrambleInterval={10000} typeSpeed={35} />
                </span>
              </>
            ) : (
              <>
                DIBANGUN DENGAN <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4655] to-red-400">
                  PRESISI TINGGI.
                </span>
              </>
            )}
          </h2>
          <p className="text-sm sm:text-base text-white/60 font-sans leading-relaxed">
            Menghilangkan kendala rekapitulasi manual di lapangan dengan arsitektur digital menyeluruh, dirancang khusus untuk memenuhi standar kejuaraan panahan tradisional nasional.
          </p>
        </div>

        {/* Feature Cards Grid with Continuous Chamfer Borders */}
        <div
          ref={cardsRef}
          className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 transition-all duration-700 delay-200 ${
            cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.code}
                className="group relative bg-[#121820] clip-chamfer-card p-8 flex flex-col justify-between cursor-default transition-all duration-300 shadow-xl"
              >
                <TacticalOutline variant="card" className="text-white/15 group-hover:text-[#FF4655]" />
                <div>
                  {/* Top Bar inside Card */}
                  <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                    <span className="font-mono text-xs text-[#FF4655] tracking-widest font-bold">
                      {feat.code}
                    </span>
                    <span className="font-mono text-[10px] text-white/40 tracking-wider">
                      {feat.tag}
                    </span>
                  </div>

                  <div className="w-12 h-12 bg-white/5 group-hover:bg-[#FF4655]/20 text-[#FF4655] rounded-lg flex items-center justify-center mb-6 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-display uppercase text-2xl font-bold text-white mb-3 tracking-wide group-hover:text-[#FF4655] transition-colors">
                    {feat.title}
                  </h3>

                  <p className="text-xs text-white/60 font-sans leading-relaxed mb-6">
                    {feat.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-[11px] font-mono text-white/40 group-hover:text-white transition-colors">
                  <span className="w-1.5 h-1.5 bg-[#FF4655]" />
                  <span>PANAHAN TRADISIONAL // FESPATI</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* MOTION VIDEO / REALTIME SHOWCASE CONTAINER */}
        <div
          ref={videoRef}
          className={`relative w-full bg-[#121820] clip-chamfer-card overflow-hidden shadow-2xl transition-all duration-700 delay-300 ${
            videoVisible ? "opacity-100 scale-100" : "opacity-0 scale-[0.98]"
          }`}
        >
          <TacticalOutline variant="card" className="text-white/15" zIndex="z-30" />
          {/* Tech HUD Frame Header */}
          <div className="flex items-center justify-between px-6 py-3 bg-[#0B0E14] border-b border-white/10 text-xs font-mono text-white/60">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>LIVE_SCORE_FEED // REALTIME BROADCAST</span>
            </div>
            <div className="hidden sm:block text-[10px] tracking-widest uppercase">
              FPS: 60 // SYNC: CLOUD
            </div>
          </div>

          {/* Media Player / Video Slot */}
          <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
            {motionVideoUrl ? (
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src={motionVideoUrl} type="video/mp4" />
              </video>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 sm:p-8 text-center bg-gradient-to-br from-black via-[#0B0E14] to-black relative">
                {/* Background Tech Wireframe Effect */}
                <div className="absolute inset-0 tactical-grid opacity-40 pointer-events-none" />

                <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full bg-[#FF4655]/10 border border-[#FF4655]/40 flex items-center justify-center text-[#FF4655] mb-2 sm:mb-4 shadow-[0_0_20px_rgba(255,70,85,0.3)]">
                  <Play className="w-4 h-4 sm:w-6 sm:h-6 ml-0.5" />
                </div>

                <span className="text-[10px] sm:text-xs font-mono text-[#FF4655] uppercase tracking-widest font-bold mb-1">
                  WADAH VIDEO MOTION SHOWCASE
                </span>
                <h4 className="font-display text-base sm:text-2xl md:text-3xl font-bold uppercase text-white tracking-wide max-w-lg mb-1 sm:mb-2 leading-tight">
                  DISIPLIN, FOKUS, DAN PRESTASI DALAM SATU ARENA
                </h4>
                <p className="text-[11px] sm:text-xs text-white/50 max-w-md font-sans line-clamp-2 sm:line-clamp-none">
                  Slot ini disiapkan untuk motion video cuplikan atlet panahan tradisional dan animasi realtime scoring yang sedang Anda persiapkan.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
