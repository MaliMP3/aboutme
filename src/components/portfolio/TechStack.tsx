import { motion } from "framer-motion";
import { Widget } from "./Widget";

const sections = [
  {
    title: "Frontend:",
    items: ["React", "Angular", "Next.js", "Typescript", "Tailwind", "Vite", "Redux", "GSAP", "Framer Motion"],
  },
  {
    title: "Backend:",
    items: ["Python", "Django", "Flask", "Nest.js", "Java", "Spring Boot"],
  },
  { title: "Db & Services:", items: ["PostgreSQL", "MySQL", "Prisma", "Docker"] 
  },
  {title: "Mobile:", 
    items: ["React Native", "Expo", "Swift", "Kotlin", "Fastlane"]},
];

export function TechStack({ delay = 0 }: { delay?: number }) {
  return (
    <Widget delay={delay} className="col-span-12 row-span-1 p-6 md:col-span-3 md:row-span-5">
      <div className="flex h-full min-h-0 flex-col">
      <div className="mb-5 font-mono text-3xl text-white/80">{"{ }"}</div>
      <h2 className="mb-8 text-3xl font-bold leading-[0.95] tracking-tight md:text-4xl">
        TECH
        <br />
        STACK
      </h2>
      <div className="white-scrollbar min-h-0 flex-1 space-y-5 overflow-y-auto pr-2">
        {sections.map((section, sIdx) => (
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
