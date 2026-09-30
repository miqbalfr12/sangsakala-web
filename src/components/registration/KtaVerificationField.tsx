"use client";

import React, { useMemo, useState, useEffect } from "react";
import { checkKta, verifyKtaApi, type KtaVerificationResult } from "@/lib/kta";
import { ShieldCheck, AlertTriangle, XCircle, CheckCircle2, Info, UserCheck, Trash2 } from "lucide-react";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";

interface KtaVerificationFieldProps {
  id?: string;
  value: string;
  onChange: (val: string) => void;
  participantName: string;
  onApplyKtaName?: (name: string) => void;
  ktaLabel?: string;
}

export function KtaVerificationField({
  id = "noKta",
  value = "",
  onChange,
  participantName = "",
  onApplyKtaName,
  ktaLabel = "No. KTA FESPATI Garut",
}: KtaVerificationFieldProps) {
  const [asyncResult, setAsyncResult] = useState<KtaVerificationResult | null>(null);

  const syncResult = useMemo(() => {
    return checkKta(value, participantName);
  }, [value, participantName]);

  useEffect(() => {
    const cleanKta = (value || "").trim();
    if (!cleanKta || cleanKta === "-" || cleanKta === "--" || cleanKta === "0") {
      setAsyncResult(null);
      return;
    }

    const timer = setTimeout(() => {
      verifyKtaApi(cleanKta, participantName).then((res) => {
        setAsyncResult(res);
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [value, participantName]);

  const result = asyncResult || syncResult;

  return (
    <div className="space-y-3 p-4 sm:p-5 border border-white/15 bg-[#0B0E14] relative clip-chamfer-card">
      <TacticalOutline variant="card" className="text-white/10" />

      {/* Header & Notice Box */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#FF4655]" />
            <span>{ktaLabel}</span>
            <span className="text-[10px] text-white/50 font-normal bg-white/5 border border-white/10 px-1.5 py-0.5">
              KHUSUS ANGGOTA GARUT
            </span>
          </label>

          {/* Quick Status Pill */}
          <span
            className={`text-[10px] font-mono font-bold px-2 py-0.5 border ${
              result.code === "ACTIVE_MATCH"
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                : result.code === "EXPIRED"
                ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                : result.code === "NAME_MISMATCH"
                ? "bg-amber-500/15 text-amber-300 border-amber-500/40 animate-pulse"
                : result.code === "NOT_FOUND"
                ? "bg-red-500/10 text-[#FF4655] border-red-500/30 animate-pulse"
                : "bg-white/5 text-white/50 border-white/10"
            }`}
          >
            {result.badgeLabel}
          </span>
        </div>

        {/* Informasi Pedoman KTA */}
        <div className="p-3 bg-white/[0.03] border border-white/10 text-[11px] font-mono text-white/70 space-y-1">
          <div className="flex items-center gap-1.5 text-amber-400 font-bold uppercase tracking-wider text-[10px]">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>PENTING // PEDOMAN PENJARINGAN SELEKCAB & SCORING DAY</span>
          </div>
          <p className="leading-relaxed">
            Bagi anggota FESPATI Garut yang ingin masuk evaluasi/penjaringan kontingen <strong className="text-white">SELEKCAB</strong>, wajib mengisi No. KTA resmi. Pastikan <strong className="text-white">Nama Lengkap</strong> dan <strong className="text-white">No. KTA</strong> sama persis seperti yang tertera di kartu KTA Anda.
          </p>
          <p className="text-white/50 leading-relaxed">
            Peserta umum / non-anggota tetap dapat bertanding penuh di <strong className="text-white">Scoring Day</strong> dengan mengisi tanda strip (<strong className="text-white">-</strong>).
          </p>
        </div>
      </div>

      {/* Input Field */}
      <div className="relative">
        <input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Masukkan No. KTA (contoh: 2011502339) atau '-' jika bukan anggota..."
          className={`w-full bg-[#141A24] border text-white px-3.5 py-2.5 text-sm outline-none transition-all placeholder:text-white/30 font-mono ${
            result.code === "ACTIVE_MATCH"
              ? "border-emerald-500/60 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
              : result.code === "NOT_FOUND" || result.code === "NAME_MISMATCH"
              ? "border-red-500/60 focus:border-red-400 focus:ring-1 focus:ring-red-400"
              : "border-white/20 focus:border-[#FF4655] focus:ring-1 focus:ring-[#FF4655]"
          }`}
        />
      </div>

      {/* Dynamic Feedback Card */}
      {result.code === "ACTIVE_MATCH" && result.member && (
        <div className="p-3 bg-emerald-950/30 border border-emerald-500/40 text-xs font-mono text-emerald-300 space-y-1 animate-in fade-in">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-emerald-400">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>TERVERIFIKASI // ANGGOTA AKTIF FESPATI GARUT</span>
          </div>
          <p className="text-white/90">
            Nama di KTA: <strong className="text-emerald-300">{result.member.nama}</strong> • Klub: <strong className="text-white">{result.member.klub}</strong>
          </p>
          <p className="text-emerald-400/80 text-[11px]">
            Masa Berlaku: {result.member.masaBerlaku} • Status: <span className="font-bold underline">Lolos Nominasi SELEKCAB & Scoring Day</span>
          </p>
        </div>
      )}

      {result.code === "EXPIRED" && result.member && (
        <div className="p-3 bg-amber-950/30 border border-amber-500/40 text-xs font-mono text-amber-200 space-y-2 animate-in fade-in">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-amber-400">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>ANGGOTA FESPATI GARUT // STATUS KTA BERAKHIR</span>
          </div>
          <p className="text-white/80 leading-relaxed">
            Terverifikasi a.n. <strong className="text-amber-300">{result.member.nama}</strong> ({result.member.klub}), namun masa berlaku KTA Anda tercatat <strong className="text-amber-400">BERAKHIR (per {result.member.masaBerlaku})</strong>.
          </p>
          <p className="text-amber-300/80 text-[11px] leading-relaxed">
            Anda tetap terdaftar sebagai <strong className="text-white">Peserta SCORING DAY</strong>, namun tidak diikutsertakan dalam penjaringan kontingen SELEKCAB kecuali melakukan konfirmasi perpanjangan KTA ke pengurus FESPATI Garut.
          </p>
        </div>
      )}

      {result.code === "NAME_MISMATCH" && result.member && (
        <div className="p-3.5 bg-amber-950/40 border border-amber-500/50 text-xs font-mono text-amber-200 space-y-2.5 animate-in fade-in">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-amber-400">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>NAMA PESERTA TIDAK SESUAI KARTU KTA</span>
          </div>
          <div className="text-[11px] space-y-1 bg-black/40 p-2.5 border border-amber-500/20">
            <p className="text-white/60">
              No. KTA ini terdaftar atas nama: <strong className="text-amber-300 text-xs">{result.member.nama}</strong>
            </p>
            <p className="text-white/60">
              Klub asal: <span className="text-white">{result.member.klub}</span>
            </p>
            <p className="text-white/60">
              Nama peserta saat ini: <strong className="text-red-300 text-xs">{participantName || "(Belum diisi)"}</strong>
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {onApplyKtaName && (
              <button
                type="button"
                onClick={() => onApplyKtaName(result.member!.nama)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold font-mono uppercase tracking-wider transition-colors cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Samakan Nama Jadi "{result.member.nama}"</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onChange("-")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-mono uppercase tracking-wider border border-white/20 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Hapus KTA (Lanjut Scoring Day)</span>
            </button>
          </div>
        </div>
      )}

      {result.code === "NOT_FOUND" && (
        <div className="p-3.5 bg-red-950/40 border border-red-500/50 text-xs font-mono text-red-200 space-y-2.5 animate-in fade-in">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#FF4655]">
            <XCircle className="w-4 h-4 shrink-0" />
            <span>NO. KTA TIDAK DITEMUKAN DALAM DATABASE</span>
          </div>
          <p className="text-white/80 leading-relaxed text-[11px]">
            No. KTA <strong className="text-red-300">"{value}"</strong> tidak terdaftar dalam database resmi anggota FESPATI Garut. Jika Anda bukan anggota resmi, mohon hapus No. KTA ini untuk melanjutkan pendaftaran sebagai peserta Scoring Day.
          </p>

          <div>
            <button
              type="button"
              onClick={() => onChange("-")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#FF4655] hover:bg-[#e03444] text-white text-xs font-bold font-mono uppercase tracking-wider transition-colors cursor-pointer shadow-md"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Hapus No. KTA & Lanjut sebagai Peserta Scoring Day</span>
            </button>
          </div>
        </div>
      )}

      {result.code === "EMPTY_OR_DASH" && (
        <div className="p-2.5 bg-white/[0.02] border border-white/5 text-[11px] font-mono text-white/50 flex items-center justify-between">
          <span>STATUS: PESERTA SCORING DAY (UMUM / NON-SELEKCAB)</span>
          <span className="text-white/40">KTA: Tanda Strip (-)</span>
        </div>
      )}
    </div>
  );
}
