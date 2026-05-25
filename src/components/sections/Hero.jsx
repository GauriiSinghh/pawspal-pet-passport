import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Shield, Sparkles, Plane, QrCode, BadgeCheck, Globe2, Clock } from "lucide-react";
import Button from "../ui/Button";
import AnimatedGradient from "../effects/AnimatedGradient";
import FloatingParticles from "../effects/FloatingParticles";
import TrustBadge from "../ui/TrustBadge";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset:["start start","end start"] });
  const y    = useTransform(scrollYProgress, [0,1], [0,160]);
  const fade = useTransform(scrollYProgress, [0,1], [1,0.2]);
  const scale= useTransform(scrollYProgress, [0,1], [1,1.06]);

  return (
    <section ref={ref} className="relative pt-36 md:pt-44 pb-28 overflow-hidden">
      <AnimatedGradient />
      <FloatingParticles />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
        {/* LEFT */}
        <motion.div style={{ y, opacity:fade }} className="lg:col-span-7">
          <motion.span
            initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.8 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] tracking-[0.3em] uppercase glass"
          >
            <Sparkles size={12} className="text-gold" />
            Introducing — Digital Pet Passport
          </motion.span>

          <h1 className="mt-7 font-display text-[44px] sm:text-[64px] lg:text-[80px] leading-[0.98] tracking-[-0.03em] text-cocoa">
            <motion.span initial={{ y:60, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ duration:1, ease:[0.22,1,0.36,1] }} className="block">
              One Digital
            </motion.span>
            <motion.span initial={{ y:60, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ delay:0.12, duration:1, ease:[0.22,1,0.36,1] }} className="block">
              <span className="text-gradient-warm">Pet Passport.</span>
            </motion.span>
            <motion.span initial={{ y:60, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ delay:0.24, duration:1, ease:[0.22,1,0.36,1] }}
              className="block font-editorial italic text-cocoa/80 text-[28px] sm:text-[40px] lg:text-[52px] mt-3">
              Every Airline. Every Country. <span className="text-gradient-gold not-italic">For Life.</span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.6, duration:0.9 }}
            className="mt-8 max-w-xl text-cocoa/70 text-[17px] leading-[1.7]"
          >
            PAWID Pet Passport by <span className="text-cocoa font-medium">Paws Pal Connect</span> is
            India's first unified digital pet travel document — combining identity, vaccination records,
            AQCS clearance, vet verification, microchip data, and country-specific compliance into one
            QR-powered passport accepted across <span className="text-cocoa font-medium">40+ countries</span>.
          </motion.p>

          <motion.div
            initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.75, duration:0.9 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button variant="gold">Get Pet Passport</Button>
            <Button variant="ghost" icon={false}>See How It Works</Button>
          </motion.div>

          {/* trust row */}
          <div className="mt-10 flex flex-wrap gap-3">
            {[
              { i:Globe2,     l:"40+ Countries" },
              { i:Plane,      l:"Airline Ready" },
              { i:BadgeCheck, l:"AQCS Verified" },
              { i:QrCode,     l:"QR Powered" },
              { i:Clock,      l:"24h Vet Verification" },
            ].map((b,i)=> <TrustBadge key={b.l} icon={b.i} label={b.l} delay={0.9 + i*0.07} />)}
          </div>
        </motion.div>

        {/* RIGHT — cinematic passport composition */}
        <motion.div
          style={{ scale }}
          initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:1.2, ease:[0.22,1,0.36,1], delay:0.3 }}
          className="lg:col-span-5 relative"
        >
          {/* glow */}
          <div className="absolute -inset-10 bg-gradient-to-br from-gold/30 via-blush/20 to-transparent blur-3xl rounded-full" />

          {/* portrait */}
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-deep ring-1 ring-white/40">
            <motion.img
              loading="lazy"
              src="https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=1100&q=80"
              alt="Golden retriever"
              initial={{ scale:1.15 }} animate={{ scale:1 }} transition={{ duration:2, ease:[0.22,1,0.36,1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent" />
            {/* corner brackets */}
            {[
              "top-4 left-4 border-t border-l",
              "top-4 right-4 border-t border-r",
              "bottom-4 left-4 border-b border-l",
              "bottom-4 right-4 border-b border-r"
            ].map((c,i)=>(
              <span key={i} className={`absolute h-6 w-6 ${c} border-ivory/70 rounded-[2px]`} />
            ))}

            {/* on-image label */}
            <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end text-ivory">
              <div>
                <p className="text-[10px] tracking-[0.3em] opacity-70">PASSPORT ID</p>
                <p className="font-display text-xl">PAWID · 2418 · LUNA</p>
              </div>
              <span className="text-[10px] tracking-[0.3em] opacity-70">IND → USA</span>
            </div>
          </div>

          {/* Floating card — Vaccination Verified */}
          <motion.div
            animate={{ y:[0,-12,0] }} transition={{ duration:6, repeat:Infinity, ease:"easeInOut" }}
            className="absolute -left-8 top-10 glass rounded-2xl p-4 w-60 shadow-glass"
          >
            <div className="flex items-center gap-3">
              <span className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-sage to-sage/60 text-ivory">
                <BadgeCheck size={16} />
              </span>
              <div>
                <p className="text-[10px] tracking-[0.25em] text-cocoa/60 uppercase">Status</p>
                <p className="font-medium">Vaccination Verified</p>
              </div>
            </div>
          </motion.div>

          {/* Floating card — AQCS Approved */}
          <motion.div
            animate={{ y:[0,10,0] }} transition={{ duration:7, repeat:Infinity, ease:"easeInOut" }}
            className="absolute -right-8 top-1/3 glass rounded-2xl p-4 w-56 shadow-glass"
          >
            <div className="flex items-center gap-3">
              <span className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-gold to-champagne text-cocoa">
                <Shield size={16} />
              </span>
              <div>
                <p className="text-[10px] tracking-[0.25em] text-cocoa/60 uppercase">Clearance</p>
                <p className="font-medium">AQCS Approved</p>
              </div>
            </div>
          </motion.div>

          {/* Floating QR card */}
          <motion.div
            animate={{ y:[0,-8,0] }} transition={{ duration:8, repeat:Infinity, ease:"easeInOut" }}
            className="absolute -right-4 bottom-6 glass rounded-2xl p-4 shadow-glass overflow-hidden scan-line"
          >
            <div className="flex items-center gap-3">
              <span className="grid place-items-center h-12 w-12 rounded-xl bg-cocoa text-ivory">
                <QrCode size={22} />
              </span>
              <div>
                <p className="text-[10px] tracking-[0.25em] text-cocoa/60 uppercase">QR Enabled</p>
                <p className="font-medium">Scan to verify</p>
                <p className="text-[10px] text-cocoa/55">Travel Ready · Vet Signed</p>
              </div>
            </div>
          </motion.div>

          {/* Floating Travel Ready chip */}
          <motion.div
            animate={{ y:[0,12,0] }} transition={{ duration:9, repeat:Infinity, ease:"easeInOut" }}
            className="absolute left-1/2 -translate-x-1/2 -bottom-6 glass rounded-full px-4 py-2 text-xs flex items-center gap-2"
          >
            <Plane size={14} className="text-gold" /> Travel Ready
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}