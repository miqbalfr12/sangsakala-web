"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { EventData, getEventPhase, EventPhaseInfo } from "@/lib/data";
import { ArrowRight } from "lucide-react";

interface EventRegistrationCardProps {
  event: EventData;
}

export default function EventRegistrationCard({ event }: EventRegistrationCardProps) {
  const [mounted, setMounted] = useState(false);
  const [phaseInfo, setPhaseInfo] = useState<EventPhaseInfo>(() => getEventPhase(event));

  useEffect(() => {
    setMounted(true);
    setPhaseInfo(getEventPhase(event));

    const interval = setInterval(() => {
      setPhaseInfo(getEventPhase(event));
    }, 1000);

    return () => clearInterval(interval);
  }, [event]);

  const currentPhase = mounted ? phaseInfo : getEventPhase(event);
  const isRegistrationClosed = currentPhase.phase !== "buka";

  return (
    <div className="rounded-2xl border border-border/80 bg-card text-card-foreground shadow-lg p-6 sm:p-7 sticky top-24 transition-all duration-300">
      <div className="flex items-center justify-between border-b border-border/80 pb-4 mb-5">
        <h3 className="font-extrabold text-xl text-foreground tracking-tight">
          Kategori & Biaya
        </h3>
        <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full shadow-xs ${currentPhase.badgeClass}`}>
          {currentPhase.pulseClass && <span className={`w-2 h-2 rounded-full ${currentPhase.pulseClass}`} />}
          {currentPhase.label}
        </span>
      </div>

      <ul className="space-y-3 mb-6 divide-y divide-border/40">
        {event.categories
          .filter((cat) => !cat.isDemo || process.env.NEXT_PUBLIC_SHOW_DEMO === "true")
          .map((cat) => (
            <li
              key={cat.id}
              className="flex justify-between items-center text-sm pt-2.5 first:pt-0">
              <span className="font-medium text-foreground/90">{cat.name}</span>
              <span className="font-bold font-mono text-foreground">
                Rp {cat.price.toLocaleString("id-ID")}
              </span>
            </li>
          ))}
      </ul>

      {isRegistrationClosed ? (
        /* Status Non-Pendaftaran (Persiapan Pertandingan, Bertanding, atau Completed) */
        <div className="space-y-4">
          {currentPhase.phase === "bertanding" ? (
            <div className="bg-red-500/10 border border-red-500/25 p-4 rounded-xl text-sm">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold mb-1.5">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                <span>Pertandingan Sedang Berlangsung! 🏹</span>
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Hari ini adalah hari pelaksanaan {event.title}. Pantau perolehan skor langsung, klasemen rambahan, serta babak eliminasi melalui Live Score!
              </p>
            </div>
          ) : currentPhase.phase === "completed" ? (
            <div className="bg-muted border border-border p-4 rounded-xl text-sm">
              <div className="flex items-center gap-2 text-foreground font-bold mb-1.5">
                <span>🏆 Event Telah Selesai Diselenggarakan</span>
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Pertandingan telah selesai dilaksanakan. Anda dapat melihat arsip hasil skor akhir dan rekap juara melalui tautan Live Score di bawah ini.
              </p>
            </div>
          ) : (
            /* Persiapan Pertandingan */
            <div className="bg-amber-500/10 border border-amber-500/25 p-4 rounded-xl text-sm">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold mb-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span>Pendaftaran Ditutup • Persiapan Pertandingan</span>
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Batas waktu pendaftaran telah berakhir pada {event.registrationEndDate || "17 September 2026"} pukul {event.registrationEndTime || "23:59"} WIB. Saat ini seluruh panitia dan atlet memasuki tahap persiapan pertandingan. Anda dapat memantau daftar peserta, jadwal kualifikasi, dan hasil skor langsung melalui Live Score.
              </p>
            </div>
          )}

          {event.scoreUrl && (
            <a
              href={event.scoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-red-600 hover:bg-red-700 h-12 px-6 text-sm sm:text-base font-bold text-white shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:scale-[1.01] active:scale-[0.99] transition-all">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
              </span>
              <span>Lihat Live Score & Hasil</span>
            </a>
          )}
        </div>
      ) : (
        /* Pendaftaran Buka State */
        <div className="space-y-4">
          <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl text-sm">
            <p className="font-bold text-foreground mb-1">Siap untuk mendaftar?</p>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Anda bisa mendaftarkan satu peserta secara individu, atau mendaftarkan banyak peserta sekaligus sebagai kolektif/klub.
            </p>
          </div>

          <Link
            href={`/checkout/registration?event=${event.slug}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary h-12 px-8 text-base font-bold text-primary-foreground hover:bg-primary/90 hover:scale-[1.01] active:scale-[0.99] transition-all shadow-lg shadow-primary/25">
            <span>Lanjut ke Pendaftaran</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
