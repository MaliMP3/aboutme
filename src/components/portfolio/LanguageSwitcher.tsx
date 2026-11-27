import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Locale } from "@/i18n/translations";

const flags: { locale: Locale; emoji: string; code: string; labelKey: "pt" | "en" | "es" }[] = [
  { locale: "pt", emoji: "🇧🇷", code: "BR", labelKey: "pt" },
  { locale: "en", emoji: "🇺🇸", code: "EN", labelKey: "en" },
  { locale: "es", emoji: "🇪🇸", code: "ES", labelKey: "es" },
];

export function LanguageSwitcher({ delay = 0 }: { delay?: number }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <>
      {/* Mobile - floating glass segmented control */}
      <motion.div
        initial={{ opacity: 0, y: -10, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: delay + 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center md:hidden"
        style={{ paddingTop: "max(0.65rem, env(safe-area-inset-top, 0px))" }}
      >
        <div
          className="pointer-events-auto relative flex items-center gap-0.5 rounded-full border border-white/15 p-1"
          role="group"
          aria-label={t.language.label}
          style={{
            backdropFilter: "blur(24px) saturate(1.7)",
            WebkitBackdropFilter: "blur(24px) saturate(1.7)",
            background:
              "linear-gradient(165deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.05) 50%, rgba(12,12,18,0.45) 100%)",
            boxShadow:
              "0 10px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -1px 0 rgba(255,255,255,0.04)",
          }}
        >
          {flags.map((flag) => {
            const active = locale === flag.locale;
            return (
              <button
                key={flag.locale}
                type="button"
                onClick={() => setLocale(flag.locale)}
                title={t.language[flag.labelKey]}
                aria-label={t.language[flag.labelKey]}
                aria-pressed={active}
                className="relative z-10 flex h-9 min-w-[2.75rem] items-center justify-center rounded-full px-3"
              >
                {active && (
                  <motion.span
                    layoutId="lang-pill-mobile"
                    className="absolute inset-0 rounded-full"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    style={{
                      background:
                        "linear-gradient(145deg, rgba(255,255,255,0.22), rgba(167,139,250,0.28))",
                      boxShadow:
                        "0 0 0 1px rgba(255,255,255,0.18), 0 4px 16px rgba(139,92,246,0.25)",
                    }}
                  />
                )}
                <span
                  className={`relative font-mono text-[11px] font-semibold tracking-[0.16em] transition-colors ${
                    active ? "text-white" : "text-white/45"
                  }`}
                >
                  {flag.code}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Desktop - card in grid */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay + 0.15, duration: 0.4 }}
        className="glass-card hidden shrink-0 cursor-default items-center justify-between gap-2 px-3 py-2 md:flex"
        role="group"
        aria-label={t.language.label}
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/40">{t.language.label}</span>
        <div className="flex items-center gap-1.5">
          {flags.map((flag) => {
            const active = locale === flag.locale;
            return (
              <motion.button
                key={flag.locale}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLocale(flag.locale);
                }}
                whileHover={{ y: -2, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                title={t.language[flag.labelKey]}
                aria-label={t.language[flag.labelKey]}
                aria-pressed={active}
                className={`relative flex size-8 items-center justify-center rounded-full border text-base transition-colors ${
                  active
                    ? "border-violet-300/50 bg-violet-500/20 shadow-[0_0_16px_rgba(167,139,250,0.35)]"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                }`}
              >
                <span className="leading-none" aria-hidden>
                  {flag.emoji}
                </span>
                {active && (
                  <span className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-violet-300" />
                )}
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </>
  );
}
