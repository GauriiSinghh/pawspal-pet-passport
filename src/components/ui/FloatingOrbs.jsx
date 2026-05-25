// Soft drifting gradient orbs — used as cinematic background motion
import { motion } from "framer-motion";

export default function FloatingOrbs() {
  const orbs = [
    { c: "bg-blush", size: "w-[420px] h-[420px]", x: "-10%", y: "10%", d: 18 },
    { c: "bg-sage",  size: "w-[520px] h-[520px]", x: "70%",  y: "20%", d: 22 },
    { c: "bg-gold/40", size: "w-[360px] h-[360px]", x: "30%", y: "70%", d: 16 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {orbs.map((o, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl opacity-60 ${o.c} ${o.size}`}
          style={{ left: o.x, top: o.y }}
          animate={{ x: [0, 40, -30, 0], y: [0, -30, 20, 0] }}
          transition={{ duration: o.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}