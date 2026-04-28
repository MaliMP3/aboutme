import { motion } from "framer-motion";
import { Widget } from "./Widget";
import galaxy from "@/assets/galaxy.jpg";
import naruto from "@/assets/naruto.jpg";
import nights from "@/assets/nights.jpg";

const tools = [
  { name: "Arc", color: "#1a1a1a", emoji: "🪐" },
  { name: "Raycast", color: "#fff", emoji: "✨" },
  { name: "Ghostty", color: "#7dd3fc", emoji: "👻" },
  { name: "Minecraft", color: "#22c55e", emoji: "🟩" },
  { name: "Spotify", color: "#22c55e", emoji: "🎵" },
  { name: "Linear", color: "#a78bfa", emoji: "📦" },
];

export function DailyTools({ delay = 0 }: { delay?: number }) {
  return (
    <Widget delay={delay} className="col-span-12 row-span-1 p-5 md:col-span-6 md:row-span-3">
      <div className="grid h-full grid-cols-[auto_1fr] gap-4">
        {/* Icons column */}
        <div className="flex flex-col items-center gap-2.5 rounded-2xl border border-white/5 bg-black/30 p-2.5">
          {tools.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: delay + 0.4 + i * 0.07, type: "spring", stiffness: 220 }}
              whileHover={{ scale: 1.2, rotate: -6 }}
              whileTap={{ scale: 0.9 }}
              className="icon-tile"
              style={{ background: t.color }}
              title={t.name}
            >
              <span className="text-lg">{t.emoji}</span>
            </motion.div>
          ))}
        </div>

        {/* Right grid */}
        <div className="grid grid-cols-2 grid-rows-[auto_1fr] gap-3">
          <div className="col-span-2">
            <h2 className="text-2xl font-bold leading-[0.95] tracking-tight md:text-3xl">
              DAILY <span className="font-light text-muted-foreground">Tool</span>
              <br />
              STACK.
            </h2>
          </div>

          {/* Album */}
          <motion.div whileHover={{ scale: 1.03 }} className="overflow-hidden rounded-xl">
            <img src={nights} alt="Nights album" className="aspect-square w-full rounded-xl object-cover" />
            <p className="mt-1.5 text-sm font-bold">Nights</p>
            <p className="font-mono text-[10px] text-muted-foreground">By: Frank Ocean</p>
            <p className="font-mono text-[10px] text-muted-foreground">2004</p>
          </motion.div>

          {/* Right side: galaxy + quote */}
          <div className="flex flex-col gap-2">
            <motion.div whileHover={{ scale: 1.03 }} className="overflow-hidden rounded-xl">
              <img src={galaxy} alt="Galaxy" className="aspect-square w-full rounded-xl object-cover" />
              <p className="mt-1 font-mono text-[9px] text-muted-foreground">
                from NASA: 1995-11-09
                <br />
                M104: The Sombrero Galaxy
              </p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} className="overflow-hidden rounded-xl">
              <p className="mb-1 text-center text-[10px] italic text-white/80">
                &quot;I&apos;m gonna be Hokage one day.&quot;
              </p>
              <img src={naruto} alt="Naruto" className="aspect-square w-full rounded-xl object-cover" />
            </motion.div>
          </div>
        </div>
      </div>
    </Widget>
  );
}
