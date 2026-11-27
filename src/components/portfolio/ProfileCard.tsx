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
      className="order-1 col-span-12 min-h-[180px] p-0 [container-type:size] md:order-none md:col-span-6 md:row-span-2 md:h-full md:min-h-0"
    >
      <div className="flex h-full min-h-0 flex-col p-[clamp(0.625rem,11cqh,1.5rem)]">
        <div className="flex shrink-0 items-center gap-[clamp(0.5rem,8cqh,1rem)]">
          <div className="shrink-0">
            <img
              src={avatar}
              alt="avatar"
              width={56}
              height={56}
              className="size-[clamp(1.75rem,24cqh,3.5rem)] rounded-full object-cover object-[center_35%] ring-1 ring-white/10"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-[clamp(0.85rem,8cqh,1.125rem)] font-bold leading-[clamp(1rem,13cqh,1.75rem)]">
              Caio Gabriel
            </h3>
            <p className="truncate font-mono text-[clamp(0.68rem,6.5cqh,0.875rem)] leading-[clamp(0.85rem,9cqh,1.25rem)] text-muted-foreground">
              @maliMP3
            </p>
          </div>
          <p className="shrink-0 self-center whitespace-nowrap font-mono text-[clamp(0.58rem,5cqh,0.75rem)] text-emerald-400">
            {t.profile.available}
          </p>
        </div>

        <div className="mt-[clamp(0.3rem,9cqh,1.25rem)] min-h-0 flex-1">
          <h4 className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[clamp(0.9rem,9cqh,1.25rem)] font-medium leading-[clamp(1.05rem,13cqh,1.75rem)]">
            {t.profile.buildPrefix}{" "}
            <span className="relative inline-block min-w-[12em]">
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
          <p className="mt-[clamp(0.15rem,3.5cqh,0.5rem)] text-[clamp(0.7rem,6.5cqh,0.875rem)] leading-[clamp(0.9rem,9cqh,1.25rem)] text-muted-foreground">
            {t.profile.bio}
          </p>
        </div>
      </div>
    </Widget>
  );
}
