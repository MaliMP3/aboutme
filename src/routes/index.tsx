import { createFileRoute } from "@tanstack/react-router";
import { Background } from "@/components/portfolio/Background";
import { TechStack } from "@/components/portfolio/TechStack";
import { ProfileCard } from "@/components/portfolio/ProfileCard";
import { DailyTools } from "@/components/portfolio/DailyTools";
import { SocialLinks } from "@/components/portfolio/SocialLinks";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { AboutCard } from "@/components/portfolio/AboutCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zywl — Software Developer Portfolio" },
      {
        name: "description",
        content:
          "Lucas (Zywl) — Full Stack Developer based in São Paulo. React, Next.js, Java, Kotlin, Rust. Available for work.",
      },
      { property: "og:title", content: "Zywl — Software Developer" },
      { property: "og:description", content: "Modern dark widget portfolio." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen w-full">
      <Background />
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
        <h1 className="sr-only">Zywl — Lucas Lima Portfolio</h1>
        <div className="grid grid-cols-12 gap-3 auto-rows-[120px]">
          <TechStack delay={0.05} />
          <ProfileCard delay={0.15} />
          <SocialLinks delay={0.25} />
          <DailyTools delay={0.35} />
          <ProjectCard delay={0.45} />
          <AboutCard delay={0.55} />
        </div>
        <p className="mt-10 text-center font-mono text-xs text-muted-foreground/60">
          built with intent · framer motion · tailwind
        </p>
      </div>
    </main>
  );
}
