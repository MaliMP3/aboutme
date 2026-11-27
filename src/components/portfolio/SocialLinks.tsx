import { motion } from "framer-motion";
import { useRef } from "react";
import { FaFileLines, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { GiDuck } from "react-icons/gi";
import { MdOutlineMail } from "react-icons/md";
import { useLanguage } from "@/i18n/LanguageContext";
import { Widget } from "./Widget";

export function SocialLinks({ delay = 0 }: { delay?: number }) {
  const { t } = useLanguage();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const links = [
    { label: t.contact.labels.github, href: "https://github.com/MaliMP3", Icon: FaGithub, color: "#f5f5f5" },
    { label: t.contact.labels.cv, href: "/curriculo.pdf", Icon: FaFileLines, color: "#f5f5f5" },
    {
      label: t.contact.labels.gmail,
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=caio.gabrielpdn@gmail.com",
      Icon: MdOutlineMail,
      color: "#ef4444",
    },
    {
      label: t.contact.labels.linkedin,
      href: "https://www.linkedin.com/in/caio-gabriel-pdn/",
      Icon: FaLinkedinIn,
      color: "#d4d4d4",
    },
  ] as const;

  const playQuack = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/quack_5_sa1UG1N.mp3");
    }
    audioRef.current.currentTime = 0;
    void audioRef.current.play();
  };

  return (
    <Widget delay={delay} className="order-2 col-span-12 p-4 md:order-none md:col-span-3 md:row-span-2 md:min-h-0">
      <div className="flex h-full flex-col">
        <div className="mb-2.5">
          <h2 className="text-[1.75rem] font-bold leading-[0.85] tracking-tight text-white sm:text-[2rem]">
            {t.contact.title[0]}
            <br />
            {t.contact.title[1]}
          </h2>
        </div>
        <div className="grid grid-cols-2 content-start gap-2 sm:gap-1.5">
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
              className="group h-fit rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2.5 transition-all sm:px-2 sm:py-1.5"
              title={label}
            >
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-black/30">
                  <Icon size={13} color={color} />
                </div>
                <span className="text-xs font-medium text-white/90 transition-colors group-hover:text-white">{label}</span>
              </div>
            </motion.a>
          ))}
        </div>
        <div className="mt-1.5 mb-2 flex justify-center">
          <motion.button
            type="button"
            onClick={playQuack}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.45, duration: 0.35 }}
            whileHover={{ y: -2, borderColor: "rgba(255,255,255,0.28)" }}
            whileTap={{ scale: 0.98 }}
            className="group flex h-fit items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 transition-all"
            title={t.contact.quack}
            aria-label={t.contact.quack}
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-black/30">
              <GiDuck size={13} color="#f5f5f5" />
            </div>
          </motion.button>
        </div>
      </div>
    </Widget>
  );
}
