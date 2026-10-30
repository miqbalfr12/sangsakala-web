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
 metadataBase: new URL('https://www.sangsakala.com'),
 title: "Sangsakala | Live Scoring & Horsebow Competition Management System",
 description:
  "Tingkatkan pengalaman kompetisi panahan Anda! Sistem registrasi kolektif yang mudah, live scoring akurat, dan informasi kejuaraan horsebow terlengkap di Indonesia.",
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
   "Tingkatkan pengalaman kompetisi panahan Anda! Sistem registrasi kolektif yang mudah, live scoring akurat, dan informasi kejuaraan horsebow terlengkap di Indonesia.",
  url: "https://sangsakala.com",
  siteName: "Sangsakala",
  locale: "id_ID",
  type: "website",
 },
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
