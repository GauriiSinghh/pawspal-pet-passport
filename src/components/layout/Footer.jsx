import { PawPrint, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-midnight text-ivory/75 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[120%] bg-gold/10 blur-[140px]" />
      <div className="absolute inset-0 bg-mesh-dark bg-[length:220%_220%] animate-meshmove opacity-50" />
      <div className="absolute inset-0 opacity-[0.05] bg-grain mix-blend-overlay" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-24 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-4">
          <div className="flex items-center gap-2.5 text-ivory">
            <span className="h-9 w-9 rounded-full bg-gradient-to-br from-gold to-champagne text-cocoa grid place-items-center">
              <PawPrint size={16} />
            </span>
            <span className="font-display text-xl">PAWID<span className="text-gold">.</span></span>
          </div>
          <p className="mt-5 text-sm leading-[1.75] text-ivory/55 max-w-xs">
            India's first unified digital pet passport — built by Paws Pal Connect, trusted across 40+ countries.
          </p>

          <div className="mt-6 flex gap-3">
            {[Globe].map((I,i)=>(
              <a key={i} href="#" className="grid place-items-center h-10 w-10 rounded-full border border-ivory/15 hover:border-gold hover:text-gold transition">
                <I size={16} />
              </a>
            ))}
          </div>
        </div>

        {[
          ["Product", ["Pet Passport","Vaccinations","Checklist","Pricing"]],
          ["Company", ["About","Careers","Press","Contact"]],
          ["Resources",["Country Guides","Vet Network","Help Center","Terms"]],
        ].map(([h,items], idx)=>(
          <div key={h} className={`md:col-span-${idx===0?3:idx===1?2:3}`}>
            <h4 className="text-ivory font-medium tracking-wide text-sm">{h}</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {items.map(i=>(
                <li key={i}><a href="#" className="hover:text-gold transition-colors">{i}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="relative border-t border-ivory/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row justify-between items-center text-xs text-ivory/45 gap-3">
          <p>© {new Date().getFullYear()} Paws Pal Connect · PAWID · All rights reserved.</p>
          <p className="tracking-[0.3em] uppercase">Crafted for the souls on four paws.</p>
        </div>
      </div>
    </footer>
  );
}