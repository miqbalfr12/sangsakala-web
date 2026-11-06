"use client";

import Link from "next/link";
import { Calendar, MapPin, ArrowRight, Zap, Trophy, Archive } from "lucide-react";
import { EventData, getEventPhase } from "@/lib/data";
import { useInView } from "@/hooks/useInView";
import { TacticalOutline } from "./TacticalOutline";
import { ScrambleText } from "./ScrambleText";

interface TacticalEventSectionProps {
  events: EventData[];
  completedEvents?: EventData[];
}

export function TacticalEventSection({
  events,
  completedEvents = [],
}: TacticalEventSectionProps) {
  const { ref: headerRef, isInView: headerVisible } = useInView();
  const { ref: cardsRef, isInView: cardsVisible } = useInView({ threshold: 0.05 });
  const { ref: archiveRef, isInView: archiveVisible } = useInView();

  return (
    <section className="relative w-full bg-white dark:bg-[#0B0E14] text-slate-800 dark:text-[#ECE8E1] py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-200 dark:border-white/10 select-none overflow-hidden transition-colors duration-200">
      {/* Background Grid & Watermark */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute right-6 top-12 hidden lg:block text-right pointer-events-none">
        <span className="text-8xl font-display font-bold text-slate-900/[0.03] dark:text-white/[0.03] tracking-widest uppercase block">
          TOURNAMENTS
        </span>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10 space-y-24">
        {/* ================= SECTION 01: UPCOMING / ACTIVE ================= */}
        <div>
          {/* Header */}
          <div
            ref={headerRef}
            className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-slate-200 dark:border-white/10 pb-8 transition-all duration-700 ${
              headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
                <span className="w-2 h-2 bg-[#FF4655]" />
                <span>// 01_OFFICIAL_COMPETITIONS</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase text-slate-900 dark:text-white">
                {headerVisible ? (
                  <ScrambleText text="AGENDA KEJUARAAN RESMI" scrambleInterval={10000} typeSpeed={35} />
                ) : (
                  "AGENDA KEJUARAAN RESMI"
                )}
              </h2>
            </div>

            <p className="text-sm text-slate-600 dark:text-white/60 max-w-md font-sans leading-relaxed">
              Pilih kejuaraan aktif untuk registrasi peserta perorangan maupun kontingen kolektif, dan akses sistem live score.
            </p>
          </div>

          {/* Active Event Cards Grid */}
          <div
            ref={cardsRef}
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-700 delay-200 ${
              cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {events.map((event, idx) => {
              const phaseInfo = getEventPhase(event);
              const indexStr = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={event.slug}
                  className="group relative bg-white dark:bg-[#121820] border border-slate-200/80 dark:border-transparent clip-chamfer-card transition-all duration-300 flex flex-col justify-between shadow-md hover:shadow-xl dark:shadow-xl dark:hover:shadow-[0_10px_40px_rgba(255,70,85,0.25)] overflow-hidden"
                >
                  {/* Continuous Tactical Outline IN FRONT OF IMAGE (z-index 30) */}
                  <div className="absolute inset-0 pointer-events-none z-30">
                    {/* Top Edge */}
                    <div className="absolute top-0 left-0 right-6 h-[1.5px] bg-slate-300 dark:bg-white/15 group-hover:bg-[#FF4655] transition-colors duration-200" />
                    {/* Diagonal Chamfer Cut (Top-Right 24px) */}
                    <svg viewBox="0 0 24 24" className="w-6 h-6 absolute top-0 right-0 overflow-visible">
                      <line
                        x1="0"
                        y1="0"
                        x2="24"
                        y2="24"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="text-slate-300 dark:text-white/15 group-hover:text-[#FF4655] transition-colors duration-200"
                      />
                    </svg>
                    {/* Right Edge */}
                    <div className="absolute top-6 right-0 bottom-0 w-[1.5px] bg-slate-300 dark:bg-white/15 group-hover:bg-[#FF4655] transition-colors duration-200" />
                    {/* Bottom Edge */}
                    <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-slate-300 dark:bg-white/15 group-hover:bg-[#FF4655] transition-colors duration-200" />
                    {/* Left Edge */}
                    <div className="absolute top-0 left-0 bottom-0 w-[1.5px] bg-slate-300 dark:bg-white/15 group-hover:bg-[#FF4655] transition-colors duration-200" />
                  </div>

                  {/* Image Container with matching top-right chamfer */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-black/40 clip-chamfer-card">
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#121820] via-transparent to-black/30" />

                    {/* Status Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="relative inline-flex items-center gap-1.5 px-3 py-1 bg-black/85 backdrop-blur-md text-[10px] font-mono tracking-widest uppercase font-bold text-white clip-chamfer-btn">
                        <TacticalOutline variant="btn" className="text-white/25" />
                        <span className="w-1.5 h-1.5 bg-[#FF4655] animate-ping" />
                        <span>{phaseInfo.label.toUpperCase()}</span>
                      </span>
                    </div>

                    {/* Index Indicator positioned neatly */}
                    <div className="absolute top-3 right-8 font-mono text-[10px] text-white/60 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn">
                      <TacticalOutline variant="btn" className="text-white/20" />
                      {indexStr}
                    </div>

                    {/* Discipline / Category Tag at Bottom of Image */}
                    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-white/60">
                      <span>OFFICIAL // FESPATI GARUT</span>
                      <span>HORSEBOW ARCHERY</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-display uppercase text-2xl font-bold text-slate-900 dark:text-white group-hover:text-[#FF4655] transition-colors leading-tight mb-3">
                        {event.title}
                      </h3>

                      {/* Metadata Strip */}
                      <div className="space-y-1.5 text-xs text-slate-600 dark:text-white/60 font-sans border-y border-slate-200 dark:border-white/5 py-3 mb-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-[#FF4655] shrink-0" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#FF4655] shrink-0" />
                          <span className="line-clamp-1">{event.location}</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-white/60 line-clamp-2 leading-relaxed">
                        {event.description}
                      </p>
                    </div>

                    {/* Action Buttons with unbroken chamfer outlines */}
                    <div className="pt-2 space-y-2.5">
                      <Link
                        href={`/events/${event.slug}`}
                        className="group/btn w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-white text-xs font-bold uppercase tracking-wider tactical-btn-chamfer-solid shadow-md shadow-red-950/40 cursor-pointer"
                      >
                        <span>Detail & Pendaftaran</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>

                      {event.scoreUrl && (
                        <a
                          href={event.scoreUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-transparent text-slate-800 dark:text-white/80 hover:text-slate-950 dark:hover:text-white text-xs font-bold uppercase tracking-wider tactical-btn-chamfer border border-slate-300 dark:border-transparent cursor-pointer"
                        >
                          <Zap className="w-3 h-3 text-amber-500 dark:text-amber-400" />
                          <span>Portal Live Score</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= SECTION 02: COMPLETED ARCHIVES ================= */}
        {completedEvents && completedEvents.length > 0 && (
          <div ref={archiveRef}>
            {/* Header */}
            <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-slate-200 dark:border-white/10 pb-8 transition-all duration-700 ${
              archiveVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}>
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-white/40 tracking-widest uppercase mb-2">
                  <Archive className="w-3.5 h-3.5 text-slate-500 dark:text-white/40" />
                  <span>// 02_COMPLETED_ARCHIVES</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight uppercase text-slate-800 dark:text-white/80">
                  {archiveVisible ? (
                    <ScrambleText text="ARSIP KEJUARAAN SELESAI" scrambleInterval={10000} typeSpeed={35} />
                  ) : (
                    "ARSIP KEJUARAAN SELESAI"
                  )}
                </h2>
              </div>

              <p className="text-sm text-slate-600 dark:text-white/40 max-w-md font-sans leading-relaxed">
                Rekapitulasi event panahan yang telah rampung dilaksanakan beserta portal arsip hasil skor dan perolehan medali.
              </p>
            </div>

            {/* Completed Event Cards Grid */}
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-700 delay-200 ${
              archiveVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}>
              {completedEvents.map((event, idx) => {
                const indexStr = String(idx + 1).padStart(2, "0");

                return (
                  <div
                    key={event.slug}
                    className="group relative bg-white dark:bg-[#0e131b] border border-slate-200/80 dark:border-transparent clip-chamfer-card flex flex-col justify-between overflow-hidden opacity-95 hover:opacity-100 transition-all duration-300 shadow-md hover:shadow-xl dark:shadow-xl"
                  >
                    {/* Continuous Tactical Outline IN FRONT OF IMAGE (z-index 30) */}
                    <div className="absolute inset-0 pointer-events-none z-30">
                      <div className="absolute top-0 left-0 right-6 h-[1.5px] bg-slate-300 dark:bg-white/15 group-hover:bg-slate-400 dark:group-hover:bg-white/40 transition-colors duration-200" />
                      <svg viewBox="0 0 24 24" className="w-6 h-6 absolute top-0 right-0 overflow-visible">
                        <line
                          x1="0"
                          y1="0"
                          x2="24"
                          y2="24"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className="text-slate-300 dark:text-white/15 group-hover:text-slate-400 dark:group-hover:text-white/40 transition-colors duration-200"
                        />
                      </svg>
                      <div className="absolute top-6 right-0 bottom-0 w-[1.5px] bg-slate-300 dark:bg-white/15 group-hover:bg-slate-400 dark:group-hover:bg-white/40 transition-colors duration-200" />
                      <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-slate-300 dark:bg-white/15 group-hover:bg-slate-400 dark:group-hover:bg-white/40 transition-colors duration-200" />
                      <div className="absolute top-0 left-0 bottom-0 w-[1.5px] bg-slate-300 dark:bg-white/15 group-hover:bg-slate-400 dark:group-hover:bg-white/40 transition-colors duration-200" />
                    </div>

                    {/* Image Container with Muted Grayscale Tone */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-black/60 clip-chamfer-card">
                      <img
                        src={event.imageUrl}
                        alt={event.title}
                        className="w-full h-full object-cover filter grayscale-[40%] contrast-105 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0e131b] via-transparent to-black/40" />

                      {/* Status Badge */}
                      <div className="absolute top-3 left-3">
                        <span className="relative inline-flex items-center gap-1.5 px-3 py-1 bg-black/85 backdrop-blur-md text-[10px] font-mono tracking-widest uppercase font-bold text-white/70 clip-chamfer-btn">
                          <TacticalOutline variant="btn" className="text-white/15" />
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>EVENT COMPLETED</span>
                        </span>
                      </div>

                      {/* Index Indicator positioned neatly */}
                      <div className="absolute top-3 right-8 font-mono text-[10px] text-white/50 bg-black/70 backdrop-blur-md px-2 py-0.5 clip-chamfer-btn">
                        <TacticalOutline variant="btn" className="text-white/15" />
                        ARC_{indexStr}
                      </div>

                      {/* Discipline / Category Tag */}
                      <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-white/40">
                        <span>FESPATI RECORD</span>
                        <span>OFFICIAL RESULT</span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h3 className="font-display uppercase text-2xl font-bold text-slate-900 dark:text-white/90 group-hover:text-[#FF4655] dark:group-hover:text-white transition-colors leading-tight mb-3">
                          {event.title}
                        </h3>

                        {/* Metadata Strip */}
                        <div className="space-y-1.5 text-xs text-slate-600 dark:text-white/50 font-sans border-y border-slate-200 dark:border-white/5 py-3 mb-4">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-white/40 shrink-0" />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-white/40 shrink-0" />
                            <span className="line-clamp-1">{event.location}</span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-600 dark:text-white/50 line-clamp-2 leading-relaxed">
                          {event.description}
                        </p>
                      </div>

                      {/* Action Buttons with unbroken chamfer outlines */}
                      <div className="pt-2 space-y-2.5">
                        <Link
                          href={`/events/${event.slug}`}
                          className="group/btn w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-white text-xs font-bold uppercase tracking-wider tactical-btn-chamfer-solid shadow-md shadow-red-950/40 cursor-pointer"
                        >
                          <span>Detail Kejuaraan</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>

                        {event.scoreUrl ? (
                          <a
                            href={event.scoreUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-transparent text-slate-800 dark:text-white/80 hover:text-slate-950 dark:hover:text-white text-xs font-bold uppercase tracking-wider tactical-btn-chamfer border border-slate-300 dark:border-transparent cursor-pointer"
                          >
                            <Trophy className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                            <span>Portal Hasil Skor</span>
                          </a>
                        ) : (
                          <div className="relative py-2.5 px-4 bg-slate-100 dark:bg-white/5 text-center text-xs font-mono text-slate-500 dark:text-white/40 border border-slate-200 dark:border-transparent clip-chamfer-btn">
                            <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/10" />
                            HASIL SKOR BELUM TERSEDIA
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
