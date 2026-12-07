import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { Widget } from "./Widget";
import avatar from "@/assets/avatar-dog.gif";

export function ProfileCard({ delay = 0 }: { delay?: number }) {
  const { t } = useLanguage();
  const builds = t.profile.builds;
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
    const timer = setInterval(() => setIdx((i) => (i + 1) % builds.length), 2400);
    return () => clearInterval(timer);
  }, [builds]);

  return (
    <Widget
      delay={delay}
      className="order-1 col-span-12 min-h-[140px] p-0 [container-type:size] md:order-none md:col-span-6 md:row-span-1 md:h-full md:min-h-0"
    >
      <div className="relative flex h-full min-h-0 flex-col justify-center gap-2.5 px-4 py-3 sm:gap-3 sm:px-5 sm:py-3.5">
        <div className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative flex items-center gap-3">
          <img
            src={avatar}
            alt="avatar"
            width={48}
            height={48}
            className="size-11 shrink-0 rounded-full object-cover object-[center_35%] ring-1 ring-white/15 sm:size-12"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <h3 className="truncate text-base font-bold leading-tight text-white sm:text-lg">Caio Gabriel</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                {t.profile.available.replace(/^●\s*/, "")}
              </span>
            </div>
            <p className="mt-0.5 truncate font-mono text-xs text-white/45">@maliMP3</p>
          </div>
        </div>

        <div className="relative border-t border-white/10 pt-2.5 sm:pt-3">
          <h4 className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[0.95rem] font-medium leading-snug sm:text-lg">
            {t.profile.buildPrefix}{" "}
            <span className="relative inline-block min-w-[11em]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${t.localeTag}-${builds[idx]}`}
                  initial={{ opacity: 0, filter: "blur(8px)", y: 8 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  exit={{ opacity: 0, filter: "blur(8px)", y: -8 }}
                  transition={{ duration: 0.45 }}
                  className="font-mono text-gradient-violet"
                >
                  {builds[idx]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h4>
          <p className="mt-1 text-xs text-white/40 sm:text-[13px]">{t.profile.bio}</p>
        </div>
      </div>
    </Widget>
  );
}
