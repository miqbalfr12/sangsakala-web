import { MultiStepForm } from '@/components/registration/MultiStepForm';
import { getPublicEventBySlug } from '@/lib/apiEvents';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Calendar, MapPin, ShieldCheck, Zap, Lock } from 'lucide-react';
import { TacticalOutline } from '@/components/tactical/TacticalOutline';

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ event: string }>
}): Promise<Metadata> {
  const resolvedParams = await searchParams;
  const event = await getPublicEventBySlug(resolvedParams.event, { noStore: true });

  if (!event) return {};

  let ogImage = event.imageUrl;
  if (event.slug === 'indonesia-horsebow-competition-2026') {
    ogImage = '/images/opengraph-ihc.jpg';
  } else if (event.slug === 'scoring-day-selekcab-garut-2026') {
    ogImage = '/images/opengraph-selekcab-garut-2026.jpeg';
  }

  return {
    title: `Daftar: ${event.title} | Sangsakala`,
    description: `Formulir pendaftaran untuk event ${event.title}`,
    openGraph: {
      title: `Daftar: ${event.title} | Sangsakala`,
      description: `Formulir pendaftaran untuk event ${event.title}`,
      images: [ogImage],
    },
  };
}

export default async function RegistrationPage({
  searchParams,
}: {
  searchParams: Promise<{ event: string }>
}) {
  const resolvedParams = await searchParams;
  const event = await getPublicEventBySlug(resolvedParams.event, { noStore: true });
  
  if (!event || event.status === 'completed') {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B10] text-[#0F172A] dark:text-[#ECE8E1] relative overflow-hidden select-none pb-24 transition-colors duration-200">
      {/* Background Grid & Watermark */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute right-6 top-20 hidden lg:block text-right pointer-events-none">
        <span className="text-9xl font-display font-bold text-slate-900/[0.03] dark:text-white/[0.03] tracking-widest uppercase block">
          REGISTRATION
        </span>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-4xl relative z-10">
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
          <Link href={`/events/${event.slug}`} className="hover:text-[#FF4655] transition-colors truncate max-w-[200px] sm:max-w-none">
            {event.title.toUpperCase()}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-white/30" />
          <span className="text-[#FF4655] font-bold uppercase">
            FORM PENDAFTARAN
          </span>
        </div>

        {/* Tactical Header Card */}
        <div className="relative bg-white dark:bg-[#0F141E]/95 clip-chamfer-card p-6 sm:p-8 mb-8 shadow-xl border border-slate-200 dark:border-white/10 backdrop-blur-md">
          <TacticalOutline variant="card" className="text-white/20" zIndex="z-20" />
          
          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase">
                <span className="inline-block w-2 h-2 bg-[#FF4655] animate-ping" />
                // PROTOKOL REGISTRASI ONLINE // SYS.REG-2026
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono text-white/50 bg-white/5 px-2.5 py-1 border border-white/10">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>OFFICIAL SECURE PORTAL</span>
              </div>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold uppercase tracking-tight text-white leading-tight">
                PENDAFTARAN ATLET & KONTINGEN
              </h1>
              <p className="text-white/60 text-sm sm:text-base mt-1">
                Event: <strong className="text-white">{event.title}</strong>
              </p>
            </div>

            {/* Quick Meta Badges */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-600 dark:text-white/70 pt-2 border-t border-white/5">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#FF4655]" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FF4655]" />
                <span>{event.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#FF4655]" />
                <span>{event.categories.length} KATEGORI TERSEDIA</span>
              </div>
            </div>
          </div>
        </div>

        {/* MultiStepForm or Locked Notice */}
        {event.isRegistrationLocked ? (
          <div className="relative bg-[#0F141E]/95 clip-chamfer-card p-8 sm:p-12 shadow-2xl border border-amber-500/30 text-center space-y-6">
            <TacticalOutline variant="card" className="text-amber-500/30" zIndex="z-20" />
            <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/40 flex items-center justify-center text-amber-400 mx-auto shadow-[0_0_30px_rgba(245,158,11,0.2)]">
              <Lock className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-mono text-amber-400 uppercase tracking-widest font-bold">
                // REGISTRATION_TEMPORARILY_LOCKED
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold uppercase text-white tracking-wide">
                PENDAFTARAN DITUTUP SEMENTARA
              </h2>
              <p className="text-sm text-white/60 max-w-lg mx-auto font-sans leading-relaxed">
                {event.registrationLockMessage || "Formulir pendaftaran untuk event ini sedang ditutup sementara khusus untuk malam ini. Silakan kunjungi kembali besok pagi."}
              </p>
            </div>
            <div className="pt-2">
              <Link
                href={`/events/${event.slug}`}
                className="inline-flex items-center gap-2 py-3 px-6 bg-white/10 hover:bg-white/15 text-white text-xs font-mono font-bold uppercase tracking-wider clip-chamfer-btn border border-white/20 transition-all cursor-pointer"
              >
                <span>KEMBALI KE DETAIL EVENT</span>
              </Link>
            </div>
          </div>
        ) : (
          <MultiStepForm eventData={event} />
        )}
      </div>
    </div>
  );
}
