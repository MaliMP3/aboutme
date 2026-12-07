import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Widget } from "./Widget";

export function TechStack({ delay = 0 }: { delay?: number }) {
  const { t } = useLanguage();

  return (
    <Widget delay={delay} className="order-4 col-span-12 p-5 md:order-none md:col-span-3 md:row-span-7 md:min-h-0 md:p-6">
      <div className="flex h-full min-h-0 flex-col">
        <div className="mb-3 font-mono text-2xl text-white/80 md:mb-5 md:text-3xl">{"{ }"}</div>
        <h2 className="mb-4 shrink-0 text-3xl font-bold leading-[0.95] tracking-tight md:mb-8 md:text-4xl">
          {t.tech.title[0]}
          <br />
          {t.tech.title[1]}
        </h2>
        <ScrollArea className="min-h-0 flex-1" viewportClassName="[&>div]:!block">
          <div className="space-y-4 pr-3 md:space-y-5">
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
        </ScrollArea>
      </div>
    </Widget>
  );
}
