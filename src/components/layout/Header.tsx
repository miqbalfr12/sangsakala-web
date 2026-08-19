import Link from "next/link";
import {Menu, X} from "lucide-react";

export function Header() {
 return (
  <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
   <style>{`
        /* Pure CSS Mobile Menu Toggle */
        #mobile-menu-toggle:checked ~ label .icon-menu { display: none; }
        #mobile-menu-toggle:not(:checked) ~ label .icon-x { display: none; }
        #mobile-menu-toggle:checked ~ .mobile-nav-dropdown { display: block; animation: slideDown 0.2s ease-out forwards; }
        
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

   <div className="container mx-auto px-4 flex h-16 items-center justify-between">
    {/* Logo */}
    <Link
     href="/"
     className="flex items-center space-x-2 relative z-50">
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
     <Link
      href="/sambutan"
      className="text-sm font-medium transition-colors hover:text-primary">
      Sambutan
     </Link>
    </nav>

    {/* Mobile Menu - 100% Pure HTML & CSS (Bypass React Hydration Errors) */}
    <div className="md:hidden flex items-center z-[9999]">
     <input
      type="checkbox"
      id="mobile-menu-toggle"
      className="hidden"
     />

     <label
      htmlFor="mobile-menu-toggle"
      className="p-2 cursor-pointer text-foreground hover:text-primary transition-colors bg-primary/10 rounded-md active:bg-primary/20 select-none">
      <Menu className="h-7 w-7 icon-menu" />
      <X className="h-7 w-7 icon-x" />
     </label>

     {/* Mobile Navigation Dropdown */}
     <div className="mobile-nav-dropdown hidden absolute w-full left-0 top-16 z-40 border-t bg-background shadow-2xl">
      <nav className="container mx-auto px-4 flex flex-col py-4 gap-2">
       <label
        htmlFor="mobile-menu-toggle"
        className="w-full text-left cursor-pointer">
        <Link
         href="/events"
         className="text-base font-bold transition-colors hover:text-primary hover:bg-primary/10 p-4 rounded-lg block">
         Events
        </Link>
       </label>
       <label
        htmlFor="mobile-menu-toggle"
        className="w-full text-left cursor-pointer">
        <Link
         href="/donasi"
         className="text-base font-bold transition-colors hover:text-primary hover:bg-primary/10 p-4 rounded-lg block">
         Donasi
        </Link>
       </label>
       <label
        htmlFor="mobile-menu-toggle"
        className="w-full text-left cursor-pointer">
        <Link
         href="/about"
         className="text-base font-bold transition-colors hover:text-primary hover:bg-primary/10 p-4 rounded-lg block">
         Tentang Kami
        </Link>
       </label>
       <label
        htmlFor="mobile-menu-toggle"
        className="w-full text-left cursor-pointer">
        <Link
         href="/sambutan"
         className="text-base font-bold transition-colors hover:text-primary hover:bg-primary/10 p-4 rounded-lg block">
         Sambutan
        </Link>
       </label>
      </nav>
     </div>
    </div>
   </div>
  </header>
 );
}
