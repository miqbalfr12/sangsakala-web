"use client";

import { useEffect, useState, useCallback } from "react";

interface ScrambleTextProps {
  text: string;
  className?: string;
  scrambleInterval?: number; // ms between loop cycles (default 10000)
  typeSpeed?: number; // ms per char typing (default 45)
  scrambleDuration?: number; // ms of scramble phase (default 800)
}

const GLITCH_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*<>[]{}";

export function ScrambleText({
  text,
  className = "",
  scrambleInterval = 10000,
  typeSpeed = 45,
  scrambleDuration = 800,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [phase, setPhase] = useState<"typing" | "idle" | "scramble" | "erase" | "retype">("typing");

  const randomChar = () => GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];

  // Phase 1: Initial typewriter
  useEffect(() => {
    if (phase !== "typing") return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayText(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setPhase("idle");
      }
    }, typeSpeed);
    return () => clearInterval(interval);
  }, [phase, text, typeSpeed]);

  // Phase 2: Idle → then trigger scramble
  useEffect(() => {
    if (phase !== "idle") return;
    const timeout = setTimeout(() => setPhase("scramble"), scrambleInterval);
    return () => clearTimeout(timeout);
  }, [phase, scrambleInterval]);

  // Phase 3: Scramble glitch
  useEffect(() => {
    if (phase !== "scramble") return;
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      if (elapsed >= scrambleDuration) {
        clearInterval(interval);
        setPhase("erase");
        return;
      }
      // Progressive scramble: more chars scrambled as time goes on
      const progress = elapsed / scrambleDuration;
      const scrambled = text
        .split("")
        .map((char, i) => {
          if (char === " ") return " ";
          // Higher probability of scramble as progress increases
          return Math.random() < progress * 0.8 ? randomChar() : char;
        })
        .join("");
      setDisplayText(scrambled);
    }, 40);
    return () => clearInterval(interval);
  }, [phase, text, scrambleDuration]);

  // Phase 4: Erase
  useEffect(() => {
    if (phase !== "erase") return;
    let len = text.length;
    const interval = setInterval(() => {
      len -= 2; // erase 2 chars at a time for speed
      if (len <= 0) {
        setDisplayText("");
        clearInterval(interval);
        setTimeout(() => setPhase("retype"), 300);
      } else {
        // Show remaining text with some glitch on trailing chars
        const base = text.slice(0, len);
        const glitched = base.slice(0, -1) + randomChar();
        setDisplayText(glitched);
      }
    }, 25);
    return () => clearInterval(interval);
  }, [phase, text]);

  // Phase 5: Retype
  useEffect(() => {
    if (phase !== "retype") return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayText(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setPhase("idle");
      }
    }, typeSpeed);
    return () => clearInterval(interval);
  }, [phase, text, typeSpeed]);

  return (
    <span className={className}>
      {displayText}
      {/* Blinking cursor during typing/retype/erase */}
      {(phase === "typing" || phase === "retype" || phase === "erase") && (
        <span className="inline-block w-[3px] sm:w-[4px] h-[0.85em] bg-[#FF4655] ml-1 align-middle animate-pulse" />
      )}
    </span>
  );
}
