import { generateWebOg } from '@/lib/og-generator';

export const runtime = 'nodejs';
export const alt = 'Infaq & Wakaf Pembinaan Atlet Panahan Tradisional Sangsakala';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return generateWebOg({
    kicker: 'SANGSAKALA.COM // INFAQ & WAKAF DUKUNGAN',
    titleLine1: 'INFAQ PEMBINAAN &',
    titleLine2: 'SYIAR HORSEBOW.',
    description:
      'Salurkan dukungan Anda bagi kemandirian atlet muda berprestasi, fasilitas bantalan, dan ekosistem olahraga panahan sunnah nusantara.',
    chips: [
      { icon: '🤲', label: 'PAKET KEBAIKAN' },
      { icon: '🎯', label: 'WAKAF BANTALAN' },
      { icon: '🏹', label: 'PEMBINAAN ATLET' },
    ],
  });
}
