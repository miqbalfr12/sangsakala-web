"use client";

import {useState, useEffect} from "react";
import Link from "next/link";
import {Menu, X} from "lucide-react";

export function Header() {
 const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

 // Fallback: Native DOM Event Listener
 useEffect(() => {
  const btn = document.getElementById("super-hamburger-btn");
  const handleClick = (e: Event) => {
   e.preventDefault();
   setIsMobileMenuOpen((prev) => !prev);
  };

  if (btn) {
   btn.addEventListener("click", handleClick);
   btn.addEventListener("touchstart", handleClick, {passive: false});
  }

  return () => {
   if (btn) {
    btn.removeEventListener("click", handleClick);
    btn.removeEventListener("touchstart", handleClick);
   }
  };
 }, []);

 return (
  <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
   <div className="container mx-auto px-4 flex h-16 items-center justify-between">
    {/* Logo */}
    <Link
     href="/"
     className="flex items-center space-x-2 relative z-50"
     onClick={() => setIsMobileMenuOpen(false)}>
     <span className="font-bold text-xl text-primary">Sangsakala</span>
    </Link>

    {/* Desktop Navigation */}
    <nav className="hidden md:flex gap-6 items-center">
     <Link
      href="/events"
      className="text-sm font-medium transition-colors hover:text-primary">
      Events
     </Link>
     <Link
      href="/donasi"
      className="text-sm font-medium transition-colors hover:text-primary">
      Donasi
     </Link>
     <Link
      href="/about"
      className="text-sm font-medium transition-colors hover:text-primary">
      Tentang Kami
     </Link>
    </nav>

    <button
     type="button"
     // GUNAKAN onClick bawaan React di sini
     onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
     className="md:hidden flex items-center justify-center p-2 rounded-md bg-primary/10 text-primary active:bg-primary/20 transition-colors z-[9999]"
     aria-label="Toggle menu">
     <div className="pointer-events-none flex items-center justify-center">
      {isMobileMenuOpen ? (
       <X className="h-7 w-7" />
      ) : (
       <Menu className="h-7 w-7" />
      )}
     </div>
    </button>
   </div>

   {/* Mobile Navigation Dropdown */}
   {isMobileMenuOpen && (
    <div className="md:hidden border-t bg-background shadow-2xl absolute w-full left-0 top-16 z-40 animate-in slide-in-from-top-2 fade-in duration-200">
     <nav className="container mx-auto px-4 flex flex-col py-4 gap-2">
      <Link
       href="/events"
       className="text-base font-bold transition-colors hover:text-primary hover:bg-primary/10 p-4 rounded-lg block"
       onClick={() => setIsMobileMenuOpen(false)}>
       Events
      </Link>
      <Link
       href="/donasi"
       className="text-base font-bold transition-colors hover:text-primary hover:bg-primary/10 p-4 rounded-lg block"
       onClick={() => setIsMobileMenuOpen(false)}>
       Donasi
      </Link>
      <Link
       href="/about"
       className="text-base font-bold transition-colors hover:text-primary hover:bg-primary/10 p-4 rounded-lg block"
       onClick={() => setIsMobileMenuOpen(false)}>
       Tentang Kami
      </Link>
     </nav>
    </div>
   )}
  </header>
 );
}
