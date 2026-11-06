import type {Metadata} from "next";
import "./globals.css";
import {TacticalHeader} from "@/components/tactical/TacticalHeader";
import {TacticalFooter} from "@/components/tactical/TacticalFooter";
import { Toaster } from 'sonner';
import { MaintenanceOverlay } from "@/components/MaintenanceOverlay";
import { ChunkErrorListener } from "@/components/ChunkErrorListener";
import { ThemeProvider } from "@/components/theme-provider";
import { PwaRegister } from "@/components/PwaRegister";

export const metadata: Metadata = {
 metadataBase: new URL('https://sangsakala.com'),
 title: {
  default: "Sangsakala | Live Scoring & Horsebow Competition Management System",
  template: "%s | Sangsakala",
 },
 description:
  "Tingkatkan pengalaman kompetisi panahan Anda! Platform nomor satu untuk registrasi kejuaraan panahan tradisional / horsebow, live scoring real-time FESPATI, dan manajemen turnamen terintegrasi.",
 keywords: [
  // Brand & Inti Platform
  "sangsakala",
  "sangsakala archery",
  "sangsakala live score",
  "sangsakala event",
  "sistem panahan sangsakala",

  // Regulasi & Federasi Panahan
  "fespati",
  "fespati indonesia",
  "aturan lomba fespati",
  "scoring day fespati",
  "selekcab fespati",
  "kejurnas fespati",
  "kormi panahan tradisional",

  // Jenis Busur & Disiplin
  "horsebow",
  "panahan tradisional",
  "panahan berkuda",
  "panahan jemparingan",
  "busur horsebow indonesia",
  "target face fespati",
  "ring 6 fespati",
  "target puta panahan",

  // Event, Kejuaraan, & Pendaftaran
  "kejuaraan panahan",
  "lomba panahan horsebow",
  "turnamen panahan indonesia",
  "jadwal lomba panahan 2026",
  "pendaftaran lomba panahan",
  "ihc 2026",
  "indonesia horsebow competition",

  // Scoring & Manajemen Pertandingan
  "live scoring panahan",
  "aplikasi panahan",
  "software scoring panahan",
  "bracket panahan",
  "rekap skor panahan",
  "leaderboard panahan horsebow",
  "kalkulator fespati",
 ],
 authors: [{ name: "Sangsakala Team", url: "https://sangsakala.com" }],
 creator: "Sangsakala",
 publisher: "Sangsakala Indonesia",
 alternates: {
  canonical: "./",
 },
 icons: {
  icon: "/icons/icon-192x192.png",
  shortcut: "/icons/icon-192x192.png",
  apple: "/icons/apple-touch-icon.png",
 },
 manifest: "/manifest.json",
 appleWebApp: {
  capable: true,
  statusBarStyle: "black-translucent",
  title: "Sangsakala",
 },
 openGraph: {
  title: "Sangsakala | Live Scoring & Horsebow Competition Management System",
  description:
   "Platform nomor satu untuk registrasi kejuaraan panahan tradisional / horsebow, live scoring real-time FESPATI, dan manajemen turnamen terintegrasi.",
  url: "https://sangsakala.com",
  siteName: "Sangsakala",
  locale: "id_ID",
  type: "website",
  images: [
   {
    url: "/images/og-default.jpg",
    width: 1200,
    height: 630,
    alt: "Sangsakala - Platform Panahan Tradisional & Live Scoring",
   },
  ],
 },
 twitter: {
  card: "summary_large_image",
  title: "Sangsakala | Live Scoring & Horsebow Competition Management System",
  description:
   "Platform registrasi kejuaraan panahan tradisional / horsebow & live scoring real-time FESPATI terlengkap di Indonesia.",
  images: ["/images/og-default.jpg"],
 },
 verification: {
  google: "google50e522889eaa6fc0.html",
 },
 robots: {
  index: true,
  follow: true,
  googleBot: {
   index: true,
   follow: true,
   "max-video-preview": -1,
   "max-image-preview": "large",
   "max-snippet": -1,
  },
 },
};

const jsonLdOrg = {
 "@context": "https://schema.org",
 "@graph": [
  {
   "@type": "SportsOrganization",
   "@id": "https://sangsakala.com/#organization",
   name: "Sangsakala",
   url: "https://sangsakala.com",
   logo: "https://sangsakala.com/icons/icon-512x512.png",
   description:
    "Platform ekosistem turnamen panahan tradisional horsebow, registrasi kontingen, dan live scoring real-time FESPATI di Indonesia.",
   address: {
    "@type": "PostalAddress",
    addressCountry: "ID",
   },
   contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Support",
    url: "https://sangsakala.com",
   },
  },
  {
   "@type": "WebSite",
   "@id": "https://sangsakala.com/#website",
   url: "https://sangsakala.com",
   name: "Sangsakala",
   publisher: {
    "@id": "https://sangsakala.com/#organization",
   },
   potentialAction: {
    "@type": "SearchAction",
    target: "https://sangsakala.com/events?q={search_term_string}",
    "query-input": "required name=search_term_string",
   },
  },
 ],
};

export default function RootLayout({children}: {children: React.ReactNode}) {
 return (
  <html
   lang="id"
   suppressHydrationWarning
   className="h-full antialiased">
    <head>
      <link rel="icon" href="/icons/icon-192x192.png" />
      <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
      <link rel="manifest" href="/manifest.json" />
      <meta name="theme-color" content="#0f172a" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="apple-mobile-web-app-title" content="Sangsakala" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Montserrat:wght@400;500;600;700;800&family=Oswald:wght@500;600;700&display=swap"
        rel="stylesheet"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
      />
    </head>
    <body className="min-h-full flex flex-col font-sans bg-background text-foreground transition-colors duration-200">
     <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange>
      <TacticalHeader />
      <main className="flex-1">{children}</main>
      <TacticalFooter />
      <MaintenanceOverlay />
      <ChunkErrorListener />
      <PwaRegister />
      <Toaster position="top-center" richColors />
     </ThemeProvider>
    </body>
  </html>
 );
}
