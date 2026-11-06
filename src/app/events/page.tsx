import { getEventPhase } from "@/lib/data";
import { getPublicEvents } from "@/lib/apiEvents";
import Link from "next/link";
import { Metadata } from "next";
import { Calendar, MapPin, ArrowRight, Zap, Trophy, ShieldCheck, Archive } from "lucide-react";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";

export const revalidate = 3600; // ISR 1 Jam

export const metadata: Metadata = {
  title: "Agenda Kejuaraan Panahan & Turnamen Horsebow",
  description:
    "Jadwal lengkap kejuaraan panahan tradisional horsebow di Indonesia, pendaftaran kontingen resmi FESPATI, dan leaderboard klasemen live.",
  openGraph: {
    title: "Agenda Kejuaraan Panahan & Turnamen Horsebow",
    description:
      "Jadwal lengkap kejuaraan panahan tradisional horsebow di Indonesia, pendaftaran kontingen resmi FESPATI, dan leaderboard klasemen live.",
    url: "https://sangsakala.com/events",
  },
};

export default async function EventsPage() {
  const events = await getPublicEvents();

  // Sort descending by event date so the newest event appears on the left
  const activeEvents = events
    .filter((e) => getEventPhase(e).phase !== "completed")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const completedEvents = events
    .filter((e) => getEventPhase(e).phase === "completed" || e.status === "completed")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: "https://sangsakala.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Agenda Kejuaraan",
        item: "https://sangsakala.com/events",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B10] text-[#0F172A] dark:text-[#ECE8E1] relative overflow-hidden select-none pb-24 transition-colors duration-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Background Grid & Watermark */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute right-8 top-16 hidden lg:block text-right pointer-events-none">
        <span className="text-9xl font-display font-bold text-slate-900/[0.03] dark:text-white/[0.03] tracking-widest uppercase block">
          SCHEDULE
        </span>
      </div>

      {/* Hero Header */}
      <div className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0E14] relative z-10 pt-16 pb-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-3">
            <span className="w-2 h-2 bg-[#FF4655]" />
            <span>// SANGSAKALA_TOURNAMENT_SCHEDULE // 2026_SEASON</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase text-slate-900 dark:text-white">
                AGENDA KEJUARAAN
              </h1>
              <p className="mt-2 text-sm text-slate-600 dark:text-white/60 max-w-2xl font-sans leading-relaxed">
                Jadwal resmi kejuaraan panahan tradisional horsebow di bawah naungan FESPATI. Temukan kompetisi terdekat, daftarkan diri atau kontingen klub, dan pantau klasemen langsung.
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="px-4 py-2.5 tactical-chip-chamfer">
                <span className="text-slate-500 dark:text-white/40 block text-[10px]">TOTAL EVENT</span>
                <span className="text-slate-900 dark:text-white font-bold text-base">{events.length}</span>
              </div>
              <div className="px-4 py-2.5 tactical-chip-chamfer">
                <span className="text-[#FF4655] block text-[10px]">AKTIF / BUKA</span>
                <span className="text-slate-900 dark:text-white font-bold text-base">{activeEvents.length}</span>
              </div>
              <div className="px-4 py-2.5 tactical-chip-chamfer">
                <span className="text-slate-500 dark:text-white/40 block text-[10px]">ARSIP SKOR</span>
                <span className="text-slate-900 dark:text-white font-bold text-base">{completedEvents.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 relative z-10 space-y-20">
        {/* ================= SECTION 01: ACTIVE EVENTS (NEWEST FIRST ON LEFT) ================= */}
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-6 bg-[#FF4655]" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wide uppercase text-slate-900 dark:text-white">
                KEJUARAAN AKTIF // REGISTRASI TERBUKA
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-white/40 hidden sm:inline-block">
              DIURUTKAN BERDASARKAN TANGGAL TERBARU
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activeEvents.map((event, idx) => {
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

                  {/* Image Container with matching chamfer */}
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

                    {/* Category Count */}
                    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-white/60">
                      <span>OFFICIAL // FESPATI GARUT</span>
                      <span>{(event.categories || []).length} KATEGORI</span>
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

                      <p className="text-xs text-slate-600 dark:text-white/60 line-clamp-3 leading-relaxed">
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
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-slate-700 hover:text-slate-950 dark:text-white/80 dark:hover:text-white text-xs font-bold uppercase tracking-wider tactical-btn-chamfer cursor-pointer"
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
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 mb-8">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-6 bg-slate-300 dark:bg-white/30" />
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wide uppercase text-slate-800 dark:text-white/80">
                  ARSIP KEJUARAAN SELESAI
                </h2>
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-white/40 hidden sm:inline-block">
                HISTORI SKOR & PEROLEHAN MEDALI
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {completedEvents.map((event, idx) => {
                const indexStr = String(idx + 1).padStart(2, "0");

                return (
                  <div
                    key={event.slug}
                    className="group relative bg-white dark:bg-[#0e131b] border border-slate-200/80 dark:border-transparent clip-chamfer-card flex flex-col justify-between overflow-hidden opacity-90 hover:opacity-100 transition-all duration-300 shadow-md hover:shadow-xl dark:shadow-xl"
                  >
                    {/* Continuous Tactical Outline IN FRONT OF IMAGE (z-index 30) */}
                    <div className="absolute inset-0 pointer-events-none z-30">
                      <div className="absolute top-0 left-0 right-6 h-[1.5px] bg-slate-300 dark:bg-white/15 group-hover:bg-[#FF4655] dark:group-hover:bg-white/40 transition-colors duration-200" />
                      <svg viewBox="0 0 24 24" className="w-6 h-6 absolute top-0 right-0 overflow-visible">
                        <line
                          x1="0"
                          y1="0"
                          x2="24"
                          y2="24"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className="text-slate-300 dark:text-white/15 group-hover:text-[#FF4655] dark:group-hover:text-white/40 transition-colors duration-200"
                        />
                      </svg>
                      <div className="absolute top-6 right-0 bottom-0 w-[1.5px] bg-slate-300 dark:bg-white/15 group-hover:bg-[#FF4655] dark:group-hover:bg-white/40 transition-colors duration-200" />
                      <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-slate-300 dark:bg-white/15 group-hover:bg-[#FF4655] dark:group-hover:bg-white/40 transition-colors duration-200" />
                      <div className="absolute top-0 left-0 bottom-0 w-[1.5px] bg-slate-300 dark:bg-white/15 group-hover:bg-[#FF4655] dark:group-hover:bg-white/40 transition-colors duration-200" />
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
                            <Calendar className="w-3.5 h-3.5 text-[#FF4655] dark:text-white/40 shrink-0" />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-[#FF4655] dark:text-white/40 shrink-0" />
                            <span className="line-clamp-1">{event.location}</span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-600 dark:text-white/50 line-clamp-3 leading-relaxed">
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
                            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-slate-800 hover:text-slate-950 dark:text-white/80 dark:hover:text-white text-xs font-bold uppercase tracking-wider tactical-btn-chamfer cursor-pointer"
                          >
                            <Trophy className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                            <span>Portal Hasil Skor</span>
                          </a>
                        ) : (
                          <div className="relative py-2.5 px-4 bg-slate-100 dark:bg-white/5 text-center text-xs font-mono text-slate-500 dark:text-white/40 clip-chamfer-btn">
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
    </div>
  );
}
