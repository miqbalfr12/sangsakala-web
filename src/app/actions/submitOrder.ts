"use server";
import {events} from "@/lib/data";

export async function submitToGoogleSheets(data: any) {
 const scriptUrl = process.env.URL_script_google;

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
  const event = events.find((e) => e.slug === data.eventSlug);
  if (event) {
   let secureTotalPrice = 0;
   data.participants.forEach((p: any) => {
    p.categoryIds?.forEach((catId: string) => {
     const category = event.categories.find((c) => c.id === catId);
     if (category) secureTotalPrice += category.price;
    });
   });
   data.totalPrice = secureTotalPrice; // Override malicious client data
  }
 }

 // 2. Format & Send WhatsApp Message via WABot Local API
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
    if (index < data.participants.length - 1) {
     waMessage += `\n`;
    }
   });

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
   // Menggunakan URL_WABOT dari .env.local (jika ada), jika tidak gunakan localhost lokal
   const wabotUrl =
    process.env.URL_WABOT || "http://localhost:3001/webhook-kirim";

   // Kirim ke Peserta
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
   });

   // BAGIAN PENTING: Cek apakah Wabot menolak nomornya (misal 404 Unregistered)
   if (!wabotRes.ok) {
    const errData = await wabotRes.json().catch(() => ({}));
    console.error("Wabot menolak pengiriman ke peserta:", errData);
    // Langsung lempar error agar tidak tersimpan ke Google Sheets
    return {
     success: false,
     message:
      errData.error ||
      "Nomor WhatsApp tidak valid atau tidak terdaftar di WhatsApp. Harap periksa kembali.",
    };
   }

   console.log(
    "WhatsApp bot notification triggered successfully to participant",
   );

   // Kirim notifikasi ke Admin/Panitia Event HANYA untuk pendaftaran resmi
   const isSimulation = data.participants.some((p: any) =>
     p.categoryIds?.some((c: string) => c.toLowerCase().includes("demo"))
   );

   // 🔥 Fire-and-forget: Kirim notifikasi ke Admin di background (paralel, tidak memblokir)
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
     if (index < data.participants.length - 1) {
      adminMessage += `\n`;
     }
    });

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
       }).then(() => console.log(`WhatsApp bot notification triggered to admin: ${contact.name}`))
       .catch((err: any) => console.error(`Failed to send to admin ${contact.name}`, err))
      )
    ).catch(() => {});
   }

  } catch (waError) {
   console.error(
    "Failed to send WhatsApp notification via bot. Is WABot running on port 3001?",
    waError,
   );
   // Kita tidak melakukan throw error agar data tetap masuk ke Google Sheet meski WA bot mati
  }
 }

 // 3. Simpan data ke Database
 // 🚀 PRIORITAS 1: sangsakala-api (PostgreSQL Kilat + BullMQ Background Sync)
 const API_URL = process.env.SANGSAKALA_API_URL || "http://localhost:4000";
 const USE_NEW_BACKEND = process.env.NEXT_PUBLIC_USE_NEW_BACKEND !== "false";

 if (USE_NEW_BACKEND) {
  try {
   const apiRes = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
   });

   if (apiRes.ok) {
    const apiJson = await apiRes.json();
    console.log("✅ [submitOrder] Tersimpan di PostgreSQL sangsakala-api:", apiJson);
    return { success: true };
   }
   console.warn(`[submitOrder] ⚠️ sangsakala-api status (${apiRes.status}), beralih ke fallback Google Sheets...`);
  } catch (apiErr: any) {
   console.warn(`[submitOrder] ⚠️ Server sangsakala-api offline (${apiErr.message}), beralih otomatis ke Google Sheets!`);
  }
 }

 // 📋 FALLBACK / SISTEM LAMA: Kirim langsung ke Google Sheets (GAS)
 if (!scriptUrl) {
  console.warn(
   "URL_script_google is not defined in environment variables. Simulating success for MVP.",
  );
  return {success: true};
 }

 try {
  const res = await fetch(scriptUrl, {
   method: "POST",
   headers: {"Content-Type": "application/json"},
   body: JSON.stringify(data),
  });

  const responseText = await res.text();
  console.log("GAS Response:", responseText);

  return {success: true};
 } catch (err) {
  console.error("Error pushing data to google script:", err);
  return {success: true};
 }
}
