import { motion } from "framer-motion";
import { ShieldCheck, Plane, QrCode, BadgeCheck, Globe2, FileText, Stethoscope } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function Features() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-cream via-ivory to-cream overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05] bg-grain" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading
          eyebrow="Inside the Passport"
          title="A dashboard built for"
          accent="every border, every airline, every vet."
        />

        {/* Bento grid */}
        <div className="mt-16 grid grid-cols-12 gap-5">
          {/* LARGE — Verified Identity */}
          <Reveal className="col-span-12 lg:col-span-7">
            <motion.div whileHover={{ y:-6 }} transition={{ duration:0.6 }}
              className="relative h-full rounded-[1.8rem] overflow-hidden bg-cocoa text-ivory p-10 shadow-deep min-h-[360px]"
            >
              <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-gold/25 blur-[120px]" />
              <div className="absolute inset-0 opacity-[0.08] bg-grain" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-gold">
                  <BadgeCheck size={14} /> Verified Identity
                </span>
                <h3 className="mt-5 font-display text-4xl leading-tight max-w-md">
                  A tamper-proof digital ID that <em className="text-gradient-gold not-italic font-editorial italic">every border trusts.</em>
                </h3>
                <p className="mt-4 text-ivory/70 max-w-md leading-relaxed">
                  Microchip linkage, AQCS verification and licensed vet signature — sealed inside one QR.
                </p>

                {/* mini dashboard */}
                <div className="mt-8 grid grid-cols-3 gap-3 max-w-md">
                  {[
                    { l:"Microchip", v:"982 000…" },
                    { l:"AQCS",      v:"Cleared" },
                    { l:"Vet Sign",  v:"Verified" },
                  ].map(x=>(
                    <div key={x.l} className="rounded-xl bg-ivory/5 border border-ivory/10 p-3">
                      <p className="text-[10px] tracking-[0.25em] uppercase text-ivory/50">{x.l}</p>
                      <p className="text-sm mt-1 font-medium">{x.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </Reveal>

          {/* QR Card */}
          <Reveal className="col-span-12 md:col-span-6 lg:col-span-5" delay={0.1}>
            <motion.div whileHover={{ y:-6 }} transition={{ duration:0.6 }}
              className="relative h-full rounded-[1.8rem] overflow-hidden p-8 bg-gradient-to-br from-ivory to-cream border border-cocoa/5 shadow-soft min-h-[360px]"
            >
              <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-blush/40 blur-[100px]" />
              <span className="relative inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-rust">
                <QrCode size={14} /> QR Powered
              </span>
              <h3 className="relative mt-5 font-display text-3xl leading-tight">One scan. <span className="text-gradient-warm">Every record.</span></h3>
              <p className="relative mt-3 text-cocoa/65">From boarding gate to vet clinic — instant verification.</p>
              <div className="relative mt-6 aspect-square w-full max-w-[180px] rounded-2xl bg-cocoa grid place-items-center overflow-hidden scan-line">
                <QrCode size={96} className="text-ivory" strokeWidth={1.2} />
              </div>
            </motion.div>
          </Reveal>

          {/* small tiles */}
          {[
            { i:Plane,       t:"Airline Ready",        d:"Pre-formatted to IATA and DGCA pet travel rules." },
            { i:Globe2,      t:"40+ Country Compliance", d:"Destination-specific permits auto-generated." },
            { i:FileText,    t:"Unified Records",      d:"Vaccines, prescriptions, microchip — beautifully organised." },
            { i:Stethoscope, t:"Vet Verified · 24h",   d:"Licensed Indian vets review and digitally sign your passport." },
            { i:ShieldCheck, t:"AQCS Cleared",         d:"Animal Quarantine clearance, fully digital." },
          ].map((f,i)=>(
            <Reveal key={f.t} className="col-span-12 sm:col-span-6 lg:col-span-4" delay={0.05 + i*0.06}>
              <motion.div whileHover={{ y:-6 }} transition={{ duration:0.5 }}
                className="group relative h-full rounded-[1.5rem] glass p-7 overflow-hidden"
              >
                <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gold/20 blur-[80px] opacity-0 group-hover:opacity-100 transition duration-700" />
                <span className="grid place-items-center h-12 w-12 rounded-xl bg-gradient-to-br from-cocoa to-espresso text-ivory">
                  <f.i size={18} />
                </span>
                <h4 className="mt-5 font-display text-2xl tracking-tight">{f.t}</h4>
                <p className="mt-2 text-cocoa/65 text-[15px] leading-relaxed">{f.d}</p>
                <div className="absolute inset-x-7 bottom-5 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-700" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}