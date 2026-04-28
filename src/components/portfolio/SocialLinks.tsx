import { motion } from "framer-motion";
import { Widget } from "./Widget";
import { Github, Mail, Linkedin, FileText, MessageCircle } from "lucide-react";

const links = [
  { Icon: Github, label: "GitHub", color: "#fff" },
  { Icon: FileText, label: "Resume", color: "#fff" },
  { Icon: Mail, label: "Mail", color: "#ea4335" },
  { Icon: MessageCircle, label: "Discord", color: "#5865f2" },
  { Icon: Linkedin, label: "LinkedIn", color: "#0a66c2" },
];

export function SocialLinks({ delay = 0 }: { delay?: number }) {
  return (
    <Widget delay={delay} className="col-span-12 row-span-1 p-5 md:col-span-3 md:row-span-2">
      <h2 className="mb-4 text-2xl font-bold leading-[0.95] tracking-tight md:text-3xl">
        LIN
        <br />
        KS.
      </h2>
      <div className="grid grid-cols-3 gap-2">
        {links.map(({ Icon, label, color }, i) => (
          <motion.a
            key={label}
            href="#"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: delay + 0.4 + i * 0.06, type: "spring", stiffness: 220 }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.92 }}
            className="flex aspect-square items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-colors hover:border-white/30 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            title={label}
          >
            <Icon size={20} style={{ color }} />
          </motion.a>
        ))}
      </div>
    </Widget>
  );
}
