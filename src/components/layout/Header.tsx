import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-xl text-primary">Sangsakala</span>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link href="/events" className="text-sm font-medium transition-colors hover:text-primary">Events</Link>
            <Link href="/donasi" className="text-sm font-medium transition-colors hover:text-primary">Donasi</Link>
            <Link href="/about" className="text-sm font-medium transition-colors hover:text-primary">Tentang Kami</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
