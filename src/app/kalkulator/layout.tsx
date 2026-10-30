import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kalkulator Waktu & Logistik Turnamen Panahan FESPATI | Sangsakala",
  description:
    "Simulasi cerdas alur waktu kualifikasi dan eliminasi, estimasi kebutuhan bantalan, target face, wasit, dan anggaran penyelenggaraan turnamen panahan FORPROV FESPATI 2026.",
  openGraph: {
    title: "Kalkulator Waktu & Logistik Turnamen Panahan FESPATI | Sangsakala",
    description:
      "Simulasi cerdas alur waktu kualifikasi dan eliminasi, kapasitas bantalan, jadwal kronologis, dan anggaran turnamen panahan.",
    url: "https://sangsakala.com/kalkulator",
    siteName: "Sangsakala",
    locale: "id_ID",
    type: "website",
  },
};

export default function KalkulatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
