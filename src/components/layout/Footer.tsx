import Link from "next/link";

export function Footer() {
 return (
  <footer className="border-t py-8 mt-auto bg-muted/20">
   <div className="container mx-auto px-4 flex flex-col items-center justify-between gap-4 md:flex-row">
    <div className="flex flex-col items-center gap-2 md:items-start text-center md:text-left">
     <p className="text-sm font-semibold text-foreground">
      Yayasan WALUYA RAHMAT INSANI NUSANTARA
     </p>
     <p className="text-xs text-muted-foreground max-w-sm">
      Berfokus pada integrasi kesehatan holistik, pemenuhan gizi, dan
      pembentukan karakter generasi melalui pembinaan olahraga sunnah.
     </p>
    </div>
    <div className="flex flex-col md:flex-row gap-4 md:gap-6 text-sm text-muted-foreground">
     <Link
      href="/terms-and-conditions"
      className="hover:text-primary hover:underline underline-offset-4">
      Terms & Conditions
     </Link>
     <Link
      href="/privacy-policy"
      className="hover:text-primary hover:underline underline-offset-4">
      Privacy Policy
     </Link>
     <Link
      href="/refund-policy"
      className="hover:text-primary hover:underline underline-offset-4">
      Refund Policy
     </Link>
    </div>
   </div>
  </footer>
 );
}
