"use client";

import { Target, QrCode, Swords, Play, ExternalLink } from "lucide-react";
import { TacticalOutline } from "./TacticalOutline";
import { useInView } from "@/hooks/useInView";
import { ScrambleText } from "./ScrambleText";

interface TacticalFeaturesSectionProps {
  motionVideoUrl?: string;
  youtubeVideoId?: string;
}

const DEFAULT_YOUTUBE_ID = "Q6MNbRgJeCM";

function parseYoutubeId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  if (match) return match[1];
  if (/^[\w-]{11}$/.test(url)) return url;
  return null;
}

export function TacticalFeaturesSection({ motionVideoUrl, youtubeVideoId }: TacticalFeaturesSectionProps) {
  const { ref: headerRef, isInView: headerVisible } = useInView();
  const { ref: cardsRef, isInView: cardsVisible } = useInView({ threshold: 0.1 });
  const { ref: videoRef, isInView: videoVisible } = useInView({ threshold: 0.1 });

  const ytIdFromUrl = parseYoutubeId(motionVideoUrl);
  const ytId = ytIdFromUrl || youtubeVideoId || (!motionVideoUrl ? DEFAULT_YOUTUBE_ID : null);
  const isDirectVideo = motionVideoUrl && !ytIdFromUrl;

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
    <section className="relative w-full bg-[#F8FAFC] dark:bg-[#080B10] text-slate-800 dark:text-[#ECE8E1] py-28 px-4 sm:px-6 lg:px-8 border-b border-slate-200 dark:border-white/10 select-none overflow-hidden transition-colors duration-200">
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
            <span>// 01_TECHNOLOGY_ARCHITECTURE</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight uppercase text-slate-900 dark:text-white leading-[0.95] mb-6">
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
          <p className="text-sm sm:text-base text-slate-600 dark:text-white/60 font-sans leading-relaxed">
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
                className="group relative bg-white dark:bg-[#121820] border border-slate-200/80 dark:border-transparent clip-chamfer-card p-8 flex flex-col justify-between cursor-default transition-all duration-300 shadow-md hover:shadow-xl dark:shadow-xl"
              >
                <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15 group-hover:text-[#FF4655]" />
                <div>
                  {/* Top Bar inside Card */}
                  <div className="flex items-center justify-between mb-8 border-b border-slate-200 dark:border-white/10 pb-4">
                    <span className="font-mono text-xs text-[#FF4655] tracking-widest font-bold">
                      {feat.code}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500 dark:text-white/40 tracking-wider">
                      {feat.tag}
                    </span>
                  </div>

                  <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 group-hover:bg-[#FF4655]/10 dark:group-hover:bg-[#FF4655]/20 text-[#FF4655] rounded-lg flex items-center justify-center mb-6 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-display uppercase text-2xl font-bold text-slate-900 dark:text-white mb-3 tracking-wide group-hover:text-[#FF4655] transition-colors">
                    {feat.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-white/60 font-sans leading-relaxed mb-6">
                    {feat.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 dark:border-white/5 flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-white/40 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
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
          className={`relative w-full bg-white dark:bg-[#121820] border border-slate-200 dark:border-transparent clip-chamfer-card overflow-hidden shadow-2xl transition-all duration-700 delay-300 ${
            videoVisible ? "opacity-100 scale-100" : "opacity-0 scale-[0.98]"
          }`}
        >
          <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" zIndex="z-30" />
          {/* Tech HUD Frame Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-slate-100 dark:bg-[#0B0E14] border-b border-slate-200 dark:border-white/10 text-xs font-mono text-slate-600 dark:text-white/60 relative z-20">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>LIVE_SCORE_FEED // SANGSAKALA MOTION SHOWCASE</span>
            </div>
            <div className="flex items-center gap-3 sm:gap-4 text-[10px] tracking-widest uppercase">
              <span className="hidden sm:inline text-slate-400 dark:text-white/40">LOOP: ACTIVE // 1080P</span>
              {ytId && (
                <a
                  href={`https://youtu.be/${ytId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#FF4655] hover:text-[#ff6b77] transition-colors"
                >
                  <span>BUKA DI YOUTUBE</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>

          {/* Media Player / Video Slot */}
          <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
            {ytId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}&playsinline=1&controls=1&rel=0&modestbranding=1`}
                title="Sangsakala Explainer Motion Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0 absolute inset-0"
              />
            ) : isDirectVideo ? (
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
