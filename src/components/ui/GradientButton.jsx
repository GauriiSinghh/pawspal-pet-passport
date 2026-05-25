import { motion } from "framer-motion";
import clsx from "clsx";

export default function GradientButton({ children, variant = "primary", className, ...props }) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={clsx(
        "relative overflow-hidden rounded-full px-7 py-3.5 text-sm tracking-wide font-medium transition group",
        variant === "primary"
          ? "bg-cocoa text-cream shadow-soft hover:shadow-glow"
          : "glass text-cocoa hover:bg-white/60",
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {/* shimmer */}
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:translate-x-full transition-transform duration-1000" />
    </motion.button>
  );
}