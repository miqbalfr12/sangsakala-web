"use client";

import React from "react";
import { UseFormReturn } from "react-hook-form";
import { User, Users } from "lucide-react";
import { FormValues } from "./types";

interface Step1TypeSelectionProps {
  form: UseFormReturn<FormValues>;
  fields: any[];
  append: (val: any) => void;
}

export function Step1TypeSelection({
  form,
  fields,
  append,
}: Step1TypeSelectionProps) {
  const registrationType = form.watch("registrationType");

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="border-b border-white/10 pb-3">
        <span className="text-xs font-mono text-[#FF4655] tracking-widest uppercase block mb-1">
          // PROTOKOL SELEKSI 01
        </span>
        <h2 className="text-xl sm:text-2xl font-display font-bold uppercase text-white tracking-wide">
          PILIH TIPE PENDAFTARAN
        </h2>
        <p className="text-xs text-white/50 font-mono mt-1">
          Tentukan format kepesertaan sebelum mengisi berkas administrasi
          pertandingan.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Card Individu */}
        <div
          className={`relative p-5 sm:p-6 border cursor-pointer transition-all ${
            registrationType === "Individu"
              ? "border-[#FF4655] bg-[#FF4655]/10 shadow-[0_0_20px_rgba(255,70,85,0.2)] ring-1 ring-[#FF4655]"
              : "border-white/10 bg-[#141A24]/60 hover:border-white/30 hover:bg-[#141A24]"
          }`}
          onClick={() => form.setValue("registrationType", "Individu")}>
          <div className="flex items-center justify-between mb-4">
            <div
              className={`p-2.5 border ${
                registrationType === "Individu"
                  ? "border-[#FF4655]/40 bg-[#FF4655]/20 text-[#FF4655]"
                  : "border-white/10 bg-white/5 text-white/50"
              }`}>
              <User className="w-6 h-6" />
            </div>
            {registrationType === "Individu" && (
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#FF4655] border border-[#FF4655]/40 bg-[#FF4655]/10 px-2 py-0.5">
                [TERPILIH]
              </span>
            )}
          </div>
          <div className="font-heading text-lg sm:text-xl font-bold uppercase text-white tracking-wide">
            INDIVIDU / ATLET TUNGGAL
          </div>
          <p className="text-xs font-mono text-white/60 mt-2 leading-relaxed">
            Pendaftaran langsung untuk 1 orang atlet dengan opsi penambahan
            official/pendamping.
          </p>
        </div>

        {/* Card Kolektif */}
        <div
          className={`relative p-5 sm:p-6 border cursor-pointer transition-all ${
            registrationType === "Kolektif"
              ? "border-[#FF4655] bg-[#FF4655]/10 shadow-[0_0_20px_rgba(255,70,85,0.2)] ring-1 ring-[#FF4655]"
              : "border-white/10 bg-[#141A24]/60 hover:border-white/30 hover:bg-[#141A24]"
          }`}
          onClick={() => {
            form.setValue("registrationType", "Kolektif");
            if (fields.length === 0) {
              append({
                name: "",
                email: "",
                whatsapp: "",
                gender: "L",
                birthDate: "",
                categoryIds: [],
              });
            }
          }}>
          <div className="flex items-center justify-between mb-4">
            <div
              className={`p-2.5 border ${
                registrationType === "Kolektif"
                  ? "border-[#FF4655]/40 bg-[#FF4655]/20 text-[#FF4655]"
                  : "border-white/10 bg-white/5 text-white/50"
              }`}>
              <Users className="w-6 h-6" />
            </div>
            {registrationType === "Kolektif" && (
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#FF4655] border border-[#FF4655]/40 bg-[#FF4655]/10 px-2 py-0.5">
                [TERPILIH]
              </span>
            )}
          </div>
          <div className="font-heading text-lg sm:text-xl font-bold uppercase text-white tracking-wide">
            KOLEKTIF / KLUB / KONTINGEN
          </div>
          <p className="text-xs font-mono text-white/60 mt-2 leading-relaxed">
            Pendaftaran rombongan banyak atlet sekaligus dalam satu penanggung jawab
            dan satu invoice pembayaran.
          </p>
        </div>
      </div>
    </div>
  );
}
