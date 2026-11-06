"use client";

import Link from "next/link";
import { ArrowRight, Trophy, Target, Shield, Play } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { ScrambleText } from "./ScrambleText";
import { TacticalOutline } from "./TacticalOutline";

interface TacticalHeroProps {
  videoUrl?: string;
  posterUrl?: string;
}

export function TacticalHero({
  videoUrl,
  posterUrl = "/images/sangsakala-monogram.png",
}: TacticalHeroProps) {
  const { ref: statsRef, isInView: statsVisible } = useInView({ threshold: 0.2 });

  return (
    <section className="relative w-full min-h-[90vh] lg:min-h-screen bg-slate-50 dark:bg-[#080B10] text-slate-800 dark:text-[#ECE8E1] flex items-center justify-center overflow-hidden border-b border-slate-200 dark:border-white/10 select-none transition-colors duration-200">
      {/* 1. BACKGROUND VIDEO / BACKDROP CONTAINER */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {videoUrl ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={posterUrl}
            className="w-full h-full object-cover object-center opacity-40 filter contrast-125"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : (
          <div
            className="w-full h-full bg-no-repeat bg-contain bg-center opacity-25 dark:opacity-30 filter drop-shadow-[0_0_40px_rgba(212,175,55,0.25)] scale-90 sm:scale-75 transition-transform duration-1000"
            style={{
              backgroundImage: `url('${posterUrl}')`,
            }}
          />
        )}

        {/* Tactical Dark / Light Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/70 to-slate-50/40 dark:from-[#080B10] dark:via-[#080B10]/70 dark:to-[#080B10]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-transparent to-slate-50 dark:from-[#080B10] dark:via-transparent dark:to-[#080B10]" />
        
        {/* Tactical Grid Overlay */}
        <div className="absolute inset-0 tactical-grid opacity-60 pointer-events-none" />

        {/* Ambient Red Glow */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#FF4655]/15 rounded-full blur-[120px] pointer-events-none" />
      </div>

      {/* 2. TACTICAL HUD CORNERS & METADATA */}
      <div className="absolute top-6 left-6 hidden lg:flex items-center gap-3 text-[11px] font-mono tracking-widest text-slate-500 dark:text-white/40">
        <span className="w-2 h-2 bg-[#FF4655] animate-pulse" />
        <span>SYS.ONLINE // ARCHERY TOURNAMENT MANAGEMENT</span>
      </div>

      <div className="absolute top-6 right-6 hidden lg:flex items-center gap-2 text-[11px] font-mono tracking-widest text-slate-500 dark:text-white/40">
        <span>LOC // GARUT_WEST_JAVA</span>
        <span className="text-[#FF4655]">[+07:00_WIB]</span>
      </div>

      {/* Subtle Crosshairs in Corners */}
      <div className="absolute top-12 left-12 text-slate-400 dark:text-white/20 text-xs font-mono select-none pointer-events-none">+</div>
      <div className="absolute top-12 right-12 text-slate-400 dark:text-white/20 text-xs font-mono select-none pointer-events-none">+</div>
      <div className="absolute bottom-16 left-12 text-slate-400 dark:text-white/20 text-xs font-mono select-none pointer-events-none">+</div>
      <div className="absolute bottom-16 right-12 text-slate-400 dark:text-white/20 text-xs font-mono select-none pointer-events-none">+</div>

      {/* Watermark Vertical Text */}
      <div className="absolute left-4 bottom-24 hidden xl:block text-[9px] font-mono tracking-[0.3em] text-slate-900/[0.04] dark:text-white/15 uppercase rotate-180 [writing-mode:vertical-rl]">
        SANGSAKALA PRECISION SCORING // 2026 EDITION
      </div>

      {/* 3. HERO CONTENT */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10 py-24 flex flex-col items-center text-center">
        {/* Pill Tag */}
        <div className="relative inline-flex items-center gap-2 px-3 py-1 bg-slate-200/60 dark:bg-white/5 border border-slate-300 dark:border-transparent backdrop-blur-md mb-6 clip-chamfer-btn animate-in fade-in slide-in-from-bottom-4 duration-700">
          <TacticalOutline variant="btn" className="text-slate-400 dark:text-white/15" />
          <span className="w-1.5 h-1.5 bg-[#FF4655]" />
          <span className="text-[11px] font-mono tracking-widest uppercase text-slate-700 dark:text-white/80">
            PLATFORM RESMI PERTANDINGAN HORSEBOW & PANAHAN TRADISIONAL
          </span>
        </div>

        {/* Main Punchy Display Headline with Scramble Text */}
        <h1 className="font-display uppercase text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.9] mb-6 max-w-5xl">
          <span className="block text-slate-900 dark:text-white drop-shadow-md">
            <ScrambleText text="SETIAP LESATAN," scrambleInterval={10000} typeSpeed={45} />
          </span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF4655] via-red-500 to-[#FF4655] drop-shadow-[0_10px_35px_rgba(255,70,85,0.4)]">
            <ScrambleText text="SATU KEHORMATAN." scrambleInterval={10000} typeSpeed={45} />
          </span>
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-white/70 max-w-2xl mx-auto mb-10 font-sans leading-relaxed tracking-wide animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
          Sistem manajemen kejuaraan panahan tradisional & horsebow dengan pendaftaran kolektif instan, integrasi WhatsApp otomatis, dan pencatatan skor real-time di setiap bantalan.
        </p>

        {/* CTA Buttons (Chamfered Corner + Sliding Effect) */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
          {/* Primary Action */}
          <Link
            href="/events"
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-white text-xs sm:text-sm font-bold uppercase tracking-widest tactical-btn-chamfer-solid shadow-[0_0_30px_rgba(255,70,85,0.4)] transition-all duration-200 cursor-pointer active:scale-95"
          >
            <Target className="w-4 h-4 text-white group-hover:rotate-45 transition-transform duration-300" />
            <span>Jelajahi Turnamen</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Secondary Action: Portal Live Score Event Terdekat / Berlangsung */}
          <a
            href="https://formasprov-jabar-2026.sangsakala.com/"
            target="_blank"
            rel="noreferrer"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-slate-800 dark:text-white text-xs sm:text-sm font-bold uppercase tracking-widest tactical-btn-chamfer-red transition-all duration-200 cursor-pointer active:scale-95"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4655] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF4655]"></span>
            </span>
            <span>PORTAL LIVE SCORE FORMASPROV</span>
          </a>
        </div>

        {/* Quick Stats Strip with scroll animation */}
        <div
          ref={statsRef}
          className={`mt-16 pt-8 border-t border-slate-200 dark:border-white/10 w-full max-w-4xl grid grid-cols-2 sm:grid-cols-4 gap-6 text-center transition-all duration-700 ${
            statsVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          {[
            { value: "100%", label: "REAL-TIME SCORING", color: "text-slate-900 dark:text-white" },
            { value: "QR CODE", label: "DIGITAL E-TICKET", color: "text-slate-900 dark:text-white" },
            { value: "AUTO", label: "ELIMINASI BRACKET", color: "text-slate-900 dark:text-white" },
            { value: "OFFICIAL", label: "FESPATI GARUT SANCTIONED", color: "text-[#FF4655]" },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <span className={`font-display text-3xl sm:text-4xl font-bold ${stat.color} tracking-wider`}>
                {stat.value}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-white/50 mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Angle Slash */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-r from-[#FF4655] via-transparent to-[#FF4655] opacity-20 pointer-events-none" />
    </section>
  );
}
export default TacticalHero;
