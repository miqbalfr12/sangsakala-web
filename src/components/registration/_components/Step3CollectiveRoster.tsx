"use client";

import React from "react";
import { UseFormReturn, Controller } from "react-hook-form";
import { EventData } from "@/lib/data";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Trash2, Plus, CheckCircle2, Info } from "lucide-react";
import { KtaVerificationField } from "../KtaVerificationField";
import { CategorySelector } from "./CategorySelector";
import { FormValues } from "./types";

interface Step3CollectiveRosterProps {
  form: UseFormReturn<FormValues>;
  eventData: EventData;
  isClubOfficial: (clubName: string | undefined | null) => boolean;
  fields: any[];
  append: (val: any) => void;
  remove: (index: number) => void;
  setAlertModal: (modal: { isOpen: boolean; title: string; message: string }) => void;
}

export function Step3CollectiveRoster({
  form,
  eventData,
  isClubOfficial,
  fields,
  append,
  remove,
  setAlertModal,
}: Step3CollectiveRosterProps) {
  const watchAll = form.watch();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="border-b border-white/10 pb-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-[#FF4655] tracking-widest uppercase block">
            // PROTOKOL ROSTER 03
          </span>
          <span className="text-xs font-mono text-white/60 bg-white/5 px-2.5 py-1 border border-white/10">
            TOTAL PESERTA: {fields.length}
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-display font-bold uppercase text-white tracking-wide mt-1">
          DATA PESERTA & OFFICIAL KONTINGEN
        </h2>
        <p className="text-xs text-white/50 font-mono mt-1">
          Tambahkan data setiap atlet atau official kontingen. Kategori lomba
          akan terbuka setelah Jenis Kelamin & Tanggal Lahir diisi.
        </p>
      </div>

      <div className="space-y-6 max-h-[65vh] overflow-y-auto pr-2 pb-4">
        {fields.map((field, index) => (
          <div
            key={field.id}
            id={`participant-slot-${index}`}
            className="relative p-5 sm:p-6 border border-white/15 bg-[#141A24]/90 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#FF4655] bg-[#FF4655]/10 border border-[#FF4655]/30 px-2 py-0.5">
                  SLOT #{String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-heading font-bold text-white text-base uppercase tracking-wide">
                  {form.watch(`participants.${index}.name`) || `PESERTA BARU`}
                </span>
              </div>
              {fields.length > 1 && (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="flex items-center gap-1.5 text-xs font-mono text-[#FF4655] hover:text-white bg-[#FF4655]/10 hover:bg-[#FF4655] border border-[#FF4655]/30 px-2.5 py-1 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                  HAPUS
                </button>
              )}
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                Nama Lengkap *
              </Label>
              <input
                placeholder="Nama lengkap peserta..."
                className="w-full bg-[#0F141E] border border-white/15 focus:border-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none"
                {...form.register(`participants.${index}.name`)}
              />
              {form.formState.errors.participants?.[index]?.name && (
                <p className="text-xs font-mono text-[#FF4655]">
                  {form.formState.errors.participants[index]?.name?.message}
                </p>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                  Asal Sekolah (Jika Pelajar)
                </Label>
                <input
                  placeholder="SD/SMP/SMA..."
                  className="w-full bg-[#0F141E] border border-white/15 focus:border-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none"
                  {...form.register(`participants.${index}.asalSekolah`)}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                  NISN (Jika Pelajar)
                </Label>
                <input
                  placeholder="10 digit NISN..."
                  className="w-full bg-[#0F141E] border border-white/15 focus:border-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none"
                  {...form.register(`participants.${index}.nisn`)}
                />
              </div>
            </div>

            {eventData.requireKta && (
              <Controller
                name={`participants.${index}.noKta`}
                control={form.control}
                render={({ field }) => (
                  <KtaVerificationField
                    id={`noKtaKolektif_${index}`}
                    value={field.value || ""}
                    onChange={(val) => {
                      field.onChange(val);
                      form.clearErrors(`participants.${index}.noKta`);
                    }}
                    participantName={
                      form.watch(`participants.${index}.name`) || ""
                    }
                    onApplyKtaName={(ktaName) => {
                      form.setValue(`participants.${index}.name`, ktaName);
                      form.clearErrors(`participants.${index}.name`);
                      form.clearErrors(`participants.${index}.noKta`);
                    }}
                    ktaLabel={eventData.ktaLabel}
                  />
                )}
              />
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                  Email Peserta (Opsional)
                </Label>
                <input
                  type="email"
                  placeholder="Email peserta jika ada..."
                  className="w-full bg-[#0F141E] border border-white/15 focus:border-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none"
                  {...form.register(`participants.${index}.email`)}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                  No Kontak / WhatsApp (Opsional)
                </Label>
                <input
                  type="tel"
                  placeholder="08..."
                  className="w-full bg-[#0F141E] border border-white/15 focus:border-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none"
                  {...form.register(`participants.${index}.whatsapp`)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                  Asal Klub / Utusan (Opsional)
                </Label>
                <span className="text-[10px] font-mono text-white/40">
                  Kosongkan jika sama ({watchAll.klub || "-"})
                </span>
              </div>
              <input
                list="clubs-list"
                placeholder={`Sama dengan koordinator (${watchAll.klub || "Klub Koordinator"})`}
                className="w-full bg-[#0F141E] border border-white/15 focus:border-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none"
                {...form.register(`participants.${index}.klub`)}
              />
              <p className="text-[10px] text-white/50 md:hidden leading-snug italic mt-0.5">
                *List klub muncul di atas keyboard. Klik jika tersedia.
              </p>
              {(() => {
                const effectiveClub =
                  watchAll.participants?.[index]?.klub || watchAll.klub;
                if (!effectiveClub || effectiveClub.trim().length < 2) return null;
                return isClubOfficial(effectiveClub) ? (
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 mt-1">
                    <CheckCircle2 className="w-3 h-3 shrink-0" />
                    <span>Klub Resmi FESPATI Garut</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-white/50 bg-white/5 border border-white/10 px-2 py-0.5 mt-1">
                    <Info className="w-3 h-3 shrink-0 text-white/40" />
                    <span>Luar naungan FESPATI Garut (Scoring Day Only)</span>
                  </div>
                );
              })()}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                    Provinsi
                  </Label>
                  <span className="text-[10px] font-mono text-white/40">
                    Sama jika kosong
                  </span>
                </div>
                <input
                  placeholder={`Sama (${watchAll.provinsi || "Provinsi"})`}
                  className="w-full bg-[#0F141E] border border-white/15 focus:border-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none"
                  {...form.register(`participants.${index}.provinsi`)}
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                    Kabupaten / Kota
                  </Label>
                  <span className="text-[10px] font-mono text-white/40">
                    Sama jika kosong
                  </span>
                </div>
                <input
                  placeholder={`Sama (${watchAll.kabupatenKota || "Kab/Kota"})`}
                  className="w-full bg-[#0F141E] border border-white/15 focus:border-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none"
                  {...form.register(`participants.${index}.kabupatenKota`)}
                />
              </div>
            </div>

            {/* Kategori & Profil Atlet */}
            <div className="p-4 border border-white/10 bg-[#0F141E]/80 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                    Jenis Kelamin *
                  </Label>
                  <Controller
                    control={form.control}
                    name={`participants.${index}.gender`}
                    render={({ field }) => (
                      <Select
                        onValueChange={field.onChange}
                        value={field.value || ""}>
                        <SelectTrigger className="w-full bg-[#141A24] border border-white/15 focus:border-[#FF4655] text-white rounded-none py-2">
                          <SelectValue placeholder="Pilih..." />
                        </SelectTrigger>
                        <SelectContent className="bg-[#141A24] border border-white/20 text-white">
                          <SelectItem value="L">Laki-laki</SelectItem>
                          <SelectItem value="P">Perempuan</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {form.formState.errors.participants?.[index]?.gender && (
                    <p className="text-xs font-mono text-[#FF4655]">
                      {
                        form.formState.errors.participants[index]?.gender
                          ?.message
                      }
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                    Tanggal Lahir *
                  </Label>
                  <input
                    type="date"
                    className="w-full bg-[#141A24] border border-white/15 focus:border-[#FF4655] text-white px-3 py-2 text-sm outline-none"
                    {...form.register(`participants.${index}.birthDate`)}
                  />
                  {form.formState.errors.participants?.[index]?.birthDate && (
                    <p className="text-xs font-mono text-[#FF4655]">
                      {
                        form.formState.errors.participants[index]?.birthDate
                          ?.message
                      }
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                  Pilih Kategori Lomba{" "}
                  {eventData.allowMultipleCategories
                    ? "(Bisa pilih lebih dari satu)"
                    : "(Pilih satu kategori)"}
                </Label>
                <CategorySelector
                  index={index}
                  form={form}
                  eventData={eventData}
                  registrationType={watchAll.registrationType}
                  setAlertModal={setAlertModal}
                />
                {form.formState.errors.participants?.[index]?.categoryIds && (
                  <p className="text-xs font-mono text-[#FF4655]">
                    {
                      form.formState.errors.participants[index]?.categoryIds
                        ?.message
                    }
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="w-full py-3.5 border-2 border-dashed border-white/20 hover:border-[#FF4655] hover:bg-[#FF4655]/10 text-white/80 hover:text-white font-heading font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all clip-chamfer-btn"
        onClick={() =>
          append({
            name: "",
            asalSekolah: "",
            nisn: "",
            noKta: "",
            email: "",
            whatsapp: "",
            gender: "L",
            birthDate: "",
            categoryIds: [],
          })
        }>
        <Plus className="w-4 h-4 text-[#FF4655]" />
        + TAMBAH PESERTA BARU [ADD_SLOT]
      </button>
    </div>
  );
}
