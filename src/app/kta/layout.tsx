import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verifikasi & Cek KTA FESPATI Garut",
  description:
    "Layanan pengecekan dan verifikasi mandiri nomor Kartu Tanda Anggota (KTA) FESPATI Pengcab Garut untuk syarat kejuaraan panahan resmi.",
  openGraph: {
    title: "Verifikasi & Cek KTA FESPATI Garut",
    description:
      "Layanan pengecekan dan verifikasi nomor Kartu Tanda Anggota (KTA) FESPATI Garut.",
    url: "https://sangsakala.com/kta",
  },
};

export default function KtaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
