"use server";
import { events } from "@/lib/data";
import { getPublicEventBySlug } from "@/lib/apiEvents";
import { headers } from "next/headers";

// [SPAM PREVENTION] In-memory Rate Limiter
// Mencegah eksploitasi dan DDoS (Isu F: Spam Abuse)
// Membatasi maksimal 5 pendaftaran per IP dalam window 1 jam
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const MAX_REQUESTS = 5; 
const WINDOW_MS = 60 * 60 * 1000; // 1 Jam
const PRUNE_INTERVAL_MS = 10 * 60 * 1000; // 10 Menit interval pruning
let lastPruneTime = Date.now();

// Fungsi pembersihan otomatis untuk mengeliminasi kebocoran memori (Task S1.9)
function pruneExpiredRateLimits() {
  const now = Date.now();
  if (now - lastPruneTime < PRUNE_INTERVAL_MS && rateLimitMap.size < 1000) return;
  lastPruneTime = now;
  for (const [ipKey, record] of rateLimitMap.entries()) {
    if (now > record.resetTime) {
      rateLimitMap.delete(ipKey);
    }
  }
}

// Catatan: nama fungsi ini sebelumnya "submitToGoogleSheets" — peninggalan era GAS.
// Isinya 100% menyimpan ke PostgreSQL via sangsakala-api (POST /register), tidak ada
// panggilan Google apa pun. Nama diganti agar tidak menyesatkan engineer/agent berikutnya.
export async function submitRegistration(data: any) {
  // Prune entri expired sebelum memproses request baru
  pruneExpiredRateLimits();

 // 0. Rate Limiting Check
 try {
  const headersList = await headers();
  const forwardedFor = headersList.get("x-forwarded-for") || headersList.get("x-real-ip");
  const ip = forwardedFor ? forwardedFor.split(',')[0].trim() : "unknown";

  if (ip !== "unknown") {
   const now = Date.now();
   const record = rateLimitMap.get(ip) || { count: 0, resetTime: now + WINDOW_MS };

   if (now > record.resetTime) {
    record.count = 1;
    record.resetTime = now + WINDOW_MS;
   } else {
    record.count += 1;
   }
   
   rateLimitMap.set(ip, record);

   if (record.count > MAX_REQUESTS) {
    console.warn(`🚨 [RATE LIMIT] IP ${ip} mencoba mendaftar terlalu sering (Potensi Spam).`);
    return { 
     success: false, 
     message: "Terlalu banyak permintaan pendaftaran. Harap tunggu 1 jam sebelum mencoba lagi atau hubungi panitia." 
    };
   }
  }
 } catch (e) {
  console.error("Gagal membaca headers untuk rate-limiting", e);
 }
 // 1. Generate unique IDs for participants
 if (data.type === "registration" && data.participants) {
  data.participants.forEach((p: any) => {
   // Generate only if not already provided by client
   if (!p.uniqueId) {
    const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase();
    p.uniqueId = `P-${randomStr}`;
   }
  });

  // [SECURITY PATCH] Recalculate totalPrice securely on server
  let event = await getPublicEventBySlug(data.eventSlug, { noStore: true });
  if (!event) {
    event = events.find((e) => e.slug === data.eventSlug) || null;
  }
  if (event) {
   let secureTotalPrice = 0;
   data.participants.forEach((p: any) => {
    p.categoryIds?.forEach((catId: string) => {
     const category = event.categories.find((c) => c.id === catId);
     if (category) secureTotalPrice += category.price;
    });
   });
   let ktaBundlesTotal = 0;
   if (Array.isArray(data.participants)) {
    data.participants.forEach((p: any) => {
     if (p.bundleKta) {
      const fee = p.bundleType === "RENEWAL" ? 80000 : 125000;
      ktaBundlesTotal += fee;
     }
    });
   }
   if (ktaBundlesTotal === 0 && data.bundleKta) {
    ktaBundlesTotal = data.bundleType === "RENEWAL" ? 80000 : 125000;
   }
   secureTotalPrice += ktaBundlesTotal;
   data.totalPrice = secureTotalPrice; // Override malicious client data
  }
 }

 // 2. Simpan data ke Database PostgreSQL (sangsakala-api)
 // 🚀 PRIORITAS 1 & SATU-SATUNYA SUMBER KEBENARAN
 const API_URL = process.env.SANGSAKALA_API_URL || "http://localhost:4000";
 
 try {
  const apiRes = await fetch(`${API_URL}/register`, {
   method: "POST",
   headers: { "Content-Type": "application/json" },
   body: JSON.stringify(data),
  });

  if (!apiRes.ok) {
   const errorData = await apiRes.json().catch(() => ({}));
   console.error("[submitOrder] Gagal menyimpan ke API:", errorData);
   // Jika API gagal (misal data tidak valid), kita batalkan registrasi dan return error
   return { success: false, message: errorData.message || "Gagal menyimpan pendaftaran ke server utama." };
  }
  
  const apiJson = await apiRes.json();
  console.log("✅ [submitOrder] Tersimpan di PostgreSQL sangsakala-api:", apiJson);
 } catch (apiErr: any) {
  console.error(`[submitOrder] ⚠️ Server sangsakala-api offline atau error:`, apiErr);
  return { success: false, message: "Server pendaftaran sedang tidak dapat dihubungi (Offline). Harap coba beberapa saat lagi." };
 }

 // 3. Format & Send WhatsApp Message via WABot Local API
 // Dijalankan SETELAH database berhasil tersimpan (Fire-and-Forget)
 if (data.type === "registration" && data.whatsapp) {
  try {
   let waMessage = `✅ *PENDAFTARAN BERHASIL DITERIMA*\n\n`;
   waMessage += `Halo *${data.koordinatorName}*,\nTerima kasih telah mendaftar di event *${data.eventName}*.\n\n`;
   waMessage += `Order ID: ${data.orderId}\n`;
   waMessage += `> Tipe: ${data.registrationType}\n`;
   waMessage += `> Klub/Utusan: ${data.klub}\n`;
   waMessage += `> Wilayah: ${data.kabupatenKota}, ${data.provinsi}\n\n`;
   waMessage += `*DATA PESERTA:*\n`;

   data.participants.forEach((p: any, index: number) => {
    waMessage += `[${p.uniqueId}] ${p.name}\n`;
    const cleanSekolah = p.asalSekolah?.trim();
    if (cleanSekolah && cleanSekolah !== "-" && cleanSekolah.toLowerCase() !== "none") {
     waMessage += `> Asal sekolah : ${cleanSekolah}\n`;
    }
    const cleanNisn = p.nisn?.trim();
    if (cleanNisn && cleanNisn !== "-" && cleanNisn.toLowerCase() !== "none") {
     waMessage += `> NISN : ${cleanNisn}\n`;
    }
    const cleanKta = p.noKta?.trim();
    if (cleanKta && cleanKta !== "-" && cleanKta.toLowerCase() !== "none") {
     waMessage += `> KTA: ${cleanKta}\n`;
    }
    const kats = Array.isArray(p.categoryIds) ? p.categoryIds.join(", ") : (p.categoryIds || "-");
    waMessage += `> Kategori : ${kats}\n`;
    if (p.bundleKta) {
     const ktaAction = p.bundleType === "RENEWAL" ? "Perpanjangan KTA (+ Rp 80.000)" : "Buat KTA Baru (+ Rp 125.000)";
     waMessage += `> Layanan KTA: ${ktaAction}\n`;
    }
    if (index < data.participants.length - 1) {
     waMessage += `\n`;
    }
   });

   const bundledParticipants = Array.isArray(data.participants)
    ? data.participants.filter((p: any) => p.bundleKta)
    : [];

   if (bundledParticipants.length > 0) {
    waMessage += `\n*LAYANAN TAMBAHAN (KTA FESPATI GARUT):*\n`;
    bundledParticipants.forEach((bp: any) => {
     const action = bp.bundleType === "RENEWAL" ? "Perpanjang (+ Rp 80.000)" : "Buat Baru (+ Rp 125.000)";
     waMessage += `> ${bp.name}: ${action}\n`;
    });
   } else if (data.bundleKta) {
    const bundleLabel = data.bundleType === "RENEWAL"
     ? "Perpanjangan KTA FESPATI Garut (+ Rp 80.000)"
     : "Pembuatan KTA Baru FESPATI Garut (+ Rp 125.000)";
    waMessage += `\n*LAYANAN TAMBAHAN:*\n> Bundling KTA: ${bundleLabel}\n`;
   }

   waMessage += `\n*Total Tagihan: Rp ${data.totalPrice.toLocaleString("id-ID")}*\n\n`;

   const isIndividu = data.registrationType === "Individu";
   const dashboardId =
    isIndividu && data.participants && data.participants.length > 0
     ? `peserta=${data.participants[0].uniqueId}`
     : `kolektif=${data.orderId}`;

   const dashboardBaseUrl = data.eventSlug
    ? `https://${data.eventSlug}.sangsakala.com`
    : `http://localhost:3000`;

   waMessage += `Harap segera melakukan transfer pembayaran dan upload bukti transfer melalui link berikut:\n`;
   waMessage += `👉 ${dashboardBaseUrl}/dashboard?${dashboardId}\n\n`;
   waMessage += `Abaikan pesan ini jika Anda sudah melakukan pembayaran. Terima kasih.`;

   // Kirim webhook ke sangsakala-wabot
   const wabotUrl =
    process.env.URL_WABOT || "http://localhost:3001/webhook-kirim";

   // Kirim ke Peserta (diberi timeout 3.5 detik agar checkout DOKU tidak terblokir jika bot sibuk)
   try {
    const wabotRes = await fetch(wabotUrl, {
     method: "POST",
     headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.WABOT_API_KEY || "SANGSAKALA_RAHASIA_123",
     },
     body: JSON.stringify({
      nomor: data.whatsapp,
      pesan: waMessage,
     }),
     signal: AbortSignal.timeout(3500),
    });

    if (!wabotRes.ok) {
     const errData = await wabotRes.json().catch(() => ({}));
     console.error("⚠️ Wabot menolak pengiriman ke peserta (Nomor WA tidak valid):", errData);
    } else {
     console.log("✅ WhatsApp bot notification triggered successfully to participant");
    }
   } catch (waFetchErr: any) {
    console.warn("⚠️ [Wabot Timeout/Bypass] Notifikasi WA peserta di-bypass agar pendaftaran & DOKU checkout tetap instan:", waFetchErr.message);
   }

   // Kirim notifikasi ke Admin/Panitia Event HANYA untuk pendaftaran resmi
   const isSimulation = data.participants.some((p: any) =>
     p.categoryIds?.some((c: string) => c.toLowerCase().includes("demo"))
   );

   // 🔥 Fire-and-forget: Kirim notifikasi ke Admin di background
   if (!isSimulation && data.contacts && Array.isArray(data.contacts)) {
    let adminMessage = `🚨 *PENDAFTARAN BARU MASUK!* 🚨\n\n`;
    adminMessage += `Ada pendaftaran baru untuk event *${data.eventName}*.\n\n`;
    adminMessage += `Order ID: ${data.orderId}\n`;
    adminMessage += `> Tipe: ${data.registrationType}\n`;
    adminMessage += `Penanggung Jawab: ${data.koordinatorName}\n`;
    adminMessage += `> Klub: ${data.klub}\n`;
    adminMessage += `> Wilayah: ${data.kabupatenKota}, ${data.provinsi}\n`;
    adminMessage += `> WhatsApp: ${data.whatsapp}\n\n`;

    adminMessage += `*DATA PESERTA:*\n`;
    data.participants.forEach((p: any, index: number) => {
     adminMessage += `[${p.uniqueId}] ${p.name}\n`;
     const cleanSekolah = p.asalSekolah?.trim();
     if (cleanSekolah && cleanSekolah !== "-" && cleanSekolah.toLowerCase() !== "none") {
      adminMessage += `> Asal sekolah : ${cleanSekolah}\n`;
     }
     const cleanNisn = p.nisn?.trim();
     if (cleanNisn && cleanNisn !== "-" && cleanNisn.toLowerCase() !== "none") {
      adminMessage += `> NISN : ${cleanNisn}\n`;
     }
     const cleanKta = p.noKta?.trim();
     if (cleanKta && cleanKta !== "-" && cleanKta.toLowerCase() !== "none") {
      adminMessage += `> KTA: ${cleanKta}\n`;
     }
     const kats = Array.isArray(p.categoryIds) ? p.categoryIds.join(", ") : (p.categoryIds || "-");
     adminMessage += `> Kategori : ${kats}\n`;
     if (p.bundleKta) {
      const ktaAction = p.bundleType === "RENEWAL" ? "Perpanjangan KTA (+ Rp 80.000)" : "Buat KTA Baru (+ Rp 125.000)";
      adminMessage += `> Layanan KTA: ${ktaAction}\n`;
     }
     if (index < data.participants.length - 1) {
      adminMessage += `\n`;
     }
    });

    if (bundledParticipants.length > 0) {
     adminMessage += `\n*LAYANAN TAMBAHAN (KTA FESPATI GARUT):*\n`;
     bundledParticipants.forEach((bp: any) => {
      const action = bp.bundleType === "RENEWAL" ? "Perpanjang (+ Rp 80.000)" : "Buat Baru (+ Rp 125.000)";
      adminMessage += `> ${bp.name}: ${action}\n`;
     });
    } else if (data.bundleKta) {
     const bundleLabel = data.bundleType === "RENEWAL"
      ? "Perpanjangan KTA FESPATI Garut (+ Rp 80.000)"
      : "Pembuatan KTA Baru FESPATI Garut (+ Rp 125.000)";
     adminMessage += `\n*LAYANAN TAMBAHAN:*\n> Bundling KTA: ${bundleLabel}\n`;
    }

    adminMessage += `\n*Total Tagihan: Rp ${data.totalPrice.toLocaleString("id-ID")}*\n\n`;
    adminMessage += `Silakan pantau dan konfirmasi jika bukti transfer sudah dikirim oleh pendaftar.`;

    // Kirim ke semua kontak admin secara paralel, tanpa menunggu hasilnya
    Promise.all(
     data.contacts
      .filter((c: any) => c.phone)
      .map((contact: any) =>
       fetch(wabotUrl, {
        method: "POST",
        headers: {
         "Content-Type": "application/json",
         "x-api-key": process.env.WABOT_API_KEY || "SANGSAKALA_RAHASIA_123",
        },
        body: JSON.stringify({ nomor: contact.phone, pesan: adminMessage }),
       }).then(() => console.log(`✅ WhatsApp bot notification triggered to admin: ${contact.name}`))
       .catch((err: any) => console.error(`❌ Failed to send to admin ${contact.name}`, err))
      )
    ).catch(() => {});
   }

   // 4. Notifikasi ke WAG Pengurus KTA jika ada Bundling KTA
   const wagKtaNotification = process.env.WAG_KTA_NOTIFICATION || "120363428855563202@g.us";
   const ktaItems = bundledParticipants.length > 0
    ? bundledParticipants
    : (data.bundleKta ? [{
       name: data.koordinatorName || data.participants[0]?.name,
       noKta: data.participants[0]?.noKta,
       bundleType: data.bundleType,
      }] : []);

   if (ktaItems.length > 0 && wagKtaNotification) {
    let ktaMsg = `📋 *PENDAFTARAN BUNDLING KTA FESPATI GARUT* 📋\n\n`;
    ktaMsg += `Ada pendaftar event yang menyertakan pengajuan KTA (${ktaItems.length} atlet):\n\n`;
    ktaMsg += `Event: *${data.eventName}*\n`;
    ktaMsg += `Order ID: ${data.orderId}\n`;
    ktaMsg += `Penanggung Jawab: *${data.koordinatorName || data.participants[0]?.name}*\n`;
    ktaMsg += `WhatsApp: ${data.whatsapp}\n`;
    ktaMsg += `Klub/Utusan: ${data.klub}\n`;
    ktaMsg += `Wilayah: ${data.kabupatenKota}, ${data.provinsi}\n\n`;
    ktaMsg += `*DAFTAR PENGAJUAN KTA:*\n`;
    ktaItems.forEach((item: any, idx: number) => {
     const action = item.bundleType === "RENEWAL" ? "Perpanjangan (+ Rp 80.000)" : "Buat Baru (+ Rp 125.000)";
     const cleanKta = item.noKta?.trim();
     const ktaInfo = cleanKta && cleanKta !== "-" && cleanKta.toLowerCase() !== "none" ? `No. KTA: ${cleanKta}` : "(Pengajuan Baru)";
     ktaMsg += `${idx + 1}. *${item.name}* [${ktaInfo}]\n> Layanan: ${action}\n`;
    });
    ktaMsg += `\nTotal Tagihan (Event + KTA): *Rp ${data.totalPrice.toLocaleString("id-ID")}*\n`;
    ktaMsg += `Status: *Menunggu Pembayaran*\n`;
    ktaMsg += `_Sistem Notifikasi Otomatis Sangsakala_`;

    fetch(wabotUrl, {
     method: "POST",
     headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.WABOT_API_KEY || "SANGSAKALA_RAHASIA_123",
     },
     body: JSON.stringify({ nomor: wagKtaNotification, pesan: ktaMsg }),
    })
     .then(() => console.log("✅ Notifikasi bundling KTA berhasil dikirim ke WAG Pengurus KTA"))
     .catch((err: any) => console.error("❌ Gagal kirim notifikasi ke WAG Pengurus KTA:", err));
   }

  } catch (waError) {
   console.error(
    "❌ Failed to send WhatsApp notification via bot. Is WABot running on port 3001?",
    waError,
   );
   // Tidak melakukan throw error, operasi dianggap sukses
  }
 }

 // Selalu kembalikan sukses jika berhasil melewati tahap Database
 return { success: true, orderId: data.orderId };
}
