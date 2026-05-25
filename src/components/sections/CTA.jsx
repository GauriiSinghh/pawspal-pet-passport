import { motion } from "framer-motion";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import FloatingParticles from "../effects/FloatingParticles";

export default function CTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="relative overflow-hidden rounded-[2.5rem] p-12 md:p-20 bg-mesh-dark bg-[length:220%_220%] animate-meshmove text-ivory">
          <FloatingParticles />
          <div className="absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-gold/30 blur-[120px]" />
          <div className="absolute -bottom-32 -right-20 h-[28rem] w-[28rem] rounded-full bg-rust/20 blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.06] bg-grain mix-blend-overlay" />

          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            <Reveal>
              <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-gold">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold" /> Begin Today
              </span>
              <h3 className="mt-5 font-display text-4xl md:text-6xl leading-[1.02] tracking-[-0.02em]">
                One passport.<br/>
                <em className="font-editorial italic text-gradient-gold not-italic">A lifetime of journeys.</em>
              </h3>
              <p className="mt-6 text-ivory/65 max-w-md leading-[1.75]">
                Join thousands of pet parents who travel the world with confidence — and a QR code that opens every door.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="md:justify-self-end">
              <div className="flex flex-wrap gap-4">
                <Button variant="gold">Get Pet Passport</Button>
                <Button variant="ghost" icon={false}>Talk to us</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}