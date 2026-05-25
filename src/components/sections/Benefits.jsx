import { Heart, FileText, Bell, MapPin, ShieldCheck, Camera } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import Reveal from "../ui/Reveal";

const items = [
  { icon: FileText,    title:"Unified Records",  desc:"Vaccinations, prescriptions and reports — beautifully organised in one place." },
  { icon: Bell,        title:"Smart Reminders",  desc:"Never miss a vet visit, deworming or grooming appointment again." },
  { icon: MapPin,      title:"Lost & Found",     desc:"A scannable ID that helps reunite you with your companion in minutes." },
  { icon: ShieldCheck, title:"Verified Identity",desc:"Tamper-proof digital identity recognised by partner clinics & travel." },
  { icon: Camera,      title:"Memory Timeline",  desc:"A cinematic timeline of every milestone, photo, and tiny victory." },
  { icon: Heart,       title:"Made with love",   desc:"Crafted by pet parents, for the ones who treat them as family." },
];

export default function Benefits() {
  return (
    <section className="relative py-28 bg-bone">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading
          eyebrow="Why Pet Passport"
          title="Designed for the way you actually love your pet."
          sub="Six thoughtful features, working together to make pet parenting calmer and more connected."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({icon:Icon, title, desc}, i) => (
            <Reveal key={title} delay={i*0.06}>
              <GlassCard className="h-full">
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-gold/30 to-blush/40 flex items-center justify-center">
                  <Icon size={20} className="text-cocoa" />
                </div>
                <h3 className="mt-6 font-display text-2xl tracking-tight">{title}</h3>
                <p className="mt-3 text-cocoa/65 leading-relaxed text-[15px]">{desc}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}