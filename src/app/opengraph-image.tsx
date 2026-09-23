import { generateWebOg } from '@/lib/og-generator';

export const runtime = 'nodejs';
export const alt = 'Sangsakala - Platform Kejuaraan & Live Scoring Panahan Tradisional';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return generateWebOg({
    kicker: 'SANGSAKALA.COM // HORSEBOW COMPETITION SYSTEM',
    titleLine1: 'SETIAP LESATAN,',
    titleLine2: 'SATU KEHORMATAN.',
    description:
      'Platform Digital Kejuaraan & Live Scoring Panahan Tradisional Indonesia.',
    chips: [
      { icon: '🎯', label: 'REGISTRASI KOLEKTIF' },
      { icon: '⚡', label: 'REAL-TIME LIVE SCORE' },
      { icon: '🏆', label: 'OTOMASI BRACKET' },
    ],
  });
}
