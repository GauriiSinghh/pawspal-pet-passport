import { motion } from "framer-motion";
import { PawPrint } from "lucide-react";

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-cream"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="absolute inset-0 bg-soft-gradient bg-[length:200%_200%] animate-gradient-x" />
      <motion.div
        className="relative flex flex-col items-center gap-5"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22,1,0.36,1] }}
      >
        <motion.div
          animate={{ rotate: [0, 12, -12, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="p-5 rounded-full glass shadow-glow"
        >
          <PawPrint className="w-8 h-8 text-cocoa" strokeWidth={1.5} />
        </motion.div>
        <p className="font-display text-xl tracking-wide text-cocoa">PawsPal</p>
        <div className="w-40 h-px overflow-hidden bg-cocoa/10">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-1/2 bg-gradient-to-r from-transparent via-cocoa to-transparent"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}