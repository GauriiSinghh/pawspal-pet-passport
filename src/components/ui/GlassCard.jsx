import { motion } from "framer-motion";

export default function GlassCard({ children, className = "", glow = false }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
      className={`group relative rounded-[1.6rem] overflow-hidden ${className}`}
    >
      {/* gradient border */}
      <div className="absolute inset-0 rounded-[1.6rem] bg-gradient-to-br from-white/80 via-white/20 to-gold/30 opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="absolute inset-[1px] rounded-[1.55rem] glass" />
      {/* hover light sweep */}
      <div className="absolute inset-0 rounded-[1.6rem] bg-shimmer bg-[length:200%_100%] opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-700" />
      {glow && <div className="absolute -inset-px rounded-[1.6rem] ring-gold opacity-0 group-hover:opacity-100 transition duration-700" />}
      <div className="relative p-7 md:p-8">{children}</div>
    </motion.div>
  );
}