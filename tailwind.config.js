/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory:     "#FBF6EC",
        cream:     "#F6EFE2",
        champagne: "#E8CFA3",
        gold:      "#C9A36A",
        peach:     "#F2C8AE",
        blush:     "#E8B9A6",
        cocoa:     "#3B2A1F",
        espresso:  "#1C140F",
        midnight:  "#0E0A08",
        sage:      "#A9B89E",
        rust:      "#B86E4A",
      },
      fontFamily: {
        display:  ['"Playfair Display"', "serif"],
        editorial:['"Fraunces"', "serif"],
        serif:    ['"Instrument Serif"', "serif"],
        sans:     ['"Inter"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft:    "0 20px 60px -20px rgba(60,40,20,0.18)",
        deep:    "0 30px 80px -20px rgba(20,12,8,0.45)",
        glow:    "0 0 80px -10px rgba(201,163,106,0.55)",
        glass:   "0 8px 32px rgba(31,21,15,0.10)",
        inner:   "inset 0 1px 0 rgba(255,255,255,0.5)",
      },
      backgroundImage: {
        "mesh-warm":
          "radial-gradient(at 20% 10%, #F2C8AE 0%, transparent 50%), radial-gradient(at 80% 0%, #E8CFA3 0%, transparent 55%), radial-gradient(at 60% 80%, #E8B9A6 0%, transparent 55%), radial-gradient(at 0% 90%, #FBF6EC 0%, transparent 60%)",
        "mesh-dark":
          "radial-gradient(at 20% 20%, rgba(201,163,106,0.35) 0%, transparent 55%), radial-gradient(at 80% 30%, rgba(184,110,74,0.25) 0%, transparent 55%), radial-gradient(at 50% 90%, rgba(232,201,163,0.18) 0%, transparent 55%), linear-gradient(180deg,#0E0A08,#1C140F)",
        "grain":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.5'/></svg>\")",
        "shimmer":
          "linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.45) 50%, transparent 65%)",
      },
      keyframes: {
        floaty:    { "0%,100%":{transform:"translateY(0) translateX(0)"},"50%":{transform:"translateY(-14px) translateX(6px)"} },
        floaty2:   { "0%,100%":{transform:"translateY(0) translateX(0)"},"50%":{transform:"translateY(12px) translateX(-8px)"} },
        meshmove:  { "0%,100%":{backgroundPosition:"0% 50%, 100% 50%, 50% 100%, 0% 0%"},"50%":{backgroundPosition:"100% 50%, 0% 50%, 50% 0%, 100% 100%"} },
        shimmer:   { "0%":{backgroundPosition:"-200% 0"},"100%":{backgroundPosition:"200% 0"} },
        pulseGlow: { "0%,100%":{opacity:0.6,transform:"scale(1)"},"50%":{opacity:1,transform:"scale(1.05)"} },
        scanline:  { "0%":{transform:"translateY(-100%)"},"100%":{transform:"translateY(100%)"} },
        spinSlow:  { "to":{transform:"rotate(360deg)"} },
      },
      animation: {
        floaty:    "floaty 8s ease-in-out infinite",
        floaty2:   "floaty2 10s ease-in-out infinite",
        meshmove:  "meshmove 18s ease infinite",
        shimmer:   "shimmer 3s linear infinite",
        pulseGlow: "pulseGlow 4s ease-in-out infinite",
        scanline:  "scanline 3s linear infinite",
        spinSlow:  "spinSlow 30s linear infinite",
      },
    },
  },
  plugins: [],
};