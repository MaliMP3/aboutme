import { motion } from "framer-motion";
import { Settings } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { ProjectsModal } from "./ProjectsModal";
import { Widget } from "./Widget";

export function ProjectCard({ delay = 0 }: { delay?: number }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Widget
        delay={delay}
        className="relative h-full min-h-0 overflow-hidden p-5 text-black"
        style={{ background: "linear-gradient(135deg, #c4b5fd 0%, #a78bfa 60%, #8b5cf6 100%)" }}
        onClick={() => setOpen(true)}
      >
        <div className="pointer-events-none absolute -right-10 -top-6 h-64 w-64 rounded-full bg-white/30 blur-2xl" />
        <div className="pointer-events-none absolute right-6 top-10 h-40 w-40 rounded-full border border-white/40" />
        <div className="pointer-events-none absolute right-14 top-16 h-28 w-28 rounded-full border border-white/30" />

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="relative inline-flex"
        >
          <Settings size={32} strokeWidth={2.5} />
        </motion.div>

        <h2 className="relative mt-4 text-3xl font-extrabold italic leading-[0.9] tracking-tight md:text-4xl">
          {t.projects.title[0]}
          <br />
          {t.projects.title[1]}
        </h2>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0,0,0,0.4)" }}
          whileTap={{ scale: 0.95 }}
          onClick={(event) => {
            event.stopPropagation();
            setOpen(true);
          }}
          className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-black/90 py-1.5 pl-1 pr-3 text-xs font-medium text-white"
        >
          <span className="h-5 w-8 rounded-full bg-white/15" />
          {t.projects.cta}
        </motion.button>
      </Widget>

      <ProjectsModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
