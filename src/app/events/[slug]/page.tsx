import {events} from "@/lib/data";
import {notFound} from "next/navigation";
import Link from "next/link";
import {Metadata} from "next";
import EventTimeline from "@/components/EventTimeline";
import SponsorMarquee from "@/components/SponsorMarquee";
import EventCountdown from "@/components/EventCountdown";

export async function generateMetadata({
 params,
}: {
 params: Promise<{slug: string}>;
}): Promise<Metadata> {
 const resolvedParams = await params;
 const event = events.find((e) => e.slug === resolvedParams.slug);

 if (!event) return {};

 const ogImage =
  event.slug === "indonesia-horsebow-competition-2026"
   ? "/images/opengraph-ihc.jpg"
   : event.imageUrl;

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
  <div className="container mx-auto px-4 py-12 max-w-5xl">
   {/* countdown hari:jam:menit:detik ke batas pendaftaran dan hari pelaksanaan event */}
   <EventCountdown
    targetDate={event.date}
    registrationEndDate={event.registrationEndDate}
    registrationEndTime={event.registrationEndTime}
    status={event.status}
   />
   {event.spreadsheetId && (
    <div className="mb-12">
     {event.slug === "indonesia-horsebow-competition-2026" && (
      <SponsorMarquee />
     )}
    </div>
   )}

   <div className="grid md:grid-cols-2 gap-12">
    {/* Left Col: Image & Details */}
    <div>
     <div className="rounded-xl overflow-hidden shadow-md bg-muted mb-8 aspect-video">
      <img
       src={event.imageUrl}
       alt={event.title}
       className="w-full h-full object-cover"
      />
     </div>
     <h1 className="text-3xl font-bold mb-4">{event.title}</h1>
     <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
      <span className="flex items-center gap-1">📅 {event.date}</span>
      <span className="flex items-center gap-1">📍 {event.location}</span>
     </div>

     <div className="flex gap-4 mb-8">
      {event.thbUrl && (
       <a
        href={event.thbUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-medium text-primary hover:underline bg-primary/10 px-3 py-1.5 rounded-md">
        📄 Download THB
       </a>
      )}
      {event.wagUrl && (
       <a
        href={event.wagUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-medium text-primary hover:underline bg-primary/10 px-3 py-1.5 rounded-md">
        💬 Gabung Grup WhatsApp
       </a>
      )}
      {event.scoreUrl && (
       <a
        href={event.scoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-medium text-primary hover:underline bg-primary/10 px-3 py-1.5 rounded-md">
        📊 List Peserta / Live Score
       </a>
      )}
     </div>

     <p className="text-foreground leading-relaxed mb-8 text-justify ">
      {event.description}
     </p>

     {event.apresiasiJuara && (
      <div className="mb-8 p-4 bg-muted/50 rounded-lg border border-border">
       <h3 className="font-bold text-lg mb-2">Apresiasi Juara 🏆</h3>
       <p className="text-sm text-muted-foreground">{event.apresiasiJuara}</p>
      </div>
     )}
    </div>

    {/* Right Col: Categories & Registration */}
    <div>
     <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 sticky top-24">
      {event.status === "upcoming" ? (
       <>
        <h3 className="font-bold text-xl mb-4 border-b pb-2">
         Kategori & Biaya
        </h3>
         <ul className="space-y-3 mb-8">
          {event.categories
           .filter((cat) => !cat.isDemo || process.env.NEXT_PUBLIC_SHOW_DEMO === "true")
           .map((cat) => (
           <li
            key={cat.id}
            className="flex justify-between items-center text-sm">
            <span className="font-medium">{cat.name}</span>
            <span className="font-bold">
             Rp {cat.price.toLocaleString("id-ID")}
            </span>
           </li>
          ))}
        </ul>
        <div className="bg-muted p-4 rounded-lg mb-6 text-sm">
         <p>
          <strong>Siap untuk mendaftar?</strong>
          <br />
          Anda bisa mendaftarkan satu peserta secara individu, atau mendaftarkan
          banyak peserta sekaligus sebagai kolektif/klub.
         </p>
        </div>
        <Link
         href={`/checkout/registration?event=${event.slug}`}
         className="inline-flex w-full items-center justify-center rounded-md bg-primary h-12 px-8 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
         Lanjut ke Pendaftaran
        </Link>
       </>
      ) : (
       <div className="text-center py-8">
        <h3 className="font-bold text-xl mb-2 text-muted-foreground">
         Pendaftaran Ditutup
        </h3>
        <p className="text-sm text-muted-foreground mb-6">
         Event ini telah selesai diselenggarakan.
        </p>
        {event.scoreUrl && (
         <a
          href={event.scoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-md bg-primary h-10 px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
          Lihat Hasil Skor
         </a>
        )}
       </div>
      )}
     </div>
    </div>
   </div>

   {event.spreadsheetId && (
    <div className="mb-12 mt-6">
     <EventTimeline
      spreadsheetId={event.spreadsheetId}
      title={event.title}
     />
    </div>
   )}
  </div>
 );
}
