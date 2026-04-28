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
        className="animate-blob absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent 70%)" }}
      />
      <div
        className="animate-blob absolute right-0 top-1/2 h-[380px] w-[380px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #38bdf8, transparent 70%)", animationDelay: "-6s" }}
      />
      <div
        className="animate-blob absolute -bottom-20 left-1/3 h-[300px] w-[300px] rounded-full opacity-20 blur-3xl"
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
