import { motion } from "framer-motion";

const seeds = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 53) % 100,
  y: (i * 37) % 100,
  s: 1 + ((i * 7) % 4) * 0.6,
  d: 8 + (i % 6) * 1.5,
  o: 0.25 + ((i * 3) % 7) / 20,
}));

export default function FloatingParticles({ tone = "gold" }) {
  const color = tone === "gold" ? "rgba(201,163,106,0.9)" : "rgba(255,255,255,0.85)";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {seeds.map((s, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.s * 3,
            height: s.s * 3,
            background: color,
            boxShadow: `0 0 ${s.s * 8}px ${color}`,
            opacity: s.o,
          }}
          animate={{ y: [0, -28, 0], opacity: [s.o, s.o * 1.8, s.o] }}
          transition={{ duration: s.d, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}