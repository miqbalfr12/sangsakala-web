import Link from "next/link";
import {events} from "@/lib/data";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import SponsorMarquee from "@/components/SponsorMarquee";

export default function Home() {
 const upcomingEvents = events.filter((e) => e.status === "upcoming");
 const completedEvents = events.filter((e) => e.status === "completed");

 return (
  <div className="flex flex-col min-h-screen">
   <HeroCarousel />

   {/* Sponsor Section */}
   <section className="bg-muted/10 border-b border-border">
    <div className="container mx-auto">
     <SponsorMarquee />
    </div>
   </section>

   {/* Events Section */}
   <section className="py-16 container mx-auto px-4">
    <h2 className="text-3xl font-bold mb-8 text-center">Event Mendatang</h2>
    {upcomingEvents.length > 0 ? (
     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {upcomingEvents.map((event) => (
       <div
        key={event.slug}
        className="group rounded-xl border bg-card text-card-foreground shadow transition-all hover:shadow-lg overflow-hidden flex flex-col">
        <div className="aspect-[4/3] bg-muted relative overflow-hidden">
         <img
          src={event.imageUrl}
          alt={event.title}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
         />
         <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
          Upcoming
         </div>
        </div>
        <div className="p-6 flex flex-col flex-1">
         <h3 className="font-semibold text-xl mb-2">{event.title}</h3>
         <p className="text-sm text-muted-foreground mb-4">
          {event.date} • {event.location}
         </p>
         <p className="text-sm line-clamp-3 mb-6 flex-1">{event.description}</p>
         <Link
          href={`/events/${event.slug}`}
          className="inline-flex w-full items-center justify-center rounded-md bg-primary h-10 px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
          Daftar Sekarang
         </Link>
         {event.scoreUrl && (
          <Link
           href={event.scoreUrl}
           target="_blank"
           rel="noopener noreferrer"
           className="inline-flex w-full items-center justify-center rounded-md border border-input bg-background h-10 px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors mt-2">
           List Peserta / Live Score
          </Link>
         )}
        </div>
       </div>
      ))}
     </div>
    ) : (
     <p className="text-center text-muted-foreground">
      Belum ada event mendatang saat ini.
     </p>
    )}
   </section>

   {/* Completed Events */}
   {completedEvents.length > 0 && (
    <section className="py-16 bg-muted/30">
     <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-8 text-center">Event Selesai</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
       {completedEvents.map((event) => (
        <div
         key={event.slug}
         className="group rounded-xl border bg-card text-card-foreground shadow transition-all hover:shadow-lg overflow-hidden flex flex-col">
         <div className="aspect-[4/3] bg-muted relative overflow-hidden">
          <img
           src={event.imageUrl}
           alt={event.title}
           className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
           Completed
          </div>
         </div>
         <div className="p-6 flex flex-col flex-1">
          <h3 className="font-semibold text-xl mb-2">{event.title}</h3>
          <p className="text-sm text-muted-foreground mb-4">
           {event.date} • {event.location}
          </p>
          <p className="text-sm line-clamp-3 mb-6 flex-1">
           {event.description}
          </p>
          {event.scoreUrl && (
           <a
            href={event.scoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary text-sm font-medium hover:underline">
            Lihat Hasil Skor &rarr;
           </a>
          )}
         </div>
        </div>
        // <div
        //  key={event.slug}
        //  className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden flex flex-col">
        //  <div className="p-6">
        //   <h3 className="font-semibold text-xl mb-2 text-muted-foreground">
        //    {event.title}
        //   </h3>
        //   <p className="text-sm text-muted-foreground mb-4">{event.date}</p>
        //   {event.scoreUrl && (
        //    <a
        //     href={event.scoreUrl}
        //     target="_blank"
        //     rel="noopener noreferrer"
        //     className="text-primary text-sm font-medium hover:underline">
        //     Lihat Hasil Skor &rarr;
        //    </a>
        //   )}
        //  </div>
        // </div>
       ))}
      </div>
     </div>
    </section>
   )}
  </div>
 );
}
