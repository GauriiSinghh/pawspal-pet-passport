import { ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic";

export default function Button({ children, variant = "primary", icon = true, ...rest }) {
  const base =
    "group relative inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide overflow-hidden transition-all duration-500";
  const styles =
    variant === "primary"
      ? "bg-cocoa text-ivory hover:shadow-glow"
      : variant === "gold"
      ? "bg-gradient-to-r from-gold via-champagne to-gold bg-[length:200%_100%] text-cocoa hover:bg-[position:100%_0] shadow-soft"
      : "glass text-cocoa hover:bg-white/80";

  return (
    <Magnetic>
      <button className={`${base} ${styles}`} {...rest}>
        {/* inner gradient glow */}
        <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full" />
        <span className="relative z-10">{children}</span>
        {icon && (
          <ArrowUpRight
            size={16}
            className="relative z-10 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        )}
      </button>
    </Magnetic>
  );
}