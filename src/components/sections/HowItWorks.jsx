import { motion } from "framer-motion";
import { UserPlus, PawPrint, Syringe, Stethoscope, QrCode } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import AnimatedGradient from "../effects/AnimatedGradient";

const steps = [
  { i:UserPlus,    n:"01", t:"Create PAWID profile",      d:"Sign up and unlock your secure digital pet vault in under a minute." },
  { i:PawPrint,    n:"02", t:"Add pet details",           d:"Breed, age, microchip ID and a portrait. We auto-format to global standards." },
  { i:Syringe,     n:"03", t:"Upload vaccination records",d:"Drag in past records — we map them to destination-country requirements." },
  { i:Stethoscope, n:"04", t:"Vet verification",          d:"A licensed vet reviews and digitally signs within 24 hours." },
  { i:QrCode,      n:"05", t:"Passport issued with QR",   d:"Your QR-powered passport — accepted by airlines, customs and AQCS." },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-32 bg-mesh-warm bg-[length:200%_200%] animate-meshmove overflow-hidden">
      <AnimatedGradient />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading
          align="center"
          eyebrow="How to Get Your Digital Pet Passport"
          title="5 Steps."
          accent="24 Hours. Travel Ready."
          sub="A guided, vet-verified journey from sign-up to airport-ready in less than a day."
        />

        <div className="relative mt-24">
          {/* glowing connector */}
          <div className="hidden lg:block absolute top-12 left-[8%] right-[8%] h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
          <motion.div
            initial={{ scaleX:0 }} whileInView={{ scaleX:1 }} viewport={{ once:true }}
            transition={{ duration:1.6, ease:[0.22,1,0.36,1] }}
            style={{ transformOrigin:"left" }}
            className="hidden lg:block absolute top-12 left-[8%] right-[8%] h-[2px] bg-gradient-to-r from-gold via-rust to-gold blur-[1px]"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((s,i)=>(
              <Reveal key={s.n} delay={i*0.1}>
                <motion.div
                  whileHover={{ y:-8 }}
                  transition={{ duration:0.5 }}
                  className="relative text-center group"
                >
                  <div className="relative mx-auto h-24 w-24">
                    {/* glow ring */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/40 via-blush/30 to-transparent blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="relative h-24 w-24 rounded-full glass grid place-items-center">
                      <span className="absolute inset-2 rounded-full bg-gradient-to-br from-cocoa to-espresso text-ivory grid place-items-center">
                        <s.i size={22} />
                      </span>
                      <span className="absolute -top-2 -right-1 text-[11px] tracking-[0.3em] font-medium font-editorial text-gold">{s.n}</span>
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-xl md:text-[22px] tracking-tight">{s.t}</h3>
                  <p className="mt-3 text-cocoa/65 text-[15px] leading-relaxed max-w-[260px] mx-auto">{s.d}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}