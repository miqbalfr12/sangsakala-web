"use client";

import { useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EventData } from "@/lib/data";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";
import { checkKta } from "@/lib/kta";
import { verifyWaNumber } from "@/app/actions/verifyWaNumber";
import {
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

import { formSchema, FormValues, StepItem } from "./_components/types";
import { StepProgressTracker } from "./_components/StepProgressTracker";
import { Step1TypeSelection } from "./_components/Step1TypeSelection";
import { Step2IdentityForm } from "./_components/Step2IdentityForm";
import { Step3CollectiveRoster } from "./_components/Step3CollectiveRoster";
import { Step4ReviewSummary } from "./_components/Step4ReviewSummary";

export function MultiStepForm({ eventData }: { eventData: EventData }) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [alertModal, setAlertModal] = useState({
    isOpen: false,
    title: "",
    message: "",
  });

  const [isWaValidated, setIsWaValidated] = useState(false);
  const [isVerifyingWa, setIsVerifyingWa] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      registrationType: "Individu",
      koordinatorName: "",
      email: "",
      klub: "",
      provinsi: "",
      kabupatenKota: "",
      whatsapp: "",
      participants: [
        {
          name: "",
          asalSekolah: "",
          nisn: "",
          noKta: "",
          email: "",
          whatsapp: "",
          gender: "L",
          birthDate: "",
          categoryIds: [],
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "participants",
  });

  const [clubs, setClubs] = useState<any[]>([]);

  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SANGSAKALA_API_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.sangsakala.com"}/kta/clubs`,
        );
        const result = await res.json();
        if (result.success) setClubs(result.data);
      } catch (err) {}
    };
    fetchClubs();
  }, []);

  const isClubOfficial = (clubName: string | undefined | null) => {
    if (!clubName) return false;
    const clean = clubName.trim().toLowerCase().replace(/[\s\-_().]/g, "");
    if (!clean || clean.length < 2 || clean === "test") return false;

    const activeClubs =
      clubs.length > 0
        ? clubs.filter((c: any) => c.status === "ACTIVE" || !c.status)
        : [
            "AL AQSHA",
            "BADAHIYAH ARCHERY CLUB",
            "BBB",
            "D'RAAS STABLE",
            "DADANG JAYA ARCHERY",
            "GARUT HORSEBOW ARCHERY",
            "JANNISARY ARCHERY CLUB",
            "JEMPARING GARUT CLUB",
            "KAHFI ARCHERY",
            "NGAJAGO ARCHERY CLUB",
            "OJOL ARCHERY CLUB",
            "OTW ARCHERY CLUB",
            "RUMAH ARCHERY GARUT ( RAGA )",
            "SCOUT ARCHERY COMMUNITY",
            "SUDIRMAN ARCHERY",
            "TUAH HORSEBOW ACRHERY",
            "WALID IBRAHIM SUNNAH SPORT (WISS)",
          ].map((name) => ({ name }));

    return activeClubs.some((c: any) => {
      const rawTarget = (c.name || "").trim().toLowerCase();
      const cleanTarget = rawTarget.replace(/[\s\-_().]/g, "");
      if (cleanTarget === clean) return true;
      const matchParen = rawTarget.match(/\((.*?)\)/);
      if (matchParen && matchParen[1]) {
        const parenClean = matchParen[1]
          .trim()
          .toLowerCase()
          .replace(/[\s\-_().]/g, "");
        if (parenClean === clean) return true;
      }
      return false;
    });
  };

  const watchAll = form.watch();

  const nextStep = async (e?: React.MouseEvent) => {
    e?.preventDefault();
    let isValid = false;

    if (step === 1) isValid = true;

    if (step === 2) {
      if (watchAll.registrationType === "Individu") {
        form.setValue("participants.0.name", form.getValues("koordinatorName"));
        form.setValue("participants.0.email", form.getValues("email"));
        isValid = await form.trigger([
          "koordinatorName",
          "email",
          "klub",
          "provinsi",
          "kabupatenKota",
          "whatsapp",
          "participants",
        ]);

        if (isValid) {
          if (!isWaValidated) {
            toast.error("Harap validasi nomor WhatsApp Anda terlebih dahulu.");
            return;
          }

          // Validasi KTA jika ada requireKta
          if (eventData.requireKta) {
            const noKta = form.getValues("participants.0.noKta");
            const name = form.getValues("koordinatorName");
            const ktaRes = checkKta(noKta, name);
            if (!ktaRes.isValid) {
              form.setError("participants.0.noKta", {
                type: "manual",
                message: ktaRes.message,
              });
              toast.error(ktaRes.message);
              return;
            }
          }
          setStep(4);
          return;
        }
      } else {
        isValid = await form.trigger([
          "koordinatorName",
          "email",
          "klub",
          "provinsi",
          "kabupatenKota",
          "whatsapp",
        ]);
        if (isValid && !isWaValidated) {
          toast.error("Harap validasi nomor WhatsApp Anda terlebih dahulu.");
          isValid = false;
        }
      }
    }

    if (step === 3) {
      const parts = form.getValues("participants") || [];
      let firstErrorSlot: number | null = null;
      let firstErrorMessage: string | null = null;

      if (!parts.length) {
        toast.error("Minimal harus ada satu peserta yang didaftarkan.");
        return;
      }

      // 1. Cek kelengkapan setiap slot peserta
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const athleteLabel = p.name ? `"${p.name}"` : `Slot #${i + 1}`;

        if (!p.name || p.name.trim().length < 2) {
          form.setError(`participants.${i}.name`, {
            type: "manual",
            message: "Nama peserta harus diisi (minimal 2 huruf)",
          });
          if (firstErrorSlot === null) {
            firstErrorSlot = i;
            firstErrorMessage = `Peserta #${i + 1}: Nama peserta wajib diisi.`;
          }
        }

        if (!p.birthDate) {
          form.setError(`participants.${i}.birthDate`, {
            type: "manual",
            message: "Tanggal lahir wajib diisi",
          });
          if (firstErrorSlot === null) {
            firstErrorSlot = i;
            firstErrorMessage = `Peserta #${i + 1} (${athleteLabel}): Tanggal lahir wajib diisi agar kategori pertandingan terbuka.`;
          }
        }

        if (!p.gender) {
          form.setError(`participants.${i}.gender`, {
            type: "manual",
            message: "Jenis kelamin wajib dipilih",
          });
          if (firstErrorSlot === null) {
            firstErrorSlot = i;
            firstErrorMessage = `Peserta #${i + 1} (${athleteLabel}): Jenis kelamin wajib dipilih.`;
          }
        }

        if (!p.categoryIds || p.categoryIds.length === 0) {
          form.setError(`participants.${i}.categoryIds`, {
            type: "manual",
            message: "Minimal pilih satu kategori lomba",
          });
          if (firstErrorSlot === null) {
            firstErrorSlot = i;
            firstErrorMessage = `Peserta #${i + 1} (${athleteLabel}): Wajib memilih minimal satu kategori lomba.`;
          }
        }

        // Cek validasi KTA jika event membutuhkan KTA
        if (eventData.requireKta) {
          const ktaRes = checkKta(p.noKta, p.name);
          if (!ktaRes.isValid) {
            form.setError(`participants.${i}.noKta`, {
              type: "manual",
              message: ktaRes.message,
            });
            if (firstErrorSlot === null) {
              firstErrorSlot = i;
              firstErrorMessage = `Peserta #${i + 1} (${athleteLabel}): ${ktaRes.message}`;
            }
          }
        }
      }

      // Validasi schema zod
      const schemaValid = await form.trigger(["participants"]);

      if (firstErrorSlot !== null || !schemaValid) {
        isValid = false;
        if (firstErrorMessage) {
          toast.error(firstErrorMessage);
        } else {
          toast.error(
            "Mohon lengkapi semua data peserta yang bertanda bintang (*).",
          );
        }

        const targetIndex = firstErrorSlot !== null ? firstErrorSlot : 0;
        setTimeout(() => {
          const el = document.getElementById(`participant-slot-${targetIndex}`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 100);

        return;
      }

      isValid = true;
    }

    if (isValid && step === 2 && watchAll.registrationType === "Individu") {
      const parts = form.getValues("participants");
      parts.forEach((p, index) => {
        p.categoryIds.forEach((catId) => {
          const cat = eventData.categories.find((c) => c.id === catId);
          if (cat && !cat.isOfficial) {
            if (!p.gender) {
              form.setError(`participants.${index}.gender`, {
                type: "manual",
                message: "Wajib diisi untuk atlet",
              });
              isValid = false;
            }
            if (!p.birthDate) {
              form.setError(`participants.${index}.birthDate`, {
                type: "manual",
                message: "Wajib diisi untuk atlet",
              });
              isValid = false;
            }
          }
        });
      });
    }

    if (isValid) setStep((s) => s + 1);
  };

  const prevStep = (e?: React.MouseEvent) => {
    e?.preventDefault();
    if (step === 4 && watchAll.registrationType === "Individu") {
      setStep(2);
    } else {
      setStep((s) => s - 1);
    }
  };

  const calculateTotal = () => {
    return watchAll.participants.reduce((total, p) => {
      let pTotal = 0;
      p.categoryIds?.forEach((id) => {
        const category = eventData.categories.find((c) => c.id === id);
        if (category) pTotal += category.price;
      });
      return total + pTotal;
    }, 0);
  };

  const handleVerifyWa = async () => {
    const waNumber = form.getValues("whatsapp");
    const isValid = await form.trigger("whatsapp");

    if (!isValid || !waNumber) {
      toast.error("Format nomor WhatsApp tidak valid.");
      return;
    }

    setIsVerifyingWa(true);
    try {
      const res = await verifyWaNumber(waNumber);
      if (res.valid) {
        setIsWaValidated(true);
        toast.success(res.message);
      } else {
        setIsWaValidated(false);
        form.setError("whatsapp", { type: "manual", message: res.message });
        toast.error(res.message);
      }
    } catch (e) {
      toast.error("Gagal memverifikasi nomor. Coba lagi.");
    } finally {
      setIsVerifyingWa(false);
    }
  };

  const onSubmit = async (data: FormValues) => {
    if (!agreed) return;
    setIsSubmitting(true);
    if (data.registrationType === "Individu") {
      data.participants[0].name = data.koordinatorName;
    }

    const enrichedParticipants = data.participants.map((p) => {
      const pName =
        data.registrationType === "Individu" ? data.koordinatorName : p.name;
      const ktaRes = checkKta(p.noKta, pName);
      return {
        ...p,
        name: pName,
        ktaStatus: ktaRes.member
          ? ktaRes.member.status.toUpperCase() === "AKTIF"
            ? "AKTIF"
            : "BERAKHIR"
          : "NON_KTA",
        selekcabStatus: ktaRes.eligibleSelekcab ? "SELEKCAB" : "SCORING_DAY",
        klubKta: ktaRes.member ? ktaRes.member.klub : undefined,
      };
    });

    const orderData = {
      ...data,
      participants: enrichedParticipants,
      eventId: eventData.slug,
      spreadsheetId: eventData.spreadsheetId,
      totalPrice: calculateTotal(),
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem("sangsakala_pending_order", JSON.stringify(orderData));

    router.push(`/checkout/review`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && step < 4) {
      e.preventDefault();
      nextStep();
    }
  };

  const stepsConfig: StepItem[] = [
    { num: 1, label: "TIPE", sub: "PILIH MODE" },
    {
      num: 2,
      label: "IDENTITAS",
      sub:
        watchAll.registrationType === "Individu"
          ? "DATA ATLET"
          : "DATA KOORDINATOR",
    },
    {
      num: 3,
      label: "PESERTA",
      sub:
        watchAll.registrationType === "Individu"
          ? "LEWATI (INDIVIDU)"
          : "ROSTER KONTINGEN",
      skipped: watchAll.registrationType === "Individu",
    },
    { num: 4, label: "REVIEW", sub: "KONFIRMASI" },
  ];

  return (
    <div className="relative bg-[#0F141E]/95 clip-chamfer-card p-6 sm:p-8 md:p-10 shadow-2xl border border-white/10 backdrop-blur-md">
      <TacticalOutline variant="card" className="text-white/20" zIndex="z-20" />

      {/* Tactical Step Progress Tracker */}
      <StepProgressTracker step={step} stepsConfig={stepsConfig} />

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        onKeyDown={handleKeyDown}
        className="space-y-6 relative z-10">
        <datalist id="clubs-list">
          {clubs.map((c: any) => (
            <option key={c.id} value={c.name} />
          ))}
        </datalist>

        {/* STEP 1: PILIH TIPE PENDAFTARAN */}
        {step === 1 && (
          <Step1TypeSelection form={form} fields={fields} append={append} />
        )}

        {/* STEP 2: DATA IDENTITAS */}
        {step === 2 && (
          <Step2IdentityForm
            form={form}
            eventData={eventData}
            isClubOfficial={isClubOfficial}
            isWaValidated={isWaValidated}
            setIsWaValidated={setIsWaValidated}
            isVerifyingWa={isVerifyingWa}
            handleVerifyWa={handleVerifyWa}
            fields={fields}
            append={append}
            remove={remove}
            setAlertModal={setAlertModal}
          />
        )}

        {/* STEP 3: DATA PESERTA KOLEKTIF */}
        {step === 3 && watchAll.registrationType === "Kolektif" && (
          <Step3CollectiveRoster
            form={form}
            eventData={eventData}
            isClubOfficial={isClubOfficial}
            fields={fields}
            append={append}
            remove={remove}
            setAlertModal={setAlertModal}
          />
        )}

        {/* STEP 4: REVIEW & VERIFIKASI */}
        {step === 4 && (
          <Step4ReviewSummary
            form={form}
            eventData={eventData}
            calculateTotal={calculateTotal}
            agreed={agreed}
            setAgreed={setAgreed}
          />
        )}

        {/* Tactical Navigation Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10 mt-8">
          {step > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="relative inline-flex items-center gap-2 px-6 py-3 font-heading uppercase tracking-wider text-xs sm:text-sm font-bold text-white/80 bg-white/5 hover:bg-white/10 transition-all clip-chamfer-btn">
              <TacticalOutline variant="btn" className="text-white/20" />
              <ChevronLeft className="w-4 h-4 text-white/70" />
              KEMBALI
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={nextStep}
              className="relative inline-flex items-center gap-2 px-8 py-3.5 font-heading uppercase tracking-widest text-xs sm:text-sm font-bold text-white bg-[#FF4655] hover:bg-[#FF5E6D] shadow-[0_0_20px_rgba(255,70,85,0.3)] transition-all clip-chamfer-btn ml-auto">
              LANGKAH BERIKUTNYA
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!agreed || isSubmitting}
              className="relative inline-flex items-center gap-2 px-8 py-3.5 font-heading uppercase tracking-widest text-xs sm:text-sm font-bold text-white bg-[#FF4655] hover:bg-[#FF5E6D] disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(255,70,85,0.3)] transition-all clip-chamfer-btn ml-auto">
              {isSubmitting ? (
                <>MEMPROSES SISTEM...</>
              ) : (
                <>
                  SELESAIKAN PENDAFTARAN
                  <CheckCircle2 className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>

        {/* Custom Tactical Alert Modal */}
        {alertModal.isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-[#0F141E] border border-[#FF4655] shadow-[0_0_30px_rgba(255,70,85,0.3)] max-w-sm w-full p-6 animate-in zoom-in-95 relative">
              <TacticalOutline
                variant="card"
                className="text-[#FF4655]"
                zIndex="z-20"
              />
              <div className="flex items-center gap-2 text-[#FF4655] mb-3">
                <AlertCircle className="w-5 h-5" />
                <h3 className="font-heading font-bold text-lg uppercase tracking-wide">
                  {alertModal.title}
                </h3>
              </div>
              <p className="text-xs font-mono text-white/80 whitespace-pre-line mb-6 leading-relaxed">
                {alertModal.message}
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setAlertModal({ ...alertModal, isOpen: false })
                  }
                  className="px-5 py-2 font-heading font-bold text-xs uppercase tracking-wider text-white bg-[#FF4655] hover:bg-[#FF5E6D] clip-chamfer-btn">
                  MENGERTI
                </button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
