import home from "@/assets/projects/converts/home.png";
import docs from "@/assets/projects/converts/docs.png";
import audio from "@/assets/projects/converts/audio.png";
import shortcuts from "@/assets/projects/converts/shortcuts.png";
import type { Locale } from "@/i18n/translations";

type ProjectCopy = {
  name: string;
  category: string;
  description: string;
  highlight: string;
  features: string[];
};

export type ShowcaseProject = {
  id: string;
  kind?: "gallery" | "shrimp-shell";
  images: string[];
  video?: string | null;
  github?: string;
  live?: string;
  stack: string[];
  year: string;
  accent: string;
  copy: Record<Locale, ProjectCopy>;
};

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: "converts",
    kind: "gallery",
    images: [home, docs, audio, shortcuts],
    video: null,
    github: "https://github.com/MaliMP3/Converts",
    stack: ["Electron", "Node.js", "ffmpeg", "pdf-lib", "pdfjs", "mammoth", "docx", "PowerShell"],
    year: "2025",
    accent: "#67e8f9",
    copy: {
      pt: {
        name: "Converts",
        category: "Desktop · Windows",
        description:
          "Conversor nativo de arquivos e áudios pro PC. Fica em background na bandeja e abre com um seletor radial pra converter documentos e mídias sem sair do fluxo.",
        highlight: "Ctrl + Shift + Espaço · open source",
        features: [
          "Abre com Ctrl + Shift + Espaço",
          "Sempre em background na bandeja",
          "Salva tudo na pasta Converts do PC",
          "Projeto open source",
        ],
      },
      en: {
        name: "Converts",
        category: "Desktop · Windows",
        description:
          "Native file and audio converter for PC. It stays in the tray in the background and opens a radial picker to convert documents and media without breaking your flow.",
        highlight: "Ctrl + Shift + Space · open source",
        features: [
          "Opens with Ctrl + Shift + Space",
          "Always running in the background tray",
          "Saves everything to the Converts folder",
          "Open source project",
        ],
      },
      es: {
        name: "Converts",
        category: "Desktop · Windows",
        description:
          "Conversor nativo de archivos y audios para PC. Queda en segundo plano en la bandeja y abre un selector radial para convertir documentos y medias sin salir del flujo.",
        highlight: "Ctrl + Shift + Espacio · open source",
        features: [
          "Se abre con Ctrl + Shift + Espacio",
          "Siempre en background en la bandeja",
          "Guarda todo en la carpeta Converts",
          "Proyecto open source",
        ],
      },
    },
  },
  {
    id: "shrimp-sql",
    kind: "shrimp-shell",
    images: [],
    video: null,
    github: "https://github.com/MaliMP3/shrimp-sql",
    stack: [
      "Rust",
      "PagedDatabase / SHRPAGE",
      "B+Tree",
      "BufferPool (Clock)",
      "PersistentCatalog",
      "query pipeline",
      "Shrimp Shell",
      "NestedLoopJoin",
    ],
    year: "2026",
    accent: "#fb7185",
    copy: {
      pt: {
        name: "ShrimpSQL + Shell",
        category: "Database engine · Rust",
        description:
          "Motor de banco do zero em Rust: storage paginado 4 KiB, B+Tree, catálogo relacional, linguagem própria (BRINGME / GLUE WITH / HATCH) e Shrimp Shell. Demo interativa mocka o fluxo do ./iniciar.",
        highlight: "tokenize → plan → execute · open source",
        features: [
          "SHRPAGE + BufferPool Clock + B+Tree",
          "run_sql / run_bringme sobre PagedDatabase",
          "Shell: CONNECT, HATCH, ADD, BRINGME, GLUE WITH",
          "Sem WAL · NestedLoopJoin · COUNT",
        ],
      },
      en: {
        name: "ShrimpSQL + Shell",
        category: "Database engine · Rust",
        description:
          "From-scratch Rust database engine: 4 KiB paged storage, B+Tree, relational catalog, custom query language (BRINGME / GLUE WITH / HATCH), and Shrimp Shell. Interactive demo mocks the ./iniciar flow.",
        highlight: "tokenize → plan → execute · open source",
        features: [
          "SHRPAGE + Clock BufferPool + B+Tree",
          "run_sql / run_bringme on PagedDatabase",
          "Shell: CONNECT, HATCH, ADD, BRINGME, GLUE WITH",
          "No WAL · NestedLoopJoin · COUNT",
        ],
      },
      es: {
        name: "ShrimpSQL + Shell",
        category: "Database engine · Rust",
        description:
          "Motor de base desde cero en Rust: storage paginado 4 KiB, B+Tree, catálogo relacional, lenguaje propio (BRINGME / GLUE WITH / HATCH) y Shrimp Shell. La demo mockea el flujo de ./iniciar.",
        highlight: "tokenize → plan → execute · open source",
        features: [
          "SHRPAGE + BufferPool Clock + B+Tree",
          "run_sql / run_bringme sobre PagedDatabase",
          "Shell: CONNECT, HATCH, ADD, BRINGME, GLUE WITH",
          "Sin WAL · NestedLoopJoin · COUNT",
        ],
      },
    },
  },
];
