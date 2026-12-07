import { createFileRoute } from "@tanstack/react-router";
import { Background } from "@/components/portfolio/Background";
import { TechStack } from "@/components/portfolio/TechStack";
import { ProfileCard } from "@/components/portfolio/ProfileCard";
import { Experiences } from "@/components/portfolio/Experiences";
import { SocialLinks } from "@/components/portfolio/SocialLinks";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { AboutCard } from "@/components/portfolio/AboutCard";
import { LanguageSwitcher } from "@/components/portfolio/LanguageSwitcher";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MalíMP3" },
      {
        name: "description",
        content:
          "Caio Gabriel (MalíMP3) - Full Stack Developer based in São Paulo. Python, Django, React, React Native, Next.js, Nest. Available for work.",
      },
      { property: "og:title", content: "MalíMP3" },
      { property: "og:description", content: "Caio Gabriel - Full Stack Developer. Portfolio." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative w-full md:h-dvh md:overflow-hidden">
      <Background />
      <div className="mx-auto w-full max-w-6xl px-3 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[calc(3.75rem+env(safe-area-inset-top,0px))] md:h-full md:px-4 md:py-6 md:pb-6 md:pt-6">
        <h1 className="sr-only">MalíMP3 - Caio Gabriel Portfolio</h1>
        <div className="grid grid-cols-12 gap-3 auto-rows-auto md:h-[calc(100dvh-6rem)] md:grid-rows-[minmax(8.5rem,0.85fr)_repeat(6,minmax(0,1fr))]">
          <TechStack delay={0.05} />
          <ProfileCard delay={0.15} />
          <SocialLinks delay={0.25} />
          <Experiences delay={0.35} />
          <div className="order-5 col-span-12 flex flex-col gap-2 md:order-none md:col-span-3 md:row-span-3 md:min-h-0">
            <div className="min-h-[200px] md:min-h-0 md:flex-1">
              <ProjectCard delay={0.45} />
            </div>
            <LanguageSwitcher delay={0.5} />
          </div>
          <AboutCard delay={0.55} />
        </div>
      </div>
    </main>
  );
}
