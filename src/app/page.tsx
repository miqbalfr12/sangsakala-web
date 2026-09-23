import Link from "next/link";
import {events, getEventPhase} from "@/lib/data";
import {HeroCarousel} from "@/components/home/HeroCarousel";
import SponsorMarquee from "@/components/SponsorMarquee";
import {Calendar, MapPin, ArrowRight} from "lucide-react";
import {TypewriterText} from "@/components/ui/TypewriterText";
import {EventPhaseBadge} from "@/components/EventPhaseBadge";

export const dynamic = "force-dynamic";

export default function Home() {
 const upcomingEvents = events.filter(
  (e) => getEventPhase(e).phase !== "completed",
 );
 const completedEvents = events.filter(
  (e) => getEventPhase(e).phase === "completed",
 );
 const hasLiveEvent = upcomingEvents.some(
  (e) => getEventPhase(e).phase === "bertanding",
 );

 return (
  <div className="flex flex-col min-h-screen">
   <HeroCarousel />

   {/* Sponsor Section */}
   <section className="bg-muted/30 border-b border-border py-2">
    <div className="container mx-auto">
     <SponsorMarquee />
    </div>
   </section>

   {/* Events Section */}
   <section className="py-16 md:py-20 container mx-auto px-4">
    <div className="text-center max-w-2xl mx-auto mb-12">
     <span
      className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-3 ${
       hasLiveEvent
        ? "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/30 animate-pulse"
        : "bg-primary/10 text-primary"
      }`}>
      {hasLiveEvent ? "Sedang Berlangsung Hari Ini" : "Agenda Kompetisi"}
     </span>
     <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground min-h-[44px]">
      <TypewriterText
       text={hasLiveEvent ? "Event Sedang Berlangsung" : "Event Mendatang"}
       delay={60}
      />
     </h2>
     <p className="text-sm md:text-base text-muted-foreground mt-2">
      Ikuti kejuaraan panahan tradisional bergengsi dan ukur kemampuanmu di
      tingkat regional maupun nasional.
     </p>
    </div>

    {upcomingEvents.length > 0 ? (
     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {upcomingEvents.map((event) => {
       return (
        <div
         key={event.slug}
         className="group rounded-2xl border border-border/80 bg-card text-card-foreground shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 overflow-hidden flex flex-col">
         <div className="aspect-[4/3] bg-muted relative overflow-hidden">
          <img
           src={event.imageUrl}
           alt={event.title}
           className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
          <EventPhaseBadge event={event} />
         </div>

         <div className="p-6 flex flex-col flex-1">
          <h3 className="font-bold text-xl mb-2 text-foreground group-hover:text-primary transition-colors leading-snug">
           {event.title}
          </h3>
          <div className="flex flex-col gap-1.5 text-xs text-muted-foreground mb-4">
           <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
            {event.date}
           </span>
           <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
            {event.location}
           </span>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-3 mb-6 flex-1 leading-relaxed">
           {event.description}
          </p>

          <div className="space-y-2.5 pt-2 border-t border-border/60">
           <Link
            href={`/events/${event.slug}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary h-11 px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-all shadow-md shadow-primary/20">
            <span>Detail Event</span>
            <ArrowRight className="w-4 h-4" />
           </Link>
           {event.scoreUrl && (
            <Link
             href={event.scoreUrl}
             target="_blank"
             rel="noopener noreferrer"
             className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 h-11 px-4 py-2 text-sm font-bold text-white shadow-md shadow-red-600/25 hover:shadow-red-600/40 transition-all">
             <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
             </span>
             <span>List Peserta / Live Score</span>
            </Link>
           )}
          </div>
         </div>
        </div>
       );
      })}
     </div>
    ) : (
     <p className="text-center text-muted-foreground py-12">
      Belum ada event mendatang saat ini.
     </p>
    )}
   </section>

   {/* Completed Events */}
   {completedEvents.length > 0 && (
    <section className="py-16 md:py-20 bg-muted/20 border-t border-border/60">
     <div className="container mx-auto px-4 max-w-6xl">
      <div className="text-center max-w-2xl mx-auto mb-12">
       <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-3 py-1 rounded-full bg-muted inline-block mb-3">
        Arsip Kegiatan
       </span>
       <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
        Event Selesai
       </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
       {completedEvents.map((event) => (
        <div
         key={event.slug}
         className="group rounded-2xl border border-border/80 bg-card text-card-foreground shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
         <div className="aspect-[4/3] bg-muted relative overflow-hidden">
          <img
           src={event.imageUrl}
           alt={event.title}
           className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
          />
          <div className="absolute top-3 left-3 bg-muted/90 backdrop-blur-xs text-foreground text-xs font-bold px-3 py-1 rounded-full shadow-xs">
           Completed
          </div>
         </div>
         <div className="p-6 flex flex-col flex-1">
          <h3 className="font-semibold text-xl mb-2 text-foreground">
           {event.title}
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
           {event.date} • {event.location}
          </p>
          <p className="text-sm text-muted-foreground line-clamp-3 mb-6 flex-1">
           {event.description}
          </p>

          <div className="space-y-2.5 pt-2 border-t border-border/60">
           {event.slug && (
            <Link
             href={`/events/${event.slug}`}
             className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary h-11 px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-all shadow-md shadow-primary/20">
             <span>Detail Event</span>
             <ArrowRight className="w-4 h-4" />
            </Link>
           )}
           {event.scoreUrl && (
            <a
             href={event.scoreUrl}
             target="_blank"
             rel="noopener noreferrer"
             className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold hover:underline">
             <span>Lihat Hasil Skor</span>
             <ArrowRight className="w-3.5 h-3.5" />
            </a>
           )}
          </div>
         </div>
        </div>
       ))}
      </div>
     </div>
    </section>
   )}
  </div>
 );
}
