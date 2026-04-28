import { motion } from "framer-motion";
import { Widget } from "./Widget";
import { FaDiscord, FaFileLines, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";

const links = [
  { label: "GitHub", href: "https://github.com/opzywl", Icon: FaGithub, color: "#f5f5f5" },
  {
    label: "CV",
    href: "https://drive.google.com/file/d/1IqrAl7Wd7tP9bM80Ut3-P4kRtRkMsYoI/view",
    Icon: FaFileLines,
    color: "#f5f5f5",
  },
  { label: "Gmail", href: "mailto:lucas.user.xyz@gmail.com", Icon: MdOutlineMail, color: "#ef4444" },
  { label: "Discord", href: "https://discord.com/invite/3XRFGeqEYD", Icon: FaDiscord, color: "#f5f5f5" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lucsp-lima/", Icon: FaLinkedinIn, color: "#d4d4d4" },
] as const;

export function SocialLinks({ delay = 0 }: { delay?: number }) {
  return (
    <Widget delay={delay} className="col-span-12 row-span-1 p-4 md:col-span-3 md:row-span-2">
      <div className="flex h-full flex-col">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-4xl font-bold leading-[0.85] tracking-tight text-white">
            CON
            <br />
            TACT
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">links</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {links.map(({ label, href, Icon, color }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: delay + 0.25 + i * 0.05, duration: 0.35 }}
              whileHover={{ y: -2, borderColor: "rgba(255,255,255,0.28)" }}
              whileTap={{ scale: 0.98 }}
              className="group rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 transition-all"
              title={label}
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-black/30">
                  <Icon size={17} color={color} />
                </div>
                <span className="text-sm font-medium text-white/90 transition-colors group-hover:text-white">{label}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </Widget>
  );
}
