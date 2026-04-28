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
      { title: "MalíMP3 — Software Developer Portfolio" },
      {
        name: "description",
        content:
          "Lucas (MalíMP3) — Full Stack Developer based in São Paulo. Python, Django, React, React Native, Next.js, Nest. Available for work.",
      },
      { property: "og:title", content: "MalíMP3 — Software Developer" },
      { property: "og:description", content: "Modern dark widget portfolio." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative h-screen w-full overflow-hidden">
      <Background />
      <div className="mx-auto h-full max-w-6xl px-4 py-4 md:py-6">
        <h1 className="sr-only">MalíMP3 — Caio Gabriel Portfolio</h1>
        <div className="grid h-[calc(100vh-7.5rem)] grid-cols-12 gap-3 auto-rows-[minmax(0,_1fr)]">
          <TechStack delay={0.05} />
          <ProfileCard delay={0.15} />
          <SocialLinks delay={0.25} />
          <DailyTools delay={0.35} />
          <ProjectCard delay={0.45} />
          <AboutCard delay={0.55} />
        </div>
        <p className="mt-3 text-center font-mono text-xs text-muted-foreground/60 md:mt-4">
          built with intent · framer motion · tailwind
        </p>
      </div>
    </main>
  );
}
