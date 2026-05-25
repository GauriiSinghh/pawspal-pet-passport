export default function MeshDivider({ flip = false }) {
  return (
    <div className={`relative h-24 w-full overflow-hidden ${flip ? "rotate-180" : ""}`}>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-cocoa/[0.03] to-transparent" />
      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 flex items-center gap-3 text-gold">
        <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulseGlow" />
        <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/70" />
      </div>
    </div>
  );
}