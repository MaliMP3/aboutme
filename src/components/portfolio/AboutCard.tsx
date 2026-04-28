import { motion } from "framer-motion";
import { Widget } from "./Widget";

const items = [
  { title: "Annotations", desc: "My personal development notes — from…" },
  { title: "Archive", desc: "Downloads — resources, tools, and files…" },
  { title: "Resources", desc: "Image gallery and visual content, daily…" },
  { title: "Certificates", desc: "Professional certificates and…" },
];

export function AboutCard({ delay = 0 }: { delay?: number }) {
  return (
    <Widget delay={delay} className="col-span-12 row-span-1 p-5 md:col-span-3 md:row-span-2">
      <p className="mb-3 text-xs font-bold tracking-widest text-white/80">ABOUT ME</p>
      <ul className="space-y-2.5">
        {items.map((it, i) => (
          <motion.li
            key={it.title}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: delay + 0.4 + i * 0.06 }}
            whileHover={{ x: 4 }}
            className="group cursor-pointer"
          >
            <p className="text-sm font-semibold text-white/90 transition-colors group-hover:text-white">
              {it.title}
            </p>
            <p className="truncate text-[11px] text-muted-foreground">{it.desc}</p>
          </motion.li>
        ))}
      </ul>
    </Widget>
  );
}
