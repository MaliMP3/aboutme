export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base radial gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139, 92, 246, 0.10), transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(56, 189, 248, 0.06), transparent 60%), #0b0b0f",
        }}
      />
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-60" />
      {/* Animated blobs */}
      <div
        className="animate-blob absolute -left-32 top-1/4 h-[280px] w-[280px] rounded-full opacity-25 blur-3xl md:h-[420px] md:w-[420px] md:opacity-30"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent 70%)" }}
      />
      <div
        className="animate-blob absolute right-0 top-1/2 h-[240px] w-[240px] rounded-full opacity-15 blur-3xl md:h-[380px] md:w-[380px] md:opacity-20"
        style={{ background: "radial-gradient(circle, #38bdf8, transparent 70%)", animationDelay: "-6s" }}
      />
      <div
        className="animate-blob absolute -bottom-20 left-1/3 h-[200px] w-[200px] rounded-full opacity-15 blur-3xl md:h-[300px] md:w-[300px] md:opacity-20"
        style={{ background: "radial-gradient(circle, #ec4899, transparent 70%)", animationDelay: "-12s" }}
      />
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 100% 80% at 50% 50%, transparent 50%, rgba(0,0,0,0.6) 100%)" }}
      />
    </div>
  );
}
