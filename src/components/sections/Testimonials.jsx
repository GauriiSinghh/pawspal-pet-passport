import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const quotes = [
  { name:"Aanya & Mochi",   role:"Mumbai → New York",   text:"PAWID turned what felt like weeks of paperwork into a calm 24-hour process. The vet at JFK literally smiled at the QR." },
  { name:"David & Luna",    role:"Bengaluru → London",  text:"The AQCS clearance alone would have taken me a month. Their team handled it like it was Tuesday." },
  { name:"Camila & Toffee", role:"Delhi → Lisbon",      text:"Customs scanned the QR, looked up, and waved us through. That's the moment I knew this product was different." },
];

export default function Testimonials() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-ivory to-cream" />
      <div className="absolute inset-0 opacity-[0.05] bg-grain" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading
          align="center"
          eyebrow="Trusted Globally"
          title="Trusted by pet parents"
          accent="travelling worldwide."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {quotes.map((q,i)=>(
            <Reveal key={q.name} delay={i*0.1}>
              <motion.figure
                whileHover={{ y:-8 }}
                transition={{ duration:0.6, ease:[0.22,1,0.36,1] }}
                className="group relative rounded-[1.8rem] p-8 overflow-hidden bg-gradient-to-br from-ivory to-cream border border-white/60 shadow-soft h-full"
              >
                {/* hover gold halo */}
                <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gold/25 blur-[100px] opacity-0 group-hover:opacity-100 transition duration-700" />
                {/* faint quote */}
                <Quote size={120} className="absolute -top-6 -right-4 text-cocoa/[0.05]" />

                <div className="relative">
                  <div className="flex gap-1 text-gold">
                    {[...Array(5)].map((_,k)=> <Star key={k} size={14} fill="currentColor" strokeWidth={0} />)}
                  </div>
                  <blockquote className="mt-5 font-editorial text-[22px] leading-[1.45] text-cocoa">
                    "{q.text}"
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3 text-sm">
                    <span className="relative h-11 w-11 rounded-full bg-gradient-to-br from-blush via-peach to-gold ring-2 ring-white">
                      <span className="absolute inset-0 rounded-full ring-1 ring-gold/40 animate-pulseGlow" />
                    </span>
                    <div>
                      <p className="font-display text-base">{q.name}</p>
                      <p className="text-cocoa/55 text-xs tracking-wide">{q.role}</p>
                    </div>
                  </figcaption>
                </div>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}