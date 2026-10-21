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
import { CheckCircle2, Info, RefreshCw, Trash2, Plus } from "lucide-react";
import { KtaVerificationField } from "../KtaVerificationField";
import { CategorySelector } from "./CategorySelector";
import { FormValues } from "./types";

interface Step2IdentityFormProps {
  form: UseFormReturn<FormValues>;
  eventData: EventData;
  isClubOfficial: (clubName: string | undefined | null) => boolean;
  isWaValidated: boolean;
  setIsWaValidated: (val: boolean) => void;
  isVerifyingWa: boolean;
  handleVerifyWa: () => Promise<void>;
  fields: any[];
  append: (val: any) => void;
  remove: (index: number) => void;
  setAlertModal: (modal: { isOpen: boolean; title: string; message: string }) => void;
}

export function Step2IdentityForm({
  form,
  eventData,
  isClubOfficial,
  isWaValidated,
  setIsWaValidated,
  isVerifyingWa,
  handleVerifyWa,
  fields,
  append,
  remove,
  setAlertModal,
}: Step2IdentityFormProps) {
  const watchAll = form.watch();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="border-b border-white/10 pb-3">
        <span className="text-xs font-mono text-[#FF4655] tracking-widest uppercase block mb-1">
          // PROTOKOL IDENTITAS 02
        </span>
        <h2 className="text-xl sm:text-2xl font-display font-bold uppercase text-white tracking-wide">
          {watchAll.registrationType === "Individu"
            ? "DATA DIRI ATLET & KATEGORI"
            : "DATA PENANGGUNG JAWAB (KOORDINATOR)"}
        </h2>
        <p className="text-xs text-white/50 font-mono mt-1">
          Pastikan data yang dimasukkan sesuai dengan identitas resmi (KTP / KIA /
          Akta / KTA).
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="koordinatorName"
              className="text-xs font-mono uppercase tracking-wider text-white/70">
              Nama Lengkap *
            </Label>
            <input
              id="koordinatorName"
              placeholder="Masukkan nama lengkap..."
              className="w-full bg-[#141A24] border border-white/15 focus:border-[#FF4655] focus:ring-1 focus:ring-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none transition-all placeholder:text-white/30"
              {...form.register("koordinatorName")}
            />
            {form.formState.errors.koordinatorName && (
              <p className="text-xs font-mono text-[#FF4655]">
                {form.formState.errors.koordinatorName.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="email"
              className="text-xs font-mono uppercase tracking-wider text-white/70">
              Alamat Email Aktif *
            </Label>
            <input
              id="email"
              type="email"
              placeholder="nama@email.com"
              className="w-full bg-[#141A24] border border-white/15 focus:border-[#FF4655] focus:ring-1 focus:ring-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none transition-all placeholder:text-white/30"
              {...form.register("email")}
            />
            {form.formState.errors.email && (
              <p className="text-xs font-mono text-[#FF4655]">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="klub"
              className="text-xs font-mono uppercase tracking-wider text-white/70">
              Asal Klub / Utusan Daerah *
            </Label>
            <input
              id="klub"
              list="clubs-list"
              placeholder="Nama klub / utusan panahan..."
              className="w-full bg-[#141A24] border border-white/15 focus:border-[#FF4655] focus:ring-1 focus:ring-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none transition-all placeholder:text-white/30"
              {...form.register("klub")}
            />
            <p className="text-[10px] text-white/50 md:hidden leading-snug italic mt-0.5">
              *List klub muncul di atas keyboard. Klik jika tersedia.
            </p>
            {watchAll.klub && watchAll.klub.trim().length >= 2 && (
              <div className="mt-1">
                {isClubOfficial(watchAll.klub) ? (
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Klub Resmi FESPATI Garut (Berhak SELEKCAB & KTA)</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-white/60 bg-white/5 border border-white/10 px-2 py-1">
                    <Info className="w-3.5 h-3.5 shrink-0 text-white/40" />
                    <span>
                      Klub di luar naungan FESPATI Garut (Jalur Scoring Day Only)
                    </span>
                  </div>
                )}
              </div>
            )}
            {form.formState.errors.klub && (
              <p className="text-xs font-mono text-[#FF4655]">
                {form.formState.errors.klub.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="whatsapp"
              className="text-xs font-mono uppercase tracking-wider text-white/70">
              Nomor WhatsApp Aktif *
            </Label>
            <div className="flex items-start gap-2">
              <div className="relative flex-1">
                <input
                  id="whatsapp"
                  type="tel"
                  placeholder="08123456789"
                  className={`w-full bg-[#141A24] border ${
                    isWaValidated
                      ? "border-emerald-500/50 focus:ring-emerald-500"
                      : "border-white/15 focus:border-[#FF4655] focus:ring-[#FF4655]"
                  } focus:ring-1 text-white px-3.5 py-2.5 text-sm outline-none transition-all placeholder:text-white/30`}
                  {...form.register("whatsapp")}
                  onChange={(e) => {
                    form.register("whatsapp").onChange(e);
                    if (isWaValidated) setIsWaValidated(false);
                  }}
                />
                {isWaValidated && (
                  <div className="absolute right-3 top-2.5 text-emerald-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={handleVerifyWa}
                disabled={isVerifyingWa || isWaValidated || !watchAll.whatsapp}
                className={`px-4 py-2.5 text-xs font-mono font-bold tracking-wider transition-all border ${
                  isWaValidated
                    ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-400"
                    : "bg-white/5 border-white/20 text-white hover:bg-white/10 hover:border-white/40"
                } disabled:opacity-50 disabled:cursor-not-allowed h-[42px] flex items-center justify-center min-w-[110px]`}>
                {isVerifyingWa ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : isWaValidated ? (
                  "TERDAFTAR"
                ) : (
                  "CEK NOMOR"
                )}
              </button>
            </div>
            {form.formState.errors.whatsapp && (
              <p className="text-xs font-mono text-[#FF4655]">
                {form.formState.errors.whatsapp.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="provinsi"
              className="text-xs font-mono uppercase tracking-wider text-white/70">
              Provinsi *
            </Label>
            <input
              id="provinsi"
              placeholder="Jawa Barat..."
              className="w-full bg-[#141A24] border border-white/15 focus:border-[#FF4655] focus:ring-1 focus:ring-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none transition-all placeholder:text-white/30"
              {...form.register("provinsi")}
            />
            {form.formState.errors.provinsi && (
              <p className="text-xs font-mono text-[#FF4655]">
                {form.formState.errors.provinsi.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="kabupatenKota"
              className="text-xs font-mono uppercase tracking-wider text-white/70">
              Kabupaten / Kota *
            </Label>
            <input
              id="kabupatenKota"
              placeholder="Kabupaten Garut..."
              className="w-full bg-[#141A24] border border-white/15 focus:border-[#FF4655] focus:ring-1 focus:ring-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none transition-all placeholder:text-white/30"
              {...form.register("kabupatenKota")}
            />
            {form.formState.errors.kabupatenKota && (
              <p className="text-xs font-mono text-[#FF4655]">
                {form.formState.errors.kabupatenKota.message}
              </p>
            )}
          </div>
        </div>

        {/* Khusus Pendaftaran Individu */}
        {watchAll.registrationType === "Individu" && (
          <>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1.5">
                <Label
                  htmlFor="asalSekolahIndividu"
                  className="text-xs font-mono uppercase tracking-wider text-white/70">
                  Asal Sekolah (Jika Pelajar)
                </Label>
                <input
                  id="asalSekolahIndividu"
                  placeholder="SD/SMP/SMA..."
                  className="w-full bg-[#141A24] border border-white/15 focus:border-[#FF4655] focus:ring-1 focus:ring-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none transition-all placeholder:text-white/30"
                  {...form.register("participants.0.asalSekolah")}
                />
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="nisnIndividu"
                  className="text-xs font-mono uppercase tracking-wider text-white/70">
                  NISN (Jika Pelajar)
                </Label>
                <input
                  id="nisnIndividu"
                  placeholder="10 digit NISN..."
                  className="w-full bg-[#141A24] border border-white/15 focus:border-[#FF4655] focus:ring-1 focus:ring-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none transition-all placeholder:text-white/30"
                  {...form.register("participants.0.nisn")}
                />
              </div>
            </div>

            {eventData.requireKta && (
              <Controller
                name="participants.0.noKta"
                control={form.control}
                render={({ field }) => (
                  <KtaVerificationField
                    id="noKtaIndividu"
                    value={field.value || ""}
                    onChange={(val) => {
                      field.onChange(val);
                      form.clearErrors("participants.0.noKta");
                    }}
                    participantName={watchAll.koordinatorName || ""}
                    onApplyKtaName={(ktaName) => {
                      form.setValue("koordinatorName", ktaName);
                      form.setValue("participants.0.name", ktaName);
                      form.clearErrors("koordinatorName");
                      form.clearErrors("participants.0.noKta");
                    }}
                    ktaLabel={eventData.ktaLabel}
                  />
                )}
              />
            )}

            {/* Validasi Kategori untuk Individu */}
            <div className="space-y-4 pt-6 border-t border-white/10 mt-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-heading font-bold uppercase text-white tracking-wide">
                  KLASIFIKASI KATEGORI PERTANDINGAN
                </h3>
                <span className="text-[11px] font-mono text-[#FF4655] border border-[#FF4655]/30 px-2 py-0.5 bg-[#FF4655]/10">
                  ATLET #01
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                    Jenis Kelamin *
                  </Label>
                  <Controller
                    control={form.control}
                    name="participants.0.gender"
                    render={({ field }) => (
                      <Select
                        onValueChange={field.onChange}
                        value={field.value || ""}>
                        <SelectTrigger className="w-full bg-[#141A24] border border-white/15 focus:border-[#FF4655] text-white rounded-none py-2.5">
                          <SelectValue placeholder="Pilih Jenis Kelamin" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#141A24] border border-white/20 text-white">
                          <SelectItem value="L">Laki-laki (Putra)</SelectItem>
                          <SelectItem value="P">Perempuan (Putri)</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {form.formState.errors.participants?.[0]?.gender && (
                    <p className="text-xs font-mono text-[#FF4655]">
                      {form.formState.errors.participants[0]?.gender?.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                    Tanggal Lahir *
                  </Label>
                  <input
                    type="date"
                    className="w-full bg-[#141A24] border border-white/15 focus:border-[#FF4655] focus:ring-1 focus:ring-[#FF4655] text-white px-3.5 py-2.5 text-sm outline-none transition-all"
                    {...form.register("participants.0.birthDate")}
                  />
                  {form.formState.errors.participants?.[0]?.birthDate && (
                    <p className="text-xs font-mono text-[#FF4655]">
                      {form.formState.errors.participants[0]?.birthDate?.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <Label className="text-xs font-mono uppercase tracking-wider text-white/70">
                  Kategori Lomba{" "}
                  {eventData.allowMultipleCategories
                    ? "(Bisa pilih lebih dari satu)"
                    : "(Pilih satu kategori)"}
                </Label>
                <CategorySelector
                  index={0}
                  form={form}
                  eventData={eventData}
                  registrationType={watchAll.registrationType}
                  setAlertModal={setAlertModal}
                />
                {form.formState.errors.participants?.[0]?.categoryIds && (
                  <p className="text-xs font-mono text-[#FF4655]">
                    {form.formState.errors.participants[0]?.categoryIds?.message}
                  </p>
                )}
              </div>

              {/* Official Adder in Individu mode */}
              {eventData.categories.some((c) => c.isOfficial) && (
                <div className="space-y-4 pt-6 border-t border-white/10 mt-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-heading font-bold uppercase text-white/90 tracking-wide">
                      OFFICIAL / PENDAMPING (OPSIONAL)
                    </h4>
                    <span className="text-[10px] font-mono text-white/40">
                      {fields.length > 1
                        ? `${fields.length - 1} OFFICIAL TERDAFTAR`
                        : "TIDAK ADA"}
                    </span>
                  </div>

                  {fields.length > 1 && (
                    <div className="space-y-3">
                      {fields.map((field, idx) => {
                        if (idx === 0) return null;
                        return (
                          <div
                            key={field.id}
                            className="relative p-4 border border-white/10 bg-[#141A24]/70 space-y-3 animate-in fade-in">
                            <div className="flex justify-between items-center border-b border-white/10 pb-2">
                              <span className="text-xs font-mono font-bold text-white uppercase">
                                // DATA OFFICIAL #{idx}
                              </span>
                              <button
                                type="button"
                                onClick={() => remove(idx)}
                                className="flex items-center gap-1 text-[11px] font-mono text-[#FF4655] hover:text-[#FF5E6D] uppercase">
                                <Trash2 className="w-3.5 h-3.5" />
                                HAPUS
                              </button>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-3">
                              <div className="space-y-1">
                                <Label className="text-[11px] font-mono text-white/60 uppercase">
                                  Nama Official / Pelatih
                                </Label>
                                <input
                                  placeholder="Nama lengkap..."
                                  className="w-full bg-[#0F141E] border border-white/15 focus:border-[#FF4655] text-white px-3 py-2 text-sm outline-none"
                                  {...form.register(
                                    `participants.${idx}.name` as const,
                                  )}
                                />
                                {form.formState.errors.participants?.[idx]?.name && (
                                  <p className="text-xs font-mono text-[#FF4655]">
                                    {
                                      form.formState.errors.participants[idx]?.name
                                        ?.message
                                    }
                                  </p>
                                )}
                              </div>

                              <div className="space-y-1">
                                <Label className="text-[11px] font-mono text-white/60 uppercase">
                                  Nomor WhatsApp
                                </Label>
                                <input
                                  type="tel"
                                  placeholder="08123456789"
                                  className="w-full bg-[#0F141E] border border-white/15 focus:border-[#FF4655] text-white px-3 py-2 text-sm outline-none"
                                  {...form.register(
                                    `participants.${idx}.whatsapp` as const,
                                  )}
                                />
                                {form.formState.errors.participants?.[idx]
                                  ?.whatsapp && (
                                  <p className="text-xs font-mono text-[#FF4655]">
                                    {
                                      form.formState.errors.participants[idx]
                                        ?.whatsapp?.message
                                    }
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className="opacity-0 h-0 overflow-hidden">
                              <CategorySelector
                                index={idx}
                                form={form}
                                eventData={eventData}
                                registrationType={watchAll.registrationType}
                                setAlertModal={setAlertModal}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <button
                    type="button"
                    className="w-full py-3 border border-dashed border-white/20 hover:border-[#FF4655] hover:bg-[#FF4655]/10 text-white/70 hover:text-white text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                    onClick={() => {
                      const officialCat = eventData.categories.find(
                        (c) => c.isOfficial,
                      );
                      append({
                        name: "",
                        gender: "L",
                        categoryIds: officialCat ? [officialCat.id] : [],
                      });
                    }}>
                    <Plus className="w-3.5 h-3.5 text-[#FF4655]" />
                    + TAMBAH OFFICIAL / PENDAMPING
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
