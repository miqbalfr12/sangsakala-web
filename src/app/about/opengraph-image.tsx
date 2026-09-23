import { generateWebOg } from '@/lib/og-generator';

export const runtime = 'nodejs';
export const alt = 'Tentang Sangsakala & Yayasan Waluya Rahmat Insani Nusantara';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return generateWebOg({
    kicker: 'SANGSAKALA.COM // PROFIL & INISIATIF',
    titleLine1: 'TENTANG KAMI &',
    titleLine2: 'YAYASAN WRIN.',
    description:
      'Dedikasi digitalisasi, profesionalisme kejuaraan, dan komitmen pembinaan atlet panahan tradisional horsebow di Indonesia.',
    chips: [
      { icon: '🏛️', label: 'YAYASAN WRIN' },
      { icon: '🏹', label: 'PEMBINAAN ATLET' },
      { icon: '⚡', label: 'TRANSFORMASI DIGITAL' },
    ],
  });
}
