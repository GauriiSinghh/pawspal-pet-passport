import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Syringe, Calendar, MapPin } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const data = {
  USA: {
    flag:"🇺🇸",
    timeline:"30+ days before travel",
    vacs:[
      { v:"Rabies (1y or 3y)",            req:"Mandatory", days:"30 days prior" },
      { v:"DHPP / FVRCP",                 req:"Recommended", days:"Up to date" },
      { v:"USDA Health Certificate",      req:"Mandatory", days:"Within 10 days" },
    ],
  },
  UK: {
    flag:"🇬🇧",
    timeline:"21+ days before travel",
    vacs:[
      { v:"Rabies",                       req:"Mandatory", days:"21 days prior" },
      { v:"Tapeworm Treatment (dogs)",    req:"Mandatory", days:"24–120h prior" },
      { v:"AHC / GB Health Certificate",  req:"Mandatory", days:"Within 10 days" },
    ],
  },
  EU: {
    flag:"🇪🇺",
    timeline:"21+ days before travel",
    vacs:[
      { v:"Rabies (ISO microchip first)", req:"Mandatory", days:"21 days prior" },
      { v:"EU Animal Health Certificate", req:"Mandatory", days:"Within 10 days" },
      { v:"Tapeworm (IE, FI, MT, NO)",    req:"Conditional", days:"24–120h prior" },
    ],
  },
  Canada: {
    flag:"🇨🇦",
    timeline:"30+ days before travel",
    vacs:[
      { v:"Rabies",                       req:"Mandatory", days:"30 days prior" },
      { v:"CFIA Health Certificate",      req:"Mandatory", days:"Within 10 days" },
    ],
  },
  Australia: {
    flag:"🇦🇺",
    timeline:"180+ days (quarantine)",
    vacs:[
      { v:"Rabies + RNATT Titre Test",    req:"Mandatory", days:"180 days prior" },
      { v:"Import Permit",                req:"Mandatory", days:"Pre-travel" },
      { v:"Multiple Parasite Treatments", req:"Mandatory", days:"Phased" },
    ],
  },
};

export default function VaccinationGuide() {
  const [country, setCountry] = useState("USA");
  const c = data[country];

  return (
    <section id="vaccines" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ivory via-cream to-ivory" />
      <div className="absolute inset-0 world-grid opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading
          align="center"
          eyebrow="Vaccination Guide"
          title="Country-specific"
          accent="vaccination requirements."
          sub="Tap a destination to view the exact vaccinations, certificates and timelines required."
        />

        {/* country tabs */}
        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {Object.keys(data).map(k=>(
            <button
              key={k}
              onClick={()=>setCountry(k)}
              className={`group relative rounded-full px-5 py-2.5 text-sm transition-all duration-500 overflow-hidden ${
                country===k
                  ? "bg-cocoa text-ivory shadow-glow"
                  : "glass text-cocoa hover:bg-white/80"
              }`}
            >
              <span className="relative z-10 flex items-center gap-2">
                <span className="text-base">{data[k].flag}</span> {k}
              </span>
              {country===k && (
                <motion.span
                  layoutId="tab-glow"
                  className="absolute inset-0 bg-gradient-to-r from-cocoa via-espresso to-cocoa"
                  transition={{ type:"spring", stiffness:200, damping:24 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* content */}
        <div className="mt-12 grid lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-4">
            <div className="relative rounded-[1.6rem] glass p-7 overflow-hidden">
              <div className="absolute -top-20 -right-20 h-44 w-44 rounded-full bg-gold/30 blur-[80px]" />
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-cocoa/60">
                <MapPin size={12} className="text-gold" /> Destination
              </span>
              <p className="mt-3 text-6xl">{c.flag}</p>
              <h3 className="mt-3 font-display text-3xl">{country}</h3>
              <div className="mt-5 flex items-center gap-2 text-sm text-cocoa/70">
                <Calendar size={14} className="text-rust" /> {c.timeline}
              </div>
              <div className="mt-6 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
              <p className="mt-5 text-sm text-cocoa/65 leading-relaxed">
                Use PAWID to auto-format and verify each of these requirements.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={country}
                initial={{ opacity:0, y:20 }}
                animate={{ opacity:1, y:0 }}
                exit={{ opacity:0, y:-20 }}
                transition={{ duration:0.5, ease:[0.22,1,0.36,1] }}
                className="space-y-3"
              >
                {c.vacs.map((v,i)=>(
                  <motion.div
                    key={v.v}
                    initial={{ opacity:0, x:20 }}
                    animate={{ opacity:1, x:0 }}
                    transition={{ delay:i*0.08, duration:0.6 }}
                    whileHover={{ x:6 }}
                    className="group relative rounded-2xl glass p-5 flex items-center gap-5 overflow-hidden"
                  >
                    <span className="grid place-items-center h-12 w-12 rounded-xl bg-gradient-to-br from-cocoa to-espresso text-ivory shrink-0">
                      <Syringe size={18} />
                    </span>
                    <div className="flex-1">
                      <div className="flex items-baseline gap-3">
                        <span className="font-editorial italic text-gold text-sm">{String(i+1).padStart(2,"0")}</span>
                        <h4 className="font-display text-xl">{v.v}</h4>
                      </div>
                      <p className="text-sm text-cocoa/60 mt-1">{v.days}</p>
                    </div>
                    <span className={`text-[10px] uppercase tracking-[0.3em] px-3 py-1.5 rounded-full ${
                      v.req==="Mandatory"
                        ? "bg-cocoa text-ivory"
                        : v.req==="Conditional"
                        ? "bg-rust/15 text-rust"
                        : "bg-sage/20 text-cocoa"
                    }`}>{v.req}</span>
                    <span className="absolute left-5 right-5 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-700" />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}