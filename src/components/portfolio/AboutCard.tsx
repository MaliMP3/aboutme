import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguage } from "@/i18n/LanguageContext";
import { Widget } from "./Widget";

const CERTIFICATES_URL =
  "https://drive.google.com/drive/u/1/folders/1hZ18DjsVAg4aik_NF7zcqIzpQXKobJpz";

export function AboutCard({ delay = 0 }: { delay?: number }) {
  const { t } = useLanguage();

  const rows = [
    {
      key: "english",
      title: t.about.englishLabel,
      desc: t.about.englishLevel,
      href: undefined as string | undefined,
    },
    {
      key: "education",
      title: `${t.about.educationDegree} (${t.about.educationGrad})`,
      desc: `${t.about.educationSchool} · ${t.about.educationSchoolFull}`,
      href: undefined as string | undefined,
    },
    {
      key: "certificates",
      title: t.about.certificatesCta,
      desc: undefined as string | undefined,
      href: CERTIFICATES_URL,
    },
  ];

  return (
    <Widget delay={delay} className="order-6 col-span-12 p-4 md:order-none md:col-span-3 md:row-span-2 md:min-h-0 md:p-5">
      <div className="flex h-full min-h-0 flex-col">
        <p className="mb-3 shrink-0 text-xs font-bold tracking-widest text-white/80">{t.about.title}</p>

        <ScrollArea className="min-h-0 flex-1" viewportClassName="[&>div]:!block">
        <ul className="divide-y divide-white/10 pr-2">
          {rows.map((row, i) => {
            const className =
              "group flex w-full items-center justify-between gap-2 py-2.5 text-left transition-transform hover:translate-x-1";
            const content = (
              <>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white/90 transition-colors group-hover:text-white">
                    {row.title}
                  </p>
                  {row.desc ? (
                    <p className="truncate text-[11px] text-muted-foreground">{row.desc}</p>
                  ) : null}
                </div>
                {row.href ? (
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-white/40 transition-colors group-hover:text-white/80"
                  />
                ) : null}
              </>
            );

            return (
              <motion.li
                key={row.key}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: delay + 0.35 + i * 0.06 }}
                className="list-none"
              >
                {row.href ? (
                  <a href={row.href} target="_blank" rel="noreferrer" className={className}>
                    {content}
                  </a>
                ) : (
                  <div className={className}>{content}</div>
                )}
              </motion.li>
            );
          })}
        </ul>
        </ScrollArea>
      </div>
    </Widget>
  );
}
