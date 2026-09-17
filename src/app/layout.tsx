import type {Metadata} from "next";
import {Inter, Montserrat} from "next/font/google";
import "./globals.css";
import {Header} from "@/components/layout/Header";
import {Footer} from "@/components/layout/Footer";
import { Toaster } from 'sonner';
import { MaintenanceOverlay } from "@/components/MaintenanceOverlay";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
 variable: "--font-inter",
 subsets: ["latin"],
});

const montserrat = Montserrat({
 variable: "--font-montserrat",
 subsets: ["latin"],
});

export const metadata: Metadata = {
 metadataBase: new URL('https://www.sangsakala.com'),
 title: "Sangsakala | Live Scoring & Horsebow Competition Management System",
 description:
  "Tingkatkan pengalaman kompetisi panahan Anda! Sistem registrasi kolektif yang mudah, live scoring akurat, dan informasi kejuaraan horsebow terlengkap di Indonesia.",
 openGraph: {
  title: "Sangsakala | Live Scoring & Horsebow Competition Management System",
  description:
   "Tingkatkan pengalaman kompetisi panahan Anda! Sistem registrasi kolektif yang mudah, live scoring akurat, dan informasi kejuaraan horsebow terlengkap di Indonesia.",
  url: "https://sangsakala.com",
  siteName: "Sangsakala",
  images: [
   {
    url: "/opengraph-image.png",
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
   suppressHydrationWarning
   className={`${inter.variable} ${montserrat.variable} h-full antialiased`}>
    <body className="min-h-full flex flex-col font-sans bg-background text-foreground transition-colors duration-200">
     <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MaintenanceOverlay />
      <Toaster position="top-center" richColors />
     </ThemeProvider>
    </body>
  </html>
 );
}
