import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { Widget } from "./Widget";

export function TechStack({ delay = 0 }: { delay?: number }) {
  const { t } = useLanguage();

  return (
    <Widget delay={delay} className="order-4 col-span-12 p-5 md:order-none md:col-span-3 md:row-span-5 md:min-h-0 md:p-6">
      <div className="flex h-full min-h-0 flex-col">
        <div className="mb-3 font-mono text-2xl text-white/80 md:mb-5 md:text-3xl">{"{ }"}</div>
        <h2 className="mb-4 text-3xl font-bold leading-[0.95] tracking-tight md:mb-8 md:text-4xl">
          {t.tech.title[0]}
          <br />
          {t.tech.title[1]}
        </h2>
        <div className="white-scrollbar space-y-4 md:min-h-0 md:flex-1 md:space-y-5 md:overflow-y-auto md:pr-2">
          {t.tech.sections.map((section, sIdx) => (
            <div key={section.title}>
              <p className="mb-2 text-sm text-muted-foreground">{section.title}</p>
              <div className="flex flex-wrap gap-1.5">
                {section.items.map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: delay + 0.3 + sIdx * 0.1 + i * 0.03, duration: 0.4 }}
                    className="chip"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Widget>
  );
}
