"use server";
import { headers } from "next/headers";

// [SPAM PREVENTION] In-memory Rate Limiter untuk Verifikasi WA
// Maksimal 30x cek per IP setiap 5 menit
const waVerifyRateLimitMap = new Map<string, { count: number; resetTime: number }>();
const VERIFY_MAX_REQUESTS = 30;
const VERIFY_WINDOW_MS = 5 * 60 * 1000; // 5 Menit

export async function verifyWaNumber(phoneNumber: string): Promise<{ valid: boolean; message: string }> {
  try {
    const headersList = await headers();
    const forwardedFor = headersList.get("x-forwarded-for") || headersList.get("x-real-ip");
    const ip = forwardedFor ? forwardedFor.split(',')[0].trim() : "unknown";

    if (ip !== "unknown") {
      const now = Date.now();
      const record = waVerifyRateLimitMap.get(ip) || { count: 0, resetTime: now + VERIFY_WINDOW_MS };

      if (now > record.resetTime) {
        record.count = 1;
        record.resetTime = now + VERIFY_WINDOW_MS;
      } else {
        record.count += 1;
      }
      
      waVerifyRateLimitMap.set(ip, record);

      if (record.count > VERIFY_MAX_REQUESTS) {
        return { 
          valid: false, 
          message: "Terlalu banyak permintaan cek nomor. Harap tunggu beberapa menit." 
        };
      }
    }
  } catch (e) {
    console.error("Gagal membaca headers untuk rate-limiting WA Checker", e);
  }

  try {
    let wabotUrl = "http://localhost:3001/cek-nomor";
    if (process.env.URL_WABOT) {
      wabotUrl = process.env.URL_WABOT.replace("/webhook-kirim", "/cek-nomor");
    }
    
    // Default success bypass if URL_WABOT is not defined properly in local (to prevent blocking dev entirely)
    // But since WABot is supposedly running locally at 3001, we will hit it.
    const wabotRes = await fetch(wabotUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.WABOT_API_KEY || "SANGSAKALA_RAHASIA_123",
      },
      body: JSON.stringify({ nomor: phoneNumber }),
      // Timeout pendek agar tidak hang jika Wabot offline
      signal: AbortSignal.timeout(5000) 
    });

    if (!wabotRes.ok) {
      // Jika bot error, anggap valid (bypass) supaya pendaftaran tidak terblokir
      console.warn("Wabot endpoint error saat cek WA. Fallback: Anggap Valid.");
      return { valid: true, message: "Validasi dilewati (Bot Offline)." };
    }

    const json = await wabotRes.json();
    return {
      valid: json.valid,
      message: json.valid ? "Nomor terdaftar di WhatsApp." : (json.message || "Nomor tidak terdaftar di WhatsApp.")
    };
  } catch (err: any) {
    console.warn("Wabot offline / timeout saat verifikasi WA. Fallback: Anggap Valid.", err.message);
    return { valid: true, message: "Server verifikasi sedang offline. Nomor akan divalidasi nanti." };
  }
}
