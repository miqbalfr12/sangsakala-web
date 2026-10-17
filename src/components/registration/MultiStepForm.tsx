"use client";

import { useState, useEffect } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { EventData } from "@/lib/data";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";
import { KtaVerificationField } from "./KtaVerificationField";
import { checkKta } from "@/lib/kta";
import { verifyWaNumber } from "@/app/actions/verifyWaNumber";
import { 
  User, 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  Plus, 
  ChevronRight, 
  ChevronLeft, 
  ShieldAlert, 
  Info,
  Check,
  RefreshCw
} from "lucide-react";

const calculateAge = (birthDateString: string, eventDateString: string) => {
  if (!birthDateString) return 0;
  const birthDate = new Date(birthDateString);
  const eventDate = new Date(eventDateString);
  let age = eventDate.getFullYear() - birthDate.getFullYear();
  const m = eventDate.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && eventDate.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

const formSchema = z.object({
  registrationType: z.enum(["Individu", "Kolektif"]),
  koordinatorName: z.string().min(2, "Nama harus diisi"),
  email: z.string().email("Format email tidak valid"),
  klub: z.string().min(2, "Asal klub harus diisi"),
  provinsi: z.string().min(2, "Provinsi harus diisi"),
  kabupatenKota: z.string().min(2, "Kabupaten/Kota harus diisi"),
  whatsapp: z.string().min(9, "Nomor WhatsApp tidak valid"),
  participants: z
    .array(
      z.object({
        name: z.string().min(2, "Nama peserta harus diisi"),
        klub: z.string().optional(),
        provinsi: z.string().optional(),
        kabupatenKota: z.string().optional(),
        asalSekolah: z.string().optional(),
        nisn: z.string().optional(),
        noKta: z.string().optional(),
        ktaStatus: z.string().optional(),
        selekcabStatus: z.string().optional(),
        klubKta: z.string().optional(),
        email: z
          .string()
          .email("Format email tidak valid")
          .or(z.literal(""))
          .optional(),
        whatsapp: z.string().optional(),
        gender: z.string().optional(),
        birthDate: z.string().optional(),
        categoryIds: z.array(z.string()).min(1, "Minimal pilih satu kategori"),
      })
    )
    .min(1, "Minimal satu peserta harus ditambahkan"),
});

type FormValues = z.infer<typeof formSchema>;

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
        const res = await fetch(`${process.env.NEXT_PUBLIC_SANGSAKALA_API_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.sangsakala.com"}/kta/clubs`);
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

    const activeClubs = clubs.length > 0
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
          "WALID IBRAHIM SUNNAH SPORT (WISS)"
        ].map((name) => ({ name }));

    return activeClubs.some((c: any) => {
      const rawTarget = (c.name || "").trim().toLowerCase();
      const cleanTarget = rawTarget.replace(/[\s\-_().]/g, "");
      if (cleanTarget === clean) return true;
      const matchParen = rawTarget.match(/\((.*?)\)/);
      if (matchParen && matchParen[1]) {
        const parenClean = matchParen[1].trim().toLowerCase().replace(/[\s\-_().]/g, "");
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
          toast.error("Mohon lengkapi semua data peserta yang bertanda bintang (*).");
        }

        // Auto-scroll ke slot peserta yang pertama kali error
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

    if (
      isValid &&
      step === 2 &&
      watchAll.registrationType === "Individu"
    ) {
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
      p.categoryIds.forEach((id) => {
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
      const pName = data.registrationType === "Individu" ? data.koordinatorName : p.name;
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

  const renderCategorySelector = (index: number) => {
    const p = watchAll.participants[index];
    const hasProfile = p?.gender && p?.birthDate;
    const age = p.birthDate ? calculateAge(p.birthDate, eventData.date) : null;

    const availableCategories = eventData.categories.filter((cat) => {
      // Sembunyikan kategori Demo di VPS — hanya tampil jika NEXT_PUBLIC_SHOW_DEMO=true
      if (cat.isDemo && process.env.NEXT_PUBLIC_SHOW_DEMO !== "true") return false;

      // Sembunyikan kategori Official dari daftar kategori utama atlet di pendaftaran Individu
      if (
        watchAll.registrationType === "Individu" &&
        index === 0 &&
        cat.isOfficial
      ) {
        return false;
      }

      if (cat.isOfficial) return true;
      if (!hasProfile) return false;
      if (cat.gender && cat.gender !== "All" && cat.gender !== p.gender)
        return false;
      if (cat.maxAge !== undefined && age !== null && age > cat.maxAge)
        return false;
      return true;
    });

    return (
      <div className="space-y-3 mt-2">
        {!hasProfile && (
          <div className="text-xs font-mono text-white/60 border border-white/10 p-3 bg-white/[0.02]">
            <span className="text-[#FF4655] font-bold">// PERHATIAN: </span>
            Kategori kompetisi akan muncul otomatis setelah Jenis Kelamin dan Tanggal Lahir diisi.
            {watchAll.registrationType === "Kolektif" &&
              eventData.categories.some((c) => c.isOfficial) &&
              " Untuk pendaftaran Official/Pendamping, Anda bisa langsung memilih opsi di bawah ini."}
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {availableCategories.map((cat) => {
            const isSelected = p.categoryIds?.includes(cat.id);
            return (
              <label
                key={cat.id}
                className={`relative flex items-center space-x-3 border p-3.5 cursor-pointer transition-all ${
                  isSelected
                    ? "border-[#FF4655] bg-[#FF4655]/10 shadow-[0_0_15px_rgba(255,70,85,0.15)] ring-1 ring-[#FF4655]"
                    : "border-white/10 bg-[#141A24]/60 hover:border-white/30 hover:bg-[#141A24]"
                }`}
              >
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
                          !eventData.categories.find((c) => c.id === id)?.isOfficial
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
                          { shouldValidate: true, shouldDirty: true }
                        );
                      } else {
                        form.setValue(
                          `participants.${index}.categoryIds`,
                          [cat.id],
                          { shouldValidate: true, shouldDirty: true }
                        );
                      }
                      form.clearErrors(`participants.${index}.categoryIds`);
                    } else {
                      form.setValue(
                        `participants.${index}.categoryIds`,
                        currentIds.filter((id: string) => id !== cat.id),
                        { shouldValidate: true, shouldDirty: true }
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
                        🎯 {cat.targetFaceType === "MEGA_MENDUNG" ? "Mega Mendung" : cat.targetFaceType === "RING_5" ? "Ring 5" : cat.targetFaceType === "RING_PUTA" ? "Ring Puta" : cat.targetFaceType === "PUTA" ? "Puta" : "Ring 6"}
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
  };

  const stepsConfig = [
    { num: 1, label: "TIPE", sub: "PILIH MODE" },
    { num: 2, label: "IDENTITAS", sub: watchAll.registrationType === "Individu" ? "DATA ATLET" : "DATA KOORDINATOR" },
    { 
      num: 3, 
      label: "PESERTA", 
      sub: watchAll.registrationType === "Individu" ? "LEWATI (INDIVIDU)" : "ROSTER KONTINGEN",
      skipped: watchAll.registrationType === "Individu"
    },
    { num: 4, label: "REVIEW", sub: "KONFIRMASI" },
  ];

  return (
    <div className="relative bg-[#0F141E]/95 clip-chamfer-card p-6 sm:p-8 md:p-10 shadow-2xl border border-white/10 backdrop-blur-md">
      <TacticalOutline variant="card" className="text-white/20" zIndex="z-20" />

      {/* Tactical Step Progress Tracker */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-8 relative z-10">
        {stepsConfig.map((s) => {
          const isActive = step === s.num;
          const isDone = step > s.num;
          return (
            <div
              key={s.num}
              className={`relative p-3 border transition-all text-left ${
                isActive
                  ? "border-[#FF4655] bg-[#FF4655]/10 shadow-[0_0_15px_rgba(255,70,85,0.2)]"
                  : isDone
                  ? "border-emerald-500/40 bg-emerald-500/5 text-white/80"
                  : s.skipped
                  ? "border-white/5 bg-white/[0.01] opacity-40"
                  : "border-white/10 bg-white/[0.02] text-white/40"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[11px] font-mono font-bold tracking-wider ${
                  isActive ? "text-[#FF4655]" : isDone ? "text-emerald-400" : "text-white/50"
                }`}>
                  // STEP 0{s.num}
                </span>
                {isDone && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                {isActive && <span className="w-1.5 h-1.5 bg-[#FF4655] rounded-full animate-ping" />}
              </div>
              <div className={`font-heading text-sm sm:text-base font-bold uppercase tracking-wider ${
                isActive ? "text-white" : isDone ? "text-white/90" : "text-white/50"
              }`}>
                {s.label}
              </div>
              <div className="text-[10px] font-mono text-white/40 truncate">
                {s.sub}
              </div>
              {/* Bottom active line */}
              <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                isActive ? "bg-[#FF4655]" : isDone ? "bg-emerald-500" : "bg-transparent"
              }`} />
            </div>
          );
        })}
      </div>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        onKeyDown={handleKeyDown}
        className="space-y-6 relative z-10"
      >
        <datalist id="clubs-list">
          {clubs.map((c: any) => (
            <option key={c.id} value={c.name} />
          ))}
        </datalist>
        {/* STEP 1: PILIH TIPE PENDAFTARAN */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="border-b border-white/10 pb-3">
              <span className="text-xs font-mono text-[#FF4655] tracking-widest uppercase block mb-1">
                // PROTOKOL SELEKSI 01
              </span>
              <h2 className="text-xl sm:text-2xl font-display font-bold uppercase text-white tracking-wide">
                PILIH TIPE PENDAFTARAN
              </h2>
              <p className="text-xs text-white/50 font-mono mt-1">
                Tentukan format kepesertaan sebelum mengisi berkas administrasi pertandingan.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Card Individu */}
              <div
                className={`relative p-5 sm:p-6 border cursor-pointer transition-all ${
                  watchAll.registrationType === "Individu"
                    ? "border-[#FF4655] bg-[#FF4655]/10 shadow-[0_0_20px_rgba(255,70,85,0.2)] ring-1 ring-[#FF4655]"
                    : "border-white/10 bg-[#141A24]/60 hover:border-white/30 hover:bg-[#141A24]"
                }`}
                onClick={() => form.setValue("registrationType", "Individu")}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2.5 border ${
                    watchAll.registrationType === "Individu"
                      ? "border-[#FF4655]/40 bg-[#FF4655]/20 text-[#FF4655]"
                      : "border-white/10 bg-white/5 text-white/50"
                  }`}>
                    <User className="w-6 h-6" />
                  </div>
                  {watchAll.registrationType === "Individu" && (
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#FF4655] border border-[#FF4655]/40 bg-[#FF4655]/10 px-2 py-0.5">
                      [TERPILIH]
                    </span>
                  )}
                </div>
                <div className="font-heading text-lg sm:text-xl font-bold uppercase text-white tracking-wide">
                  INDIVIDU / ATLET TUNGGAL
                </div>
                <p className="text-xs font-mono text-white/60 mt-2 leading-relaxed">
                  Pendaftaran langsung untuk 1 orang atlet dengan opsi penambahan official/pendamping.
                </p>
              </div>

              {/* Card Kolektif */}
              <div
                className={`relative p-5 sm:p-6 border cursor-pointer transition-all ${
                  watchAll.registrationType === "Kolektif"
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
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2.5 border ${
                    watchAll.registrationType === "Kolektif"
                      ? "border-[#FF4655]/40 bg-[#FF4655]/20 text-[#FF4655]"
                      : "border-white/10 bg-white/5 text-white/50"
                  }`}>
                    <Users className="w-6 h-6" />
                  </div>
                  {watchAll.registrationType === "Kolektif" && (
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#FF4655] border border-[#FF4655]/40 bg-[#FF4655]/10 px-2 py-0.5">
                      [TERPILIH]
                    </span>
                  )}
                </div>
                <div className="font-heading text-lg sm:text-xl font-bold uppercase text-white tracking-wide">
                  KOLEKTIF / KLUB / KONTINGEN
                </div>
                <p className="text-xs font-mono text-white/60 mt-2 leading-relaxed">
                  Pendaftaran rombongan banyak atlet sekaligus dalam satu penanggung jawab dan satu invoice pembayaran.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: DATA IDENTITAS */}
        {step === 2 && (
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
                Pastikan data yang dimasukkan sesuai dengan identitas resmi (KTP / KIA / Akta / KTA).
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="koordinatorName" className="text-xs font-mono uppercase tracking-wider text-white/70">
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
                  <Label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-white/70">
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
                  <Label htmlFor="klub" className="text-xs font-mono uppercase tracking-wider text-white/70">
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
                          <span>Klub di luar naungan FESPATI Garut (Jalur Scoring Day Only)</span>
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
                  <Label htmlFor="whatsapp" className="text-xs font-mono uppercase tracking-wider text-white/70">
                    Nomor WhatsApp Aktif *
                  </Label>
                  <div className="flex items-start gap-2">
                    <div className="relative flex-1">
                      <input
                        id="whatsapp"
                        type="tel"
                        placeholder="08123456789"
                        className={`w-full bg-[#141A24] border ${isWaValidated ? 'border-emerald-500/50 focus:ring-emerald-500' : 'border-white/15 focus:border-[#FF4655] focus:ring-[#FF4655]'} focus:ring-1 text-white px-3.5 py-2.5 text-sm outline-none transition-all placeholder:text-white/30`}
                        {...form.register("whatsapp")}
                        onChange={(e) => {
                          form.register("whatsapp").onChange(e);
                          if (isWaValidated) setIsWaValidated(false); // Reset validasi saat diedit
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
                      } disabled:opacity-50 disabled:cursor-not-allowed h-[42px] flex items-center justify-center min-w-[110px]`}
                    >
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
                  <Label htmlFor="provinsi" className="text-xs font-mono uppercase tracking-wider text-white/70">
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
                  <Label htmlFor="kabupatenKota" className="text-xs font-mono uppercase tracking-wider text-white/70">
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
                      <Label htmlFor="asalSekolahIndividu" className="text-xs font-mono uppercase tracking-wider text-white/70">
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
                      <Label htmlFor="nisnIndividu" className="text-xs font-mono uppercase tracking-wider text-white/70">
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
                            <Select onValueChange={field.onChange} value={field.value || ""}>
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
                      {renderCategorySelector(0)}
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
                            {fields.length > 1 ? `${fields.length - 1} OFFICIAL TERDAFTAR` : "TIDAK ADA"}
                          </span>
                        </div>

                        {fields.length > 1 && (
                          <div className="space-y-3">
                            {fields.map((field, idx) => {
                              if (idx === 0) return null;
                              return (
                                <div
                                  key={field.id}
                                  className="relative p-4 border border-white/10 bg-[#141A24]/70 space-y-3 animate-in fade-in"
                                >
                                  <div className="flex justify-between items-center border-b border-white/10 pb-2">
                                    <span className="text-xs font-mono font-bold text-white uppercase">
                                      // DATA OFFICIAL #{idx}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => remove(idx)}
                                      className="flex items-center gap-1 text-[11px] font-mono text-[#FF4655] hover:text-[#FF5E6D] uppercase"
                                    >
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
                                        {...form.register(`participants.${idx}.name` as const)}
                                      />
                                      {form.formState.errors.participants?.[idx]?.name && (
                                        <p className="text-xs font-mono text-[#FF4655]">
                                          {form.formState.errors.participants[idx]?.name?.message}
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
                                        {...form.register(`participants.${idx}.whatsapp` as const)}
                                      />
                                      {form.formState.errors.participants?.[idx]?.whatsapp && (
                                        <p className="text-xs font-mono text-[#FF4655]">
                                          {form.formState.errors.participants[idx]?.whatsapp?.message}
                                        </p>
                                      )}
                                    </div>
                                  </div>

                                  <div className="opacity-0 h-0 overflow-hidden">
                                    {renderCategorySelector(idx)}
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
                            const officialCat = eventData.categories.find((c) => c.isOfficial);
                            append({
                              name: "",
                              gender: "L",
                              categoryIds: officialCat ? [officialCat.id] : [],
                            });
                          }}
                        >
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
        )}

        {/* STEP 3: DATA PESERTA KOLEKTIF */}
        {step === 3 && watchAll.registrationType === "Kolektif" && (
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
                Tambahkan data setiap atlet atau official kontingen. Kategori lomba akan terbuka setelah Jenis Kelamin & Tanggal Lahir diisi.
              </p>
            </div>

            <div className="space-y-6 max-h-[65vh] overflow-y-auto pr-2 pb-4">
              {fields.map((field, index) => (
                <div
                  key={field.id}
                  id={`participant-slot-${index}`}
                  className="relative p-5 sm:p-6 border border-white/15 bg-[#141A24]/90 space-y-4 shadow-lg"
                >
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
                        className="flex items-center gap-1.5 text-xs font-mono text-[#FF4655] hover:text-white bg-[#FF4655]/10 hover:bg-[#FF4655] border border-[#FF4655]/30 px-2.5 py-1 transition-colors"
                      >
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
                          participantName={form.watch(`participants.${index}.name`) || ""}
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
                      const effectiveClub = watchAll.participants?.[index]?.klub || watchAll.klub;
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
                            <Select onValueChange={field.onChange} value={field.value || ""}>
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
                            {form.formState.errors.participants[index]?.gender?.message}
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
                            {form.formState.errors.participants[index]?.birthDate?.message}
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
                      {renderCategorySelector(index)}
                      {form.formState.errors.participants?.[index]?.categoryIds && (
                        <p className="text-xs font-mono text-[#FF4655]">
                          {form.formState.errors.participants[index]?.categoryIds?.message}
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
              }
            >
              <Plus className="w-4 h-4 text-[#FF4655]" />
              + TAMBAH PESERTA BARU [ADD_SLOT]
            </button>
          </div>
        )}

        {/* STEP 4: REVIEW & VERIFIKASI */}
        {step === 4 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="border-b border-white/10 pb-3">
              <span className="text-xs font-mono text-[#FF4655] tracking-widest uppercase block mb-1">
                // PROTOKOL DOSSIER 04
              </span>
              <h2 className="text-xl sm:text-2xl font-display font-bold uppercase text-white tracking-wide">
                RINGKASAN & VERIFIKASI DATA
              </h2>
              <p className="text-xs text-white/50 font-mono mt-1">
                Periksa kembali data pendaftaran atlet dan rincian tagihan sebelum melanjutkan proses.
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
                  // {watchAll.registrationType === "Kolektif" ? "PENANGGUNG JAWAB" : "NAMA LENGKAP"}
                </span>
                <span className="text-white font-bold">
                  {watchAll.koordinatorName} ({watchAll.klub})
                </span>
              </div>
              {watchAll.registrationType === "Individu" && (
                <>
                  {watchAll.participants[0].asalSekolah && (
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                      <span className="text-white/50">// ASAL SEKOLAH</span>
                      <span className="text-white">{watchAll.participants[0].asalSekolah}</span>
                    </div>
                  )}
                  {watchAll.participants[0].nisn && (
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                      <span className="text-white/50">// NISN</span>
                      <span className="text-white">{watchAll.participants[0].nisn}</span>
                    </div>
                  )}
                  {watchAll.participants[0].noKta && (
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                      <span className="text-white/50">// NO. KTA</span>
                      <span className="text-[#FF4655] font-bold">{watchAll.participants[0].noKta}</span>
                    </div>
                  )}
                </>
              )}
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-white/50">// WILAYAH</span>
                <span className="text-white">{watchAll.kabupatenKota}, {watchAll.provinsi}</span>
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
                  {watchAll.participants.reduce((acc, p) => acc + p.categoryIds.length, 0)} ENTRI KATEGORI
                </span>
              </div>

              <div className="border border-white/15 divide-y divide-white/10 bg-[#141A24]/60">
                {watchAll.participants.map((p, i) => {
                  const displayName =
                    watchAll.registrationType === "Individu" && i === 0
                      ? watchAll.koordinatorName
                      : p.name;
                  return p.categoryIds.map((catId, catIdx) => {
                    const cat = eventData.categories.find((c) => c.id === catId);
                    return (
                      <div
                        key={`${i}-${catIdx}`}
                        className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm gap-2 sm:gap-4 border-b border-white/5 last:border-b-0"
                      >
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
                          <span className="text-xs font-mono text-white/40 sm:hidden">Biaya:</span>
                          <span className="text-[#ECE8E1]">Rp {cat?.price.toLocaleString("id-ID") || 0}</span>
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
                className="text-xs text-white/70 font-mono leading-relaxed select-none cursor-pointer"
              >
                Saya menyatakan data yang diisi adalah benar dan menyetujui{" "}
                <Link
                  href="/terms-and-conditions"
                  target="_blank"
                  className="text-[#FF4655] hover:underline font-bold"
                >
                  Terms & Conditions
                </Link>
                ,{" "}
                <Link
                  href="/privacy-policy"
                  target="_blank"
                  className="text-[#FF4655] hover:underline font-bold"
                >
                  Privacy Policy
                </Link>
                , dan{" "}
                <Link
                  href="/refund-policy"
                  target="_blank"
                  className="text-[#FF4655] hover:underline font-bold"
                >
                  Refund Policy
                </Link>{" "}
                Sangsakala.com
              </label>
            </div>
          </div>
        )}

        {/* Tactical Navigation Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10 mt-8">
          {step > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="relative inline-flex items-center gap-2 px-6 py-3 font-heading uppercase tracking-wider text-xs sm:text-sm font-bold text-white/80 bg-white/5 hover:bg-white/10 transition-all clip-chamfer-btn"
            >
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
              className="relative inline-flex items-center gap-2 px-8 py-3.5 font-heading uppercase tracking-widest text-xs sm:text-sm font-bold text-white bg-[#FF4655] hover:bg-[#FF5E6D] shadow-[0_0_20px_rgba(255,70,85,0.3)] transition-all clip-chamfer-btn ml-auto"
            >
              LANGKAH BERIKUTNYA
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!agreed || isSubmitting}
              className="relative inline-flex items-center gap-2 px-8 py-3.5 font-heading uppercase tracking-widest text-xs sm:text-sm font-bold text-white bg-[#FF4655] hover:bg-[#FF5E6D] disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(255,70,85,0.3)] transition-all clip-chamfer-btn ml-auto"
            >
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
              <TacticalOutline variant="card" className="text-[#FF4655]" zIndex="z-20" />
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
                  onClick={() => setAlertModal({ ...alertModal, isOpen: false })}
                  className="px-5 py-2 font-heading font-bold text-xs uppercase tracking-wider text-white bg-[#FF4655] hover:bg-[#FF5E6D] clip-chamfer-btn"
                >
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
