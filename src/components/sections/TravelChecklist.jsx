import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const items = [
  { t:"Microchip implanted before vaccination",            d:"ISO 11784/11785 compliant chip is mandatory." },
  { t:"Rabies vaccination at least 21 days before travel", d:"Some countries require 30+ days. Plan ahead." },
  { t:"Health certificate within 10 days of departure",    d:"Issued by a government-authorised veterinarian." },
  { t:"Check transit country rules",                       d:"Layovers can trigger their own import laws." },
  { t:"Confirm airline crate requirements",                d:"IATA-compliant crates only — sized correctly." },
  { t:"Carry QR + printed backup",                         d:"Always travel with both digital and printed copies." },
];

export default function TravelChecklist() {
  return (
    <section id="checklist" className="relative py-32 overflow-hidden bg-espresso text-ivory">
      <div className="absolute inset-0 bg-mesh-dark bg-[length:220%_220%] animate-meshmove" />
      <div className="absolute inset-0 opacity-[0.06] bg-grain mix-blend-overlay" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl">
          <Reveal>
            <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-gold">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold" />
              Before You Travel
              <AlertTriangle size={14} />
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-display text-5xl md:text-6xl leading-[1.02] tracking-[-0.02em]">
              Critical Checklist — <em className="font-editorial italic text-gradient-gold not-italic">don't miss a step.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 text-ivory/65 text-lg max-w-xl leading-[1.75]">
              Travelling internationally with a pet requires military-grade preparation.
              We've distilled it into six non-negotiables.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-5">
          {items.map((x,i)=>(
            <Reveal key={x.t} delay={i*0.06}>
              <motion.div
                whileHover={{ y:-6 }} transition={{ duration:0.5 }}
                className="group relative rounded-[1.4rem] glass-dark p-6 overflow-hidden"
              >
                <div className="absolute -top-20 -right-20 h-44 w-44 rounded-full bg-gold/20 blur-[80px] opacity-0 group-hover:opacity-100 transition duration-700" />
                <div className="flex items-start gap-4">
                  <span className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-to-br from-gold to-champagne text-cocoa shrink-0">
                    <CheckCircle2 size={18} />
                  </span>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3">
                      <span className="font-editorial italic text-gold text-sm">{String(i+1).padStart(2,"0")}</span>
                      <h4 className="font-display text-xl leading-tight">{x.t}</h4>
                    </div>
                    <p className="mt-2 text-ivory/65 text-[15px] leading-relaxed">{x.d}</p>
                  </div>
                </div>

                {/* progress shimmer */}
                <div className="mt-5 h-px w-full bg-ivory/10 overflow-hidden">
                  <motion.div
                    initial={{ x:"-100%" }} whileInView={{ x:"100%" }} viewport={{ once:true }}
                    transition={{ duration:1.6, delay:i*0.08 }}
                    className="h-full w-1/3 bg-gradient-to-r from-transparent via-gold to-transparent"
                  />
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}