"use client";

import { useEffect, useState } from "react";
import { EventData, getEventPhase, EventPhaseInfo } from "@/lib/data";

interface EventPhaseBadgeProps {
  event: Pick<EventData, "date" | "registrationEndDate" | "registrationEndTime" | "status">;
  className?: string;
}

export function EventPhaseBadge({ event, className = "" }: EventPhaseBadgeProps) {
  const [phase, setPhase] = useState<EventPhaseInfo>(() => getEventPhase(event));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setPhase(getEventPhase(event));
    const timer = setInterval(() => {
      setPhase(getEventPhase(event));
    }, 1000);
    return () => clearInterval(timer);
  }, [event]);

  const currentPhase = mounted ? phase : getEventPhase(event);

  return (
    <div
      className={`absolute top-3 left-3 ${currentPhase.badgeClass} text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm transition-all ${className}`}
    >
      {currentPhase.pulseClass && <span className={`w-2 h-2 rounded-full ${currentPhase.pulseClass}`} />}
      <span>{currentPhase.label}</span>
    </div>
  );
}
