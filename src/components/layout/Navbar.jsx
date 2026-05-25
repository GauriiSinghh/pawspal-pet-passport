import { useState } from "react";
import { motion } from "framer-motion";
import { PawPrint, Menu } from "lucide-react";
import useScrollDirection from "../../hooks/useScrollDirection";
import Button from "../ui/Button";
import MobileMenu from "./MobileMenu";

const links = [
  { label:"Home",         href:"#" },
  { label:"Pet Passport", href:"#passport", active:true },
  { label:"How it works", href:"#how" },
  { label:"Checklist",    href:"#checklist" },
  { label:"Vaccines",     href:"#vaccines" },
  { label:"Contact",      href:"#contact" },
];

export default function Navbar() {
  const scrolled = useScrollDirection();
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ y:-40, opacity:0 }} animate={{ y:0, opacity:1 }}
        transition={{ duration:1, ease:[0.22,1,0.36,1] }}
        className="fixed top-4 inset-x-0 z-50 px-4"
      >
        <div className={`mx-auto max-w-6xl rounded-full px-5 py-2.5 flex items-center justify-between transition-all duration-700 ${
          scrolled ? "glass shadow-glass" : "bg-ivory/40 backdrop-blur-md border border-white/40"
        }`}>
          {/* logo */}
          <a href="#" className="flex items-center gap-2.5">
            <span className="relative h-9 w-9 rounded-full bg-gradient-to-br from-cocoa via-espresso to-cocoa text-ivory grid place-items-center">
              <PawPrint size={16} />
              <span className="absolute inset-0 rounded-full ring-1 ring-gold/40 animate-pulseGlow" />
            </span>
            <span className="font-display text-lg tracking-tight">
              PAWID<span className="text-gold">.</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-[13px]">
            {links.map(l => (
              <a key={l.label} href={l.href}
                 className={`nav-link text-cocoa/80 hover:text-cocoa transition-colors ${l.active ? "active text-cocoa font-medium" : ""}`}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button variant="gold">Get Passport</Button>
          </div>

          <button onClick={()=>setOpen(true)} className="lg:hidden h-10 w-10 rounded-full glass grid place-items-center">
            <Menu size={18} />
          </button>
        </div>
      </motion.header>

      <MobileMenu open={open} onClose={()=>setOpen(false)} links={links} />
    </>
  );
}