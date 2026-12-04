import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguage } from "@/i18n/LanguageContext";
import type { ExperienceCopy } from "@/i18n/translations";
import { Widget } from "./Widget";

gsap.registerPlugin(useGSAP);

function ThoughtBubbleModal({
  experience,
  onClose,
  labels,
}: {
  experience: ExperienceCopy;
  onClose: () => void;
  labels: { functions: string; tech: string };
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      gsap.set(bubbleRef.current, { scale: 0.72, opacity: 0, y: 28, rotate: -2 });
      tl.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.28 }).to(
        bubbleRef.current,
        { scale: 1, opacity: 1, y: 0, rotate: 0, duration: 0.55, ease: "back.out(1.6)" },
        "-=0.12",
      );

      gsap.from(".tb-line", {
        opacity: 0,
        y: 10,
        duration: 0.35,
        stagger: 0.05,
        delay: 0.28,
        ease: "power2.out",
      });
    },
    { dependencies: [experience.id] },
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const closeWithAnim = () => {
    const tl = gsap.timeline({
      onComplete: onClose,
      defaults: { ease: "power2.in" },
    });
    tl.to(bubbleRef.current, { scale: 0.88, opacity: 0, y: 16, duration: 0.22 }).to(
      overlayRef.current,
      { opacity: 0, duration: 0.18 },
      "-=0.08",
    );
  };

  return createPortal(
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-3 backdrop-blur-md sm:items-center sm:p-4"
      onClick={closeWithAnim}
      role="presentation"
    >
      <div
        ref={bubbleRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${experience.role} - ${experience.company}`}
        onClick={(e) => e.stopPropagation()}
        className="relative mb-[max(0.5rem,env(safe-area-inset-bottom))] w-full max-w-lg sm:mb-8"
      >
        <div className="relative max-h-[min(85dvh,720px)] overflow-hidden rounded-[1.5rem] border border-white/15 bg-[#121218]/95 shadow-[0_30px_80px_rgba(0,0,0,0.55)] sm:rounded-[2rem]">
          <ScrollArea className="h-[min(85dvh,720px)]" viewportClassName="[&>div]:!block">
            <div className="relative p-4 sm:p-5 md:p-6">
              <div className="pointer-events-none absolute -left-3 top-10 h-16 w-16 rounded-full bg-violet-500/20 blur-2xl" />
              <div className="pointer-events-none absolute -right-4 bottom-8 h-20 w-20 rounded-full bg-fuchsia-400/15 blur-2xl" />

              <div className="tb-line mb-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl md:text-2xl">{experience.role}</h3>
                  <p className="mt-1 font-mono text-xs text-white/55">
                    {experience.company}
                    <span className="mx-1.5 text-white/20">·</span>
                    {experience.period}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeWithAnim}
                  className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/70 transition hover:bg-white/10 hover:text-white"
                >
                  esc
                </button>
              </div>

              <div className="tb-line mb-4 flex flex-wrap gap-1.5">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-white/75">
                  {experience.location}
                </span>
                <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-1 font-mono text-[10px] text-violet-200">
                  {experience.mode}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-white/75">
                  {experience.type}
                </span>
              </div>

              <p className="tb-line text-sm leading-relaxed text-white/70">{experience.description}</p>

              <div className="tb-line mt-5">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">{labels.functions}</p>
                <ul className="space-y-1.5">
                  {experience.functions.map((fn) => (
                    <li key={fn} className="flex gap-2 text-[13px] text-white/75">
                      <span className="mt-[7px] size-1 shrink-0 rounded-full bg-violet-400/80" />
                      <span>{fn}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="tb-line mt-5">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">{labels.tech}</p>
                <div className="flex flex-wrap gap-1.5">
                  {experience.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-black/35 px-2 py-1 font-mono text-[11px] text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>

        <div className="absolute -bottom-7 left-10 hidden items-end gap-2 sm:flex">
          <span className="size-5 rounded-full border border-white/15 bg-[#121218]/95" />
          <span className="mb-1 size-3 rounded-full border border-white/15 bg-[#121218]/95" />
          <span className="mb-2 size-1.5 rounded-full border border-white/15 bg-[#121218]/95" />
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function Experiences({ delay = 0 }: { delay?: number }) {
  const { t, locale } = useLanguage();
  const experiences = t.experience.items;
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = experiences.find((xp) => xp.id === selectedId) ?? null;

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".xp-item");
      gsap.set(items, { opacity: 0, y: 18, filter: "blur(6px)" });
      gsap.set(".xp-rail-fill", { scaleY: 0, transformOrigin: "top center" });
      gsap.set(".xp-heading-line", { scaleX: 0, transformOrigin: "left center" });

      const tl = gsap.timeline({ delay: delay + 0.15, defaults: { ease: "power3.out" } });
      tl.to(".xp-heading-line", { scaleX: 1, duration: 0.7 })
        .to(
          items,
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.55,
            stagger: 0.09,
          },
          "-=0.35",
        )
        .to(".xp-rail-fill", { scaleY: 1, duration: 0.9, ease: "power2.inOut" }, "-=0.55");

      gsap.to(".xp-orb", {
        y: -10,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: rootRef, dependencies: [delay, locale] },
  );

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".xp-item");

      items.forEach((el) => {
        const id = el.dataset.id;
        const isActive = hoveredId === id;
        const glow = el.querySelector<HTMLElement>(".xp-glow");
        const marker = el.querySelector<HTMLElement>(".xp-marker");

        gsap.to(el, {
          opacity: hoveredId && !isActive ? 0.55 : 1,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });

        if (glow) {
          gsap.to(glow, { opacity: isActive ? 1 : 0, duration: 0.28, overwrite: "auto" });
        }
        if (marker) {
          gsap.to(marker, {
            scale: isActive ? 1.35 : 1,
            boxShadow: isActive ? "0 0 16px rgba(167, 139, 250, 0.75)" : "0 0 0 rgba(0,0,0,0)",
            backgroundColor: isActive ? "#c4b5fd" : "rgba(255,255,255,0.35)",
            duration: 0.28,
            ease: isActive ? "back.out(2)" : "power2.out",
            overwrite: "auto",
          });
        }
      });

      if (railFillRef.current && listRef.current) {
        if (!hoveredId) {
          gsap.to(railFillRef.current, { scaleY: 1, duration: 0.35, ease: "power2.out", overwrite: "auto" });
        } else {
          const item = listRef.current.querySelector<HTMLElement>(`.xp-item[data-id="${hoveredId}"]`);
          if (item) {
            const listTop = listRef.current.getBoundingClientRect().top;
            const itemTop = item.getBoundingClientRect().top;
            const ratio = Math.min(
              1,
              Math.max(0.2, (itemTop - listTop + item.offsetHeight * 0.45) / listRef.current.offsetHeight),
            );
            gsap.to(railFillRef.current, { scaleY: ratio, duration: 0.4, ease: "power2.out", overwrite: "auto" });
          }
        }
      }
    },
    { scope: rootRef, dependencies: [hoveredId] },
  );

  return (
    <>
      <Widget delay={delay} className="order-3 col-span-12 cursor-default p-4 md:order-none md:col-span-6 md:row-span-5 md:min-h-0 md:p-5">
        <div ref={rootRef} className="relative flex h-full min-h-0 flex-col md:overflow-hidden">
          <div className="xp-orb pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-violet-500/15 blur-3xl" />
          <div className="xp-orb pointer-events-none absolute -bottom-12 left-8 h-28 w-28 rounded-full bg-fuchsia-400/10 blur-3xl" />

          <div className="relative mb-2.5 shrink-0">
            <h2 className="text-[1.75rem] font-bold leading-[1.05] tracking-tight sm:text-2xl md:text-[42px]">
              {t.experience.titleBold}
              <span className="font-light text-white/72">{t.experience.titleLight}</span>
            </h2>
            <div className="xp-heading-line mt-2 h-px w-28 bg-gradient-to-r from-violet-400/80 to-transparent" />
          </div>

          <div ref={listRef} className="relative md:min-h-0 md:flex-1 md:overflow-hidden">
            <div className="absolute bottom-1 left-[11px] top-1 hidden w-px bg-white/10 md:block">
              <div
                ref={railFillRef}
                className="xp-rail-fill h-full w-full origin-top bg-gradient-to-b from-violet-400 via-violet-500/70 to-transparent"
              />
            </div>

            <ScrollArea className="h-full" viewportClassName="[&>div]:!block md:h-full">
              <div className="flex flex-col justify-between gap-1 py-0.5 pr-2 md:min-h-full">
                {experiences.map((xp) => (
                  <article
                    key={xp.id}
                    data-id={xp.id}
                    className={`xp-item group relative cursor-pointer rounded-xl border py-2.5 pl-9 pr-3 outline-none transition-[border-color,background] duration-300 md:flex-1 md:py-2 ${
                      hoveredId === xp.id
                        ? "border-white/10 bg-white/[0.04]"
                        : "border-transparent hover:border-white/10 hover:bg-white/[0.03]"
                    }`}
                    onMouseEnter={() => setHoveredId(xp.id)}
                    onMouseLeave={() => setHoveredId((current) => (current === xp.id ? null : current))}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(xp.id);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(xp.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${t.experience.openDetails} ${xp.role}`}
                  >
                    <span className="xp-glow pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500/10 via-transparent to-transparent opacity-0" />
                    <span className="xp-marker absolute left-[7px] top-[18px] size-2 rounded-full bg-white/35 ring-4 ring-[#0b0b0f]" />

                    <div className="relative flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white/95 md:text-[15px]">{xp.role}</p>
                        <p className="mt-0.5 truncate font-mono text-[11px] text-white/55">
                          {xp.company}
                          <span className="mx-1.5 text-white/20">·</span>
                          {xp.mode}
                        </p>
                      </div>
                      <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-violet-300/80">{xp.period}</span>
                    </div>

                    <div className="relative mt-1.5 flex flex-wrap gap-1">
                      {xp.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/10 bg-black/30 px-1.5 py-0.5 font-mono text-[9px] text-white/70"
                        >
                          {tech}
                        </span>
                      ))}
                      {xp.stack.length > 6 && (
                        <span className="rounded border border-violet-400/20 bg-violet-500/10 px-1.5 py-0.5 font-mono text-[9px] text-violet-200/90">
                          +{xp.stack.length - 6}
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </Widget>

      {selected && (
        <ThoughtBubbleModal
          experience={selected}
          onClose={() => setSelectedId(null)}
          labels={{
            functions: t.experience.functionsLabel,
            tech: t.experience.techLabel,
          }}
        />
      )}
    </>
  );
}
