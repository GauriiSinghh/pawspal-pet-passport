import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function MobileMenu({ open, onClose, links }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-espresso/60 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
            className="absolute right-0 top-0 h-full w-[82%] max-w-sm bg-cream p-8 flex flex-col"
          >
            <div className="flex justify-between items-center">
              <span className="font-display text-xl">Pawspal<span className="text-gold">.</span></span>
              <button onClick={onClose} className="h-10 w-10 rounded-full bg-sand flex items-center justify-center">
                <X size={18} />
              </button>
            </div>
            <nav className="mt-12 flex flex-col gap-5">
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={onClose}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.5 }}
                  className="font-display text-3xl tracking-tight"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-auto text-xs text-cocoa/60">
              © {new Date().getFullYear()} Pawspal Connect
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}