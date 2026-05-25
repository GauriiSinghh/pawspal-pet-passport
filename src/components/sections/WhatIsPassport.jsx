import { motion } from "framer-motion";
import { Globe2, FileCheck2, Stamp, ShieldCheck } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import GlassCard from "../ui/GlassCard";

const stats = [
  { n:"40+",  l:"Countries Supported" },
  { n:"24h",  l:"Vet Verification" },
  { n:"100%", l:"AQCS Compliant" },
  { n:"1 QR", l:"For Every Border" },
];

const consolidates = [
  { i:FileCheck2, t:"Health Certificates" },
  { i:Stamp,      t:"AQCS Clearance" },
  { i:ShieldCheck,t:"Microchip Records" },
  { i:Globe2,     t:"Destination Permits" },
];

export default function WhatIsPassport() {
  return (
    <section id="passport" className="relative py-32 overflow-hidden">
      {/* dotted world grid */}
      <div className="absolute inset-0 world-grid opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-ivory via-ivory/70 to-cream/60" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-14 items-start">
        {/* LEFT — visual */}
        <div className="lg:col-span-6 relative">
          <Reveal>
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-deep">
              <img
                loading="lazy"
                src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1100&q=80"
                alt="Pet travel"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/10 to-transparent" />

              {/* floating compliance badges */}
              <motion.div
                animate={{ y:[0,-10,0] }} transition={{ duration:6, repeat:Infinity, ease:"easeInOut" }}
                className="absolute top-6 left-6 glass rounded-2xl p-3 px-4 flex items-center gap-2 text-xs"
              >
                <span className="h-2 w-2 rounded-full bg-sage animate-pulseGlow" />
                Live · 40+ Countries
              </motion.div>
              <motion.div
                animate={{ y:[0,12,0] }} transition={{ duration:7, repeat:Infinity, ease:"easeInOut" }}
                className="absolute bottom-6 right-6 glass-dark rounded-2xl p-4 text-ivory w-56"
              >
                <p className="text-[10px] tracking-[0.3em] uppercase text-ivory/60">Compliance</p>
                <p className="font-display text-xl mt-1">AQCS · DGCA · IATA</p>
                <div className="mt-3 h-1 rounded-full bg-ivory/15 overflow-hidden">
                  <motion.div initial={{ width:0 }} whileInView={{ width:"94%" }} viewport={{ once:true }} transition={{ duration:1.6, delay:0.4 }} className="h-full bg-gradient-to-r from-gold to-champagne" />
                </div>
              </motion.div>
            </div>
          </Reveal>

          {/* stat tiles */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            {stats.map((s,i)=>(
              <Reveal key={s.l} delay={i*0.08}>
                <GlassCard className="!p-5">
                  <p className="font-display text-3xl text-gradient-warm">{s.n}</p>
                  <p className="text-xs text-cocoa/60 mt-1 tracking-wide">{s.l}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* RIGHT — copy */}
        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="What is a Pet Passport?"
            title="Pet Passport India —"
            accent="the complete digital travel document for your pet."
            sub="A pet passport is an official collection of documents that verifies your pet's identity, health status, vaccination history, and compliance with a destination country's import requirements. It is the single most important document for international pet travel — without it, your pet cannot board a flight or clear customs."
          />

          <Reveal delay={0.2}>
            <div className="mt-8 rounded-2xl glass p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-cocoa/60">The India Problem</p>
              <p className="mt-3 text-cocoa/80 leading-[1.75]">
                Unlike the EU Pet Passport, India currently has no official unified pet passport system.
                Pet owners must manually coordinate health certificates, vaccination records, microchip
                documentation, AQCS clearance and destination permits — all from different authorities
                with different timelines and formats.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-6 rounded-2xl bg-cocoa text-ivory p-6 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gold/30 blur-3xl" />
              <p className="text-sm uppercase tracking-[0.25em] text-gold/80">The PAWID Solution</p>
              <p className="mt-3 text-ivory/85 leading-[1.75]">
                PAWID Pet Passport by Paws Pal Connect consolidates everything into one
                <span className="text-gold"> QR-verified digital travel document</span> accepted across
                40+ countries.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {consolidates.map(({ i:I, t }) => (
                  <div key={t} className="flex items-center gap-3 rounded-xl bg-ivory/5 border border-ivory/10 px-3 py-2.5">
                    <I size={16} className="text-gold" />
                    <span className="text-sm">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="gold">Get Pet Passport</Button>
              <Button variant="ghost" icon={false}>See How It Works</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}