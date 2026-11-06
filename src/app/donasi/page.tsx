import { donations } from '@/lib/data';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Donasi & Dukungan Pembinaan Panahan",
  description:
    "Salurkan donasi Anda untuk mendukung program kesehatan, pembinaan atlet, dan pendidikan olahraga sunnah panahan tradisional bersama Yayasan Waluya Rahmat Insani Nusantara.",
  openGraph: {
    title: "Donasi & Dukungan Pembinaan Panahan",
    description:
      "Dukung program sosial dan pembinaan atlet panahan tradisional horsebow Yayasan Waluya Rahmat Insani Nusantara.",
    url: "https://sangsakala.com/donasi",
  },
};

export default function DonasiPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl text-center">
      <h1 className="text-4xl font-bold mb-4">Dukung Program Kami</h1>
      <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
        Donasi Anda membantu Yayasan WALUYA RAHMAT INSANI NUSANTARA dalam menyelenggarakan program kesehatan, dan pendidikan olahraga sunnah ke berbagai daerah.
      </p>

      <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
        {donations.map((donasi) => (
          <div key={donasi.id} className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 hover:border-primary transition-colors cursor-pointer group">
            <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{donasi.label}</h3>
            <Link href={`/checkout/donation?amount=${donasi.amount}`} className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-primary h-10 px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Pilih Paket Ini
            </Link>
          </div>
        ))}
        
        {/* Nominal Terbuka */}
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 hover:border-primary transition-colors cursor-pointer group sm:col-span-2">
          <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">Nominal Lainnya</h3>
          <p className="text-sm text-muted-foreground mb-4">Tentukan sendiri nominal donasi terbaik Anda.</p>
          <Link href={`/checkout/donation?amount=custom`} className="inline-flex w-full sm:w-1/2 items-center justify-center rounded-md border border-input bg-background h-10 px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
            Isi Nominal Sendiri
          </Link>
        </div>
      </div>
    </div>
  );
}

