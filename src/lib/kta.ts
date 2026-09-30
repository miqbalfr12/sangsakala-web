import membersData from "./data/fespati-garut-members.json";

export interface FespatiMember {
  no: number;
  nia: string;
  nama: string;
  status: "AKTIF" | "BERAKHIR" | string;
  masaBerlaku: string;
  klub: string;
  pengcab: string;
  jabatan?: string;
  noTelp?: string;
}

export type KtaVerificationCode =
  | "EMPTY_OR_DASH" // Tidak mengisi KTA atau "-" -> Peserta Scoring Day (Non-Selekcab)
  | "NOT_FOUND" // KTA tidak ada di database -> Wajib hapus atau ganti
  | "NAME_MISMATCH" // KTA ada tapi nama tidak cocok -> Peringatan nama harus sama persis
  | "EXPIRED" // KTA ada & nama cocok, tapi status BERAKHIR -> Peserta Scoring Day (KTA Tidak Aktif)
  | "ACTIVE_MATCH"; // KTA ada, nama cocok, status AKTIF -> Peserta SELEKCAB & Scoring Day

export interface KtaVerificationResult {
  code: KtaVerificationCode;
  isValid: boolean; // true jika boleh lanjut ke tahap berikutnya
  eligibleSelekcab: boolean; // true jika masuk evaluasi selekcab
  member: FespatiMember | null;
  message: string;
  badgeLabel: string;
  badgeColor: "emerald" | "amber" | "red" | "gray";
}

function normalizeString(str: string): string {
  return str
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function checkKta(
  inputKta: string | undefined | null,
  inputName: string | undefined | null
): KtaVerificationResult {
  const cleanKta = (inputKta || "").trim();
  const cleanName = (inputName || "").trim();

  // 1. Jika kosong atau tanda strip "-"
  if (!cleanKta || cleanKta === "-" || cleanKta === "--" || cleanKta === "0") {
    return {
      code: "EMPTY_OR_DASH",
      isValid: true,
      eligibleSelekcab: false,
      member: null,
      message: "Terdaftar sebagai Peserta Scoring Day (Umum / Non-Selekcab).",
      badgeLabel: "PESERTA SCORING DAY (NON-SELEKCAB)",
      badgeColor: "gray",
    };
  }

  // Bersihkan angka KTA (hanya digit)
  const numericKta = cleanKta.replace(/\D/g, "");
  const found = (membersData as FespatiMember[]).find(
    (m) => m.nia === cleanKta || (numericKta && m.nia === numericKta)
  );

  // 2. KTA tidak ditemukan dalam database
  if (!found) {
    return {
      code: "NOT_FOUND",
      isValid: false,
      eligibleSelekcab: false,
      member: null,
      message: `No. KTA "${cleanKta}" tidak terdaftar dalam database anggota FESPATI Garut. Jika bukan anggota resmi FESPATI Garut, silakan hapus No. KTA ini untuk bertanding di Scoring Day.`,
      badgeLabel: "KTA TIDAK TERDAFTAR",
      badgeColor: "red",
    };
  }

  // 3. KTA ditemukan -> Cek kecocokan nama
  const normInputName = normalizeString(cleanName);
  const normMemberName = normalizeString(found.nama);

  if (!normInputName) {
    return {
      code: "NAME_MISMATCH",
      isValid: false,
      eligibleSelekcab: false,
      member: found,
      message: `No. KTA terdaftar a.n. "${found.nama}" (${found.klub}). Masukkan nama peserta sesuai kartu KTA.`,
      badgeLabel: "NAMA BELUM DIISI",
      badgeColor: "amber",
    };
  }

  // Cek apakah nama cocok (exact atau substring matching untuk toleransi singkatan nama)
  const isNameMatch =
    normInputName === normMemberName ||
    normInputName.includes(normMemberName) ||
    normMemberName.includes(normInputName);

  if (!isNameMatch) {
    return {
      code: "NAME_MISMATCH",
      isValid: false,
      eligibleSelekcab: false,
      member: found,
      message: `No. KTA ini terdaftar atas nama "${found.nama}" (${found.klub}). Nama peserta saat ini ("${cleanName}") tidak sesuai.`,
      badgeLabel: "NAMA TIDAK SESUAI KTA",
      badgeColor: "amber",
    };
  }

  // 4. Nama cocok -> Cek apakah status AKTIF atau BERAKHIR
  const isActive = found.status.toUpperCase() === "AKTIF";

  if (!isActive) {
    return {
      code: "EXPIRED",
      isValid: true,
      eligibleSelekcab: false,
      member: found,
      message: `Terverifikasi a.n. "${found.nama}" (${found.klub}). Status KTA BERAKHIR (per ${found.masaBerlaku}). Anda terdaftar sebagai Peserta Scoring Day (KTA Tidak Aktif), tidak masuk penjaringan SELEKCAB kecuali konfirmasi perpanjangan ke pengurus FESPATI Garut.`,
      badgeLabel: "SCORING DAY (KTA TIDAK AKTIF)",
      badgeColor: "amber",
    };
  }

  // 5. KTA Aktif & Nama Cocok
  return {
    code: "ACTIVE_MATCH",
    isValid: true,
    eligibleSelekcab: true,
    member: found,
    message: `Terverifikasi a.n. "${found.nama}" (${found.klub}). Status KTA AKTIF (s/d ${found.masaBerlaku}). Memenuhi syarat nominasi penjaringan atlet SELEKCAB & Scoring Day.`,
    badgeLabel: "ANGGOTA AKTIF // ELIGIBLE SELEKCAB",
    badgeColor: "emerald",
  };
}

/**
 * Verifikasi KTA langsung via REST API Sangsakala API (PostgreSQL database)
 * dengan graceful fallback ke local JSON jika offline / terjadi network error.
 */
export async function verifyKtaApi(
  inputKta: string | undefined | null,
  inputName: string | undefined | null
): Promise<KtaVerificationResult> {
  const cleanKta = (inputKta || "").trim();
  const cleanName = (inputName || "").trim();

  // 1. Cek kasus kosong / dash langsung secara lokal
  if (!cleanKta || cleanKta === "-" || cleanKta === "--" || cleanKta === "0") {
    return checkKta(cleanKta, cleanName);
  }

  const apiUrl =
    process.env.NEXT_PUBLIC_SANGSAKALA_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "https://api.sangsakala.com";

  try {
    const res = await fetch(
      `${apiUrl}/kta/verify/${encodeURIComponent(cleanKta)}?name=${encodeURIComponent(cleanName)}`,
      {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store",
      }
    );

    if (res.ok) {
      const data = await res.json();
      return {
        code: data.code,
        isValid: data.isValid,
        eligibleSelekcab: data.eligibleSelekcab,
        member: data.member
          ? {
              no: 1,
              nia: data.member.ktaNumber || cleanKta,
              nama: data.member.name,
              status: data.member.status === "ACTIVE" ? "AKTIF" : "BERAKHIR",
              masaBerlaku: data.member.validUntil || "-",
              klub: data.member.kontingen || "Pengcab Garut",
              pengcab: "KABUPATEN GARUT",
            }
          : null,
        message: data.message,
        badgeLabel: data.badgeLabel,
        badgeColor: data.badgeColor,
      };
    }
  } catch (err) {
    console.warn("⚠️ [verifyKtaApi] Network call failed, falling back to local database:", err);
  }

  // Fallback lokal jika API gagal
  return checkKta(cleanKta, cleanName);
}

