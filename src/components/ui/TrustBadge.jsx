import { motion } from "framer-motion";

export default function TrustBadge({ icon: Icon, label, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.7, ease: [0.22,1,0.36,1] }}
      whileHover={{ y: -3 }}
      className="group flex items-center gap-2.5 rounded-full glass px-4 py-2 text-xs tracking-wide text-cocoa/80"
    >
      <span className="grid place-items-center h-6 w-6 rounded-full bg-gradient-to-br from-gold/40 to-blush/40 text-cocoa">
        <Icon size={12} />
      </span>
      {label}
    </motion.div>
  );
}