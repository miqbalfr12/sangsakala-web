"use client";

import { useEffect, useState, useMemo } from "react";
import { Timer, Calendar, CalendarClock, Trophy, CheckCircle2 } from "lucide-react";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";

interface EventCountdownProps {
  targetDate: string;
  targetTime?: string;
  registrationEndDate?: string;
  registrationEndTime?: string;
  status?: "upcoming" | "ongoing" | "completed";
  className?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
  isToday: boolean;
}

function parseDateTime(dateStr?: string, timeStr = "00:00"): Date | null {
  if (!dateStr || typeof dateStr !== "string") return null;
  const trimmed = dateStr.trim();
  if (!trimmed) return null;

  if (trimmed.includes("T")) {
    const d = new Date(trimmed);
    return isNaN(d.getTime()) ? null : d;
  }

  let hours = "00";
  let minutes = "00";
  if (timeStr && timeStr.includes(":")) {
    const tParts = timeStr.trim().split(":");
    hours = (tParts[0] || "00").padStart(2, "0");
    minutes = (tParts[1] || "00").padStart(2, "0");
  }

  const dmyRegex = /^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/;
  const dmyMatch = trimmed.match(dmyRegex);
  if (dmyMatch) {
    const day = dmyMatch[1].padStart(2, "0");
    const month = dmyMatch[2].padStart(2, "0");
    const year = dmyMatch[3];
    const d = new Date(`${year}-${month}-${day}T${hours}:${minutes}:00+07:00`);
    return isNaN(d.getTime()) ? null : d;
  }

  const ymdRegex = /^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/;
  const ymdMatch = trimmed.match(ymdRegex);
  if (ymdMatch) {
    const year = ymdMatch[1];
    const month = ymdMatch[2].padStart(2, "0");
    const day = ymdMatch[3].padStart(2, "0");
    const d = new Date(`${year}-${month}-${day}T${hours}:${minutes}:00+07:00`);
    return isNaN(d.getTime()) ? null : d;
  }

  const fallback = new Date(`${trimmed} ${timeStr}`);
  return isNaN(fallback.getTime()) ? null : fallback;
}

function calculateDifference(target: Date | null): TimeLeft {
  if (!target || isNaN(target.getTime())) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true, isToday: false };
  }

  const now = Date.now();
  const diff = target.getTime() - now;

  const isToday = diff <= 0 && Math.abs(diff) < 18 * 60 * 60 * 1000;
  const isPast = diff <= 0 && !isToday;

  if (isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast, isToday };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: isNaN(days) ? 0 : days,
    hours: isNaN(hours) ? 0 : hours,
    minutes: isNaN(minutes) ? 0 : minutes,
    seconds: isNaN(seconds) ? 0 : seconds,
    isPast: false,
    isToday: false,
  };
}

export default function EventCountdown({
  targetDate,
  targetTime = "07:00",
  registrationEndDate,
  registrationEndTime = "23:59",
  status = "upcoming",
  className = "",
}: EventCountdownProps) {
  const [mounted, setMounted] = useState(false);

  const eventDateTime = useMemo(() => {
    return parseDateTime(targetDate, targetTime || "07:00");
  }, [targetDate, targetTime]);

  const regDateTime = useMemo(() => {
    return parseDateTime(registrationEndDate, registrationEndTime || "23:59");
  }, [registrationEndDate, registrationEndTime]);

  const formattedEventDate = useMemo(() => {
    if (!eventDateTime) return targetDate || "";
    try {
      return new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(eventDateTime);
    } catch {
      return targetDate || "";
    }
  }, [eventDateTime, targetDate]);

  const formattedRegDate = useMemo(() => {
    if (!regDateTime) return registrationEndDate || "";
    try {
      return new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(regDateTime);
    } catch {
      return registrationEndDate || "";
    }
  }, [regDateTime, registrationEndDate]);

  const [eventTimeLeft, setEventTimeLeft] = useState<TimeLeft>(() =>
    calculateDifference(eventDateTime)
  );
  const [regTimeLeft, setRegTimeLeft] = useState<TimeLeft>(() =>
    calculateDifference(regDateTime)
  );

  useEffect(() => {
    setMounted(true);
    setEventTimeLeft(calculateDifference(eventDateTime));
    setRegTimeLeft(calculateDifference(regDateTime));

    const timer = setInterval(() => {
      setEventTimeLeft(calculateDifference(eventDateTime));
      setRegTimeLeft(calculateDifference(regDateTime));
    }, 1000);

    return () => clearInterval(timer);
  }, [eventDateTime, regDateTime]);

  const isEventPast =
    status === "completed" ||
    (mounted
      ? eventTimeLeft.isPast
      : eventDateTime
      ? eventDateTime.getTime() <= Date.now()
      : true);

  if (isEventPast) {
    return (
      <div
        className={`relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-transparent p-4 sm:p-5 clip-chamfer-card shadow-sm flex items-center justify-between gap-4 flex-wrap mb-10 ${className}`}
      >
        <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 bg-amber-500/10 flex items-center justify-center text-amber-500 dark:text-amber-400 clip-chamfer-btn shrink-0">
            <TacticalOutline variant="btn" className="text-amber-500/30" />
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display uppercase text-sm sm:text-base text-slate-900 dark:text-white font-bold tracking-wide">
              Event Telah Selesai Diselenggarakan
            </h3>
            <p className="text-xs font-mono text-slate-500 dark:text-white/50">
              Pelaksanaan pada {formattedEventDate}
            </p>
          </div>
        </div>
        <div className="relative inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-800 dark:text-white bg-slate-100 dark:bg-white/10 border border-slate-300 dark:border-transparent px-3.5 py-1.5 clip-chamfer-btn">
          <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/20" />
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" /> SELESAI // ARCHIVED
        </div>
      </div>
    );
  }

  if (mounted && eventTimeLeft.isToday) {
    return (
      <div
        className={`relative bg-[#121820] p-4 sm:p-6 clip-chamfer-card shadow-[0_0_30px_rgba(255,70,85,0.2)] mb-8 flex items-center justify-between gap-4 flex-wrap ${className}`}
      >
        <TacticalOutline variant="card" className="text-[#FF4655]" />
        <div className="flex items-center gap-3">
          <div className="relative w-11 h-11 bg-[#FF4655] text-white flex items-center justify-center shrink-0 clip-chamfer-btn">
            <TacticalOutline variant="btn" className="text-white/30" />
            <Timer className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-display uppercase text-base sm:text-xl text-white font-bold tracking-wide">
              Hari Ini Adalah Hari Pertandingan! 🏹
            </h3>
            <p className="text-xs font-mono text-white/60">
              {formattedEventDate} • Selamat bertanding dan junjung tinggi sportivitas!
            </p>
          </div>
        </div>
        <span className="relative inline-flex items-center gap-2 text-xs font-mono font-bold text-white bg-[#FF4655] px-4 py-2 clip-chamfer-btn shadow-md">
          <TacticalOutline variant="btn" className="text-white/30" />
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
          <span>SEDANG BERLANGSUNG</span>
        </span>
      </div>
    );
  }

  const isRegPast = mounted
    ? regTimeLeft.isPast
    : !regDateTime || regDateTime.getTime() <= Date.now();

  const regUnits = [
    { label: "HARI", value: mounted ? regTimeLeft.days : "--" },
    {
      label: "JAM",
      value: mounted ? String(regTimeLeft.hours).padStart(2, "0") : "--",
    },
    {
      label: "MENIT",
      value: mounted ? String(regTimeLeft.minutes).padStart(2, "0") : "--",
    },
    {
      label: "DETIK",
      value: mounted ? String(regTimeLeft.seconds).padStart(2, "0") : "--",
    },
  ];

  const eventUnits = [
    { label: "HARI", value: mounted ? eventTimeLeft.days : "--" },
    {
      label: "JAM",
      value: mounted ? String(eventTimeLeft.hours).padStart(2, "0") : "--",
    },
    {
      label: "MENIT",
      value: mounted ? String(eventTimeLeft.minutes).padStart(2, "0") : "--",
    },
    {
      label: "DETIK",
      value: mounted ? String(eventTimeLeft.seconds).padStart(2, "0") : "--",
    },
  ];

  const renderUnits = (units: { label: string; value: string | number }[], isAccent = false) => (
    <div className="flex items-center justify-center gap-2 sm:gap-3">
      {units.map((unit, idx) => (
        <div key={unit.label} className="flex items-center gap-2 sm:gap-3">
          <div className="relative flex flex-col items-center justify-center bg-slate-100 dark:bg-[#0B0E14] border border-slate-200 dark:border-transparent px-3 py-2.5 sm:px-4 sm:py-3 min-w-[60px] sm:min-w-[72px] clip-chamfer-btn">
            <TacticalOutline variant="btn" className="text-white/15" />
            <span
              className={`text-2xl sm:text-3xl font-display font-bold tracking-tight leading-none ${
                isAccent ? "text-[#FF4655]" : "text-slate-900 dark:text-white"
              }`}
            >
              {unit.value}
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono font-bold text-slate-500 dark:text-white/40 tracking-widest uppercase mt-1">
              {unit.label}
            </span>
          </div>
          {idx < units.length - 1 && (
            <span className="text-lg sm:text-xl font-mono text-slate-400 dark:text-white/30 self-center pb-3 select-none">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );

  const cleanRegTime = (registrationEndTime || "23:59").includes(":")
    ? registrationEndTime || "23:59"
    : "23:59";

  return (
    <div
      className={`bg-white dark:bg-[#121820] border border-slate-200 dark:border-white/10 p-5 sm:p-7 clip-chamfer-card shadow-xl mb-10 relative overflow-hidden ${className}`}
    >
      <TacticalOutline variant="card" className="text-white/15" />
      {/* Decorative accent top border */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FF4655] to-transparent z-10" />

      {/* SECTION 1: Batas Pendaftaran */}
      {Boolean(regDateTime) && (
        <>
          {isRegPast ? (
            <div className="flex items-center justify-between gap-4 flex-wrap py-2">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 bg-amber-500/10 flex items-center justify-center text-amber-400 clip-chamfer-btn shrink-0">
                  <TacticalOutline variant="btn" className="text-amber-500/30" />
                  <CheckCircle2 className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <h3 className="font-display uppercase text-sm sm:text-base text-white font-bold tracking-wide">
                    Pendaftaran Ditutup // Persiapan Pertandingan
                  </h3>
                  <p className="text-xs font-mono text-white/50">
                    Batas pendaftaran resmi telah berakhir pada {formattedRegDate}
                  </p>
                </div>
              </div>
              <div className="relative inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-3.5 py-1.5 clip-chamfer-btn">
                <TacticalOutline variant="btn" className="text-amber-500/30" />
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span>PERSIAPAN TANDING</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
              <div className="flex items-start gap-3">
                <div className="relative w-10 h-10 bg-[#FF4655]/10 flex items-center justify-center text-[#FF4655] clip-chamfer-btn shrink-0 mt-0.5">
                  <TacticalOutline variant="btn" className="text-[#FF4655]/30" />
                  <CalendarClock className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#FF4655] bg-[#FF4655]/10 border border-[#FF4655]/30 px-2 py-0.5">
                      // BATAS PENDAFTARAN
                    </span>
                    <span className="text-xs font-mono text-white/50 hidden sm:inline">
                      Pukul {cleanRegTime} WIB
                    </span>
                  </div>
                  <h3 className="font-display uppercase text-base sm:text-xl font-bold text-slate-900 dark:text-white tracking-wide">
                    Hitung Mundur Pendaftaran Berakhir
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-white/50 flex items-center gap-1.5 mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-[#FF4655]" />
                    <span>{formattedRegDate}</span>
                  </p>
                </div>
              </div>

              {renderUnits(regUnits, true)}
            </div>
          )}

          <div className="border-t border-white/10 my-6" />
        </>
      )}

      {/* SECTION 2: Menuju Hari Pelaksanaan Event */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
        <div className="flex items-start gap-3">
          <div className="relative w-10 h-10 bg-white/5 flex items-center justify-center text-white/70 clip-chamfer-btn shrink-0 mt-0.5">
            <TacticalOutline variant="btn" className="text-white/15" />
            <Timer className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-slate-700 dark:text-white/60 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-2 py-0.5">
                // HARI PELAKSANAAN
              </span>
              <span className="text-xs font-mono text-white/50 hidden sm:inline">
                Pukul {targetTime} WIB
              </span>
            </div>
            <h3 className="font-display uppercase text-base sm:text-xl font-bold text-slate-900 dark:text-white tracking-wide">
              Menuju Hari Pelaksanaan Pertandingan
            </h3>
            <p className="text-xs font-mono text-slate-500 dark:text-white/50 flex items-center gap-1.5 mt-0.5">
              <Calendar className="w-3.5 h-3.5 text-white/60" />
              <span>{formattedEventDate}</span>
            </p>
          </div>
        </div>

        {renderUnits(eventUnits, false)}
      </div>
    </div>
  );
}
