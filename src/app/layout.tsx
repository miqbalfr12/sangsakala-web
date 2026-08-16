import type {Metadata} from "next";
import {Inter, Montserrat} from "next/font/google";
import "./globals.css";
import {Header} from "@/components/layout/Header";
import {Footer} from "@/components/layout/Footer";

const inter = Inter({
 variable: "--font-inter",
 subsets: ["latin"],
});

const montserrat = Montserrat({
 variable: "--font-montserrat",
 subsets: ["latin"],
});

export const metadata = {
 title: "Sangsakala | Live Scoring & Horsebow Competition Management System",
 description:
  "Platform terpadu manajemen kejuaraan panahan tradisional. Daftar event, pantau live scoring secara real-time, dan dukung pelestarian olahraga sunnah bersama Sangsakala.com.",
 openGraph: {
  title: "Sangsakala | Live Scoring & Horsebow Competition Management System",
  description:
   "Platform terpadu manajemen kejuaraan panahan tradisional. Daftar event, pantau live scoring secara real-time, dan dukung pelestarian olahraga sunnah.",
  url: "https://sangsakala.com",
  siteName: "Sangsakala",
  images: [
   {
    url: "https://sangsakala.com/images/og-sangsakala.jpg", // Pastikan mengganti dengan URL gambar poster/logo Anda
    width: 1200,
    height: 630,
    alt: "Sangsakala - Horsebow Competition Management",
   },
  ],
  locale: "id_ID",
  type: "website",
 },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
 return (
  <html
   lang="id"
   className={`${inter.variable} ${montserrat.variable} h-full antialiased`}>
   <body className="min-h-full flex flex-col font-sans">
    <Header />
    <main className="flex-1">{children}</main>
    <Footer />
   </body>
  </html>
 );
}
