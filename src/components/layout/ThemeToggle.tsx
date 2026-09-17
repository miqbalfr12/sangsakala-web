"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className={`p-2 rounded-xl text-muted-foreground/60 border border-border/50 bg-background/50 hover:bg-muted/50 transition-all ${className}`}
      >
        <span className="w-5 h-5 block opacity-0" />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={`Ubah ke mode ${isDark ? "terang" : "gelap"}`}
      title={`Mode ${isDark ? "Gelap (Klik untuk Terang)" : "Terang (Klik untuk Gelap)"}`}
      className={`relative p-2 rounded-xl border border-border/80 bg-background/80 hover:bg-muted/80 text-foreground transition-all duration-200 shadow-xs hover:scale-105 active:scale-95 flex items-center justify-center ${className}`}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-amber-400 transition-transform duration-300 rotate-0 hover:rotate-45" />
      ) : (
        <Moon className="w-5 h-5 text-slate-700 dark:text-slate-200 transition-transform duration-300 rotate-0 hover:-rotate-12" />
      )}
    </button>
  );
}
