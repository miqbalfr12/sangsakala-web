import { MultiStepForm } from '@/components/registration/MultiStepForm';
import { events } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ event: string }>
}): Promise<Metadata> {
  const resolvedParams = await searchParams;
  const event = events.find(e => e.slug === resolvedParams.event);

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
  const event = events.find(e => e.slug === resolvedParams.event);
  
  if (!event || event.status === 'completed') {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">Pendaftaran Event</h1>
      <p className="text-muted-foreground mb-8">
        Form pendaftaran untuk <strong>{event.title}</strong>
      </p>
      <MultiStepForm eventData={event} />
    </div>
  );
}
