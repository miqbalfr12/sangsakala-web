import {events} from "@/lib/data";
import {notFound} from "next/navigation";
import Link from "next/link";
import {Metadata} from "next";
import EventTimeline from "@/components/EventTimeline";
import SponsorMarquee from "@/components/SponsorMarquee";
import EventCountdown from "@/components/EventCountdown";
import EventRegistrationCard from "@/components/EventRegistrationCard";
import { Calendar, MapPin, ChevronRight } from "lucide-react";

export async function generateMetadata({
 params,
}: {
 params: Promise<{slug: string}>;
}): Promise<Metadata> {
 const resolvedParams = await params;
 const event = events.find((e) => e.slug === resolvedParams.slug);

 if (!event) return {};

 let ogImage = event.imageUrl;
 if (event.slug === "indonesia-horsebow-competition-2026") {
  ogImage = "/images/opengraph-ihc.jpg";
 } else if (event.slug === "scoring-day-selekcab-garut-2026") {
  ogImage = "/images/opengraph-selekcab-garut-2026.jpeg";
 }

 return {
  title: `${event.title} | Sangsakala`,
  description: event.description.substring(0, 150) + "...",
  openGraph: {
   title: `${event.title} | Sangsakala`,
   description: event.description.substring(0, 150) + "...",
   images: [ogImage],
  },
 };
}

export default async function EventDetailPage({
 params,
}: {
 params: Promise<{slug: string}>;
}) {
 const resolvedParams = await params;
 const event = events.find((e) => e.slug === resolvedParams.slug);

 if (!event) {
  notFound();
 }

 return (
  <div className="container mx-auto px-4 py-8 md:py-12 max-w-5xl">
   {/* Breadcrumbs */}
   <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6 overflow-x-auto whitespace-nowrap">
    <Link href="/" className="hover:text-primary transition-colors">
     Beranda
    </Link>
    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/60" />
    <Link href="/events" className="hover:text-primary transition-colors">
     Events
    </Link>
    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/60" />
    <span className="text-foreground font-semibold truncate max-w-[200px] sm:max-w-none">
     {event.title}
    </span>
   </div>

   {/* Countdown hari:jam:menit:detik ke batas pendaftaran dan hari pelaksanaan event */}
   <EventCountdown
    targetDate={event.date}
    registrationEndDate={event.registrationEndDate}
    registrationEndTime={event.registrationEndTime}
    status={event.status}
   />

   {event.spreadsheetId && (
    <div className="mb-10">
     {event.slug === "indonesia-horsebow-competition-2026" && (
      <SponsorMarquee />
     )}
    </div>
   )}

   <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
    {/* Left Col: Image & Details */}
    <div>
     <div className="rounded-2xl overflow-hidden shadow-md bg-muted mb-6 aspect-video border border-border/70 relative">
      <img
       src={event.imageUrl}
       alt={event.title}
       className="w-full h-full object-cover"
      />
     </div>

     <h1 className="text-2xl sm:text-3xl font-black text-foreground mb-4 leading-tight tracking-tight">
      {event.title}
     </h1>

     <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-muted-foreground mb-6">
      <span className="flex items-center gap-1.5 bg-muted/60 border border-border/70 px-3 py-1.5 rounded-lg">
       <Calendar className="w-4 h-4 text-primary" />
       {event.date}
      </span>
      <span className="flex items-center gap-1.5 bg-muted/60 border border-border/70 px-3 py-1.5 rounded-lg">
       <MapPin className="w-4 h-4 text-primary" />
       {event.location}
      </span>
     </div>

     {/* Quick Actions / Link Badges */}
     <div className="flex flex-wrap gap-2.5 mb-8">
      {event.thbUrl && (
       <a
        href={event.thbUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs sm:text-sm font-semibold text-primary hover:bg-primary/20 bg-primary/10 border border-primary/20 px-3.5 py-2 rounded-xl transition-all shadow-xs flex items-center gap-1.5">
        📄 Download THB
       </a>
      )}
      {event.wagUrl && (
       <a
        href={event.wagUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-2 rounded-xl transition-all shadow-xs flex items-center gap-1.5">
        💬 Grup WhatsApp
       </a>
      )}
      {event.scoreUrl && (
       <a
        href={event.scoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs sm:text-sm font-bold text-white hover:bg-red-700 bg-red-600 px-3.5 py-2 rounded-xl shadow-md shadow-red-600/25 transition-all flex items-center gap-2">
        <span className="relative flex h-2 w-2">
         <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80" />
         <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
        </span>
        <span>List Peserta / Live Score</span>
       </a>
      )}
     </div>

     <div className="prose dark:prose-invert max-w-none text-foreground/90 text-sm leading-relaxed mb-8 text-justify">
      <p>{event.description}</p>
     </div>

     {event.apresiasiJuara && (
      <div className="mb-8 p-5 bg-card/60 backdrop-blur-xs rounded-2xl border border-border/80 shadow-xs">
       <h3 className="font-extrabold text-base sm:text-lg mb-2 text-foreground flex items-center gap-2">
        <span>🏆</span> Apresiasi Juara
       </h3>
       <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
        {event.apresiasiJuara}
       </p>
      </div>
     )}
    </div>

    {/* Right Col: Categories & Registration (Dynamic Client Component) */}
    <div>
     <EventRegistrationCard event={event} />
    </div>
   </div>

   {/* Rangkaian Acara Timeline */}
   {event.spreadsheetId && (
    <div className="mb-12 mt-12">
     <EventTimeline
      spreadsheetId={event.spreadsheetId}
      title={event.title}
     />
    </div>
   )}
  </div>
 );
}
