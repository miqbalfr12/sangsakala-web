"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  OFFICIAL_CATEGORIES,
  THB_LOCK,
  getDefaultCalculatorState,
  computeArcherySimulation,
  toHHMM,
  toMinutes,
  formatDuration,
  CalculatorState,
  CalculationResult,
  LaneEvent,
} from "@/lib/calculator/fespati-engine";
import {
  Clock,
  Target,
  Users,
  ShieldAlert,
  CheckCircle2,
  Calendar,
  Layers,
  DollarSign,
  Printer,
  Copy,
  Download,
  RotateCcw,
  Sparkles,
  ChevronRight,
  ChevronDown,
  Info,
  Flame,
  Award,
  ArrowRight,
  Boxes,
} from "lucide-react";
import { toast } from "sonner";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";

export default function KalkulatorPage() {
  const [state, setState] = useState<CalculatorState>(getDefaultCalculatorState);
  const [activeTab, setActiveTab] = useState<
    "gantt" | "rundown" | "categories" | "logistics" | "rules"
  >("gantt");

  // Accordion toggle states
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    scenario: true,
    time: true,
    field: true,
    cycle: false,
    categories: false,
    logistics: false,
  });

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Simpan ke localStorage saat berubah
  useEffect(() => {
    try {
      const saved = localStorage.getItem("sangsakala-fespati-calc-v2");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.cats && parsed.time) {
          setState(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const updateState = (updater: (prev: CalculatorState) => CalculatorState) => {
    setState((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem("sangsakala-fespati-calc-v2", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleReset = () => {
    const def = getDefaultCalculatorState();
    setState(def);
    try {
      localStorage.removeItem("sangsakala-fespati-calc-v2");
    } catch {
      // ignore
    }
    toast.success("Parameter berhasil dikembalikan ke nilai standar THB");
  };

  const applyPreset = (preset: "default" | "compact" | "single_lane") => {
    const def = getDefaultCalculatorState();
    if (preset === "default") {
      setState(def);
      toast.success("Preset: Standar THB 64 Peserta (Skenario C 2 Zona)");
    } else if (preset === "compact") {
      updateState((prev) => ({
        ...prev,
        scen: "C",
        elimStart: 16,
        field: { ...prev.field, butt: 30 },
        cats: Object.keys(prev.cats).reduce((acc, k) => {
          acc[k] = { ...prev.cats[k], n: 32 };
          return acc;
        }, {} as typeof prev.cats),
      }));
      toast.success("Preset: Turnamen Menengah 32 Peserta (30 Bantalan)");
    } else if (preset === "single_lane") {
      updateState((prev) => ({
        ...prev,
        scen: "B",
        elimStart: 16,
        field: { ...prev.field, butt: 40 },
        cats: Object.keys(prev.cats).reduce((acc, k) => {
          acc[k] = { ...prev.cats[k], n: 48 };
          return acc;
        }, {} as typeof prev.cats),
      }));
      toast.success("Preset: 1 Lapangan Sekuensial (Skenario B)");
    }
  };

  // Kalkulasi reaktif
  const result: CalculationResult = useMemo(() => {
    return computeArcherySimulation(state);
  }, [state]);

  const isOverLimit = result.over > 0;

  // Handler Salin ke WhatsApp
  const handleCopyWhatsApp = () => {
    const dateStr = new Date().toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const lines: string[] = [
      `*RUNDOWN SIMULASI TURNAMEN PANAHAN FESPATI*`,
      `*SANGSAKALA PRE-EVENT CALCULATOR*`,
      `Tanggal Rencana: ${dateStr}`,
      `Skenario: ${state.scen === "C" ? "2 Zona Paralel (Pelajar & Dewasa 30m)" : "1 Lapangan Sekuensial"}`,
      `Eliminasi: Mulai ${state.elimStart} Besar`,
      `Bantalan Disiapkan: ${result.preparedButt} (Puncak: ${result.peakButt})`,
      `Kebutuhan Wasit/Scorer: ${result.minScorers} orang`,
      `Estimasi Selesai UPP: ${toHHMM(result.end)} WIB (Batas: ${state.time.limit} WIB)`,
      `Status: ${isOverLimit ? `LEWAT BATAS (+${Math.round(result.over)} mnt)` : `AMAN (Sisa ${Math.round(-result.over)} mnt)`}`,
      ``,
      `*AGENDA RUNDOWN KRONOLOGIS:*`,
    ];

    result.events.forEach((ev, idx) => {
      const timeSpan = `${toHHMM(ev.s)} - ${toHHMM(ev.e)}`;
      const buttInfo = ev.butt > 0 ? ` [${ev.butt} bantalan]` : "";
      lines.push(`${idx + 1}. *${timeSpan}* | ${ev.label}${buttInfo}`);
      if (ev.fmt) {
        lines.push(`   └ ${ev.fmt}`);
      }
    });

    lines.push(``);
    lines.push(`*ESTIMASI KEBUTUHAN LOGISTIK & ANGGARAN:*`);
    lines.push(`• Target Face FESPATI Ring 6 (45cm): ${result.logisticsSummary.ring6Needed} lembar`);
    lines.push(`• Target Face Mega Mendung (100cm): ${result.logisticsSummary.megaMendungNeeded} lembar`);
    lines.push(`• Honor Wasit/Scorer (${result.minScorers} org): Rp ${result.logisticsSummary.totalScorerHonor.toLocaleString("id-ID")}`);
    lines.push(`• Konsumsi (${result.logisticsSummary.totalMeals} porsi): Rp ${result.logisticsSummary.totalMealCost.toLocaleString("id-ID")}`);
    lines.push(`• Perkiraan Total Biaya Operasional: Rp ${result.logisticsSummary.grandTotalEstimatedBudget.toLocaleString("id-ID")}`);
    lines.push(``);
    lines.push(`Dibuat otomatis via Sangsakala Archery System: https://sangsakala.com/kalkulator`);

    navigator.clipboard.writeText(lines.join("\n"));
    toast.success("Rundown format WhatsApp berhasil disalin ke clipboard!");
  };

  // Handler Download JSON
  const handleDownloadJSON = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify({ state, result }, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute(
      "download",
      `sangsakala-simulator-fespati-${state.scen}-${Date.now()}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    toast.success("Berkas konfigurasi JSON berhasil diunduh");
  };

  // Helper Gantt
  const tMin = Math.floor(Math.min(...result.events.map((e) => e.s)) / 60) * 60;
  const tMax = Math.ceil(Math.max(result.end, result.limit) / 60) * 60;
  const getPercentX = (m: number) =>
    ((m - tMin) / Math.max(tMax - tMin, 60)) * 100;

  const hoursTicks: number[] = [];
  for (let h = tMin; h <= tMax; h += 60) {
    hoursTicks.push(h);
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B10] text-[#0F172A] dark:text-[#ECE8E1] font-sans pb-24 transition-colors duration-200">
      {/* HEADER SECTION */}
      <div className="border-b border-slate-200 dark:border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0C1017]/80 backdrop-blur-md sticky top-18 z-40 transition-colors duration-200">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest text-slate-500 dark:text-white/50 uppercase">
                <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#F59E0B]" />
                <span className="relative inline-flex items-center px-2 py-0.5 bg-amber-500/20 text-amber-300 font-bold text-[10px] clip-chamfer-btn">
                  <TacticalOutline variant="btn" className="text-amber-500/40" />
                  <span className="relative z-10">ALPHA</span>
                </span>
                <span>INORGA FESPATI JABAR 2026 · 7 KATEGORI RESMI · SIMULATOR 1 HARI</span>
              </div>
              <h1 className="font-display text-2xl lg:text-3xl font-bold tracking-wider text-slate-900 dark:text-white uppercase mt-0.5">
                KALKULATOR WAKTU &amp; <span className="text-[#FF4655]">LOGISTIK PERLOMBAAN</span>
              </h1>
              <p className="text-xs text-slate-600 dark:text-white/60 font-mono mt-0.5">
                Simulasi cerdas alur menembak, kapasitas bantalan, jadwal kronologis, dan anggaran turnamen panahan.
              </p>
            </div>

            {/* QUICK ACTIONS & PRESETS */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative hidden sm:flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-transparent clip-chamfer-btn">
                <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
                <span className="text-[10px] font-mono text-slate-500 dark:text-white/40 uppercase px-2 relative z-10">Preset:</span>
                <button
                  type="button"
                  onClick={() => applyPreset("default")}
                  className="relative z-10 px-2 py-1 text-[11px] font-mono font-bold uppercase text-slate-700 hover:text-slate-900 dark:text-white/70 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
                >
                  64 Peserta
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("compact")}
                  className="relative z-10 px-2 py-1 text-[11px] font-mono font-bold uppercase text-slate-700 hover:text-slate-900 dark:text-white/70 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
                >
                  32 Peserta
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("single_lane")}
                  className="relative z-10 px-2 py-1 text-[11px] font-mono font-bold uppercase text-slate-700 hover:text-slate-900 dark:text-white/70 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
                >
                  1 Lapangan
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyWhatsApp}
                className="relative group inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 hover:text-emerald-800 bg-emerald-100/80 hover:bg-emerald-200/90 border border-emerald-300/80 dark:border-transparent dark:text-emerald-400 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/60 clip-chamfer-btn transition-colors cursor-pointer"
                title="Salin Rundown Format WhatsApp"
              >
                <TacticalOutline variant="btn" className="text-emerald-600/40 dark:text-emerald-500/40 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                <Copy className="w-3.5 h-3.5 relative z-10" />
                <span className="hidden md:inline relative z-10">Salin WA</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="relative group inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 hover:text-slate-900 dark:text-white bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-transparent clip-chamfer-btn transition-colors cursor-pointer"
                title="Cetak atau Simpan PDF"
              >
                <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15 group-hover:text-slate-400 dark:group-hover:text-white/40" />
                <Printer className="w-3.5 h-3.5 relative z-10" />
                <span className="hidden md:inline relative z-10">Cetak PDF</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadJSON}
                className="relative group inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-700 hover:text-sky-800 bg-sky-100/80 hover:bg-sky-200/90 border border-sky-300/80 dark:border-transparent dark:text-sky-400 dark:bg-sky-950/40 dark:hover:bg-sky-900/60 clip-chamfer-btn transition-colors cursor-pointer"
                title="Unduh Konfigurasi Simulator JSON"
              >
                <TacticalOutline variant="btn" className="text-sky-600/40 dark:text-sky-500/40 group-hover:text-sky-600 dark:group-hover:text-sky-400" />
                <Download className="w-3.5 h-3.5 relative z-10" />
                <span className="hidden md:inline relative z-10">JSON</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-6">
        {/* ALPHA STATUS & INTEGRATION NOTICE BANNER */}
        <div className="relative mb-6 p-4 bg-amber-50 dark:bg-amber-950/25 border border-amber-200 dark:border-transparent clip-chamfer-card flex items-start gap-3.5 shadow-[0_0_20px_rgba(245,158,11,0.07)]">
          <TacticalOutline variant="card" className="text-amber-500/50" />
          <div className="relative p-2 bg-amber-500/10 clip-chamfer-btn flex-shrink-0 text-amber-400 mt-0.5">
            <TacticalOutline variant="btn" className="text-amber-500/30" />
            <ShieldAlert className="w-5 h-5 relative z-10" />
          </div>
          <div className="flex-1 text-xs font-mono relative z-10">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-amber-400 text-black clip-chamfer-btn">
                STATUS: TAHAP ALPHA
              </span>
              <span className="text-amber-800 dark:text-amber-300 font-bold uppercase tracking-wider">
                Eksperimental · Belum Terintegrasi Langsung ke Sistem Inti Sangsakala
              </span>
            </div>
            <p className="text-amber-950/80 dark:text-white/75 leading-relaxed text-[11px] sm:text-xs">
              Kalkulator dan simulator ini adalah purwarupa pra-turnamen independen (berdasarkan ketentuan resmi THB FORPROV FESPATI 2026) untuk membantu panitia mengestimasi waktu rambahan, puncak kapasitas bantalan, jadwal kronologis, dan kebutuhan logistik. <strong>Fitur ini masih dalam tahap Alpha dan belum terhubung secara otomatis ke database pendaftaran atlet, live scoring, maupun Controller Sangsakala.</strong> Hasil simulasi dapat diekspor mandiri (Salin WA / Cetak PDF / JSON) sebagai bahan perencanaan teknis panitia pelaksana.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ========================================================================= */}
          {/* LEFT PANEL: CONFIGURATION CONTROLS */}
          {/* ========================================================================= */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* SCENARIO & ELIMINATION SELECTOR */}
            <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-slate-200 dark:border-white/10 p-4 clip-chamfer-card shadow-sm">
              <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold uppercase text-[#FF4655] tracking-wider flex items-center gap-1.5">
                    <Layers className="w-4 h-4" /> Skenario Lapangan
                  </span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-[11px] font-mono text-slate-500 dark:text-white/50 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                </div>

                {/* Skenario B vs C */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <button
                    type="button"
                    onClick={() => updateState((p) => ({ ...p, scen: "C" }))}
                    className={`relative p-3 text-left clip-chamfer-btn transition-all cursor-pointer ${
                      state.scen === "C"
                        ? "bg-red-50 dark:bg-[#FF4655]/15 text-slate-900 dark:text-white border border-[#FF4655]/60 shadow-[0_0_15px_rgba(255,70,85,0.15)]"
                        : "bg-slate-100 dark:bg-white/5 text-slate-600 hover:text-slate-900 dark:text-white/60 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10"
                    }`}
                  >
                    <TacticalOutline
                      variant="btn"
                      className={state.scen === "C" ? "text-[#FF4655]" : "text-slate-300 dark:text-white/15"}
                    />
                    <div className="relative z-10">
                      <div className="text-xs font-bold font-mono uppercase">Skenario C</div>
                      <div className="text-[10px] text-slate-500 dark:text-white/50 mt-1 leading-tight">
                        2 Zona Paralel (Zona Pelajar 10-15m &amp; Zona Dewasa 30m)
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => updateState((p) => ({ ...p, scen: "B" }))}
                    className={`relative p-3 text-left clip-chamfer-btn transition-all cursor-pointer ${
                      state.scen === "B"
                        ? "bg-red-50 dark:bg-[#FF4655]/15 text-slate-900 dark:text-white border border-[#FF4655]/60 shadow-[0_0_15px_rgba(255,70,85,0.15)]"
                        : "bg-slate-100 dark:bg-white/5 text-slate-600 hover:text-slate-900 dark:text-white/60 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10"
                    }`}
                  >
                    <TacticalOutline
                      variant="btn"
                      className={state.scen === "B" ? "text-[#FF4655]" : "text-slate-300 dark:text-white/15"}
                    />
                    <div className="relative z-10">
                      <div className="text-xs font-bold font-mono uppercase">Skenario B</div>
                      <div className="text-[10px] text-slate-500 dark:text-white/50 mt-1 leading-tight">
                        1 Lapangan Sekuensial (U12 ➔ U15 ➔ Horsebow ➔ Jemparingan)
                      </div>
                    </div>
                  </button>
                </div>

                {/* Eliminasi Start */}
                <div className="mt-3 pt-3 border-t border-slate-200 dark:border-white/10">
                  <div className="text-[11px] font-mono text-slate-600 dark:text-white/60 uppercase mb-1.5 flex justify-between items-center">
                    <span>Eliminasi Mulai Dari:</span>
                    <span className="text-[#FF4655] font-bold">{state.elimStart} Besar</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {([16, 32, 64] as const).map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => updateState((p) => ({ ...p, elimStart: size }))}
                        className={`relative py-1.5 text-center text-xs font-mono font-bold uppercase clip-chamfer-btn transition-all cursor-pointer ${
                          state.elimStart === size
                            ? "bg-[#FF4655] text-white shadow-[0_0_12px_rgba(255,70,85,0.3)]"
                            : "bg-slate-100 dark:bg-white/5 text-slate-600 hover:text-slate-900 dark:text-white/60 dark:hover:text-white"
                        }`}
                      >
                        <TacticalOutline
                          variant="btn"
                          className={state.elimStart === size ? "text-[#FF4655]" : "text-slate-300 dark:text-white/15"}
                        />
                        <span className="relative z-10">{size} Besar</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-slate-400 dark:text-white/40 font-mono mt-1.5 italic">
                    {state.elimStart === 16 && "16 terbaik langsung masuk babak aduan head-to-head 2 seri."}
                    {state.elimStart === 32 && "32 besar kualifikasi masuk akumulasi skor (ranking), 16 besar aduan."}
                    {state.elimStart === 64 && "Semua 64 peserta lanjut babak 64 & 32 besar ranking, lalu aduan 16 besar."}
                  </p>
                </div>
              </div>
            </div>

            {/* ACCORDION 1: JAM & JEDA */}
            <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-slate-200 dark:border-white/10 clip-chamfer-card overflow-hidden shadow-sm">
              <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
              <button
                type="button"
                onClick={() => toggleSection("time")}
                className="w-full p-3.5 flex items-center justify-between text-left text-xs font-mono font-bold uppercase text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#FF4655]" />
                  <span>Jadwal Jam &amp; Jeda Shalat</span>
                </span>
                {openSections.time ? <ChevronDown className="w-4 h-4 text-slate-500 dark:text-white/50" /> : <ChevronRight className="w-4 h-4 text-slate-500 dark:text-white/50" />}
              </button>

              {openSections.time && (
                <div className="p-4 pt-1 border-t border-slate-200 dark:border-white/5 flex flex-col gap-2.5 text-xs font-mono">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[11px] block mb-1">Pendaftaran &amp; Check</label>
                      <input
                        type="time"
                        value={state.time.reg}
                        onChange={(e) => updateState((p) => ({ ...p, time: { ...p.time, reg: e.target.value } }))}
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2.5 py-1.5 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[11px] block mb-1">Pembukaan Acara</label>
                      <input
                        type="time"
                        value={state.time.open}
                        onChange={(e) => updateState((p) => ({ ...p, time: { ...p.time, open: e.target.value } }))}
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2.5 py-1.5 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[11px] block mb-1">Mulai Tembak (Kual)</label>
                      <input
                        type="time"
                        value={state.time.start}
                        onChange={(e) => updateState((p) => ({ ...p, time: { ...p.time, start: e.target.value } }))}
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2.5 py-1.5 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[11px] block mb-1">Batas Selesai Event</label>
                      <input
                        type="time"
                        value={state.time.limit}
                        onChange={(e) => updateState((p) => ({ ...p, time: { ...p.time, limit: e.target.value } }))}
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2.5 py-1.5 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[11px] block mb-1">Waktu ISHOMA (Dzuhur)</label>
                      <input
                        type="time"
                        value={state.time.ishoma}
                        onChange={(e) => updateState((p) => ({ ...p, time: { ...p.time, ishoma: e.target.value } }))}
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2.5 py-1.5 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[11px] block mb-1">Durasi ISHOMA (menit)</label>
                      <input
                        type="number"
                        min="15"
                        max="120"
                        value={state.time.ishomaDur}
                        onChange={(e) => updateState((p) => ({ ...p, time: { ...p.time, ishomaDur: Number(e.target.value) } }))}
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2.5 py-1.5 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[11px] block mb-1">Masuk Waktu Ashar</label>
                      <input
                        type="time"
                        value={state.time.ashar}
                        onChange={(e) => updateState((p) => ({ ...p, time: { ...p.time, ashar: e.target.value } }))}
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2.5 py-1.5 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[11px] block mb-1">Jeda Ashar (menit)</label>
                      <input
                        type="number"
                        min="5"
                        max="60"
                        value={state.time.asharDur}
                        onChange={(e) => updateState((p) => ({ ...p, time: { ...p.time, asharDur: Number(e.target.value) } }))}
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2.5 py-1.5 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[11px] block mb-1">Toleransi Geser (mnt)</label>
                      <input
                        type="number"
                        min="0"
                        max="30"
                        value={state.time.tol}
                        onChange={(e) => updateState((p) => ({ ...p, time: { ...p.time, tol: Number(e.target.value) } }))}
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2.5 py-1.5 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[11px] block mb-1">Durasi UPP Medali (mnt)</label>
                      <input
                        type="number"
                        min="15"
                        max="90"
                        value={state.time.upp}
                        onChange={(e) => updateState((p) => ({ ...p, time: { ...p.time, upp: Number(e.target.value) } }))}
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2.5 py-1.5 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ACCORDION 2: LAPANGAN & PETUGAS */}
            <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-slate-200 dark:border-white/10 clip-chamfer-card overflow-hidden shadow-sm">
              <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
              <button
                type="button"
                onClick={() => toggleSection("field")}
                className="w-full p-3.5 flex items-center justify-between text-left text-xs font-mono font-bold uppercase text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#FF4655]" />
                  <span>Kapasitas Bantalan &amp; Petugas</span>
                </span>
                {openSections.field ? <ChevronDown className="w-4 h-4 text-slate-500 dark:text-white/50" /> : <ChevronRight className="w-4 h-4 text-slate-500 dark:text-white/50" />}
              </button>

              {openSections.field && (
                <div className="p-4 pt-1 border-t border-slate-200 dark:border-white/5 flex flex-col gap-2.5 text-xs font-mono">
                  <div>
                    <div className="flex justify-between text-slate-600 dark:text-white/60 text-[11px] mb-1">
                      <span>Bantalan per Lapangan / Zona:</span>
                      <span className="text-slate-900 dark:text-white font-bold">{state.field.butt} Bantalan</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="60"
                      step="2"
                      value={state.field.butt}
                      onChange={(e) => updateState((p) => ({ ...p, field: { ...p.field, butt: Number(e.target.value) } }))}
                      className="w-full accent-[#FF4655]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[11px] block mb-1">Rasio Wasit / Scorer</label>
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-500 dark:text-white/50 text-[11px]">1 scorer :</span>
                        <input
                          type="number"
                          min="1"
                          max="4"
                          value={state.field.perScorer}
                          onChange={(e) => updateState((p) => ({ ...p, field: { ...p.field, perScorer: Number(e.target.value) } }))}
                          className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                        />
                        <span className="text-slate-500 dark:text-white/50 text-[11px]">bant</span>
                      </div>
                    </div>

                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[11px] block mb-1">Kecepatan Jalan (m/dtk)</label>
                      <input
                        type="number"
                        step="0.1"
                        min="0.5"
                        max="2.0"
                        value={state.field.speed}
                        onChange={(e) => updateState((p) => ({ ...p, field: { ...p.field, speed: Number(e.target.value) } }))}
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2.5 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ACCORDION 3: SIKLUS RAMBAHAN */}
            <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-slate-200 dark:border-white/10 clip-chamfer-card overflow-hidden shadow-sm">
              <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
              <button
                type="button"
                onClick={() => toggleSection("cycle")}
                className="w-full p-3.5 flex items-center justify-between text-left text-xs font-mono font-bold uppercase text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>Parameter Siklus Rambahan</span>
                </span>
                {openSections.cycle ? <ChevronDown className="w-4 h-4 text-slate-500 dark:text-white/50" /> : <ChevronRight className="w-4 h-4 text-slate-500 dark:text-white/50" />}
              </button>

              {openSections.cycle && (
                <div className="p-4 pt-1 border-t border-slate-200 dark:border-white/5 grid grid-cols-2 gap-2 text-xs font-mono">
                  <div>
                    <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Line-in + Aba (dtk)</label>
                    <input
                      type="number"
                      min="10"
                      value={state.cycle.line}
                      onChange={(e) => updateState((p) => ({ ...p, cycle: { ...p.cycle, line: Number(e.target.value) } }))}
                      className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Jeda Antar Seri (dtk)</label>
                    <input
                      type="number"
                      min="15"
                      value={state.cycle.gap}
                      onChange={(e) => updateState((p) => ({ ...p, cycle: { ...p.cycle, gap: Number(e.target.value) } }))}
                      className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Briefing Kualifikasi (mnt)</label>
                    <input
                      type="number"
                      min="5"
                      value={state.cycle.brief}
                      onChange={(e) => updateState((p) => ({ ...p, cycle: { ...p.cycle, brief: Number(e.target.value) } }))}
                      className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Rekap Skor Kual (mnt)</label>
                    <input
                      type="number"
                      min="10"
                      value={state.cycle.recap}
                      onChange={(e) => updateState((p) => ({ ...p, cycle: { ...p.cycle, recap: Number(e.target.value) } }))}
                      className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Transisi Eliminasi (mnt)</label>
                    <input
                      type="number"
                      min="3"
                      value={state.cycle.trans}
                      onChange={(e) => updateState((p) => ({ ...p, cycle: { ...p.cycle, trans: Number(e.target.value) } }))}
                      className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Buffer Shoot-off (mnt)</label>
                    <input
                      type="number"
                      min="1"
                      value={state.cycle.so}
                      onChange={(e) => updateState((p) => ({ ...p, cycle: { ...p.cycle, so: Number(e.target.value) } }))}
                      className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Pindah Garis (mnt)</label>
                    <input
                      type="number"
                      min="5"
                      value={state.cycle.moveLine}
                      onChange={(e) => updateState((p) => ({ ...p, cycle: { ...p.cycle, moveLine: Number(e.target.value) } }))}
                      className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Ganti Face Mega (mnt)</label>
                    <input
                      type="number"
                      min="5"
                      value={state.cycle.face}
                      onChange={(e) => updateState((p) => ({ ...p, cycle: { ...p.cycle, face: Number(e.target.value) } }))}
                      className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm focus:border-[#FF4655] outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* ACCORDION 4: KUOTA 7 KATEGORI */}
            <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-slate-200 dark:border-white/10 clip-chamfer-card overflow-hidden shadow-sm">
              <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
              <button
                type="button"
                onClick={() => toggleSection("categories")}
                className="w-full p-3.5 flex items-center justify-between text-left text-xs font-mono font-bold uppercase text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-400" />
                  <span>Kuota &amp; Waktu Skoring 7 Kategori</span>
                </span>
                {openSections.categories ? <ChevronDown className="w-4 h-4 text-slate-500 dark:text-white/50" /> : <ChevronRight className="w-4 h-4 text-slate-500 dark:text-white/50" />}
              </button>

              {openSections.categories && (
                <div className="p-3 pt-1 border-t border-slate-200 dark:border-white/5 overflow-x-auto">
                  <table className="w-full text-[11px] font-mono border-collapse">
                    <thead>
                      <tr className="text-slate-600 dark:text-white/50 border-b border-slate-200 dark:border-white/10">
                        <th className="text-left py-1.5">Kategori</th>
                        <th className="text-right py-1.5">Peserta</th>
                        <th className="text-right py-1.5" title="Skoring per orang (detik)">Skor(s)</th>
                        <th className="text-right py-1.5" title="Cabut panah per orang (detik)">Cabut(s)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                      {OFFICIAL_CATEGORIES.map((c) => {
                        const cur = state.cats[c.id];
                        return (
                          <tr key={c.id}>
                            <td className="py-1 text-slate-800 dark:text-white/80 pr-2">{c.name}</td>
                            <td className="py-1 text-right">
                              <input
                                type="number"
                                min="4"
                                step="4"
                                value={cur.n}
                                onChange={(e) =>
                                  updateState((p) => ({
                                    ...p,
                                    cats: { ...p.cats, [c.id]: { ...cur, n: Number(e.target.value) } },
                                  }))
                                }
                                className="w-14 bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-1 py-0.5 text-right text-slate-900 dark:text-white font-mono text-xs rounded-sm outline-none"
                              />
                            </td>
                            <td className="py-1 text-right">
                              <input
                                type="number"
                                min="5"
                                value={cur.score}
                                onChange={(e) =>
                                  updateState((p) => ({
                                    ...p,
                                    cats: { ...p.cats, [c.id]: { ...cur, score: Number(e.target.value) } },
                                  }))
                                }
                                className="w-12 bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-1 py-0.5 text-right text-slate-900 dark:text-white font-mono text-xs rounded-sm outline-none"
                              />
                            </td>
                            <td className="py-1 text-right">
                              <input
                                type="number"
                                min="5"
                                value={cur.pull}
                                onChange={(e) =>
                                  updateState((p) => ({
                                    ...p,
                                    cats: { ...p.cats, [c.id]: { ...cur, pull: Number(e.target.value) } },
                                  }))
                                }
                                className="w-12 bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-1 py-0.5 text-right text-slate-900 dark:text-white font-mono text-xs rounded-sm outline-none"
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* ACCORDION 5: LOGISTIK & ANGGARAN */}
            <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-slate-200 dark:border-white/10 clip-chamfer-card overflow-hidden shadow-sm">
              <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
              <button
                type="button"
                onClick={() => toggleSection("logistics")}
                className="w-full p-3.5 flex items-center justify-between text-left text-xs font-mono font-bold uppercase text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-yellow-500 dark:text-yellow-400" />
                  <span>Parameter Logistik &amp; Honor Panitia</span>
                </span>
                {openSections.logistics ? <ChevronDown className="w-4 h-4 text-slate-500 dark:text-white/50" /> : <ChevronRight className="w-4 h-4 text-slate-500 dark:text-white/50" />}
              </button>

              {openSections.logistics && (
                <div className="p-4 pt-1 border-t border-slate-200 dark:border-white/5 flex flex-col gap-2.5 text-xs font-mono">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Cadangan Target Face (%)</label>
                      <input
                        type="number"
                        min="10"
                        max="50"
                        value={state.logistics.targetFaceBufferPct}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            logistics: { ...p.logistics, targetFaceBufferPct: Number(e.target.value) },
                          }))
                        }
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Honor Scorer/Hari (Rp)</label>
                      <input
                        type="number"
                        step="25000"
                        value={state.logistics.honorScorerPerDay}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            logistics: { ...p.logistics, honorScorerPerDay: Number(e.target.value) },
                          }))
                        }
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Harga Face Ring 6 (Rp)</label>
                      <input
                        type="number"
                        step="1000"
                        value={state.logistics.priceRing6}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            logistics: { ...p.logistics, priceRing6: Number(e.target.value) },
                          }))
                        }
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Harga Mega Mendung (Rp)</label>
                      <input
                        type="number"
                        step="1000"
                        value={state.logistics.priceMegaMendung}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            logistics: { ...p.logistics, priceMegaMendung: Number(e.target.value) },
                          }))
                        }
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Konsumsi/Porsi (Rp)</label>
                      <input
                        type="number"
                        step="5000"
                        value={state.logistics.mealPerPerson}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            logistics: { ...p.logistics, mealPerPerson: Number(e.target.value) },
                          }))
                        }
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-slate-600 dark:text-white/60 text-[10px] block mb-0.5">Panitia Non-Scorer (org)</label>
                      <input
                        type="number"
                        min="5"
                        value={state.logistics.extraCommittee}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            logistics: { ...p.logistics, extraCommittee: Number(e.target.value) },
                          }))
                        }
                        className="w-full bg-slate-50 dark:bg-[#080B10] border border-slate-300 dark:border-white/15 px-2 py-1 text-slate-900 dark:text-white font-mono text-xs rounded-sm outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT PANEL: HUD METRICS & OUTPUT TABS */}
          {/* ========================================================================= */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* KPI HUD METRICS CARDS */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* Card 1: Waktu Selesai & Limit */}
              <div
                className={`relative p-4 clip-chamfer-card transition-all border ${
                  isOverLimit
                    ? "bg-amber-500/10 border-amber-300 dark:border-amber-500/30 text-amber-900 dark:text-amber-200"
                    : "bg-emerald-500/10 border-emerald-300 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-200"
                }`}
              >
                <TacticalOutline
                  variant="card"
                  className={isOverLimit ? "text-amber-500/50" : "text-emerald-500/50"}
                />
                <div className="relative z-10">
                  <div className={`text-[10px] font-mono uppercase tracking-wider font-semibold ${isOverLimit ? "text-amber-800 dark:text-amber-300/80" : "text-emerald-800 dark:text-emerald-300/80"}`}>
                    Selesai UPP / Batas
                  </div>
                  <div className="font-display text-3xl font-bold mt-1 text-slate-900 dark:text-white tracking-tight">
                    {toHHMM(result.end)}
                  </div>
                  <div className="text-[11px] font-mono mt-1 flex items-center gap-1.5 font-bold">
                    <span
                      className={`inline-block w-2 h-2 rounded-full ${
                        isOverLimit ? "bg-amber-500 dark:bg-amber-400 animate-pulse" : "bg-emerald-600 dark:bg-emerald-400"
                      }`}
                    />
                    <span className={isOverLimit ? "text-amber-900 dark:text-amber-300" : "text-emerald-900 dark:text-emerald-300"}>
                      {isOverLimit
                        ? `Lewat batas ${Math.round(result.over)} mnt`
                        : `Muat 1 hari (-${Math.round(-result.over)} mnt)`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 2: Durasi Tembak Tuntas */}
              <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-white/10 p-4 clip-chamfer-card shadow-sm">
                <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
                <div className="relative z-10">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-white/50">
                    Tembak Tuntas
                  </div>
                  <div className="font-display text-3xl font-bold mt-1 text-slate-900 dark:text-white tracking-tight">
                    {toHHMM(result.shootEnd)}
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-white/50 mt-1">
                    Durasi {formatDuration(result.shootEnd - toMinutes(state.time.start))}
                  </div>
                </div>
              </div>

              {/* Card 3: Bantalan Disiapkan vs Puncak */}
              <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-white/10 p-4 clip-chamfer-card shadow-sm">
                <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
                <div className="relative z-10">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-white/50">
                    Bantalan Disiapkan
                  </div>
                  <div className="font-display text-3xl font-bold mt-1 text-slate-900 dark:text-white tracking-tight">
                    {result.preparedButt}
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-white/50 mt-1">
                    Puncak terpakai: <span className="text-[#FF4655] font-bold">{result.peakButt}</span>
                  </div>
                </div>
              </div>

              {/* Card 4: Kebutuhan Scorer */}
              <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-white/10 p-4 clip-chamfer-card shadow-sm">
                <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
                <div className="relative z-10">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-white/50">
                    Scorer Minimal
                  </div>
                  <div className="font-display text-3xl font-bold mt-1 text-slate-900 dark:text-white tracking-tight">
                    {result.minScorers} Wasit
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-white/50 mt-1">
                    Rasio 1 : {state.field.perScorer} bantalan
                  </div>
                </div>
              </div>
            </div>

            {/* ALERT NOTIFICATIONS */}
            {result.notes.length > 0 && (
              <div className="flex flex-col gap-2">
                {result.notes.map((n, i) => (
                  <div
                    key={i}
                    className={`px-3.5 py-2.5 text-xs font-mono border-l-4 clip-chamfer-btn flex items-start gap-2.5 ${
                      n.warn
                        ? "bg-amber-50 dark:bg-amber-950/30 border-amber-500 text-amber-950 dark:text-amber-200"
                        : "bg-sky-50 dark:bg-blue-950/40 border-sky-500 text-sky-950 dark:text-blue-200"
                    }`}
                  >
                    <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span className="font-medium">{n.t}</span>
                  </div>
                ))}
              </div>
            )}

            {/* TAB SELECTOR */}
            <div className="border-b border-slate-200 dark:border-white/10 flex items-center gap-2 overflow-x-auto pb-1">
              {[
                { id: "gantt", label: "Timeline & Gantt", icon: Clock },
                { id: "rundown", label: "Rundown Acara", icon: Calendar },
                { id: "categories", label: "Hitungan Kategori", icon: Target },
                { id: "logistics", label: "Logistik & Anggaran", icon: Boxes },
                { id: "rules", label: "Regulasi THB", icon: Award },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "border-[#FF4655] text-slate-900 dark:text-white bg-slate-100 dark:bg-white/5"
                        : "border-transparent text-slate-500 dark:text-white/50 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5"
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#FF4655]" : "text-slate-400 dark:text-white/40"}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: GANTT CHART TIMELINE */}
            {activeTab === "gantt" && (
              <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-white/10 p-4 clip-chamfer-card shadow-sm flex flex-col gap-4">
                <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-600 dark:text-white/60">Garis vertikal amber menandai batas waktu selesai ({state.time.limit})</span>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-700 dark:text-white/80">
                    <span className="flex items-center gap-1.5"><i className="w-3 h-2 bg-[#FF4655] inline-block" /> Kualifikasi</span>
                    <span className="flex items-center gap-1.5"><i className="w-3 h-2 bg-[#9E2E3A] inline-block" /> Eliminasi</span>
                    <span className="flex items-center gap-1.5"><i className="w-3 h-2 bg-slate-900 dark:bg-white inline-block" /> Final / UPP</span>
                    <span className="flex items-center gap-1.5"><i className="w-3 h-2 bg-amber-400 inline-block" /> Shalat</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <div className="min-w-[800px] relative font-mono text-xs">
                    {/* Time Axis Ticks */}
                    <div className="relative h-6 border-b border-slate-200 dark:border-white/10 ml-36">
                      {hoursTicks.map((h) => (
                        <span
                          key={h}
                          className="absolute top-0 text-[10px] text-slate-500 dark:text-white/40 -translate-x-1/2"
                          style={{ left: `${getPercentX(h)}%` }}
                        >
                          {toHHMM(h)}
                        </span>
                      ))}
                    </div>

                    {/* Lanes */}
                    {result.lanes.map((l, lIdx) => {
                      const evs = result.events.filter((e) => e.lane === l.name);
                      return (
                        <div key={lIdx} className="flex items-stretch border-b border-slate-200 dark:border-white/5 py-1">
                          <div className="w-36 flex-shrink-0 text-[11px] font-bold text-slate-800 dark:text-white/70 py-2 pr-2 truncate">
                            {l.name}
                          </div>
                          <div className="flex-1 relative h-11 bg-slate-50/50 dark:bg-white/[0.02]">
                            {/* Grid Lines */}
                            {hoursTicks.map((h) => (
                              <span
                                key={h}
                                className="absolute top-0 bottom-0 w-px bg-slate-200 dark:bg-white/5"
                                style={{ left: `${getPercentX(h)}%` }}
                              />
                            ))}

                            {/* Limit Line */}
                            <span
                              className="absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_8px_#F59E0B] z-10"
                              style={{ left: `${getPercentX(result.limit)}%` }}
                              title={`Batas Waktu Selesai: ${state.time.limit}`}
                            />

                            {/* Events Bars */}
                            {evs.map((e, eIdx) => {
                              const leftPct = getPercentX(e.s);
                              const widthPct = Math.max(getPercentX(e.e) - leftPct, 0.5);

                              let barBg = "bg-slate-300 dark:bg-white/20 text-slate-900 dark:text-white";
                              if (e.type === "qual") barBg = "bg-[#FF4655] text-white shadow-[0_0_8px_rgba(255,70,85,0.4)]";
                              else if (e.type === "elim") barBg = "bg-[#9E2E3A] text-white";
                              else if (e.type === "final" || e.type === "upp") barBg = "bg-slate-900 text-white dark:bg-white dark:text-black font-bold";
                              else if (e.type === "break") barBg = "bg-amber-400 text-slate-950 font-bold";
                              else if (e.type === "move" || e.type === "prep" || e.type === "recap") barBg = "bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-white/70";

                              return (
                                <div
                                  key={eIdx}
                                  className={`absolute top-1.5 h-8 px-1.5 flex items-center text-[10px] truncate clip-chamfer-btn ${barBg}`}
                                  style={{
                                    left: `${leftPct}%`,
                                    width: `${widthPct}%`,
                                  }}
                                  title={`${toHHMM(e.s)} - ${toHHMM(e.e)} (${Math.round(e.dur)} mnt)\n${e.label}${e.fmt ? `\n${e.fmt}` : ""}`}
                                >
                                  {widthPct > 3 ? (
                                    <span className="truncate">
                                      {e.type === "break" ? e.label.split(" ")[0] : e.label}
                                    </span>
                                  ) : null}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: RUNDOWN ACARA */}
            {activeTab === "rundown" && (
              <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-white/10 clip-chamfer-card overflow-hidden shadow-sm">
                <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
                <div className="p-3 bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-700 dark:text-white/70">
                    Total {result.events.length} Agenda · Urut Berdasarkan Jam
                  </span>
                  <span className="text-slate-500 dark:text-white/50">
                    Skenario {state.scen === "C" ? "C (2 Zona Paralel)" : "B (1 Lapangan)"}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs font-mono border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-white/10 text-slate-700 dark:text-white/50 bg-slate-100 dark:bg-[#0C1017]">
                        <th className="py-2.5 px-3 text-left w-12">No</th>
                        <th className="py-2.5 px-3 text-left w-32">Waktu</th>
                        <th className="py-2.5 px-3 text-left w-40">Lajur</th>
                        <th className="py-2.5 px-3 text-left">Kegiatan / Agenda</th>
                        <th className="py-2.5 px-3 text-right w-20">Durasi</th>
                        <th className="py-2.5 px-3 text-right w-20">Bantalan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                      {result.events.map((ev, idx) => {
                        const isBreak = ev.type === "break";
                        const isFinal = ev.type === "final" || ev.type === "upp";
                        return (
                          <tr
                            key={idx}
                            className={`hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors ${
                              isBreak
                                ? "bg-amber-50 dark:bg-amber-950/20 text-amber-900 dark:text-amber-200"
                                : isFinal
                                ? "bg-slate-100/70 dark:bg-white/[0.05] text-slate-900 dark:text-white font-bold"
                                : "text-slate-800 dark:text-white/80"
                            }`}
                          >
                            <td className="py-2 px-3 text-slate-500 dark:text-white/40">{idx + 1}</td>
                            <td className="py-2 px-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                              {toHHMM(ev.s)} – {toHHMM(ev.e)}
                            </td>
                            <td className="py-2 px-3">
                              <span className="relative inline-flex items-center px-2 py-0.5 text-[10px] bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-transparent clip-chamfer-btn text-slate-800 dark:text-white/70 font-mono">
                                <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
                                <span className="relative z-10">{ev.lane}</span>
                              </span>
                            </td>
                            <td className="py-2 px-3">
                              <div className="font-semibold text-slate-900 dark:text-white">{ev.label}</div>
                              {ev.fmt && <div className="text-[11px] text-slate-500 dark:text-white/50 mt-0.5">{ev.fmt}</div>}
                            </td>
                            <td className="py-2 px-3 text-right text-slate-700 dark:text-white/70">
                              {Math.round(ev.dur)} mnt
                            </td>
                            <td className="py-2 px-3 text-right">
                              {ev.butt > 0 ? (
                                <span className="font-bold text-[#FF4655]">{ev.butt}</span>
                              ) : (
                                <span className="text-slate-400 dark:text-white/30">–</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: HITUNGAN PER KATEGORI */}
            {activeTab === "categories" && (
              <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-white/10 clip-chamfer-card overflow-hidden shadow-sm">
                <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
                <div className="p-3 bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-white/70">
                  Rincian Durasi Tembak Murni per Kategori (di luar jeda Ishoma &amp; Ashar)
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs font-mono border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-white/10 text-slate-700 dark:text-white/50 bg-slate-100 dark:bg-[#0C1017]">
                        <th className="py-2.5 px-3 text-left">Kategori</th>
                        <th className="py-2.5 px-3 text-right">Siklus Kual</th>
                        <th className="py-2.5 px-3 text-right">Siklus Aduan</th>
                        <th className="py-2.5 px-3 text-right">Bantalan</th>
                        <th className="py-2.5 px-3 text-right">Kualifikasi</th>
                        <th className="py-2.5 px-3 text-right">Eliminasi s.d Final</th>
                        <th className="py-2.5 px-3 text-right text-[#FF4655]">Total Durasi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                      {result.catSummaries.map((cat) => (
                        <tr key={cat.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.03]">
                          <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white">{cat.name}</td>
                          <td className="py-2.5 px-3 text-right text-slate-600 dark:text-white/70">
                            {(Math.round(cat.qualCycleMin * 10) / 10).toFixed(1)} mnt
                          </td>
                          <td className="py-2.5 px-3 text-right text-slate-600 dark:text-white/70">
                            {(Math.round(cat.elimCycleMin * 10) / 10).toFixed(1)} mnt
                          </td>
                          <td className="py-2.5 px-3 text-right text-slate-800 dark:text-white/80">{cat.qualButt}</td>
                          <td className="py-2.5 px-3 text-right text-slate-600 dark:text-white/70">
                            {Math.round(cat.qualDurMin)} mnt
                          </td>
                          <td className="py-2.5 px-3 text-right text-slate-600 dark:text-white/70">
                            {Math.round(cat.elimDurMin)} mnt
                          </td>
                          <td className="py-2.5 px-3 text-right font-bold text-slate-900 dark:text-white">
                            {Math.round(cat.totalDurMin)} mnt
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 4: LOGISTIK & ANGGARAN */}
            {activeTab === "logistics" && (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-white/10 p-4 clip-chamfer-card shadow-sm">
                    <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
                    <div className="relative z-10">
                      <div className="text-[10px] font-mono uppercase text-slate-500 dark:text-white/50">Target Face Ring 6 (45cm)</div>
                      <div className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        {result.logisticsSummary.ring6Needed} Lembar
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-white/50 mt-1">
                        Rp {result.logisticsSummary.ring6Cost.toLocaleString("id-ID")}
                      </div>
                    </div>
                  </div>

                  <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-white/10 p-4 clip-chamfer-card shadow-sm">
                    <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
                    <div className="relative z-10">
                      <div className="text-[10px] font-mono uppercase text-slate-500 dark:text-white/50">Target Face Mega Mendung</div>
                      <div className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        {result.logisticsSummary.megaMendungNeeded} Lembar
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-white/50 mt-1">
                        Rp {result.logisticsSummary.megaMendungCost.toLocaleString("id-ID")}
                      </div>
                    </div>
                  </div>

                  <div className="relative bg-red-50/50 dark:bg-[#121820] border border-red-200 dark:border-white/10 p-4 clip-chamfer-card shadow-sm">
                    <TacticalOutline variant="card" className="text-[#FF4655]/40" />
                    <div className="relative z-10">
                      <div className="text-[10px] font-mono uppercase text-[#FF4655] font-bold">Total Anggaran Operasional</div>
                      <div className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        Rp {result.logisticsSummary.grandTotalEstimatedBudget.toLocaleString("id-ID")}
                      </div>
                      <div className="text-[11px] font-mono text-slate-600 dark:text-white/50 mt-1">
                        Target face + Honor wasit + Konsumsi
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-white/10 p-4 clip-chamfer-card shadow-sm">
                  <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
                  <div className="relative z-10">
                    <h3 className="text-xs font-mono font-bold uppercase text-slate-900 dark:text-white tracking-wider mb-3">
                      Rincian Kebutuhan Logistik &amp; SDM Pertandingan
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                      <div className="relative p-3 bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-transparent clip-chamfer-btn flex flex-col gap-1.5">
                        <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
                        <div className="relative z-10 flex flex-col gap-1.5">
                          <div className="text-slate-700 dark:text-white/60 font-semibold uppercase text-[11px]">Bantalan &amp; Sasaran:</div>
                          <div className="flex justify-between text-slate-700 dark:text-white/80">
                            <span>Bantalan Disiapkan:</span>
                            <span className="font-bold text-slate-900 dark:text-white">{result.preparedButt} buah</span>
                          </div>
                          <div className="flex justify-between text-slate-700 dark:text-white/80">
                            <span>Puncak Bantalan Aktif:</span>
                            <span className="font-bold text-[#FF4655]">{result.peakButt} buah</span>
                          </div>
                          <div className="flex justify-between text-slate-700 dark:text-white/80">
                            <span>Target Face Ring 6 (45cm):</span>
                            <span className="font-bold text-slate-900 dark:text-white">{result.logisticsSummary.ring6Needed} lbr</span>
                          </div>
                          <div className="flex justify-between text-slate-700 dark:text-white/80">
                            <span>Target Face Mega Mendung (100cm):</span>
                            <span className="font-bold text-slate-900 dark:text-white">{result.logisticsSummary.megaMendungNeeded} lbr</span>
                          </div>
                        </div>
                      </div>

                      <div className="relative p-3 bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-transparent clip-chamfer-btn flex flex-col gap-1.5">
                        <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
                        <div className="relative z-10 flex flex-col gap-1.5">
                          <div className="text-slate-700 dark:text-white/60 font-semibold uppercase text-[11px]">Wasit, Medali &amp; Konsumsi:</div>
                          <div className="flex justify-between text-slate-700 dark:text-white/80">
                            <span>Scorer / Wasit Lapangan:</span>
                            <span className="font-bold text-slate-900 dark:text-white">{result.minScorers} orang</span>
                          </div>
                          <div className="flex justify-between text-slate-700 dark:text-white/80">
                            <span>Honor Scorer/Wasit:</span>
                            <span className="font-bold text-slate-900 dark:text-white">Rp {result.logisticsSummary.totalScorerHonor.toLocaleString("id-ID")}</span>
                          </div>
                          <div className="flex justify-between text-slate-700 dark:text-white/80">
                            <span>Konsumsi (Makan + Snack):</span>
                            <span className="font-bold text-slate-900 dark:text-white">{result.logisticsSummary.totalMeals} porsi (Rp {result.logisticsSummary.totalMealCost.toLocaleString("id-ID")})</span>
                          </div>
                          <div className="flex justify-between text-slate-700 dark:text-white/80">
                            <span>Medali Resmi (7 Kategori):</span>
                            <span className="font-bold text-slate-900 dark:text-white">7 Set (Emas, Perak, Perunggu)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: REGULASI THB TERKUNCI */}
            {activeTab === "rules" && (
              <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-white/10 clip-chamfer-card overflow-hidden shadow-sm">
                <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
                <div className="p-3 bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-white/70">
                  Parameter Regulasi Resmi Technical Handbook (THB) FORPROV FESPATI Jabar 2026
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                    <div className="relative p-3 bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-transparent clip-chamfer-btn flex justify-between">
                      <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
                      <span className="text-slate-600 dark:text-white/60 relative z-10">Skema Bantalan Kualifikasi:</span>
                      <span className="font-bold text-slate-900 dark:text-white relative z-10">ABC · 3 orang / bantalan</span>
                    </div>
                    <div className="relative p-3 bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-transparent clip-chamfer-btn flex justify-between">
                      <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
                      <span className="text-slate-600 dark:text-white/60 relative z-10">Skema Bantalan Eliminasi:</span>
                      <span className="font-bold text-slate-900 dark:text-white relative z-10">AB · 2 orang / bantalan</span>
                    </div>
                    <div className="relative p-3 bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-transparent clip-chamfer-btn flex justify-between">
                      <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
                      <span className="text-slate-600 dark:text-white/60 relative z-10">Babak 64 &amp; 32 Besar:</span>
                      <span className="font-bold text-slate-900 dark:text-white relative z-10">Akumulasi Skor (Ranking THB 2.1)</span>
                    </div>
                    <div className="relative p-3 bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-transparent clip-chamfer-btn flex justify-between">
                      <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
                      <span className="text-slate-600 dark:text-white/60 relative z-10">Babak 16 Besar s.d Semifinal:</span>
                      <span className="font-bold text-slate-900 dark:text-white relative z-10">Aduan Head-to-Head (2 Seri)</span>
                    </div>
                    <div className="relative p-3 bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-transparent clip-chamfer-btn flex justify-between">
                      <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
                      <span className="text-slate-600 dark:text-white/60 relative z-10">Perebutan Emas &amp; Perunggu:</span>
                      <span className="font-bold text-slate-900 dark:text-white relative z-10">1 Seri (Final Tembak Penuh)</span>
                    </div>
                    <div className="relative p-3 bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-transparent clip-chamfer-btn flex justify-between">
                      <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/15" />
                      <span className="text-slate-600 dark:text-white/60 relative z-10">Shoot-off Skor Seri:</span>
                      <span className="font-bold text-slate-900 dark:text-white relative z-10">1 Panah · 20 Detik</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
