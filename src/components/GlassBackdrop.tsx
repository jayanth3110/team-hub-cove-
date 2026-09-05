/**
 * Bright, cool glassmorphism backdrop shared across pages:
 * a soft gradient wash with large blurred colour orbs and a faint
 * dot grid. Renders behind all content (-z-10, pointer-events-none).
 */
export function GlassBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(170deg,#f7fbff_0%,#eef4ff_38%,#e7f4f2_68%,#f2f8ff_100%)]" />
      <div className="absolute -top-40 -left-32 h-[440px] w-[440px] rounded-full bg-sky-300/45 blur-[130px]" />
      <div className="absolute top-[22%] -right-40 h-[500px] w-[500px] rounded-full bg-indigo-300/35 blur-[140px]" />
      <div className="absolute bottom-[-180px] left-[18%] h-[480px] w-[480px] rounded-full bg-teal-200/50 blur-[130px]" />
      <div className="absolute top-[55%] left-[55%] h-[360px] w-[360px] rounded-full bg-sky-200/40 blur-[120px]" />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(oklch(0.55 0.12 258 / 0.14) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "linear-gradient(180deg, transparent 0%, black 25%, black 75%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, transparent 0%, black 25%, black 75%, transparent 100%)",
        }}
      />
    </div>
  );
}