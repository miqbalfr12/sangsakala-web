"use client";

import React from "react";
import { UseFormReturn } from "react-hook-form";
import { EventData } from "@/lib/data";
import { FormValues, calculateAge } from "./types";

interface CategorySelectorProps {
  index: number;
  form: UseFormReturn<FormValues>;
  eventData: EventData;
  registrationType: "Individu" | "Kolektif";
  setAlertModal: (modal: { isOpen: boolean; title: string; message: string }) => void;
}

export function CategorySelector({
  index,
  form,
  eventData,
  registrationType,
  setAlertModal,
}: CategorySelectorProps) {
  const p = form.watch(`participants.${index}`);
  const hasProfile = p?.gender && p?.birthDate;
  const age = p?.birthDate ? calculateAge(p.birthDate, eventData.date) : null;

  const availableCategories = eventData.categories.filter((cat) => {
    // Sembunyikan kategori Demo di VPS — hanya tampil jika NEXT_PUBLIC_SHOW_DEMO=true
    if (cat.isDemo && process.env.NEXT_PUBLIC_SHOW_DEMO !== "true") return false;

    // Sembunyikan kategori Official dari daftar kategori utama atlet di pendaftaran Individu
    if (registrationType === "Individu" && index === 0 && cat.isOfficial) {
      return false;
    }

    if (cat.isOfficial) return true;
    if (!hasProfile) return false;
    if (cat.gender && cat.gender !== "All" && cat.gender !== p.gender) return false;
    if (cat.maxAge !== undefined && age !== null && age > cat.maxAge) return false;
    return true;
  });

  return (
    <div className="space-y-3 mt-2">
      {!hasProfile && (
        <div className="text-xs font-mono text-white/60 border border-white/10 p-3 bg-white/[0.02]">
          <span className="text-[#FF4655] font-bold">// PERHATIAN: </span>
          Kategori kompetisi akan muncul otomatis setelah Jenis Kelamin dan Tanggal
          Lahir diisi.
          {registrationType === "Kolektif" &&
            eventData.categories.some((c) => c.isOfficial) &&
            " Untuk pendaftaran Official/Pendamping, Anda bisa langsung memilih opsi di bawah ini."}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {availableCategories.map((cat) => {
          const isSelected = p?.categoryIds?.includes(cat.id);
          return (
            <label
              key={cat.id}
              className={`relative flex items-center space-x-3 border p-3.5 cursor-pointer transition-all ${
                isSelected
                  ? "border-[#FF4655] bg-[#FF4655]/10 shadow-[0_0_15px_rgba(255,70,85,0.15)] ring-1 ring-[#FF4655]"
                  : "border-white/10 bg-[#141A24]/60 hover:border-white/30 hover:bg-[#141A24]"
              }`}>
              <input
                type={eventData.allowMultipleCategories ? "checkbox" : "radio"}
                name={`participant_${index}_category`}
                className="h-4 w-4 text-[#FF4655] accent-[#FF4655]"
                checked={isSelected || false}
                onChange={(e) => {
                  const currentIds =
                    form.getValues(`participants.${index}.categoryIds`) || [];

                  if (e.target.checked) {
                    const isChoosingOfficial = cat.isOfficial;
                    const hasAthlete = currentIds.some(
                      (id: string) =>
                        !eventData.categories.find((c) => c.id === id)?.isOfficial,
                    );

                    if (isChoosingOfficial && hasAthlete) {
                      setAlertModal({
                        isOpen: true,
                        title: "KONFLIK KATEGORI",
                        message:
                          "Satu nama peserta tidak bisa didaftarkan sebagai Atlet dan Official sekaligus.\n\nJika Anda ingin mendaftar/membawa Official, silakan klik tombol '+ Tambah Official' (Individu) atau '+ Tambah Peserta' baru khusus untuk Official (Kolektif).",
                      });
                      e.preventDefault();
                      return;
                    }

                    if (eventData.allowMultipleCategories) {
                      form.setValue(
                        `participants.${index}.categoryIds`,
                        [...currentIds, cat.id],
                        { shouldValidate: true, shouldDirty: true },
                      );
                    } else {
                      form.setValue(
                        `participants.${index}.categoryIds`,
                        [cat.id],
                        { shouldValidate: true, shouldDirty: true },
                      );
                    }
                    form.clearErrors(`participants.${index}.categoryIds`);
                  } else {
                    form.setValue(
                      `participants.${index}.categoryIds`,
                      currentIds.filter((id: string) => id !== cat.id),
                      { shouldValidate: true, shouldDirty: true },
                    );
                  }
                }}
              />
              <div className="text-sm leading-tight flex-1">
                <div className="font-bold text-white flex items-center justify-between">
                  <span>{cat.name}</span>
                  {cat.isOfficial && (
                    <span className="text-[10px] font-mono bg-blue-500/20 text-blue-300 border border-blue-500/30 px-1.5 py-0.5">
                      OFFICIAL
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between mt-1">
                  <div className="text-xs font-mono text-[#FF4655] font-bold">
                    Rp {cat.price.toLocaleString("id-ID")}
                  </div>
                  {cat.targetFaceType && (
                    <span className="text-[10px] font-mono text-amber-400/90 bg-amber-400/10 px-1.5 py-0.5 rounded-xs font-semibold">
                      🎯{" "}
                      {cat.targetFaceType === "MEGA_MENDUNG"
                        ? "Mega Mendung"
                        : cat.targetFaceType === "RING_5"
                        ? "Ring 5"
                        : cat.targetFaceType === "RING_PUTA"
                        ? "Ring Puta"
                        : cat.targetFaceType === "PUTA"
                        ? "Puta"
                        : "Ring 6"}
                    </span>
                  )}
                </div>
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
}
