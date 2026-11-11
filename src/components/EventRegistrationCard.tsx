"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { EventData, getEventPhase, EventPhaseInfo } from "@/lib/data";
import { ArrowRight, Trophy, Zap, Copy, Check, ShieldCheck, Lock, Award } from "lucide-react";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";

interface EventRegistrationCardProps {
  event: EventData;
}

export default function EventRegistrationCard({ event }: EventRegistrationCardProps) {
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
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

  const copyBankNumber = (num: string) => {
    navigator.clipboard.writeText(num);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative bg-white dark:bg-[#121820] border border-slate-200 dark:border-white/10 clip-chamfer-card sticky top-24 shadow-xl overflow-hidden">
      <TacticalOutline variant="card" className="text-slate-300 dark:text-white/15" />
      <div className="p-6 sm:p-7 flex flex-col justify-between space-y-6">
        {/* Card Header */}
        <div className="border-b border-white/10 pb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono text-[#FF4655] tracking-widest uppercase font-bold">
              // 01_REGISTRATION_CONTROL
            </span>
            <span className="relative inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 dark:bg-white/5 text-[10px] font-mono tracking-widest uppercase font-bold text-slate-700 dark:text-white border border-slate-200 dark:border-transparent clip-chamfer-btn">
              <TacticalOutline variant="btn" className="text-white/20" />
              {event.isRegistrationLocked ? (
                <>
                  <span className="w-1.5 h-1.5 bg-amber-400" />
                  <span>DITUTUP SEMENTARA</span>
                </>
              ) : currentPhase.pulseClass ? (
                <>
                  <span className="w-1.5 h-1.5 bg-[#FF4655] animate-ping" />
                  <span>{currentPhase.label.toUpperCase()}</span>
                </>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 bg-emerald-400" />
                  <span>{currentPhase.label.toUpperCase()}</span>
                </>
              )}
            </span>
          </div>

          <h3 className="font-display uppercase text-2xl font-bold text-slate-900 dark:text-white tracking-wide">
            KATEGORI & BIAYA TANDING
          </h3>
        </div>

        {/* Categories List with Aesthetic Scrollbar */}
        <div className="space-y-2 max-h-[360px] overflow-y-auto pr-2 tactical-scrollbar">
          {event.categories
            .filter((cat) => !cat.isDemo || process.env.NEXT_PUBLIC_SHOW_DEMO === "true")
            .map((cat, idx) => {
              const genderLabel = cat.gender === "L" ? "L" : cat.gender === "P" ? "P" : "ALL";

              return (
                <div
                  key={cat.id}
                  className="group/item relative flex justify-between items-center bg-slate-50 dark:bg-[#0B0E14] border border-slate-200/80 dark:border-transparent p-3 clip-chamfer-btn transition-colors"
                >
                  <TacticalOutline variant="btn" className="text-slate-300 dark:text-white/5 group-hover/item:text-slate-400 dark:group-hover/item:text-white/25" />
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-slate-400 dark:text-white/30 w-4">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-white block">
                        {cat.name}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-slate-500 dark:text-white/40 mt-0.5">
                        <span>GENDER: {genderLabel}</span>
                        {cat.maxAge && <span>• MAX: {cat.maxAge} TH</span>}
                        {!cat.isOfficial && cat.targetFaceType && (
                          <span className="text-amber-400/90 font-semibold bg-amber-400/10 px-1 py-0.5 rounded-xs">
                            🎯 {cat.targetFaceType === "MEGA_MENDUNG" ? "Mega Mendung" : cat.targetFaceType === "RING_5" ? "Ring 5" : cat.targetFaceType === "RING_PUTA" ? "Ring Puta" : cat.targetFaceType === "PUTA" ? "Puta" : cat.targetFaceType === "BANDULAN" ? "Bandulan" : cat.targetFaceType === "ZHAMBY" ? "Zhamby (1 Poin)" : "Ring 6"}
                          </span>
                        )}
                        {!cat.isOfficial && cat.panahPerRambahan && (
                          <span className="text-emerald-400/80 bg-emerald-400/10 px-1 py-0.5 rounded-xs">
                            🏹 {cat.panahPerRambahan} Panah
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <span className="font-mono text-xs sm:text-sm font-bold text-[#FF4655] shrink-0">
                    Rp {cat.price.toLocaleString("id-ID")}
                  </span>
                </div>
              );
            })}
        </div>

        {/* Registration Actions & Status */}
        {isRegistrationClosed ? (
          <div className="space-y-4 pt-2">
            {currentPhase.phase === "bertanding" ? (
              <div className="relative bg-[#FF4655]/10 p-4 clip-chamfer-btn">
                <TacticalOutline variant="btn" className="text-[#FF4655]/40" />
                <div className="flex items-center gap-2 text-[#FF4655] font-bold text-xs font-mono uppercase mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#FF4655] animate-ping" />
                  <span>PERTANDINGAN SEDANG BERLANGSUNG 🏹</span>
                </div>
                <p className="text-xs text-amber-950/80 dark:text-white/70 font-sans leading-relaxed">
                  Hari ini adalah hari pelaksanaan {event.title}. Pantau perolehan skor langsung setiap bantalan di portal Live Score.
                </p>
              </div>
            ) : currentPhase.phase === "completed" ? (
              <div className="relative bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-transparent p-4 clip-chamfer-btn">
                <TacticalOutline variant="btn" className="text-white/15" />
                <div className="flex items-center gap-2 text-slate-800 dark:text-white font-bold text-xs font-mono uppercase mb-1">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span>EVENT TELAH SELESAI // ARCHIVED</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-white/60 font-sans leading-relaxed">
                  Pertandingan telah selesai. Arsip skor akhir dan klasemen medali dapat diakses melalui portal Live Score.
                </p>
              </div>
            ) : (
              <div className="relative bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-transparent p-4 clip-chamfer-btn">
                <TacticalOutline variant="btn" className="text-amber-500/40" />
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs font-mono uppercase mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  <span>PENDAFTARAN DITUTUP • PERSIAPAN PERTANDINGAN</span>
                </div>
                <p className="text-xs text-white/70 font-sans leading-relaxed">
                  Batas waktu pendaftaran telah berakhir. Panitia dan wasit FESPATI sedang melakukan verifikasi data peserta dan bagan aduan.
                </p>
              </div>
            )}

            {event.scoreUrl && (
              <a
                href={event.scoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 bg-[#FF4655] hover:bg-[#e03444] text-white text-xs font-bold uppercase tracking-widest clip-chamfer-btn shadow-lg shadow-red-950/50 transition-all cursor-pointer"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
                </span>
                <span>LIHAT LIVE SCORE & HASIL</span>
              </a>
            )}

            {event.skPemenangUrl && (
              <a
                href={event.skPemenangUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 text-amber-300 text-xs font-bold font-mono uppercase tracking-wider tactical-btn-chamfer-amber shadow-md shadow-amber-950/30 transition-all cursor-pointer"
              >
                <Award className="w-4 h-4 text-amber-400" />
                <span>Unduh SK Pemenang Resmi (PDF)</span>
              </a>
            )}
          </div>
        ) : event.isRegistrationLocked ? (
          <div className="space-y-4 pt-2">
            <div className="relative bg-amber-500/10 p-4 clip-chamfer-btn">
              <TacticalOutline variant="btn" className="text-amber-500/40" />
              <div className="relative z-10 flex items-center gap-2 text-amber-400 font-bold text-xs font-mono uppercase mb-1">
                <Lock className="w-3.5 h-3.5" />
                <span>PENDAFTARAN DIKUNCI SEMENTARA</span>
              </div>
              <p className="relative z-10 text-xs text-white/70 font-sans leading-relaxed">
                {event.registrationLockMessage || "Pendaftaran ditutup sementara khusus untuk malam ini. Silakan kunjungi kembali besok pagi."}
              </p>
            </div>

            <button
              type="button"
              disabled
              className="relative w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 bg-white/5 text-white/40 text-xs sm:text-sm font-mono font-bold uppercase tracking-widest clip-chamfer-btn cursor-not-allowed select-none"
            >
              <TacticalOutline variant="btn" className="text-white/10" />
              <Lock className="w-4 h-4 text-amber-400/80 relative z-10" />
              <span className="relative z-10">PENDAFTARAN DITUTUP SEMENTARA</span>
            </button>
          </div>
        ) : event.externalRegistrationUrl ? (
          <div className="space-y-4 pt-2">
            <div className="relative bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-transparent p-4 clip-chamfer-btn">
              <TacticalOutline variant="btn" className="text-white/15" />
              <p className="font-display uppercase text-sm font-bold text-slate-900 dark:text-white mb-1">
                PENDAFTARAN RESMI DARING
              </p>
              <p className="text-xs text-slate-600 dark:text-white/60 font-sans leading-relaxed">
                Pendaftaran pegiat, official, dan pelatih dilakukan secara kolektif berkoordinasi dengan KORMI Kota/Kabupaten masing-masing melalui portal resmi kejuaraan.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={event.externalRegistrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#FF4655] hover:bg-[#e03444] text-white text-xs sm:text-sm font-bold uppercase tracking-widest clip-chamfer-btn shadow-lg shadow-red-950/60 transition-all duration-200 cursor-pointer active:scale-95 text-center"
              >
                <span>Pendaftaran Kategori Utama (Softball Field)</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {event.slug === "formasprov-jabar-2026" && (
                <a
                  href="https://pendaftaran-eksebisi.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-amber-600 hover:bg-amber-500 text-white text-xs sm:text-sm font-bold uppercase tracking-widest clip-chamfer-btn shadow-lg shadow-amber-950/60 transition-all duration-200 cursor-pointer active:scale-95 text-center border border-amber-400/40"
                >
                  <span>Pendaftaran Kategori Eksebisi (Archery Field)</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-4 pt-2">
            <div className="relative bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-transparent p-4 clip-chamfer-btn">
              <TacticalOutline variant="btn" className="text-white/15" />
              <p className="font-display uppercase text-sm font-bold text-slate-900 dark:text-white mb-1">
                SIAP BERKOMPETISI?
              </p>
              <p className="text-xs text-white/60 font-sans leading-relaxed">
                Tersedia registrasi individu mandiri maupun pendaftaran kolektif klub panahan dengan sistem verifikasi digital otomatis.
              </p>
            </div>

            <Link
              href={`/checkout/registration?event=${event.slug}`}
              className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 bg-[#FF4655] hover:bg-[#e03444] text-white text-xs sm:text-sm font-bold uppercase tracking-widest clip-chamfer-btn shadow-lg shadow-red-950/60 transition-all duration-200 cursor-pointer active:scale-95"
            >
              <span>Lanjut ke Form Pendaftaran</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Bank Account Information (Disembunyikan jika metode pembayaran eksklusif PAYMENT_GATEWAY) */}
        {event.bankInfo && event.paymentMethod !== "PAYMENT_GATEWAY" && (
          <div className="border-t border-white/10 pt-4 space-y-3">
            <div>
              <span className="text-[10px] font-mono text-slate-500 dark:text-white/40 tracking-wider uppercase block mb-1">
                REKENING HIBAH KATEGORI UTAMA (SOFTBALL FIELD)
              </span>
              <div className="relative bg-slate-50 dark:bg-[#0B0E14] border border-slate-200 dark:border-transparent p-3 clip-chamfer-btn flex items-center justify-between">
                <TacticalOutline variant="btn" className="text-white/15" />
                <div>
                  <span className="text-xs font-bold font-mono text-slate-900 dark:text-white block">
                    {event.bankInfo.bank} - {event.bankInfo.accountNumber}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-white/50 block">
                    a.n {event.bankInfo.accountName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyBankNumber(event.bankInfo!.accountNumber)}
                  className="relative p-2 text-slate-600 hover:text-slate-900 dark:text-white/60 dark:hover:text-white bg-slate-200/60 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 clip-chamfer-btn transition-colors cursor-pointer"
                  title="Salin Rekening"
                >
                  <TacticalOutline variant="btn" className="text-white/15 hover:text-white/40" />
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {event.slug === "formasprov-jabar-2026" && (
              <div>
                <span className="text-[10px] font-mono text-amber-500/80 tracking-wider uppercase block mb-1">
                  REKENING HIBAH KATEGORI EKSEBISI (ARCHERY FIELD)
                </span>
                <div className="relative bg-amber-500/5 dark:bg-[#0B0E14] border border-amber-500/30 p-3 clip-chamfer-btn flex items-center justify-between">
                  <TacticalOutline variant="btn" className="text-amber-500/20" />
                  <div>
                    <span className="text-xs font-bold font-mono text-amber-500 dark:text-amber-400 block">
                      BCA - 0083641654
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-white/50 block">
                      a.n Iwan Setiawan • Konfirmasi: 0812-2145-2211
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyBankNumber("0083641654")}
                    className="relative p-2 text-amber-600 hover:text-amber-500 bg-amber-500/10 hover:bg-amber-500/20 clip-chamfer-btn transition-colors cursor-pointer"
                    title="Salin Rekening Eksebisi"
                  >
                    <TacticalOutline variant="btn" className="text-amber-500/30" />
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
