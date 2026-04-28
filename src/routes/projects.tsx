import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, Layers3, Sparkles, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Background } from "@/components/portfolio/Background";

type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  purpose: string;
  frameworks: string[];
  languages: string[];
  stack: string[];
  status: "Publico" | "Privado";
  projectUrl?: string;
  repoUrl?: string;
  gradient: string;
};

const projects: Project[] = [
  {
    id: "nebula-notes",
    name: "Nebula Notes",
    category: "Productivity App",
    description: "App de anotacoes com editor markdown, busca semantica e tags inteligentes.",
    purpose: "Criar um workspace simples para organizar estudos e ideias de projetos.",
    frameworks: ["React", "TanStack Router", "Framer Motion"],
    languages: ["TypeScript"],
    stack: ["Vite", "Tailwind", "IndexedDB"],
    status: "Publico",
    projectUrl: "https://example.com/nebula-notes",
    repoUrl: "https://github.com/example/nebula-notes",
    gradient: "linear-gradient(135deg, #c4b5fd 0%, #8b5cf6 100%)",
  },
  {
    id: "sync-studio",
    name: "Sync Studio",
    category: "Realtime Dashboard",
    description: "Dashboard para acompanhar eventos em tempo real e alertas em cards dinamicos.",
    purpose: "Facilitar monitoramento de sistemas com visual limpo e foco em acao rapida.",
    frameworks: ["React", "Socket.IO", "Express"],
    languages: ["TypeScript", "SQL"],
    stack: ["Node.js", "PostgreSQL", "Prisma"],
    status: "Privado",
    gradient: "linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)",
  },
  {
    id: "pulse-commerce",
    name: "Pulse Commerce",
    category: "E-commerce UI",
    description: "Vitrine interativa com filtros animados, carrinho fluido e checkout guiado.",
    purpose: "Testar experiencias de compra com foco em conversao e performance.",
    frameworks: ["Next.js", "Framer Motion", "Stripe"],
    languages: ["TypeScript"],
    stack: ["React Query", "Tailwind", "Zod"],
    status: "Publico",
    projectUrl: "https://example.com/pulse-commerce",
    gradient: "linear-gradient(135deg, #f472b6 0%, #db2777 100%)",
  },
  {
    id: "orbit-api",
    name: "Orbit API",
    category: "Backend Platform",
    description: "API modular com auth, billing e observabilidade para aplicativos SaaS.",
    purpose: "Padronizar estrutura backend escalavel para novos produtos.",
    frameworks: ["NestJS", "Swagger"],
    languages: ["TypeScript"],
    stack: ["Docker", "PostgreSQL", "Redis"],
    status: "Privado",
    repoUrl: "https://github.com/example/orbit-api",
    gradient: "linear-gradient(135deg, #34d399 0%, #10b981 100%)",
  },
];

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
});

function ProjectsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selectedId) ?? null,
    [selectedId],
  );

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <Background />
      <div className="mx-auto max-w-6xl px-4 py-8 md:py-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-white/50">Portfolio</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-white md:text-5xl">Project Lab</h1>
          </div>
          <Link
            to="/"
            className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
          >
            Voltar
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {projects.map((project, index) => (
            <motion.button
              key={project.id}
              type="button"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.08, duration: 0.45 }}
              whileHover={{ y: -5, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setSelectedId(project.id)}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left backdrop-blur-xl"
            >
              <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full opacity-60 blur-3xl" style={{ background: project.gradient }} />
              <div className="relative flex items-start justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">{project.category}</p>
                  <h2 className="mt-2 text-2xl font-bold text-white">{project.name}</h2>
                </div>
                <span className="rounded-full border border-white/20 px-2.5 py-1 text-[11px] text-white/75">{project.status}</span>
              </div>
              <p className="relative mt-3 text-sm text-white/70">{project.description}</p>
              <div className="relative mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-white/65">
                  <Layers3 size={14} />
                  {project.frameworks[0]}
                </div>
                <div className="flex items-center gap-2 text-sm text-white/90">
                  <Sparkles size={15} />
                  Ver detalhes
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#0f0f14] p-6"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-60 blur-3xl" style={{ background: selectedProject.gradient }} />
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/5 p-1.5 text-white/80 transition hover:bg-white/10"
              >
                <X size={16} />
              </button>

              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-white/55">{selectedProject.category}</p>
                <h3 className="mt-2 text-3xl font-bold text-white">{selectedProject.name}</h3>
                <p className="mt-3 text-sm text-white/75">{selectedProject.purpose}</p>

                <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
                  <InfoBlock label="Linguagens" values={selectedProject.languages} />
                  <InfoBlock label="Frameworks" values={selectedProject.frameworks} />
                  <InfoBlock label="Stack" values={selectedProject.stack} />
                </div>

                <p className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white/70">{selectedProject.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedProject.projectUrl ? (
                    <a
                      href={selectedProject.projectUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm text-white transition hover:bg-white/20"
                    >
                      <ExternalLink size={14} />
                      Abrir projeto
                    </a>
                  ) : (
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-white/65">
                      Projeto privado
                    </span>
                  )}

                  {selectedProject.repoUrl ? (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm text-white transition hover:bg-white/20"
                    >
                      <Github size={14} />
                      Repositorio
                    </a>
                  ) : (
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-white/65">
                      Sem link publico
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function InfoBlock({ label, values }: { label: string; values: string[] }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {values.map((value) => (
          <span key={value} className="rounded-md border border-white/10 bg-black/20 px-2 py-1 text-xs text-white/80">
            {value}
          </span>
        ))}
      </div>
    </div>
  );
}
