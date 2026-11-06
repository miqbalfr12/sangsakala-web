import { events as fallbackEvents, EventData } from "./data";

const API_BASE_URL =
  process.env.INTERNAL_API_URL ||
  process.env.SANGSAKALA_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:4000";

/**
 * Mengambil seluruh daftar event publik dari sangsakala-api (PostgreSQL 16).
 * Menggunakan ISR 1 jam (3600 detik) dengan cache tag 'events'.
 * Fallback aman ke fallbackEvents jika server API tidak dapat dijangkau.
 */
export async function getPublicEvents(): Promise<EventData[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/events/public`, {
      next: {
        revalidate: 3600, // ISR: 1 Jam
        tags: ["events"],
      },
    });

    if (!res.ok) {
      console.warn(`[getPublicEvents] API HTTP ${res.status}, falling back to static data.`);
      return fallbackEvents;
    }

    const json = await res.json();
    if (json.success && Array.isArray(json.events) && json.events.length > 0) {
      return json.events as EventData[];
    }
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data as EventData[];
    }

    return fallbackEvents;
  } catch (error) {
    console.warn("[getPublicEvents] API offline or error, falling back to static data:", error);
    return fallbackEvents;
  }
}

/**
 * Mengambil data detail 1 event publik beserta seluruh kategorinya berdasarkan slug.
 * @param slug - Slug event (contoh: "indonesia-horsebow-competition-2026")
 * @param options.noStore - Set true jika dipanggil dari alur checkout/form registrasi (100% Realtime)
 */
export async function getPublicEventBySlug(
  slug: string,
  options?: { noStore?: boolean }
): Promise<EventData | null> {
  const isNoStore = Boolean(options?.noStore);

  try {
    const fetchOptions: RequestInit = isNoStore
      ? { cache: "no-store" }
      : {
          next: {
            revalidate: 3600, // ISR: 1 Jam
            tags: ["events", `event-${slug}`],
          },
        };

    const res = await fetch(`${API_BASE_URL}/events/public/${slug}`, fetchOptions);

    if (!res.ok) {
      if (res.status === 404) return null;
      console.warn(`[getPublicEventBySlug] API HTTP ${res.status} for ${slug}, checking fallback.`);
      return fallbackEvents.find((e) => e.slug === slug) || null;
    }

    const json = await res.json();
    if (json.success && json.event) {
      return json.event as EventData;
    }
    if (json.success && json.data) {
      return json.data as EventData;
    }

    return fallbackEvents.find((e) => e.slug === slug) || null;
  } catch (error) {
    console.warn(`[getPublicEventBySlug] API error for ${slug}, checking fallback:`, error);
    return fallbackEvents.find((e) => e.slug === slug) || null;
  }
}
