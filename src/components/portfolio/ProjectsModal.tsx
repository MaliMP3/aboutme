import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Github, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ScrollArea } from "@/components/ui/scroll-area";
import { showcaseProjects } from "@/data/showcaseProjects";
import { useLanguage } from "@/i18n/LanguageContext";
import { ShrimpShellDemo } from "./ShrimpShellDemo";

gsap.registerPlugin(useGSAP);

type ProjectsModalProps = {
  open: boolean;
  onClose: () => void;
};

export function ProjectsModal({ open, onClose }: ProjectsModalProps) {
  const { t, locale } = useLanguage();
  const overlayRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const skipFirstSwap = useRef(true);
  const [activeId, setActiveId] = useState(showcaseProjects[0]?.id ?? "");
  const [imageIndex, setImageIndex] = useState(0);

  const activeIndex = Math.max(
    0,
    showcaseProjects.findIndex((p) => p.id === activeId),
  );
  const project = showcaseProjects[activeIndex] ?? showcaseProjects[0];
  const copy = project?.copy[locale];
  const isShrimp = project?.kind === "shrimp-shell";

  useEffect(() => {
    if (!open) return;
    setImageIndex(0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (!project) return;
      if (!isShrimp && project.images.length > 0) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          setImageIndex((i) => (i + 1) % project.images.length);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          setImageIndex((i) => (i - 1 + project.images.length) % project.images.length);
        }
      }
      if (e.key === "ArrowDown" && showcaseProjects.length > 1) {
        e.preventDefault();
        const next = showcaseProjects[(activeIndex + 1) % showcaseProjects.length];
        setActiveId(next.id);
      }
      if (e.key === "ArrowUp" && showcaseProjects.length > 1) {
        e.preventDefault();
        const prev =
          showcaseProjects[(activeIndex - 1 + showcaseProjects.length) % showcaseProjects.length];
        setActiveId(prev.id);
      }
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose, project, activeIndex, isShrimp]);

  useEffect(() => {
    setImageIndex(0);
  }, [activeId]);

  useGSAP(
    () => {
      if (!open) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      gsap.set(shellRef.current, { y: 28, opacity: 0, scale: 0.97 });
      gsap.set(".pm-item", { opacity: 0, x: -14 });
      gsap.set(".pm-block", { opacity: 0, y: 12 });
      gsap.set(".pm-media", { clipPath: "inset(8% 6% 8% 6% round 16px)", opacity: 0.45 });

      tl.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 })
        .to(shellRef.current, { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.2)" }, "-=0.06")
        .to(".pm-item", { opacity: 1, x: 0, duration: 0.35, stagger: 0.05 }, "-=0.22")
        .to(".pm-media", { clipPath: "inset(0% 0% 0% 0% round 16px)", opacity: 1, duration: 0.5 }, "-=0.25")
        .to(".pm-block", { opacity: 1, y: 0, duration: 0.32, stagger: 0.04 }, "-=0.3");
    },
    { dependencies: [open] },
  );

  useGSAP(
    () => {
      if (!open) {
        skipFirstSwap.current = true;
        return;
      }
      if (skipFirstSwap.current) {
        skipFirstSwap.current = false;
        return;
      }
      gsap.fromTo(
        ".pm-block",
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: "power2.out" },
      );
    },
    { dependencies: [activeId, open] },
  );

  useGSAP(
    () => {
      if (!open || !mediaRef.current || isShrimp) return;
      gsap.fromTo(
        mediaRef.current.querySelector("img.pm-shot"),
        { opacity: 0.25, y: 8 },
        { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" },
      );
    },
    { dependencies: [imageIndex, open, activeId, isShrimp] },
  );

  if (!open || !project || !copy) return null;

  const closeWithAnim = () => {
    const tl = gsap.timeline({
      onComplete: onClose,
      defaults: { ease: "power2.in" },
    });
    tl.to(shellRef.current, { y: 18, opacity: 0, scale: 0.98, duration: 0.2 }).to(
      overlayRef.current,
      { opacity: 0, duration: 0.16 },
      "-=0.06",
    );
  };

  return createPortal(
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[90] bg-black/80 p-2 backdrop-blur-xl sm:p-3 md:p-4"
      onClick={closeWithAnim}
      role="presentation"
    >
      <div
        ref={shellRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.projects.modalTitle}
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#0a0a10]/95 shadow-[0_40px_120px_rgba(0,0,0,0.55)] sm:rounded-[24px]"
      >
        <div
          className="pointer-events-none absolute -left-16 top-8 h-52 w-52 rounded-full blur-3xl"
          style={{ background: `${project.accent}22` }}
        />
        <div
          className="pointer-events-none absolute -right-12 bottom-0 h-56 w-56 rounded-full blur-3xl"
          style={{ background: `${project.accent}14` }}
        />

        <header className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-3 md:px-5">
          <h2 className="text-lg font-bold tracking-tight text-white md:text-2xl">{t.projects.modalTitle}</h2>
          <button
            type="button"
            onClick={closeWithAnim}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <X size={14} />
            esc
          </button>
        </header>

        <div className="relative z-10 grid min-h-0 flex-1 grid-cols-1 overflow-hidden md:grid-cols-[200px_1fr] lg:grid-cols-[220px_1fr]">
          <aside className="shrink-0 border-b border-white/10 md:border-b-0 md:border-r">
            <div className="flex gap-2 overflow-x-auto p-2.5 md:flex-col md:gap-1.5 md:overflow-visible md:p-4">
              {showcaseProjects.map((item) => {
                const selected = item.id === activeId;
                const label = item.copy[locale].name;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`pm-item group relative min-w-[120px] shrink-0 rounded-xl border px-3 py-2 text-left transition md:min-w-0 md:py-2.5 ${
                      selected
                        ? "border-white/20 bg-white/[0.08]"
                        : "border-transparent hover:border-white/10 hover:bg-white/[0.04]"
                    }`}
                  >
                    <span
                      className="absolute inset-y-2 left-0 w-[2px] rounded-full transition-opacity"
                      style={{ background: item.accent, opacity: selected ? 1 : 0 }}
                    />
                    <p className="text-sm font-semibold text-white/90 group-hover:text-white">{label}</p>
                  </button>
                );
              })}
            </div>
          </aside>

          {isShrimp ? (
            <section className="pm-media min-h-0 overflow-hidden p-3 md:p-4 lg:p-5">
              <ShrimpShellDemo
                key={project.id}
                accent={project.accent}
                name={copy.name}
                category={copy.category}
                highlight={copy.highlight}
                github={project.github}
                githubLabel={t.projects.github}
              />
            </section>
          ) : (
            <ScrollArea
              className="min-h-0 md:h-full"
              viewportClassName="[&>div]:!block md:h-full [&>div]:md:h-full"
            >
              <section className="grid min-h-0 gap-3 p-3 md:h-full md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)] md:grid-rows-1 md:gap-4 md:overflow-hidden md:p-4 lg:p-5">
                <div className="flex shrink-0 flex-col gap-2 md:min-h-0 md:flex-1">
                  <div
                    ref={mediaRef}
                    className="pm-media relative mx-auto flex aspect-square w-full max-w-[min(100%,58vh)] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c14] sm:max-w-[min(100%,64vh)] md:mx-0 md:aspect-auto md:h-auto md:max-w-none md:min-h-0 md:flex-1"
                    style={{ backgroundColor: `${project.accent}12` }}
                  >
                    <img
                      key={`bg-${project.id}-${project.images[imageIndex]}`}
                      src={project.images[imageIndex]}
                      alt=""
                      aria-hidden
                      className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-45 blur-2xl"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 opacity-60"
                      style={{
                        background: `radial-gradient(ellipse at center, transparent 35%, #0a0a10 100%)`,
                      }}
                    />
                    <img
                      key={`${project.id}-${project.images[imageIndex]}`}
                      src={project.images[imageIndex]}
                      alt={`${copy.name} screenshot ${imageIndex + 1}`}
                      className="pm-shot relative z-[1] max-h-full max-w-full object-contain drop-shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
                    />
                  </div>

                  <div className="pm-block flex shrink-0 gap-1.5 overflow-x-auto pb-0.5">
                    {project.images.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setImageIndex(i)}
                        className={`shrink-0 overflow-hidden rounded-md border transition ${
                          imageIndex === i
                            ? "border-cyan-300/55 opacity-100"
                            : "border-white/10 opacity-55 hover:opacity-90"
                        }`}
                      >
                        <img src={src} alt="" className="h-8 w-12 object-cover object-top sm:h-9 sm:w-14 md:h-10 md:w-16" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex min-h-0 flex-col justify-between gap-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:overflow-hidden md:pb-0">
                  <ScrollArea className="min-h-0 md:flex-1" viewportClassName="[&>div]:!block">
                    <div className="space-y-2.5 pr-2">
                      <div className="pm-block">
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">{copy.category}</p>
                        <h3 className="mt-1 text-xl font-bold text-white md:text-2xl lg:text-3xl">{copy.name}</h3>
                        <p className="mt-1 font-mono text-[11px]" style={{ color: project.accent }}>
                          {copy.highlight}
                        </p>
                      </div>

                      <p className="pm-block text-[13px] leading-relaxed text-white/70 md:text-sm">{copy.description}</p>

                      <ul className="pm-block space-y-1">
                        {copy.features.map((feature) => (
                          <li key={feature} className="flex gap-2 text-[12px] text-white/75 md:text-[13px]">
                            <span
                              className="mt-[6px] size-1.5 shrink-0 rounded-full"
                              style={{ background: project.accent }}
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pm-block">
                        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                          {t.projects.stack}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-white/80"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </ScrollArea>

                  <div className="pm-block flex shrink-0">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm text-white transition hover:bg-white/10 md:py-1.5"
                      >
                        <Github size={14} />
                        {t.projects.github}
                      </a>
                    )}
                  </div>
                </div>
              </section>
            </ScrollArea>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
