"use client";

import {useState} from "react";
import {useForm, useFieldArray, Controller} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import * as z from "zod";
import {EventData} from "@/lib/data";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {
 Select,
 SelectContent,
 SelectItem,
 SelectTrigger,
 SelectValue,
} from "@/components/ui/select";
import {Card, CardContent} from "@/components/ui/card";
import {useRouter} from "next/navigation";
import Link from "next/link";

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
    email: z
     .string()
     .email("Format email tidak valid")
     .or(z.literal(""))
     .optional(),
    whatsapp: z.string().optional(),
    gender: z.string().optional(),
    birthDate: z.string().optional(),
    categoryIds: z.array(z.string()).min(1, "Minimal pilih satu kategori"),
   }),
  )
  .min(1, "Minimal satu peserta harus ditambahkan"),
});

type FormValues = z.infer<typeof formSchema>;

export function MultiStepForm({eventData}: {eventData: EventData}) {
 const router = useRouter();
 const [step, setStep] = useState(1);
 const [isSubmitting, setIsSubmitting] = useState(false);
 const [agreed, setAgreed] = useState(false);
 const [alertModal, setAlertModal] = useState({
  isOpen: false,
  title: "",
  message: "",
 });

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
     gender: "",
     birthDate: "",
     categoryIds: [],
    },
   ],
  },
 });

 const {fields, append, remove} = useFieldArray({
  control: form.control,
  name: "participants",
 });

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
   }
  }

  if (step === 3) {
   isValid = await form.trigger(["participants"]);
  }

  if (
   isValid &&
   (step === 3 || (step === 2 && watchAll.registrationType === "Individu"))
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

 const onSubmit = async (data: FormValues) => {
  if (!agreed) return;
  setIsSubmitting(true);
  if (data.registrationType === "Individu") {
   data.participants[0].name = data.koordinatorName;
  }

  const orderData = {
   ...data,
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
     <div className="text-sm text-muted-foreground italic border p-3 rounded-md bg-muted/20">
      Kategori atlet akan muncul setelah Jenis Kelamin dan Tanggal Lahir diisi.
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
        className={`flex items-center space-x-3 border p-3 rounded-lg cursor-pointer transition-colors shadow-sm ${isSelected ? "border-primary bg-primary/5 ring-1 ring-primary" : "hover:bg-muted/50"}`}>
        <input
         type={eventData.allowMultipleCategories ? "checkbox" : "radio"}
         className="h-4 w-4 text-primary accent-primary"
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
           const hasOfficial = currentIds.some(
            (id: string) =>
             eventData.categories.find((c) => c.id === id)?.isOfficial,
           );

           if (isChoosingOfficial && hasAthlete) {
            setAlertModal({
             isOpen: true,
             title: "Konflik Kategori",
             message:
              "Satu nama peserta tidak bisa didaftarkan sebagai Atlet dan Official sekaligus.\n\nJika Anda ingin mendaftar/membawa Official, silakan klik tombol '+ Tambah Official' (Individu) atau '+ Tambah Peserta' baru khusus untuk Official (Kolektif).",
            });
            e.preventDefault();
            return;
           }
           if (!isChoosingOfficial && hasOfficial) {
            setAlertModal({
             isOpen: true,
             title: "Konflik Kategori",
             message:
              "Peserta ini sudah didaftarkan sebagai Official.\n\nSilakan '+ Tambah Peserta' baru jika ingin mendaftarkan Atlet (Kolektif).",
            });
            e.preventDefault();
            return;
           }
          }

          if (eventData.allowMultipleCategories) {
           if (e.target.checked) {
            form.setValue(
             `participants.${index}.categoryIds`,
             [...currentIds, cat.id],
             {shouldValidate: true},
            );
           } else {
            form.setValue(
             `participants.${index}.categoryIds`,
             currentIds.filter((id) => id !== cat.id),
             {shouldValidate: true},
            );
           }
          } else {
           form.setValue(`participants.${index}.categoryIds`, [cat.id], {
            shouldValidate: true,
           });
          }
         }}
        />
        <div className="text-sm leading-tight flex-1">
         <span className="font-bold text-foreground">{cat.name}</span>
         <div className="text-xs text-muted-foreground mt-0.5">
          Rp {cat.price.toLocaleString("id-ID")}
         </div>
        </div>
       </label>
      );
     })}
    </div>
   </div>
  );
 };

 return (
  <div className="bg-card text-card-foreground shadow-sm rounded-xl border p-6 md:p-8">
   <div className="flex gap-2 mb-8">
    {[1, 2, 3, 4].map((i) => (
     <div
      key={i}
      className={`h-2 flex-1 rounded-full transition-colors duration-300 ${step >= i ? "bg-primary" : "bg-muted"} ${watchAll.registrationType === "Individu" && i === 3 ? "opacity-30" : ""}`}
     />
    ))}
   </div>

   <form
    onSubmit={form.handleSubmit(onSubmit)}
    onKeyDown={handleKeyDown}
    className="space-y-6">
    {step === 1 && (
     <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
      <h2 className="text-xl font-bold">1. Tipe Pendaftaran</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
       <div
        className={`border p-4 rounded-lg cursor-pointer transition-all ${watchAll.registrationType === "Individu" ? "border-primary bg-primary/5 ring-1 ring-primary" : "hover:border-primary/50"}`}
        onClick={() => form.setValue("registrationType", "Individu")}>
        <div className="font-bold">Individu</div>
        <div className="text-sm text-muted-foreground mt-1">
         Daftar untuk diri sendiri.
        </div>
       </div>
       <div
        className={`border p-4 rounded-lg cursor-pointer transition-all ${watchAll.registrationType === "Kolektif" ? "border-primary bg-primary/5 ring-1 ring-primary" : "hover:border-primary/50"}`}
        onClick={() => {
         form.setValue("registrationType", "Kolektif");
         if (fields.length === 0)
          append({
           name: "",
           email: "",
           whatsapp: "",
           gender: "L",
           birthDate: "",
           categoryIds: [],
          });
        }}>
        <div className="font-bold">Kolektif / Klub</div>
        <div className="text-sm text-muted-foreground mt-1">
         Daftar untuk banyak atlet sekaligus.
        </div>
       </div>
      </div>
     </div>
    )}

    {step === 2 && (
     <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
      <h2 className="text-xl font-bold">
       2.{" "}
       {watchAll.registrationType === "Individu"
        ? "Data Diri Peserta"
        : "Data Penanggung Jawab (Koordinator)"}
      </h2>
      <div className="space-y-4">
       <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
         <Label htmlFor="koordinatorName">Nama Lengkap</Label>
         <Input
          id="koordinatorName"
          placeholder="Masukkan nama..."
          {...form.register("koordinatorName")}
         />
         {form.formState.errors.koordinatorName && (
          <p className="text-sm text-destructive">
           {form.formState.errors.koordinatorName.message}
          </p>
         )}
        </div>
        <div className="space-y-2">
         <Label htmlFor="email">Alamat Email</Label>
         <Input
          id="email"
          type="email"
          placeholder="nama@email.com"
          {...form.register("email")}
         />
         {form.formState.errors.email && (
          <p className="text-sm text-destructive">
           {form.formState.errors.email.message}
          </p>
         )}
        </div>
       </div>
       <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
         <Label htmlFor="klub">Asal Klub / Utusan</Label>
         <Input
          id="klub"
          placeholder="Nama klub panahan..."
          {...form.register("klub")}
         />
         {form.formState.errors.klub && (
          <p className="text-sm text-destructive">
           {form.formState.errors.klub.message}
          </p>
         )}
        </div>
        <div className="space-y-2">
         <Label htmlFor="whatsapp">Nomor WhatsApp Aktif</Label>
         <Input
          id="whatsapp"
          type="tel"
          placeholder="08123456789"
          {...form.register("whatsapp")}
         />
         {form.formState.errors.whatsapp && (
          <p className="text-sm text-destructive">
           {form.formState.errors.whatsapp.message}
          </p>
         )}
        </div>
        <div className="space-y-2">
         <Label htmlFor="provinsi">Provinsi</Label>
         <Input
          id="provinsi"
          placeholder="Jawa Barat..."
          {...form.register("provinsi")}
         />
         {form.formState.errors.provinsi && (
          <p className="text-sm text-destructive">
           {form.formState.errors.provinsi.message}
          </p>
         )}
        </div>
        <div className="space-y-2">
         <Label htmlFor="kabupatenKota">Kabupaten/Kota</Label>
         <Input
          id="kabupatenKota"
          placeholder="Kota Bandung..."
          {...form.register("kabupatenKota")}
         />
         {form.formState.errors.kabupatenKota && (
          <p className="text-sm text-destructive">
           {form.formState.errors.kabupatenKota.message}
          </p>
         )}
        </div>
       </div>

       {watchAll.registrationType === "Individu" && (
        <div className="grid sm:grid-cols-2 gap-4">
         <div className="space-y-2">
          <Label htmlFor="asalSekolahIndividu">
           Asal Sekolah (Jika Pelajar)
          </Label>
          <Input
           id="asalSekolahIndividu"
           placeholder="SD/SMP/SMA..."
           {...form.register("participants.0.asalSekolah")}
          />
         </div>
         <div className="space-y-2">
          <Label htmlFor="nisnIndividu">NISN (Jika Pelajar)</Label>
          <Input
           id="nisnIndividu"
           placeholder="10 digit NISN..."
           {...form.register("participants.0.nisn")}
          />
         </div>
        </div>
       )}

       {watchAll.registrationType === "Individu" && eventData.requireKta && (
        <div className="space-y-2 mt-4 p-3.5 rounded-lg border border-red-200 bg-red-50/50 dark:bg-red-950/20 dark:border-red-900/40">
         <Label
          htmlFor="noKtaIndividu"
          className="flex items-center gap-1.5 font-semibold text-foreground">
          <span>{eventData.ktaLabel || "No. KTA FESPATI Garut"}</span>
          <span className="text-xs text-muted-foreground font-normal">
           (Opsional)
          </span>
         </Label>
         <Input
          id="noKtaIndividu"
          placeholder="Masukkan No. KTA atau '-' jika bukan anggota..."
          {...form.register("participants.0.noKta")}
         />
         <p className="text-xs text-muted-foreground leading-relaxed">
          Jika anggota FESPATI Garut, <strong>wajib mengisi</strong> No. KTA
          untuk masuk evaluasi/penjaringan kontingen resmi SELEKCAB. Jika bukan
          anggota isi dengan tanda strip (<strong>-</strong>) dan tidak akan
          masuk evaluasi SELEKCAB.
         </p>
        </div>
       )}

       {watchAll.registrationType === "Individu" && (
        <div className="space-y-4 pt-6 border-t mt-6">
         <h3 className="font-bold text-lg">Validasi Kategori</h3>
         <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
           <Label>Jenis Kelamin</Label>
           <Controller
            control={form.control}
            name="participants.0.gender"
            render={({field}) => (
             <Select
              onValueChange={field.onChange}
              value={field.value || ""}>
              <SelectTrigger>
               <SelectValue placeholder="Pilih Jenis Kelamin" />
              </SelectTrigger>
              <SelectContent>
               <SelectItem value="L">Laki-laki (Putra)</SelectItem>
               <SelectItem value="P">Perempuan (Putri)</SelectItem>
              </SelectContent>
             </Select>
            )}
           />
           {form.formState.errors.participants?.[0]?.gender && (
            <p className="text-xs text-destructive">
             {form.formState.errors.participants[0]?.gender?.message}
            </p>
           )}
          </div>
          <div className="space-y-2">
           <Label>Tanggal Lahir</Label>
           <Input
            type="date"
            {...form.register("participants.0.birthDate")}
           />
           {form.formState.errors.participants?.[0]?.birthDate && (
            <p className="text-xs text-destructive">
             {form.formState.errors.participants[0]?.birthDate?.message}
            </p>
           )}
          </div>
         </div>

         <div className="space-y-2 pt-2">
          <Label>
           Kategori Lomba{" "}
           {eventData.allowMultipleCategories
            ? "(Bisa pilih lebih dari satu)"
            : "(Pilih satu kategori)"}
          </Label>
          {renderCategorySelector(0)}
          {form.formState.errors.participants?.[0]?.categoryIds && (
           <p className="text-xs text-destructive">
            {form.formState.errors.participants[0]?.categoryIds?.message}
           </p>
          )}
         </div>

         {eventData.categories.some((c) => c.isOfficial) && (
          <div className="space-y-4 pt-4 border-t mt-4">
           <h4 className="font-bold text-sm text-primary">
            Tambahkan Official / Pendamping (Opsional)
           </h4>

           {fields.length > 1 && (
            <div className="space-y-3">
             {fields.map((field, idx) => {
              if (idx === 0) return null; // Skip athlete
              return (
               <div
                key={field.id}
                className="relative p-4 border rounded-lg bg-muted/10 animate-in fade-in slide-in-from-top-2">
                <div className="flex justify-between items-center mb-2">
                 <Label className="font-bold text-base">
                  Data Official {idx}
                 </Label>
                 <button
                  type="button"
                  onClick={() => remove(idx)}
                  className="text-xs text-destructive hover:underline font-bold">
                  Hapus
                 </button>
                </div>

                <div className="space-y-3 mt-2">
                 <div>
                  <Label className="text-xs text-muted-foreground">
                   Nama Official / Pelatih
                  </Label>
                  <Input
                   placeholder="Nama lengkap pelatih/official..."
                   className="mt-1"
                   {...form.register(`participants.${idx}.name` as const)}
                  />
                  {form.formState.errors.participants?.[idx]?.name && (
                   <p className="text-xs text-destructive mt-1">
                    {form.formState.errors.participants[idx]?.name?.message}
                   </p>
                  )}
                 </div>

                 <div>
                  <Label className="text-xs text-muted-foreground">
                   Nomor WhatsApp Aktif
                  </Label>
                  <Input
                   type="tel"
                   placeholder="08123456789"
                   className="mt-1"
                   {...form.register(`participants.${idx}.whatsapp` as const)}
                  />
                  {form.formState.errors.participants?.[idx]?.whatsapp && (
                   <p className="text-xs text-destructive mt-1">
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

           <Button
            type="button"
            variant="outline"
            className="w-full border-dashed border-2 hover:bg-muted/50"
            onClick={() => {
             const officialCat = eventData.categories.find((c) => c.isOfficial);
             append({
              name: "",
              gender: "L", // Default
              categoryIds: officialCat ? [officialCat.id] : [],
             });
            }}>
            + Tambah Official / Pendamping
           </Button>
          </div>
         )}
        </div>
       )}
      </div>
     </div>
    )}

    {step === 3 && watchAll.registrationType === "Kolektif" && (
     <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
      <h2 className="text-xl font-bold">
       3. Data Peserta
       {eventData.categories.some((c) => c.isOfficial) ? " & Official" : ""}
      </h2>
      <p className="text-sm text-muted-foreground">
       Tambahkan data peserta. Kategori akan terbuka setelah Jenis Kelamin dan
       Tanggal Lahir diisi.
      </p>

      <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2 pb-4">
       {fields.map((field, index) => (
        <Card
         key={field.id}
         className="relative shadow-sm border-2">
         <CardContent className="pt-6">
          {fields.length > 1 && (
           <button
            type="button"
            onClick={() => remove(index)}
            className="absolute top-4 right-4 bg-destructive/10 text-destructive hover:bg-destructive hover:text-white px-3 py-1 rounded-full text-xs font-bold transition-colors">
            ✕ Hapus Peserta
           </button>
          )}
          <h4 className="font-bold mb-4">
           Peserta
           {eventData.categories.some((c) => c.isOfficial)
            ? " / Official"
            : ""}{" "}
           #{index + 1}
          </h4>
          <div className="space-y-2 mb-4">
           <Label>Nama Lengkap</Label>
           <Input
            placeholder="Nama peserta..."
            {...form.register(`participants.${index}.name`)}
           />
           {form.formState.errors.participants?.[index]?.name && (
            <p className="text-xs text-destructive">
             {form.formState.errors.participants[index]?.name?.message}
            </p>
           )}
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
           <div className="space-y-2">
            <Label>Asal Sekolah (Jika Pelajar)</Label>
            <Input
             placeholder="SD/SMP/SMA..."
             {...form.register(`participants.${index}.asalSekolah`)}
            />
           </div>
           <div className="space-y-2">
            <Label>NISN (Jika Pelajar)</Label>
            <Input
             placeholder="10 digit NISN..."
             {...form.register(`participants.${index}.nisn`)}
            />
           </div>
          </div>
          {eventData.requireKta && (
           <div className="space-y-2 mb-4 p-3.5 rounded-lg border border-red-200 bg-red-50/50 dark:bg-red-950/20 dark:border-red-900/40">
            <Label className="flex items-center gap-1.5 font-semibold text-foreground">
             <span>{eventData.ktaLabel || "No. KTA FESPATI Garut"}</span>
             <span className="text-xs text-muted-foreground font-normal">
              (Opsional)
             </span>
            </Label>
            <Input
             placeholder="Masukkan No. KTA atau '-' jika bukan anggota..."
             {...form.register(`participants.${index}.noKta`)}
            />
            <p className="text-xs text-muted-foreground leading-relaxed">
             Jika anggota FESPATI Garut, <strong>wajib mengisi</strong> No. KTA
             untuk masuk evaluasi/penjaringan kontingen resmi SELEKCAB. Jika
             bukan anggota isi dengan tanda strip (<strong>-</strong>) dan tidak
             akan masuk evaluasi SELEKCAB.
            </p>
           </div>
          )}
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
           <div className="space-y-2">
            <Label>Email (Opsional)</Label>
            <Input
             type="email"
             placeholder="Email jika ada..."
             {...form.register(`participants.${index}.email`)}
            />
           </div>
           <div className="space-y-2">
            <Label>No Kontak/WA (Opsional)</Label>
            <Input
             type="tel"
             placeholder="08..."
             {...form.register(`participants.${index}.whatsapp`)}
            />
           </div>
          </div>
          <div className="space-y-2 mb-4">
           <div className="flex justify-between items-center">
            <Label>Asal Klub / Utusan (Opsional)</Label>
            <span className="text-[11px] text-muted-foreground">
             Kosongkan jika sama dengan koordinator
            </span>
           </div>
           <Input
            placeholder={`Sama dengan koordinator (${watchAll.klub || "Klub Koordinator"})`}
            {...form.register(`participants.${index}.klub`)}
           />
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
           <div className="space-y-2">
            <div className="flex justify-between items-center">
             <Label>Provinsi (Opsional)</Label>
             <span className="text-[10px] text-muted-foreground">
              Abaikan jika sama
             </span>
            </div>
            <Input
             placeholder={`Sama dengan koordinator (${watchAll.provinsi || "Provinsi"})`}
             {...form.register(`participants.${index}.provinsi`)}
            />
           </div>
           <div className="space-y-2">
            <div className="flex justify-between items-center">
             <Label>Kabupaten / Kota (Opsional)</Label>
             <span className="text-[10px] text-muted-foreground">
              Abaikan jika sama
             </span>
            </div>
            <Input
             placeholder={`Sama dengan koordinator (${watchAll.kabupatenKota || "Kab/Kota"})`}
             {...form.register(`participants.${index}.kabupatenKota`)}
            />
           </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-4 bg-muted/10 p-4 rounded-lg border">
           <div className="space-y-2">
            <Label>Jenis Kelamin</Label>
            <Controller
             control={form.control}
             name={`participants.${index}.gender`}
             render={({field}) => (
              <Select
               onValueChange={field.onChange}
               value={field.value || ""}>
               <SelectTrigger>
                <SelectValue placeholder="Pilih..." />
               </SelectTrigger>
               <SelectContent>
                <SelectItem value="L">Laki-laki</SelectItem>
                <SelectItem value="P">Perempuan</SelectItem>
               </SelectContent>
              </Select>
             )}
            />
            {form.formState.errors.participants?.[index]?.gender && (
             <p className="text-xs text-destructive">
              {form.formState.errors.participants[index]?.gender?.message}
             </p>
            )}
           </div>
           <div className="space-y-2">
            <Label>Tanggal Lahir</Label>
            <Input
             type="date"
             {...form.register(`participants.${index}.birthDate`)}
            />
            {form.formState.errors.participants?.[index]?.birthDate && (
             <p className="text-xs text-destructive">
              {form.formState.errors.participants[index]?.birthDate?.message}
             </p>
            )}
           </div>
          </div>

          <div className="space-y-2">
           <Label>
            Pilih Kategori Lomba{" "}
            {eventData.allowMultipleCategories
             ? "(Bisa pilih lebih dari satu)"
             : "(Pilih satu kategori)"}
           </Label>
           {renderCategorySelector(index)}
           {form.formState.errors.participants?.[index]?.categoryIds && (
            <p className="text-xs text-destructive">
             {form.formState.errors.participants[index]?.categoryIds?.message}
            </p>
           )}
          </div>
         </CardContent>
        </Card>
       ))}
      </div>

      <Button
       type="button"
       variant="outline"
       className="w-full border-dashed border-2 hover:bg-muted/50 h-12"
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
       + Tambah Peserta Baru
      </Button>
     </div>
    )}

    {step === 4 && (
     <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
      <h2 className="text-xl font-bold">Review Pendaftaran</h2>
      <div className="bg-muted/30 p-4 rounded-lg space-y-2 text-sm border">
       <p>
        <strong>Tipe Pendaftaran:</strong> {watchAll.registrationType}
       </p>
       <p>
        <strong>
         {watchAll.registrationType === "Kolektif"
          ? "Penanggung Jawab"
          : "Nama"}
         :
        </strong>{" "}
        {watchAll.koordinatorName} ({watchAll.klub})
       </p>
       {watchAll.registrationType === "Individu" && (
        <>
         {watchAll.participants[0].asalSekolah && (
          <p>
           <strong>Asal Sekolah:</strong> {watchAll.participants[0].asalSekolah}
          </p>
         )}
         {watchAll.participants[0].nisn && (
          <p>
           <strong>NISN:</strong> {watchAll.participants[0].nisn}
          </p>
         )}
         {watchAll.participants[0].noKta && (
          <p>
           <strong>No. KTA:</strong> {watchAll.participants[0].noKta}
          </p>
         )}
        </>
       )}
       <p>
        <strong>Wilayah:</strong> {watchAll.kabupatenKota}, {watchAll.provinsi}
       </p>
       <p>
        <strong>WhatsApp:</strong> {watchAll.whatsapp}
       </p>
       <p>
        <strong>Email:</strong> {watchAll.email}
       </p>
      </div>

      <div className="space-y-2">
       <h3 className="font-bold">Rincian Peserta & Tagihan</h3>
       <div className="border rounded-lg divide-y bg-background">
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
            className="p-4 flex justify-between items-center text-sm">
            <div>
             <div className="font-medium text-base">
              {displayName || "-"} {p.asalSekolah ? `(${p.asalSekolah})` : ""}{" "}
              {p.nisn ? `[NISN: ${p.nisn}]` : ""}{" "}
              {p.noKta ? `[KTA: ${p.noKta}]` : ""}
             </div>
             <div className="text-muted-foreground">{cat?.name || "-"}</div>
            </div>
            <div className="font-bold text-foreground">
             Rp {cat?.price.toLocaleString("id-ID") || 0}
            </div>
           </div>
          );
         });
        })}
        <div className="p-4 flex justify-between items-center bg-muted/50">
         <div className="font-bold text-lg">TOTAL TAGIHAN</div>
         <div className="text-primary text-2xl font-extrabold">
          Rp {calculateTotal().toLocaleString("id-ID")}
         </div>
        </div>
       </div>
      </div>

      <div className="flex items-start space-x-3 pt-4 px-2">
       <input
        type="checkbox"
        id="terms-form"
        checked={agreed}
        onChange={(e) => setAgreed(e.target.checked)}
        className="mt-1 h-5 w-5 rounded border-input bg-background text-primary shadow-sm cursor-pointer accent-primary"
       />
       <label
        htmlFor="terms-form"
        className="text-sm text-muted-foreground leading-relaxed select-none cursor-pointer">
        Saya menyetujui{" "}
        <Link
         href="/terms-and-conditions"
         target="_blank"
         className="text-primary hover:underline font-semibold">
         Terms & Conditions
        </Link>
        ,{" "}
        <Link
         href="/privacy-policy"
         target="_blank"
         className="text-primary hover:underline font-semibold">
         Privacy Policy
        </Link>
        , dan{" "}
        <Link
         href="/refund-policy"
         target="_blank"
         className="text-primary hover:underline font-semibold">
         Refund Policy
        </Link>{" "}
        Sangsakala.com
       </label>
      </div>
     </div>
    )}

    <div className="flex justify-between pt-6 border-t mt-8">
     {step > 1 ? (
      <Button
       type="button"
       variant="outline"
       onClick={prevStep}>
       Kembali
      </Button>
     ) : (
      <div></div>
     )}

     {step < 4 ? (
      <Button
       type="button"
       onClick={nextStep}>
       Selanjutnya
      </Button>
     ) : (
      <Button
       type="submit"
       disabled={!agreed || isSubmitting}
       size="lg"
       className="px-8 shadow-md disabled:opacity-50 disabled:cursor-not-allowed">
       {isSubmitting ? "Memproses..." : "Selesaikan Pendaftaran"}
      </Button>
     )}
    </div>

    {/* Custom Alert Modal */}
    {alertModal.isOpen && (
     <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
      <div className="bg-background border rounded-lg shadow-xl max-w-sm w-full p-6 animate-in zoom-in-95">
       <h3 className="text-lg font-bold text-destructive mb-3">
        {alertModal.title}
       </h3>
       <p className="text-sm text-muted-foreground whitespace-pre-line mb-6 leading-relaxed">
        {alertModal.message}
       </p>
       <div className="flex justify-end">
        <Button
         type="button"
         onClick={() => setAlertModal({...alertModal, isOpen: false})}>
         Mengerti
        </Button>
       </div>
      </div>
     </div>
    )}
   </form>
  </div>
 );
}
