"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Target, Zap } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export function TacticalHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "AGENDA TURNAMEN", href: "/events" },
    // { label: "KALKULATOR WAKTU", href: "/kalkulator" }, // Hidden per request
    { label: "TENTANG SANGSAKALA", href: "/about" },
    { label: "SAMBUTAN RESMI", href: "/sambutan" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 dark:bg-[#080B10]/90 backdrop-blur-md border-b border-slate-200 dark:border-white/10 select-none transition-colors duration-200">
      {/* Top Micro Accent Line */}
      <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#FF4655] to-transparent opacity-80" />

      <div className="container mx-auto px-4 lg:px-8 h-18 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-[#FF4655] clip-chamfer-btn flex items-center justify-center text-white shadow-[0_0_15px_rgba(255,70,85,0.4)] group-hover:bg-red-500 transition-colors">
            <Target className="w-5 h-5 text-white group-hover:rotate-45 transition-transform duration-300" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-2xl font-bold tracking-widest text-slate-900 dark:text-white uppercase group-hover:text-[#FF4655] transition-colors leading-none">
              SANGSAKALA
            </span>
            <span className="text-[9px] font-mono tracking-[0.25em] text-slate-500 dark:text-white/50 uppercase mt-0.5">
              ARCHERY MANAGEMENT
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-2 text-xs font-mono font-bold tracking-widest text-slate-600 hover:text-slate-900 dark:text-white/70 dark:hover:text-white uppercase transition-colors"
            >
              <span>{link.label}</span>
              {/* Red Animated Bottom Bar on Hover */}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF4655] group-hover:w-full transition-all duration-200" />
            </Link>
          ))}
        </nav>

        {/* RIGHT ACTION BUTTONS */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle (Light / Dark / Auto) */}
          <ThemeToggle />

          {/* Live Score Shortcut (Event Terdekat / Berlangsung: FORMASPROV Jabar 2026) */}
          <a
            href="https://formasprov-jabar-2026.sangsakala.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-white tactical-btn-chamfer-red transition-all duration-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4655] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF4655]"></span>
            </span>
            <span>LIVE SCORE</span>
          </a>

          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-white text-xs font-bold uppercase tracking-wider tactical-btn-chamfer-solid shadow-md shadow-red-950/40 transition-all duration-200 cursor-pointer active:scale-95"
          >
            <span>IKUTI TURNAMEN</span>
          </Link>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="md:hidden flex items-center gap-2.5">
          {/* Mobile Theme Toggle */}
          <ThemeToggle />

          <a
            href="https://formasprov-jabar-2026.sangsakala.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-mono font-bold uppercase text-slate-800 dark:text-white tactical-btn-chamfer-red"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4655] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF4655]"></span>
            </span>
            <span>SCORE</span>
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-slate-700 hover:text-slate-900 dark:text-white/80 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 clip-chamfer-btn transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#080B10] px-4 py-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-xs font-mono font-bold tracking-widest text-slate-700 hover:text-[#FF4655] hover:bg-slate-100 dark:text-white/80 dark:hover:text-white dark:hover:bg-white/5 border-l-2 border-transparent hover:border-[#FF4655] transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-2">
            <a
              href="https://formasprov-jabar-2026.sangsakala.com/"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 bg-slate-100 dark:bg-[#121820] border border-[#FF4655]/60 text-slate-800 dark:text-white text-xs font-bold uppercase tracking-widest clip-chamfer-btn"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4655] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF4655]"></span>
              </span>
              <span>PORTAL LIVE SCORE FORMASPROV</span>
            </a>

            <Link
              href="/events"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 bg-[#FF4655] text-white text-xs font-bold uppercase tracking-widest clip-chamfer-btn"
            >
              <span>IKUTI TURNAMEN</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
export default TacticalHeader;
