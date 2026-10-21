"use client";

import React from "react";
import Link from "next/link";
import { UseFormReturn } from "react-hook-form";
import { EventData } from "@/lib/data";
import { FormValues } from "./types";

interface Step4ReviewSummaryProps {
  form: UseFormReturn<FormValues>;
  eventData: EventData;
  calculateTotal: () => number;
  agreed: boolean;
  setAgreed: (val: boolean) => void;
}

export function Step4ReviewSummary({
  form,
  eventData,
  calculateTotal,
  agreed,
  setAgreed,
}: Step4ReviewSummaryProps) {
  const watchAll = form.watch();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="border-b border-white/10 pb-3">
        <span className="text-xs font-mono text-[#FF4655] tracking-widest uppercase block mb-1">
          // PROTOKOL DOSSIER 04
        </span>
        <h2 className="text-xl sm:text-2xl font-display font-bold uppercase text-white tracking-wide">
          RINGKASAN & VERIFIKASI DATA
        </h2>
        <p className="text-xs text-white/50 font-mono mt-1">
          Periksa kembali data pendaftaran atlet dan rincian tagihan sebelum
          melanjutkan proses.
        </p>
      </div>

      {/* Dossier Card */}
      <div className="border border-white/15 bg-[#141A24]/90 p-5 sm:p-6 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="text-white/50">// TIPE PENDAFTARAN</span>
          <span className="text-white font-bold uppercase bg-white/5 px-2 py-0.5 border border-white/10">
            {watchAll.registrationType}
          </span>
        </div>
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="text-white/50">
            //{" "}
            {watchAll.registrationType === "Kolektif"
              ? "PENANGGUNG JAWAB"
              : "NAMA LENGKAP"}
          </span>
          <span className="text-white font-bold">
            {watchAll.koordinatorName} ({watchAll.klub})
          </span>
        </div>
        {watchAll.registrationType === "Individu" && (
          <>
            {watchAll.participants[0]?.asalSekolah && (
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-white/50">// ASAL SEKOLAH</span>
                <span className="text-white">
                  {watchAll.participants[0].asalSekolah}
                </span>
              </div>
            )}
            {watchAll.participants[0]?.nisn && (
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-white/50">// NISN</span>
                <span className="text-white">
                  {watchAll.participants[0].nisn}
                </span>
              </div>
            )}
            {watchAll.participants[0]?.noKta && (
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-white/50">// NO. KTA</span>
                <span className="text-[#FF4655] font-bold">
                  {watchAll.participants[0].noKta}
                </span>
              </div>
            )}
          </>
        )}
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="text-white/50">// WILAYAH</span>
          <span className="text-white">
            {watchAll.kabupatenKota}, {watchAll.provinsi}
          </span>
        </div>
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="text-white/50">// WHATSAPP</span>
          <span className="text-white">{watchAll.whatsapp}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-white/50">// EMAIL</span>
          <span className="text-white">{watchAll.email}</span>
        </div>
      </div>

      {/* Rincian Peserta & Tagihan */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold uppercase text-white tracking-wide text-base">
            RINCIAN KEPESERTAAN & BIAYA
          </h3>
          <span className="text-[11px] font-mono text-[#FF4655]">
            {watchAll.participants.reduce(
              (acc, p) => acc + (p.categoryIds?.length || 0),
              0,
            )}{" "}
            ENTRI KATEGORI
          </span>
        </div>

        <div className="border border-white/15 divide-y divide-white/10 bg-[#141A24]/60">
          {watchAll.participants.map((p, i) => {
            const displayName =
              watchAll.registrationType === "Individu" && i === 0
                ? watchAll.koordinatorName
                : p.name;
            return p.categoryIds?.map((catId, catIdx) => {
              const cat = eventData.categories.find((c) => c.id === catId);
              return (
                <div
                  key={`${i}-${catIdx}`}
                  className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm gap-2 sm:gap-4 border-b border-white/5 last:border-b-0">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-bold text-white break-words text-sm sm:text-base">
                        {displayName || "-"}
                      </span>
                      {p.asalSekolah && (
                        <span className="text-xs font-mono text-white/60">
                          ({p.asalSekolah})
                        </span>
                      )}
                      {p.noKta && (
                        <span className="text-[10px] font-mono bg-[#FF4655]/20 text-[#FF4655] px-1.5 py-0.5 border border-[#FF4655]/30 shrink-0">
                          KTA: {p.noKta}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-mono text-white/50 mt-1">
                      {cat?.name || "-"}
                    </div>
                  </div>
                  <div className="font-mono font-bold text-white text-sm sm:text-base shrink-0 self-start sm:self-center whitespace-nowrap flex items-center justify-between sm:justify-end w-full sm:w-auto pt-1 sm:pt-0 border-t border-white/5 sm:border-t-0">
                    <span className="text-xs font-mono text-white/40 sm:hidden">
                      Biaya:
                    </span>
                    <span className="text-[#ECE8E1]">
                      Rp {cat?.price.toLocaleString("id-ID") || 0}
                    </span>
                  </div>
                </div>
              );
            });
          })}

          {/* Total Row */}
          <div className="p-5 flex flex-wrap justify-between items-center bg-[#FF4655]/10 border-t border-[#FF4655]/30 gap-2">
            <div>
              <div className="font-heading text-xs uppercase tracking-widest text-[#FF4655] font-bold">
                // TOTAL TAGIHAN REGISTRASI
              </div>
              <div className="text-[11px] font-mono text-white/60">
                Termasuk biaya administrasi pertandingan
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-[#FF4655] tracking-tight">
              Rp {calculateTotal().toLocaleString("id-ID")}
            </div>
          </div>
        </div>
      </div>

      {/* Checkbox Persetujuan */}
      <div className="flex items-start space-x-3 pt-3 p-4 border border-white/10 bg-white/[0.02]">
        <input
          type="checkbox"
          id="terms-form"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-1 h-4 w-4 rounded-none border-white/30 bg-[#141A24] text-[#FF4655] cursor-pointer accent-[#FF4655]"
        />
        <label
          htmlFor="terms-form"
          className="text-xs text-white/70 font-mono leading-relaxed select-none cursor-pointer">
          Saya menyatakan data yang diisi adalah benar dan menyetujui{" "}
          <Link
            href="/terms-and-conditions"
            target="_blank"
            className="text-[#FF4655] hover:underline font-bold">
            Terms & Conditions
          </Link>
          ,{" "}
          <Link
            href="/privacy-policy"
            target="_blank"
            className="text-[#FF4655] hover:underline font-bold">
            Privacy Policy
          </Link>
          , dan{" "}
          <Link
            href="/refund-policy"
            target="_blank"
            className="text-[#FF4655] hover:underline font-bold">
            Refund Policy
          </Link>{" "}
          Sangsakala.com
        </label>
      </div>
    </div>
  );
}
