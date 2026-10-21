import * as z from "zod";

export const calculateAge = (birthDateString: string, eventDateString: string) => {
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

export const formSchema = z.object({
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

export type FormValues = z.infer<typeof formSchema>;

export interface StepItem {
  num: number;
  label: string;
  sub: string;
  skipped?: boolean;
}
