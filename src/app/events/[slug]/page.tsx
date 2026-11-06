import { getPublicEvents, getPublicEventBySlug } from "@/lib/apiEvents";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import EventTimeline from "@/components/EventTimeline";
import SponsorMarquee from "@/components/SponsorMarquee";
import EventCountdown from "@/components/EventCountdown";
import EventRegistrationCard from "@/components/EventRegistrationCard";
import { Calendar, MapPin, ChevronRight, FileText, MessageCircle, Trophy, Zap, ShieldCheck, Award, FolderArchive } from "lucide-react";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";
import { TacticalEventGallery } from "@/components/tactical/TacticalEventGallery";
import { EventLockOverlay } from "@/components/EventLockOverlay";

export const revalidate = 3600; // ISR 1 Jam

export async function generateStaticParams() {
  const events = await getPublicEvents();
  return events.map((event) => ({
    slug: event.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const event = await getPublicEventBySlug(resolvedParams.slug);

  if (!event) return {};

  let ogImage = event.imageUrl;
  if (event.slug === "indonesia-horsebow-competition-2026") {
    ogImage = "/images/opengraph-ihc.jpg";
  } else if (event.slug === "scoring-day-selekcab-garut-2026") {
    ogImage = "/images/opengraph-selekcab-garut-2026.jpeg";
  }

  return {
    title: event.title,
    description: (event.description || "").substring(0, 150) + "...",
    keywords: [
      event.title,
      `lomba panahan ${event.title}`,
      `jadwal ${event.title}`,
      `pendaftaran ${event.title}`,
      `panahan ${event.location || "indonesia"}`,
      "horsebow",
      "panahan tradisional",
      "fespati",
      "live scoring fespati",
      "sangsakala archery",
    ],
    alternates: {
      canonical: `https://sangsakala.com/events/${event.slug}`,
    },
    openGraph: {
      title: event.title,
      description: (event.description || "").substring(0, 150) + "...",
      url: `https://sangsakala.com/events/${event.slug}`,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: event.title,
      description: (event.description || "").substring(0, 150) + "...",
      images: [ogImage],
    },
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const event = await getPublicEventBySlug(resolvedParams.slug);

  if (!event) {
    notFound();
  }

  const jsonLdEvent = {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: event.title,
    description: event.description || `${event.title} - Kejuaraan Panahan Tradisional Horsebow`,
    startDate: event.date || new Date().toISOString(),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: event.location || "Venue Kejuaraan Panahan",
      address: {
        "@type": "PostalAddress",
        addressLocality: event.location || "Indonesia",
        addressCountry: "ID",
      },
    },
    image: [
      event.imageUrl || "https://sangsakala.com/images/og-default.jpg",
    ],
    organizer: {
      "@type": "Organization",
      name: "Sangsakala / Panitia Pelaksana Kejuaraan",
      url: "https://sangsakala.com",
    },
    offers: {
      "@type": "Offer",
      url: `https://sangsakala.com/events/${event.slug}`,
      price: event.categories?.[0]?.price ? String(event.categories[0].price) : "0",
      priceCurrency: "IDR",
      availability: "https://schema.org/InStock",
      validFrom: new Date().toISOString(),
    },
  };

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
      {
        "@type": "ListItem",
        position: 3,
        name: event.title,
        item: `https://sangsakala.com/events/${event.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B10] text-[#0F172A] dark:text-[#ECE8E1] relative overflow-hidden select-none pb-24 transition-colors duration-200">
      {event.lock?.isLocked && (
        <EventLockOverlay
          slug={event.slug}
          eventName={event.title}
          lock={event.lock}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdEvent) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Background Grid & Watermark */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute right-6 top-20 hidden lg:block text-right pointer-events-none">
        <span className="text-9xl font-display font-bold text-slate-900/[0.03] dark:text-white/[0.03] tracking-widest uppercase block">
          DATABASE
        </span>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-6xl relative z-10">
        {/* Tactical Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-white/50 mb-8 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-[#FF4655] transition-colors">
            BERANDA
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-white/30" />
          <Link href="/events" className="hover:text-[#FF4655] transition-colors">
            AGENDA KEJUARAAN
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-white/30" />
          <span className="text-[#FF4655] font-bold uppercase truncate max-w-[240px] sm:max-w-none">
            {event.title}
          </span>
        </div>

        {/* Countdown Timer HUD */}
        <EventCountdown
          targetDate={event.date}
          registrationEndDate={event.registrationEndDate}
          registrationEndTime={event.registrationEndTime}
          status={event.status}
        />

        {/* Sponsor Marquee Strip if event is IHC */}
        {event.slug === "indonesia-horsebow-competition-2026" && (
          <div className="mb-10 bg-white dark:bg-[#0B0E14] border border-slate-200 dark:border-white/10 clip-chamfer-card py-3 shadow-sm">
            <SponsorMarquee />
          </div>
        )}

        {/* Dokumentasi Resmi & Foto Galeri (Bergulir & Lightbox) - Tepat di bawah Supported By */}
        {event.documentationPhotos && event.documentationPhotos.length > 0 && (
          <div className="mb-12">
            <TacticalEventGallery
              photos={event.documentationPhotos}
              eventTitle={event.title}
              documentationDriveUrl={event.documentationDriveUrl}
            />
          </div>
        )}

        {/* Main Grid: Left (Event Details) & Right (Registration Controls) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column (Span 7) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Poster in Continuous Chamfer Frame */}
            <div className="relative bg-[#121820] clip-chamfer-card overflow-hidden shadow-2xl">
              <TacticalOutline variant="card" className="text-white/20" zIndex="z-30" />
              <div className="aspect-[16/10] bg-black/60 relative overflow-hidden clip-chamfer-card">
                <img
                  src={event.imageUrl}
                  alt={event.title}
                  className="w-full h-full object-cover filter contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121820] via-transparent to-black/30" />

                {/* HUD Overlay Markers */}
                <div className="absolute top-3 left-3 z-20">
                  <span className="relative inline-flex items-center gap-1.5 px-3 py-1 bg-black/85 backdrop-blur-md text-[10px] font-mono tracking-widest uppercase font-bold text-white clip-chamfer-btn">
                    <TacticalOutline variant="btn" className="text-white/25" />
                    <span className="w-1.5 h-1.5 bg-[#FF4655] animate-ping" />
                    <span>OFFICIAL // FESPATI GARUT</span>
                  </span>
                </div>

                <div className="absolute bottom-2 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-white/60">
                  <span>PANAHAN TRADISIONAL // HORSEBOW</span>
                  <span>STANDAR NASIONAL</span>
                </div>
              </div>
            </div>

            {/* Event Title */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
                <span className="w-2 h-2 bg-[#FF4655]" />
                <span>// OFFICIAL_TOURNAMENT_INTEL</span>
              </div>
              <h1 className="font-display uppercase text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                {event.title}
              </h1>
            </div>

            {/* Metadata Chips Strip with continuous chamfer outlines */}
            <div className="flex flex-wrap gap-3 text-xs font-mono">
              <div className="flex items-center gap-2 px-3.5 py-2 tactical-chip-chamfer text-slate-700 dark:text-white/80">
                <Calendar className="w-3.5 h-3.5 text-[#FF4655]" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 tactical-chip-chamfer text-slate-700 dark:text-white/80">
                <MapPin className="w-3.5 h-3.5 text-[#FF4655]" />
                <span>{event.location}</span>
              </div>
            </div>

            {/* Quick Action Buttons with continuous chamfer outlines */}
            <div className="flex flex-wrap gap-3 pt-2">
              {event.thbUrl && (
                <a
                  href={event.thbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold font-mono uppercase tracking-wider text-slate-800 dark:text-white tactical-btn-chamfer transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-slate-600 dark:text-white/70" />
                  <span>Download THB (Juknis)</span>
                </a>
              )}

              {event.wagUrl && (
                <a
                  href={event.wagUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-300 tactical-btn-chamfer-green transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Grup WhatsApp Peserta</span>
                </a>
              )}

              {event.scoreUrl && (
                <a
                  href={event.scoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 text-white text-xs font-bold font-mono uppercase tracking-wider tactical-btn-chamfer-solid shadow-md shadow-red-950/40 transition-all cursor-pointer"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-90" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                  </span>
                  <span>Portal Live Score</span>
                </a>
              )}

              {event.skPemenangUrl && (
                <a
                  href={event.skPemenangUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold font-mono uppercase tracking-wider text-amber-800 dark:text-amber-300 tactical-btn-chamfer-amber shadow-md shadow-amber-950/30 transition-colors cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>SK Pemenang Resmi (PDF)</span>
                </a>
              )}

              {event.documentationDriveUrl && (
                <a
                  href={event.documentationDriveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold font-mono uppercase tracking-wider text-cyan-800 dark:text-cyan-300 tactical-btn-chamfer-cyan shadow-md shadow-cyan-950/30 transition-colors cursor-pointer"
                >
                  <FolderArchive className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Dokumentasi Lengkap (Google Drive)</span>
                </a>
              )}
            </div>

            {/* Event Description in Continuous Chamfer Box */}
            <div className="p-6 tactical-box-chamfer-tr">
              <span className="text-[10px] font-mono text-[#FF4655] uppercase tracking-widest block mb-3 font-bold">
                // DESKRIPSI & REGULASI TURNAMEN
              </span>
              <p className="text-sm sm:text-base text-slate-700 dark:text-white/80 font-sans leading-relaxed text-justify">
                {event.description}
              </p>
            </div>

            {/* Apresiasi Juara Card in Continuous Chamfer Box */}
            {event.apresiasiJuara && (
              <div className="relative p-6 tactical-card-chamfer-tr shadow-[0_0_30px_rgba(245,158,11,0.08)]">
                <div className="flex items-center gap-2.5 text-amber-400 font-mono text-xs uppercase tracking-wider mb-2">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  <span className="font-bold">APRESIASI JUARA // MEDALI & PENGHARGAAN</span>
                </div>
                <p className="text-sm font-sans text-slate-800 dark:text-white/90 leading-relaxed">
                  {event.apresiasiJuara}
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Registration Card (Span 5) */}
          <div className="lg:col-span-5">
            <EventRegistrationCard event={event} />
          </div>
        </div>

        {/* Timeline Acara */}
        {/* Timeline Acara (Disembunyikan Sementara) */}
        {/* {event.spreadsheetId && (
          <div className="mt-16 pt-12 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
              <span className="w-2 h-2 bg-[#FF4655]" />
              <span>// EVENT_RUNDOWN // TIMELINE_ACARA</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white tracking-wide mb-8">
              RANGKAIAN JADWAL KEGIATAN
            </h2>
            <EventTimeline
              spreadsheetId={event.spreadsheetId}
              title={event.title}
            />
          </div>
        )} */}
      </div>
    </div>
  );
}
