import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const faqs = [
  { q:"Is PAWID Pet Passport officially recognised?",  a:"Yes — our documentation is formatted to AQCS, DGCA and IATA standards, and recognised by partner airlines and customs authorities across 40+ countries." },
  { q:"How long does verification take?",              a:"Typically under 24 hours. A licensed veterinarian reviews and digitally signs your passport." },
  { q:"What if my destination changes?",               a:"Open PAWID, pick the new country, and we regenerate the destination-specific compliance pack instantly." },
  { q:"Is my pet's data secure?",                      a:"Bank-grade encryption, full audit trail, and revocable share links you control." },
  { q:"Do I get a physical document?",                 a:"You receive a PDF + printable booklet alongside the QR — always travel with both digital and printed copies." },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-b from-ivory via-cream to-ivory">
      <div className="absolute inset-0 opacity-[0.04] bg-grain" />
      <div className="relative max-w-4xl mx-auto px-6 md:px-10">
        <SectionHeading align="center" eyebrow="FAQ" title="Everything you wanted to ask," accent="quietly answered." />
        <div className="mt-14 space-y-3">
          {faqs.map((f,i)=>(
            <Reveal key={f.q} delay={i*0.05}>
              <div className={`relative rounded-2xl overflow-hidden transition-all duration-500 ${
                open===i ? "glass shadow-soft" : "glass"
              }`}>
                <button onClick={()=>setOpen(open===i?-1:i)} className="w-full text-left px-6 py-5 flex items-center gap-5">
                  <motion.span animate={{ rotate: open===i ? 45 : 0 }} transition={{ duration:0.5 }}
                    className="h-9 w-9 rounded-full bg-gradient-to-br from-cocoa to-espresso text-ivory grid place-items-center shrink-0">
                    <Plus size={16} />
                  </motion.span>
                  <span className="font-display text-lg md:text-xl flex-1">{f.q}</span>
                </button>
                <AnimatePresence initial={false}>
                  {open===i && (
                    <motion.div
                      initial={{ height:0, opacity:0 }} animate={{ height:"auto", opacity:1 }} exit={{ height:0, opacity:0 }}
                      transition={{ duration:0.5, ease:[0.22,1,0.36,1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 pl-[76px] text-cocoa/70 leading-[1.75]">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}