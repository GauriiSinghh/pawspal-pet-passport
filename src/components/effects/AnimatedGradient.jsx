import { motion } from "framer-motion";

export default function AnimatedGradient({ variant = "warm", className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      {/* mesh layer */}
      <div
        className={`absolute inset-0 ${
          variant === "dark" ? "bg-mesh-dark" : "bg-mesh-warm"
        } bg-[length:200%_200%] animate-meshmove`}
      />
      {/* floating orbs */}
      <motion.div
        className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full blur-[120px]"
        style={{ background: variant==="dark" ? "rgba(201,163,106,0.30)" : "rgba(232,201,163,0.55)" }}
        animate={{ x:[0,40,-20,0], y:[0,30,-10,0] }}
        transition={{ duration:18, repeat:Infinity, ease:"easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full blur-[120px]"
        style={{ background: variant==="dark" ? "rgba(184,110,74,0.22)" : "rgba(242,200,174,0.55)" }}
        animate={{ x:[0,-30,20,0], y:[0,-20,30,0] }}
        transition={{ duration:22, repeat:Infinity, ease:"easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 left-1/3 h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ background: variant==="dark" ? "rgba(232,201,163,0.16)" : "rgba(232,185,166,0.55)" }}
        animate={{ x:[0,30,-20,0], y:[0,-25,15,0] }}
        transition={{ duration:20, repeat:Infinity, ease:"easeInOut" }}
      />
      {/* grain */}
      <div className="absolute inset-0 opacity-[0.06] bg-grain mix-blend-multiply" />
      {/* vignette */}
      <div className={`absolute inset-0 ${variant==="dark"
        ? "bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)]"
        : "bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(59,42,31,0.10)_100%)]"
      }`} />
    </div>
  );
}