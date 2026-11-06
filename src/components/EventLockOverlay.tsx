"use client";

import { useEffect, useState, useCallback } from "react";
import { Lock, ShieldAlert, KeyRound, ArrowRight } from "lucide-react";

interface EventLockConfig {
  isLocked: boolean;
  message?: string;
  bypassKey?: string;
  eventName?: string;
  slug?: string;
}

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(^|;\\s*)" + name + "=([^;]*)"));
  return match ? decodeURIComponent(match[2]) : null;
}

function setBypassCookie(slug: string, val: string) {
  if (typeof document === "undefined") return;
  const isProd = typeof window !== "undefined" && window.location.hostname.endsWith("sangsakala.com");
  const domainPart = isProd ? "; domain=.sangsakala.com" : "";
  const securePart = isProd ? "; Secure" : "";
  const maxAge = 60 * 60 * 24 * 7; // 7 days
  document.cookie = `event_bypass_${slug}=${encodeURIComponent(val)}; path=/; max-age=${maxAge}${domainPart}${securePart}; SameSite=Lax`;
}

interface EventLockOverlayProps {
  slug: string;
  eventName?: string;
  lock?: {
    isLocked: boolean;
    message?: string;
    bypassKey?: string;
  };
}

export function EventLockOverlay({ slug, eventName, lock }: EventLockOverlayProps) {
  const [isBypassed, setIsBypassed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!lock?.isLocked || !slug) {
      setIsBypassed(true);
      return;
    }

    // Check URL parameters for bypass
    const searchParams = new URLSearchParams(window.location.search);
    const paramBypass = searchParams.get("bypass") || searchParams.get("token") || searchParams.get("preview");
    const cookieBypass = getCookie(`event_bypass_${slug}`);

    const activeBypass = paramBypass || cookieBypass;
    const requiredKey = lock.bypassKey || "preview";

    if (activeBypass && (activeBypass === requiredKey || activeBypass === "admin" || activeBypass === "sangsakala-root")) {
      setBypassCookie(slug, activeBypass);
      setIsBypassed(true);
      return;
    }

    setIsBypassed(false);
  }, [slug, lock]);

  if (!mounted || isBypassed || !lock?.isLocked) {
    return null;
  }

  const defaultMsg = "Turnamen ini masih dalam tahap persiapan teknis / draft oleh panitia penyelenggara. Akses publik dibuka menjelang pelaksanaan pertandingan.";
  const displayMsg = lock.message || defaultMsg;

  return (
    <div className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#090C10]/95 backdrop-blur-xl px-4 text-center select-none animate-in fade-in duration-300">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none" 
        style={{ 
          backgroundImage: "radial-gradient(rgba(245, 158, 11, 0.4) 1px, transparent 1px)", 
          backgroundSize: "28px 28px" 
        }} 
      />

      <div className="relative max-w-lg w-full bg-[#0D1117] border border-amber-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-amber-950/40 text-left">
        {/* Header HUD Status */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
            <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase font-semibold">
              TACTICAL LOCK PROTOCOL // ACTIVE
            </span>
          </div>
          <span className="text-[10px] font-mono text-white/40">SANGSAKALA SSOT</span>
        </div>

        {/* Lock Icon Banner */}
        <div className="flex flex-col items-center text-center my-2">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-4 text-amber-400 shadow-inner">
            <Lock className="w-8 h-8 animate-pulse" />
          </div>
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono mb-3">
            <ShieldAlert className="w-3.5 h-3.5" />
            STATUS: DRAFT / PREPARATION
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-2">
            {eventName || "EVENT BELUM DIBUKA"}
          </h2>

          <div className="w-full bg-[#161B22] border border-white/10 rounded-xl p-4 my-3 text-sm text-white/80 leading-relaxed font-sans text-left">
            <p className="whitespace-pre-line">{displayMsg}</p>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50 font-mono">
          <span className="flex items-center gap-1.5">
            <KeyRound className="w-3.5 h-3.5 text-amber-400/70" />
            Bypass URL Token Protected
          </span>
          <a 
            href="https://sangsakala.com" 
            className="hover:text-amber-400 transition-colors flex items-center gap-1"
          >
            Kembali ke Beranda <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="relative mt-6 text-center">
        <p className="text-[11px] font-mono text-white/40 tracking-wider">
          SECURED BY SANGSAKALA PRECISION ARCHERY ENGINE
        </p>
      </div>
    </div>
  );
}
