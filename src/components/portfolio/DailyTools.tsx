import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Disc3, Ghost, Music2, Orbit, Package, Sparkles, Square } from "lucide-react";
import { Widget } from "./Widget";
import galaxy from "@/assets/galaxy.jpg";
import naruto from "@/assets/naruto.jpg";
import nights from "@/assets/nights.jpg";

const toolButtons = [
  { name: "Saturn", color: "#1a1a1a", Icon: Orbit, iconColor: "#f5f5f5" },
  { name: "Stars", color: "#ffffff", Icon: Sparkles, iconColor: "#f59e0b" },
  { name: "Ghost", color: "#7dd3fc", Icon: Ghost, iconColor: "#1e293b" },
  { name: "Square", color: "#22c55e", Icon: Square, iconColor: "#dcfce7" },
  { name: "Music", color: "#22c55e", Icon: Music2, iconColor: "#7c3aed" },
  { name: "Box", color: "#a78bfa", Icon: Package, iconColor: "#fef3c7" },
  { name: "Spotify", color: "#1db954", Icon: Disc3, iconColor: "#0b0b0f" },
] as const;

const slidesFromFolder = import.meta.glob("@/assets/daily-slides/*.{png,jpg,jpeg,webp,gif}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const equalizerHeights = [10, 22, 14, 26, 12, 20, 16, 24];

export function DailyTools({ delay = 0 }: { delay?: number }) {
  const slides = useMemo(() => {
    const loadedSlides = Object.values(slidesFromFolder);
    return loadedSlides.length > 0 ? loadedSlides : [nights, galaxy, naruto];
  }, []);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [slides]);

  return (
    <Widget delay={delay} className="col-span-12 row-span-1 p-4 md:col-span-6 md:row-span-5 md:p-5">
      <div className="grid h-full grid-cols-[auto_1fr] gap-3 md:gap-4">
        <div className="flex flex-col items-center gap-2.5 rounded-2xl border border-white/5 bg-black/30 p-2.5">
          {toolButtons.map((tool, i) => (
            <motion.button
              key={tool.name}
              type="button"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: delay + 0.4 + i * 0.07, type: "spring", stiffness: 220 }}
              whileHover={{
                scale: 1.14,
                rotate: -4,
                y: -2,
                boxShadow: "0 0 24px rgba(255,255,255,0.28)",
              }}
              whileTap={{ scale: 0.94 }}
              className="icon-tile h-12 w-12 cursor-pointer"
              style={{ background: tool.color }}
              title={tool.name}
              aria-label={tool.name}
            >
              <tool.Icon size={22} color={tool.iconColor} />
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-2 grid-rows-[auto_1fr] gap-3">
          <div className="col-span-2">
            <h2 className="text-2xl font-bold leading-[0.95] tracking-tight md:text-[52px]">
              DAILY <span className="font-light text-muted-foreground">Tool</span>
              <br />
              STACK.
            </h2>
          </div>

          <motion.div whileHover={{ scale: 1.02 }} className="overflow-hidden rounded-xl border border-white/10 bg-black/30 p-2">
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <AnimatePresence mode="wait">
                <motion.img
                  key={slides[slideIndex]}
                  src={slides[slideIndex]}
                  alt="Daily slide"
                  initial={{ opacity: 0.2, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2, scale: 0.96 }}
                  transition={{ duration: 0.6 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
            <p className="mt-2 text-sm font-semibold text-white/95">Image rotation</p>
            <p className="font-mono text-[10px] text-muted-foreground">Troca automática a cada 10s</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} className="flex flex-col justify-between rounded-xl border border-white/10 bg-black/35 p-3">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-white/95">Spotify</p>
              <p className="font-mono text-[10px] text-muted-foreground">Pronto para receber sua playlist/rota</p>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full bg-[#1db954] px-3 py-1.5 text-xs font-semibold text-black transition hover:brightness-110"
              >
                <Disc3 size={14} />
                Abrir Spotify
              </button>
            </div>

            <div className="mt-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-2 py-2">
              <p className="mb-1.5 font-mono text-[10px] text-emerald-300/90">Audio Frequency</p>
              <div className="flex h-7 items-end gap-1">
                {equalizerHeights.map((height, i) => (
                  <motion.span
                    key={`${height}-${i}`}
                    className="w-1 rounded-full bg-emerald-400"
                    animate={{ height: [6, height, 8, height - 4, 6] }}
                    transition={{
                      duration: 1 + (i % 3) * 0.25,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.08,
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Widget>
  );
}
