import { generateWebOg } from '@/lib/og-generator';

export const runtime = 'nodejs';
export const alt = 'Agenda & Kalender Kejuaraan Panahan Horsebow Sangsakala';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return generateWebOg({
    kicker: 'SANGSAKALA.COM // TOURNAMENT CALENDAR',
    titleLine1: 'AGENDA & KALENDER',
    titleLine2: 'KEJUARAAN HORSEBOW.',
    description:
      'Pusat informasi kejuaraan panahan tradisional terlengkap di Indonesia, Technical Handbook (THB), pendaftaran online, dan arsip skor.',
    chips: [
      { icon: '📅', label: 'JADWAL KOMPETISI' },
      { icon: '📑', label: 'DOWNLOAD THB' },
      { icon: '🏆', label: 'ARSIP & LIVE SCORE' },
    ],
  });
}
