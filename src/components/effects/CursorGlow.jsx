import { motion } from "framer-motion";
import useMousePosition from "../../hooks/useMousePosition";

export default function CursorGlow() {
  const { x, y } = useMousePosition();
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-[60] h-[420px] w-[420px] rounded-full blur-3xl mix-blend-multiply hidden md:block"
      style={{
        background:
          "radial-gradient(closest-side, rgba(201,163,106,0.25), rgba(232,201,184,0.10), transparent 70%)",
      }}
      animate={{ x: x - 210, y: y - 210 }}
      transition={{ type: "spring", stiffness: 60, damping: 20, mass: 0.6 }}
    />
  );
}