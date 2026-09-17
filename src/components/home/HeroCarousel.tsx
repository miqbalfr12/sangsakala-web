"use client";

import {useEffect, useRef, useState, useCallback} from "react";
import Link from "next/link";

export function HeroCarousel() {
 const scrollRef = useRef<HTMLDivElement>(null);
 const [activeSlide, setActiveSlide] = useState(0);
 const timerRef = useRef<NodeJS.Timeout | null>(null);
 const totalSlides = 2;

 // Fungsi navigasi yang sudah dioptimalkan untuk menembus CSS snap
 const navigateToSlide = useCallback((index: number) => {
  if (!scrollRef.current) return;

  const width = scrollRef.current.clientWidth;
  const targetLeft = index * width;

  // Gunakan try-catch karena beberapa versi browser lama tidak support parameter obj di scrollTo
  try {
   scrollRef.current.scrollTo({
    left: targetLeft,
    behavior: "smooth",
   });
  } catch (e) {
   scrollRef.current.scrollLeft = targetLeft; // Fallback untuk browser tua
  }
 }, []);

 // Fungsi Autoplay
 const startAutoPlay = useCallback(() => {
  if (timerRef.current) clearInterval(timerRef.current);

  timerRef.current = setInterval(() => {
   // Selalu gunakan function callback di setState agar selalu dapat nilai terbaru
   setActiveSlide((current) => {
    const next = (current + 1) % totalSlides;
    navigateToSlide(next);
    return next;
   });
  }, 3000);
 }, [navigateToSlide, totalSlides]);

 // Handle manual scroll / swipe user
 const handleScroll = () => {
  if (!scrollRef.current) return;

  // Deteksi posisi slide murni dari DOM saat user menswipe
  const slide = Math.round(
   scrollRef.current.scrollLeft / scrollRef.current.clientWidth,
  );

  if (slide !== activeSlide) {
   setActiveSlide(slide);
   // Restart timer saat user swipe manual agar tidak ganda pergerakannya
   startAutoPlay();
  }
 };

 // Mulai autoplay saat komponen dimount
 useEffect(() => {
  startAutoPlay();
  return () => {
   if (timerRef.current) clearInterval(timerRef.current);
  };
 }, [startAutoPlay]);

 return (
  <section
   className="relative bg-muted w-full h-[500px] lg:h-[600px] group"
   // Hentikan saat user interaksi
   onTouchStart={() => {
    if (timerRef.current) clearInterval(timerRef.current);
   }}
   onTouchEnd={startAutoPlay}
   onMouseEnter={() => {
    if (timerRef.current) clearInterval(timerRef.current);
   }}
   onMouseLeave={startAutoPlay}>
   <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

   {/* Container utama tanpa class scroll-smooth dari Tailwind */}
   <div
    ref={scrollRef}
    onScroll={handleScroll}
    className="flex w-full h-full overflow-x-auto snap-x snap-mandatory no-scrollbar"
    // Tambahkan style inline scrollBehavior untuk memastikan prioritasnya
    style={{scrollBehavior: "smooth"}}>
    {/* Slide 1 */}
    <div className="relative w-full h-full flex-none snap-center flex items-center justify-center bg-muted">
     <div className="absolute inset-0 bg-primary/5 z-0" />
     <div className="container mx-auto px-4 relative z-10 text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
       Lestarikan Olahraga Sunnah <br />
       <span className="text-primary">Panahan Tradisional</span>
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
       Sangsakala.com adalah platform resmi manajemen event dan kompetisi
       panahan horsebow dari Yayasan WALUYA RAHMAT INSANI NUSANTARA.
      </p>
      <div className="flex justify-center gap-4 flex-wrap">
       <Link
        href="/events"
        className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors shadow-md shadow-primary/20">
        Lihat Jadwal Event
       </Link>
       <Link
        href="/about"
        className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-background/80 backdrop-blur-xs px-8 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors shadow-xs">
        Tentang Kami
       </Link>
      </div>
     </div>
    </div>

    {/* Slide 2 */}
    <div className="relative w-full h-full flex-none snap-center bg-[#060706] flex items-center justify-center">
     <div
      className="absolute inset-0 bg-no-repeat bg-contain bg-center opacity-80 md:hidden"
      style={{backgroundImage: "url('/images/sambutan.jpeg')"}}
     />
     <div
      className="absolute inset-0 bg-no-repeat bg-contain bg-center opacity-80 hidden md:block"
      style={{backgroundImage: "url('/images/hero-section-sambutan.jpeg')"}}
     />
     <Link
      href="/sambutan"
      className="absolute inset-0 z-10">
      <span className="sr-only">Baca Sambutan</span>
     </Link>
     <div className="container mx-auto px-4 relative z-20 text-center flex flex-col justify-end items-center pb-20 md:pb-40 h-full pointer-events-none">
      <Link
       href="/sambutan"
       className="pointer-events-auto inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors shadow-lg">
       Baca Sambutan Founder
      </Link>
     </div>
    </div>
   </div>

   {/* Navigation Dots */}
   <div className="absolute bottom-6 left-0 right-0 z-30 flex justify-center gap-4">
    {Array.from({length: totalSlides}).map((_, index) => (
     <button
      key={index}
      onClick={() => {
       setActiveSlide(index);
       navigateToSlide(index);
       startAutoPlay();
      }}
      className={`w-3 h-3 rounded-full transition-colors shadow-sm cursor-pointer ${
       activeSlide === index
        ? "bg-black scale-125"
        : "bg-black/30 hover:bg-black/50"
      }`}
      aria-label={`Go to slide ${index + 1}`}
     />
    ))}
   </div>
  </section>
 );
}
