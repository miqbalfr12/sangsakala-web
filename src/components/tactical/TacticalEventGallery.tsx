"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { EventDocumentationPhoto } from "@/lib/data";
import { TacticalOutline } from "./TacticalOutline";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Play,
  Pause,
  Download,
  Camera,
  Layers,
  Sparkles,
  FolderArchive,
  ExternalLink,
} from "lucide-react";

interface TacticalEventGalleryProps {
  photos: EventDocumentationPhoto[];
  eventTitle: string;
  documentationDriveUrl?: string;
}

export function TacticalEventGallery({
  photos,
  eventTitle,
  documentationDriveUrl,
}: TacticalEventGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [mounted, setMounted] = useState(false);
  const scrollReelRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<number | null>(null);
  const touchEndRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxOpen]);

  const totalPhotos = photos.length;
  const currentPhoto = photos[activeIndex] || photos[0];

  // Auto-scroll / autoplay timer
  useEffect(() => {
    if (!isAutoPlaying || lightboxOpen || totalPhotos <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalPhotos);
    }, 4500);

    return () => clearInterval(timer);
  }, [isAutoPlaying, lightboxOpen, totalPhotos]);

  // Keep active thumbnail in view within the scrolling reel
  useEffect(() => {
    if (!scrollReelRef.current) return;
    const reel = scrollReelRef.current;
    const activeThumb = reel.children[activeIndex] as HTMLElement;
    if (activeThumb) {
      const scrollLeft =
        activeThumb.offsetLeft -
        reel.offsetWidth / 2 +
        activeThumb.offsetWidth / 2;
      reel.scrollTo({
        left: scrollLeft,
        behavior: "smooth",
      });
    }
  }, [activeIndex]);

  // Keyboard navigation for lightbox
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % totalPhotos);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + totalPhotos) % totalPhotos);
      }
    },
    [lightboxOpen, totalPhotos]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalPhotos);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchEndRef.current = null;
    touchStartRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartRef.current === null || touchEndRef.current === null) return;
    const distance = touchStartRef.current - touchEndRef.current;
    const minSwipeDistance = 45;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
  };

  const scrollReel = (direction: "left" | "right") => {
    if (!scrollReelRef.current) return;
    const offset = direction === "left" ? -300 : 300;
    scrollReelRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  if (!photos || photos.length === 0) return null;

  return (
    <>
      <section className="relative w-full bg-white dark:bg-[#0B0E14] border border-slate-200 dark:border-transparent p-4 sm:p-6 lg:p-8 clip-chamfer-card select-none overflow-hidden shadow-md dark:shadow-2xl transition-colors">
        <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />

        {/* Background Ambience */}
        <div className="absolute inset-0 tactical-grid opacity-25 pointer-events-none" />
        <div className="absolute right-6 top-8 hidden lg:block text-right pointer-events-none">
          <span className="text-8xl font-display font-bold text-slate-900/[0.03] dark:text-white/[0.02] tracking-widest uppercase block">
            GALLERY
          </span>
        </div>

        <div className="w-full relative z-10 space-y-8">
          {/* ================= HEADER HUD ================= */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 dark:border-white/10 pb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase mb-2">
                <span className="w-2 h-2 bg-[#FF4655]" />
                <span>// 03_TACTICAL_GALLERY // FIELD_ARCHIVE</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight uppercase text-slate-900 dark:text-white">
                DOKUMENTASI RESMI PERTANDINGAN
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-white/60 max-w-2xl font-sans leading-relaxed">
                Arsip visual resmi {eventTitle}. Momen penganugerahan juara, penyerahan medali prestasi, dan potret sportivitas kejuaraan.
              </p>
            </div>

            {/* Quick HUD Metrics & Autoplay Toggle */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-black/60 text-[11px] font-mono text-slate-700 dark:text-white/70 border border-slate-200 dark:border-transparent clip-chamfer-btn">
                <TacticalOutline variant="btn" className="text-white/15" />
                <Camera className="w-3.5 h-3.5 text-[#FF4655] relative z-10" />
                <span className="relative z-10">{totalPhotos} FOTO TEREKAM</span>
              </div>

              {documentationDriveUrl && (
                <a
                  href={documentationDriveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Buka Folder Google Drive Resmi (Semua Foto Resolusi Penuh)"
                  className="group relative inline-flex items-center gap-1.5 px-3 py-1.5 bg-cyan-950/40 hover:bg-cyan-900/60 text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-300 clip-chamfer-btn transition-colors cursor-pointer shadow-[0_0_10px_rgba(6,182,212,0.15)]"
                >
                  <TacticalOutline variant="btn" className="text-cyan-500/30 group-hover:text-cyan-400/60" />
                  <FolderArchive className="w-3.5 h-3.5 text-cyan-400 relative z-10" />
                  <span className="relative z-10">Google Drive Folder</span>
                  <ExternalLink className="w-3 h-3 text-cyan-400/70 relative z-10" />
                </a>
              )}

              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className="group relative inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-white border border-slate-200 dark:border-transparent clip-chamfer-btn transition-colors cursor-pointer"
              >
                <TacticalOutline variant="btn" className="text-white/15 group-hover:text-white/30" />
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-3 h-3 text-amber-400 relative z-10" />
                    <span className="relative z-10">Jeda Gulir</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 text-emerald-400 relative z-10" />
                    <span className="relative z-10">Mulai Bergulir</span>
                  </>
                )}
              </button>
            </div>
          </div>

        {/* ================= MAIN FEATURED VIEWPORT ================= */}
        <div className="relative group/viewport bg-[#121820] clip-chamfer-card overflow-hidden shadow-2xl">
          {/* Continuous Tactical Outline */}
          <div className="absolute inset-0 pointer-events-none z-30">
            <div className="absolute top-0 left-0 right-6 h-[1.5px] bg-white/15 group-hover/viewport:bg-[#FF4655]/60 transition-colors duration-300" />
            <svg viewBox="0 0 24 24" className="w-6 h-6 absolute top-0 right-0 overflow-visible">
              <line
                x1="0"
                y1="0"
                x2="24"
                y2="24"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-white/15 group-hover/viewport:text-[#FF4655]/60 transition-colors duration-300"
              />
            </svg>
            <div className="absolute top-6 right-0 bottom-0 w-[1.5px] bg-white/15 group-hover/viewport:bg-[#FF4655]/60 transition-colors duration-300" />
            <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/15 group-hover/viewport:bg-[#FF4655]/60 transition-colors duration-300" />
            <div className="absolute top-0 left-0 bottom-0 w-[1.5px] bg-white/15 group-hover/viewport:bg-[#FF4655]/60 transition-colors duration-300" />
          </div>

          {/* Featured Image Display (Aspect 16:9 on desktop, 4:3 on mobile) */}
          <div
            className="relative aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] w-full bg-black/80 overflow-hidden cursor-pointer"
            onClick={() => setLightboxOpen(true)}
          >
            <img
              key={currentPhoto.url}
              src={currentPhoto.url}
              alt={currentPhoto.title || `Foto Dokumentasi ${activeIndex + 1}`}
              className="w-full h-full object-cover filter contrast-105 transition-all duration-700 ease-out group-hover/viewport:scale-105"
            />

            {/* Tactical Grid Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-transparent to-black/40 pointer-events-none" />

            {/* Corner Targeting Crosshairs */}
            <div className="absolute top-4 left-4 font-mono text-[10px] text-white/30 pointer-events-none">
              +
            </div>
            <div className="absolute top-4 right-10 font-mono text-[10px] text-white/30 pointer-events-none">
              +
            </div>
            <div className="absolute bottom-4 left-4 font-mono text-[10px] text-white/30 pointer-events-none">
              +
            </div>
            <div className="absolute bottom-4 right-4 font-mono text-[10px] text-white/30 pointer-events-none">
              +
            </div>

            {/* HUD Status Bar: Top-Left */}
            <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-black/85 backdrop-blur-md text-[10px] font-mono tracking-widest uppercase font-bold text-white clip-chamfer-btn">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4655] animate-ping" />
                <span>REC // {String(activeIndex + 1).padStart(2, "0")}</span>
              </span>

              {currentPhoto.category && (
                <span className="hidden sm:inline-flex px-2.5 py-1 bg-white/10 backdrop-blur-md text-[10px] font-mono tracking-wider text-white/80 clip-chamfer-btn">
                  {currentPhoto.category}
                </span>
              )}
            </div>

            {/* HUD Controls: Top-Right (Index & Zoom) */}
            <div className="absolute top-3 right-8 z-20 flex items-center gap-2">
              <span className="font-mono text-[11px] text-white/80 bg-black/75 backdrop-blur-md px-2.5 py-1 clip-chamfer-btn">
                {String(activeIndex + 1).padStart(2, "0")} / {String(totalPhotos).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxOpen(true);
                }}
                title="Perbesar Tampilan (HUD Fullscreen)"
                className="p-1.5 bg-black/75 hover:bg-[#FF4655] text-white/80 hover:text-white backdrop-blur-md clip-chamfer-btn transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* HUD Caption Bar: Bottom */}
            <div className="absolute bottom-3 left-4 right-4 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-2 pointer-events-none">
              <div className="bg-black/80 backdrop-blur-md p-3 max-w-xl clip-chamfer-btn pointer-events-auto">
                <p className="text-sm sm:text-base font-bold font-display uppercase text-white tracking-wide">
                  {currentPhoto.title || `Dokumentasi Resmi #${activeIndex + 1}`}
                </p>
                <p className="text-[11px] font-mono text-[#FF4655] mt-0.5">
                  FESPATI GARUT // INDONESIA HORSEBOW COMPETITION 2026
                </p>
              </div>

              <span className="hidden md:inline-block text-[10px] font-mono text-white/40 tracking-widest">
                KLIK FOTO UNTUK MEMPERBESAR
              </span>
            </div>

            {/* Prev / Next Navigational Buttons over Featured Image */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              title="Foto Sebelumnya"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-black/70 hover:bg-[#FF4655] text-white/80 hover:text-white clip-chamfer-btn backdrop-blur-md transition-all cursor-pointer shadow-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              title="Foto Selanjutnya"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-black/70 hover:bg-[#FF4655] text-white/80 hover:text-white clip-chamfer-btn backdrop-blur-md transition-all cursor-pointer shadow-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ================= BERGULIR FILMSTRIP REEL ================= */}
        <div className="relative pt-2">
          {/* Reel Header & Navigation Arrows */}
          <div className="flex items-center justify-between mb-3 text-xs font-mono text-slate-500 dark:text-white/50">
            <div className="flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-[#FF4655]" />
              <span className="uppercase tracking-wider">
                GULIR DOKUMENTASI // PILIH FOTO ({photos.length} TOTAL)
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollReel("left")}
                className="p-1.5 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-white/70 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-transparent clip-chamfer-btn transition-colors cursor-pointer"
                title="Gulir Kiri"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollReel("right")}
                className="p-1.5 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-white/70 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-transparent clip-chamfer-btn transition-colors cursor-pointer"
                title="Gulir Kanan"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Smooth Horizontal Scroll Ribbon */}
          <div
            ref={scrollReelRef}
            className="flex items-center gap-3 overflow-x-auto pb-4 pt-1 no-scrollbar scroll-smooth snap-x snap-mandatory"
          >
            {photos.map((photo, idx) => {
              const isActive = idx === activeIndex;
              const idxNumber = String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={photo.url}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                  }}
                  className={`group relative shrink-0 w-36 sm:w-44 md:w-52 aspect-[16/10] overflow-hidden clip-chamfer-card transition-all duration-300 cursor-pointer snap-start text-left ${
                    isActive
                      ? "ring-2 ring-[#FF4655] shadow-[0_0_20px_rgba(255,70,85,0.4)] scale-100"
                      : "opacity-60 hover:opacity-100 hover:scale-[1.02]"
                  }`}
                >
                  <img
                    src={photo.url}
                    alt={photo.title || `Foto ${idx + 1}`}
                    className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Thumbnail Index Marker */}
                  <div className="absolute top-1.5 left-1.5 font-mono text-[9px] font-bold text-white bg-black/80 px-1.5 py-0.5 clip-chamfer-btn">
                    {idxNumber}
                  </div>

                  {/* Active Indicator Pin */}
                  {isActive && (
                    <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF4655] animate-pulse" />
                  )}

                  {/* Title / Caption on Thumbnail */}
                  <div className="absolute bottom-1.5 left-2 right-2">
                    <p className="text-[10px] font-sans font-medium text-white line-clamp-1">
                      {photo.title || `Foto #${idx + 1}`}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>

      {/* ================= TACTICAL LIGHTBOX MODAL (PORTALED TO BODY) ================= */}
      {mounted && lightboxOpen && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              className="fixed inset-0 z-[9999] w-screen h-screen bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6 md:p-8 animate-in fade-in duration-200 overflow-hidden"
              onClick={() => setLightboxOpen(false)}
            >
              {/* Lightbox Top HUD Bar */}
              <div
                className="flex items-center justify-between border-b border-white/10 pb-3 sm:pb-4 z-10 gap-2 max-w-7xl mx-auto w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="min-w-0 pr-2">
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-mono text-[#FF4655] tracking-widest uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF4655] animate-ping" />
                    <span>// HUD_VIEWER // HIGH_RES</span>
                  </div>
                  <h3 className="font-display text-sm sm:text-lg md:text-xl font-bold uppercase text-white truncate max-w-[200px] sm:max-w-md">
                    {currentPhoto.title || `Foto Dokumentasi #${activeIndex + 1}`}
                  </h3>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                  <span className="font-mono text-[10px] sm:text-xs text-white/70 bg-white/5 px-2 sm:px-3 py-1 sm:py-1.5 clip-chamfer-btn">
                    {String(activeIndex + 1).padStart(2, "0")} / {String(totalPhotos).padStart(2, "0")}
                  </span>

                  <a
                    href={currentPhoto.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Buka Resolusi Penuh di Tab Baru"
                    className="inline-flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-mono uppercase tracking-wider clip-chamfer-btn transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Unduh</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    title="Tutup (ESC)"
                    className="p-2 sm:p-2 bg-[#FF4655] hover:bg-[#e03444] text-white clip-chamfer-btn transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>

              {/* Lightbox Center Image Viewport with Touch Gestures */}
              <div
                className="relative flex-1 flex items-center justify-center p-1 sm:p-4 my-2 touch-pan-y"
                onClick={(e) => e.stopPropagation()}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <div className="relative max-w-6xl max-h-[75vh] sm:max-h-[80vh] w-full h-full flex items-center justify-center">
                  <img
                    src={currentPhoto.url}
                    alt={currentPhoto.title || `Foto ${activeIndex + 1}`}
                    className="max-h-[75vh] sm:max-h-[80vh] max-w-full object-contain filter contrast-105 shadow-2xl rounded-sm select-none"
                    draggable={false}
                  />

                  {/* Prev / Next Modal Arrows */}
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 p-2 sm:p-3 bg-black/80 hover:bg-[#FF4655] text-white clip-chamfer-btn backdrop-blur-md transition-all cursor-pointer z-20 shadow-lg"
                    title="Foto Sebelumnya (Arrow Left)"
                  >
                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 p-2 sm:p-3 bg-black/80 hover:bg-[#FF4655] text-white clip-chamfer-btn backdrop-blur-md transition-all cursor-pointer z-20 shadow-lg"
                    title="Foto Selanjutnya (Arrow Right)"
                  >
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </div>
              </div>

              {/* Lightbox Bottom HUD Bar */}
              <div
                className="border-t border-white/10 pt-2 sm:pt-3 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] sm:text-xs font-mono text-white/50 z-10 gap-1.5 max-w-7xl mx-auto w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-2 truncate">
                  <span className="truncate">{eventTitle}</span>
                  {currentPhoto.category && (
                    <>
                      <span>•</span>
                      <span className="text-amber-400 shrink-0">{currentPhoto.category}</span>
                    </>
                  )}
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 text-[10px] sm:text-[11px]">
                  <span className="text-white/40 sm:hidden">Usap layar untuk geser foto</span>
                  <span className="hidden sm:inline">Navigasi: [←] Kiri | [→] Kanan | [ESC] Keluar</span>
                  <span className="text-[#FF4655]">OFFICIAL FESPATI ARCHIVE</span>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
