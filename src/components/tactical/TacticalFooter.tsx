"use client";

import Link from "next/link";
import { Target, ExternalLink } from "lucide-react";
import pkg from "../../../package.json";

export function TacticalFooter() {
  return (
    <footer className="w-full bg-slate-100 dark:bg-[#05070A] text-slate-700 dark:text-[#ECE8E1] border-t border-slate-200 dark:border-white/10 select-none overflow-hidden relative transition-colors duration-200">
      {/* Background Watermark */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-full text-center pointer-events-none opacity-[0.03] dark:opacity-[0.02]">
        <span className="font-display font-bold text-[18vw] leading-none uppercase tracking-tighter block select-none text-slate-900 dark:text-white">
          SANGSAKALA
        </span>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16 relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#FF4655] clip-chamfer-btn flex items-center justify-center text-white">
                <Target className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-2xl font-bold tracking-widest text-slate-900 dark:text-white uppercase">
                SANGSAKALA
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-white/50 max-w-sm font-sans leading-relaxed">
              Platform ekosistem turnamen panahan & horsebow Indonesia. Menghadirkan akurasi skor real-time, registrasi kolektif, dan sertifikasi digital terverifikasi.
            </p>
            <div className="text-[10px] font-mono text-slate-500 dark:text-white/40 tracking-widest">
              OFFICIAL SANCTIONED // FESPATI GARUT
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-[#FF4655] tracking-widest uppercase block">
              // NAVIGASI
            </span>
            <ul className="space-y-2 text-xs font-sans text-slate-600 dark:text-white/70">
              <li>
                <Link href="/events" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Agenda Turnamen
                </Link>
              </li>
              {/* <li>
                <Link href="/kalkulator" className="hover:text-slate-900 dark:hover:text-white transition-colors text-[#FF4655] font-semibold">
                  Kalkulator Waktu &amp; Logistik
                </Link>
              </li> */}
              <li>
                <Link href="/about" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Tentang Sangsakala
                </Link>
              </li>
              <li>
                <Link href="/sambutan" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Sambutan Founder
                </Link>
              </li>
              <li>
                <a
                  href="https://formasprov-jabar-2026.sangsakala.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 text-slate-800 dark:text-white/90"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF4655] animate-ping" />
                  <span>Portal Live Score FORMASPROV</span>
                  <ExternalLink className="w-3 h-3 text-[#FF4655]" />
                </a>
              </li>
            </ul>
          </div>

          {/* Tournament Systems */}
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-[#FF4655] tracking-widest uppercase block">
              // TEKNOLOGI
            </span>
            <ul className="space-y-2 text-xs font-sans text-slate-600 dark:text-white/70">
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-[#FF4655]" />
                <span>Real-Time Score Engine</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-[#FF4655]" />
                <span>Digital E-Ticket with QR</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-[#FF4655]" />
                <span>Automated 1v1 Brackets</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-[#FF4655]" />
                <span>Cloud Certificate Verifier</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-500 dark:text-white/40">
          <div className="text-center md:text-left">
            &copy; {new Date().getFullYear()} SANGSAKALA ARENA. ALL RIGHTS RESERVED.
          </div>

          {/* Legal / Policy Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-slate-600 dark:text-white/50">
            <Link
              href="/terms-and-conditions"
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Syarat &amp; Ketentuan
            </Link>
            <span className="text-slate-400 dark:text-white/20 select-none">•</span>
            <Link
              href="/privacy-policy"
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Kebijakan Privasi
            </Link>
            <span className="text-slate-400 dark:text-white/20 select-none">•</span>
            <Link
              href="/refund-policy"
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Kebijakan Refund
            </Link>
          </div>

          <div className="flex items-center gap-4 text-center md:text-right">
            <span>LOC: GARUT, JAWA BARAT</span>
            <span className="text-slate-300 dark:text-white/20">|</span>
            <span>VER: v{pkg.version}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default TacticalFooter;
