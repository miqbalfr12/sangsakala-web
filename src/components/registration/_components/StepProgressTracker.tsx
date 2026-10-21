"use client";

import React from "react";
import { Check } from "lucide-react";
import { StepItem } from "./types";

interface StepProgressTrackerProps {
  step: number;
  stepsConfig: StepItem[];
}

export function StepProgressTracker({
  step,
  stepsConfig,
}: StepProgressTrackerProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-8 relative z-10">
      {stepsConfig.map((s) => {
        const isActive = step === s.num;
        const isDone = step > s.num;
        return (
          <div
            key={s.num}
            className={`relative p-3 border transition-all text-left ${
              isActive
                ? "border-[#FF4655] bg-[#FF4655]/10 shadow-[0_0_15px_rgba(255,70,85,0.2)]"
                : isDone
                ? "border-emerald-500/40 bg-emerald-500/5 text-white/80"
                : s.skipped
                ? "border-white/5 bg-white/[0.01] opacity-40"
                : "border-white/10 bg-white/[0.02] text-white/40"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span
                className={`text-[11px] font-mono font-bold tracking-wider ${
                  isActive
                    ? "text-[#FF4655]"
                    : isDone
                    ? "text-emerald-400"
                    : "text-white/50"
                }`}
              >
                // STEP 0{s.num}
              </span>
              {isDone && <Check className="w-3.5 h-3.5 text-emerald-400" />}
              {isActive && (
                <span className="w-1.5 h-1.5 bg-[#FF4655] rounded-full animate-ping" />
              )}
            </div>
            <div
              className={`font-heading text-sm sm:text-base font-bold uppercase tracking-wider ${
                isActive ? "text-white" : isDone ? "text-white/90" : "text-white/50"
              }`}
            >
              {s.label}
            </div>
            <div className="text-[10px] font-mono text-white/40 truncate">
              {s.sub}
            </div>
            <div
              className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                isActive
                  ? "bg-[#FF4655]"
                  : isDone
                  ? "bg-emerald-500"
                  : "bg-transparent"
              }`}
            />
          </div>
        );
      })}
    </div>
  );
}
