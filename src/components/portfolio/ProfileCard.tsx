import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Widget } from "./Widget";
import avatar from "@/assets/avatar.jpg";

const builds = ["APIs.", "CLIs.", "Tools.", "Apps.", "Bots."];

export function ProfileCard({ delay = 0 }: { delay?: number }) {
  const [idx, setIdx] = useState(0);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % builds.length), 2400);
    setNow(new Date());
    const c = setInterval(() => setNow(new Date()), 1000);
    return () => {
      clearInterval(t);
      clearInterval(c);
    };
  }, []);

  const ts = now
    ? now.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "--/--/----, --:--:--";

  return (
    <Widget delay={delay} className="col-span-12 row-span-1 p-6 md:col-span-6 md:row-span-2">
      <div className="flex h-full flex-col">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={avatar}
                alt="avatar"
                width={56}
                height={56}
                className="h-14 w-14 rounded-2xl object-cover ring-1 ring-white/10"
              />
              <span className="pulse-dot absolute -bottom-0.5 -right-0.5 block h-3 w-3 rounded-full bg-red-500 ring-2 ring-[#0b0b0f]" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Malí</h3>
              <p className="font-mono text-sm text-muted-foreground">@malignoMP3              </p>
            </div>
          </div>
          <span className="font-mono text-xs text-muted-foreground">夜</span>
        </div>

        <div className="mt-5 flex-1">
          <h4 className="flex items-baseline gap-2 text-xl font-medium">
            I build{" "}
            <span className="relative inline-block min-w-[110px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={builds[idx]}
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
          <p className="mt-2 text-sm text-muted-foreground">
            Hello! I&apos;m Caio, a software developer based in São Paulo, Brazil.
          </p>
        </div>

        <div className="mt-4 flex items-end justify-between text-xs">
          <p className="max-w-[200px] font-mono text-muted-foreground/80">
            “How do i center
            <br />a div again??”
          </p>
          <div className="text-right">
            <p className="font-mono text-emerald-400">● Available for work</p>
            <p className="mt-1 font-mono text-muted-foreground">{ts}</p>
          </div>
        </div>
      </div>
    </Widget>
  );
}
