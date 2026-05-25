import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, sub, align = "left", accent }) {
  const a = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`${a} max-w-3xl`}>
      {eyebrow && (
        <Reveal>
          <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-cocoa/60">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-gold font-medium">{eyebrow}</span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold" />
          </span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-[-0.02em] text-cocoa">
          {title}{" "}
          {accent && <em className="font-editorial italic text-gradient-warm not-italic-letter">{accent}</em>}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.14}>
          <p className="mt-6 text-cocoa/70 text-base md:text-lg leading-[1.75] max-w-2xl">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}