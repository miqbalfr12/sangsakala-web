declare global {
  interface Window {
    loadJokulCheckout?: (url: string) => void;
  }
}

export const DOKU_JOKUL_SCRIPT_URL =
  process.env.NEXT_PUBLIC_DOKU_IS_PRODUCTION === "true"
    ? "https://jokul.doku.com/jokul-checkout-js/v1/jokul-checkout-1.0.0.js"
    : "https://sandbox.doku.com/jokul-checkout-js/v1/jokul-checkout-1.0.0.js";

/**
 * Membuka Popup Modal DOKU Checkout di atas halaman saat ini
 */
export function openDokuCheckout(paymentUrl: string): void {
  if (!paymentUrl) {
    console.error("🚨 paymentUrl DOKU tidak valid");
    return;
  }

  if (typeof window !== "undefined" && typeof window.loadJokulCheckout === "function") {
    console.log("💳 Membuka Popup DOKU Checkout:", paymentUrl);
    window.loadJokulCheckout(paymentUrl);
  } else {
    console.warn("⚠️ Jokul JS belum termuat, mengalihkan ke tab pembayaran...");
    window.open(paymentUrl, "_blank");
  }
}
