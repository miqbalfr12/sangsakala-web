"use client";

import {useEffect, useState, useMemo} from "react";
import {Timer, Calendar, CalendarClock, Trophy, CheckCircle2} from "lucide-react";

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

// Robust date & time parser supporting multiple formats (ISO, YYYY-MM-DD, DD/MM/YYYY, etc.)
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

 // DD/MM/YYYY or DD-MM-YYYY
 const dmyRegex = /^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/;
 const dmyMatch = trimmed.match(dmyRegex);
 if (dmyMatch) {
  const day = dmyMatch[1].padStart(2, "0");
  const month = dmyMatch[2].padStart(2, "0");
  const year = dmyMatch[3];
  const d = new Date(`${year}-${month}-${day}T${hours}:${minutes}:00+07:00`);
  return isNaN(d.getTime()) ? null : d;
 }

 // YYYY/MM/DD or YYYY-MM-DD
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
  return {days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true, isToday: false};
 }

 const now = Date.now();
 const diff = target.getTime() - now;

 // Check if it's within event day (up to 18 hours after start)
 const isToday = diff <= 0 && Math.abs(diff) < 18 * 60 * 60 * 1000;
 const isPast = diff <= 0 && !isToday;

 if (isNaN(diff) || diff <= 0) {
  return {days: 0, hours: 0, minutes: 0, seconds: 0, isPast, isToday};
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

 // If the entire event is completed or past, show completed banner with Trophy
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
    className={`rounded-xl border border-border/80 bg-muted/40 p-4 sm:p-5 shadow-xs flex items-center justify-between gap-4 flex-wrap mb-10 ${className}`}>
    <div className="flex items-center gap-3">
     <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
      <Trophy className="w-5 h-5" />
     </div>
     <div>
      <h3 className="font-bold text-sm sm:text-base text-foreground">
       Event Telah Selesai Diselenggarakan
      </h3>
      <p className="text-xs text-muted-foreground">
       Pelaksanaan pada {formattedEventDate}
      </p>
     </div>
    </div>
    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full">
     <CheckCircle2 className="w-3.5 h-3.5" /> Selesai
    </div>
   </div>
  );
 }

 // If today is the event day
 if (mounted && eventTimeLeft.isToday) {
  return (
   <div
    className={`rounded-xl border-2 border-primary/30 bg-primary/5 p-4 sm:p-6 shadow-xs mb-8 flex items-center justify-between gap-4 flex-wrap ${className}`}>
    <div className="flex items-center gap-3">
     <div className="w-11 h-11 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 animate-pulse">
      <Timer className="w-6 h-6" />
     </div>
     <div>
      <h3 className="font-extrabold text-base sm:text-lg text-primary">
       Hari Ini Adalah Hari Pelaksanaan Event!
      </h3>
      <p className="text-xs sm:text-sm text-muted-foreground">
       {formattedEventDate} • Selamat bertanding dan junjung sportivitas!
      </p>
     </div>
    </div>
    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-primary px-3.5 py-1.5 rounded-full shadow-xs">
     Sedang Berlangsung
    </span>
   </div>
  );
 }

 // Registration status: check if registration deadline has passed
 const isRegPast = mounted
  ? regTimeLeft.isPast
  : !regDateTime || regDateTime.getTime() <= Date.now();

 const regUnits = [
  {label: "Hari", value: mounted ? regTimeLeft.days : "--"},
  {
   label: "Jam",
   value: mounted ? String(regTimeLeft.hours).padStart(2, "0") : "--",
  },
  {
   label: "Menit",
   value: mounted ? String(regTimeLeft.minutes).padStart(2, "0") : "--",
  },
  {
   label: "Detik",
   value: mounted ? String(regTimeLeft.seconds).padStart(2, "0") : "--",
  },
 ];

 const eventUnits = [
  {label: "Hari", value: mounted ? eventTimeLeft.days : "--"},
  {
   label: "Jam",
   value: mounted ? String(eventTimeLeft.hours).padStart(2, "0") : "--",
  },
  {
   label: "Menit",
   value: mounted ? String(eventTimeLeft.minutes).padStart(2, "0") : "--",
  },
  {
   label: "Detik",
   value: mounted ? String(eventTimeLeft.seconds).padStart(2, "0") : "--",
  },
 ];

 const renderUnits = (units: {label: string; value: string | number}[]) => (
  <div className="flex items-center justify-center gap-1.5 sm:gap-2.5">
   {units.map((unit, idx) => (
    <div
     key={unit.label}
     className="flex items-center gap-1.5 sm:gap-2.5">
     <div className="flex flex-col items-center justify-center bg-background/90 backdrop-blur-xs border border-border/90 rounded-xl px-2.5 py-2 sm:px-4 sm:py-3 min-w-[62px] sm:min-w-[78px] shadow-xs">
      <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono tracking-tight text-primary leading-none">
       {unit.value}
      </span>
      <span className="text-[10px] sm:text-xs font-semibold text-muted-foreground tracking-wider uppercase mt-1 sm:mt-1.5">
       {unit.label}
      </span>
     </div>
     {idx < units.length - 1 && (
      <span className="text-xl sm:text-2xl font-bold text-muted-foreground/40 self-center pb-4 select-none">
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
   className={`rounded-2xl border border-border/80 bg-gradient-to-br from-card via-card to-muted/40 p-4 sm:p-6 shadow-sm mb-10 overflow-hidden relative ${className}`}>
   {/* Decorative accent top border: dual gradient if registration is still active */}
   <div
    className={`absolute top-0 left-0 right-0 h-1 ${
     Boolean(regDateTime) && !isRegPast
      ? "bg-gradient-to-r from-amber-500/80 via-primary to-primary/80"
      : "bg-gradient-to-r from-primary/80 via-primary to-primary/40"
    }`}
   />

   {/* SECTION 1: Batas Pendaftaran */}
   {Boolean(regDateTime) && (
    <>
     {isRegPast ? (
      /* Registration Closed State: stylish banner with icon and badge */
      <div className="flex items-center justify-between gap-4 flex-wrap py-1">
       <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
         <CheckCircle2 className="w-5 h-5 text-amber-500" />
        </div>
        <div>
         <h3 className="font-bold text-sm sm:text-base text-foreground">
          Pendaftaran Ditutup • Persiapan Pertandingan
         </h3>
         <p className="text-xs text-muted-foreground">
          Batas pendaftaran resmi telah berakhir pada {formattedRegDate}
         </p>
        </div>
       </div>
       <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 bg-amber-500/15 border border-amber-500/30 px-3.5 py-1.5 rounded-full shadow-xs">
        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" /> Persiapan Pertandingan
       </div>
      </div>
     ) : (
      /* Registration Active State: timer countdown boxes */
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
       <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0 mt-0.5">
         <CalendarClock className="w-5 h-5 animate-pulse" />
        </div>
        <div>
         <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold tracking-wider uppercase text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
           Batas Pendaftaran
          </span>
          <span className="text-xs text-muted-foreground hidden sm:inline">
           Pukul {cleanRegTime} WIB
          </span>
         </div>
         <h3 className="text-base sm:text-lg font-bold text-foreground mt-0.5">
          Hitung Mundur Pendaftaran Berakhir
         </h3>
         <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>{formattedRegDate}</span>
         </p>
        </div>
       </div>

       {renderUnits(regUnits)}
      </div>
     )}

     <div className="border-t border-border/70 my-5 sm:my-6" />
    </>
   )}

   {/* SECTION 2: Menuju Hari Pelaksanaan Event */}
   <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
    <div className="flex items-start gap-3">
     <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">
      <Timer className="w-5 h-5 animate-pulse" />
     </div>
     <div>
      <div className="flex items-center gap-2">
       <span className="text-[11px] font-bold tracking-wider uppercase text-primary bg-primary/10 px-2 py-0.5 rounded-md">
        Pelaksanaan Event
       </span>
       <span className="text-xs text-muted-foreground hidden sm:inline">
        Pukul {targetTime} WIB
       </span>
      </div>
      <h3 className="text-base sm:text-lg font-bold text-foreground mt-0.5">
       Menuju Hari Pelaksanaan Event
      </h3>
      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
       <Calendar className="w-3.5 h-3.5" />
       <span>{formattedEventDate}</span>
      </p>
     </div>
    </div>

    {renderUnits(eventUnits)}
   </div>
  </div>
 );
}
