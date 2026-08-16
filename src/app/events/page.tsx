import { events } from '@/lib/data';
import Link from 'next/link';

export default function EventsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Katalog Event</h1>
      <p className="text-muted-foreground mb-12">Temukan dan daftar event panahan bergengsi di seluruh wilayah.</p>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div key={event.slug} className="group rounded-xl border bg-card text-card-foreground shadow transition-all hover:shadow-lg overflow-hidden flex flex-col">
            <div className="aspect-[4/3] bg-muted relative overflow-hidden">
              <img src={event.imageUrl} alt={event.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
              {event.status === 'upcoming' && (
                <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  Upcoming
                </div>
              )}
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="font-semibold text-xl mb-2">{event.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{event.date} • {event.location}</p>
              
              {event.status === 'upcoming' ? (
                <Link href={`/events/${event.slug}`} className="mt-auto inline-flex w-full items-center justify-center rounded-md bg-primary h-10 px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                  Daftar Sekarang
                </Link>
              ) : (
                <div className="mt-auto">
                  <span className="text-sm text-muted-foreground italic mb-2 block">Event Telah Selesai</span>
                  {event.scoreUrl && (
                    <a href={event.scoreUrl} target="_blank" rel="noopener noreferrer" className="text-primary text-sm font-medium hover:underline">
                      Lihat Hasil Skor &rarr;
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

