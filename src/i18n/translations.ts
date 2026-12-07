export type Locale = "pt" | "en" | "es";

export type ExperienceCopy = {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  location: string;
  mode: string;
  stack: string[];
  preview: string;
  description: string;
  functions: string[];
};

export type Dictionary = {
  localeTag: string;
  footer: string;
  tech: {
    title: [string, string];
    sections: { title: string; items: string[] }[];
  };
  profile: {
    buildPrefix: string;
    builds: string[];
    bio: string;
    available: string;
  };
  contact: {
    title: [string, string];
    linksLabel: string;
    quack: string;
    labels: { github: string; cv: string; gmail: string; linkedin: string };
  };
  experience: {
    eyebrow: string;
    titleLight: string;
    titleBold: string;
    rolesLabel: string;
    hint: string;
    bubbleLabel: string;
    functionsLabel: string;
    techLabel: string;
    openDetails: string;
    items: ExperienceCopy[];
  };
  projects: {
    title: [string, string];
    cta: string;
    modalEyebrow: string;
    modalTitle: string;
    stack: string;
    github: string;
    live: string;
    noLive: string;
    imageLabel: string;
    videoSoon: string;
  };
  about: {
    title: string;
    englishLabel: string;
    englishLevel: string;
    educationLabel: string;
    educationDegree: string;
    educationSchool: string;
    educationSchoolFull: string;
    educationGrad: string;
    certificatesCta: string;
    certificatesDesc: string;
  };
  projectsPage: {
    eyebrow: string;
    title: string;
    back: string;
    viewDetails: string;
    languages: string;
    frameworks: string;
    stack: string;
    openProject: string;
    privateProject: string;
    repo: string;
    noPublicLink: string;
    statusPublic: string;
    statusPrivate: string;
    items: {
      id: string;
      name: string;
      category: string;
      description: string;
      purpose: string;
      frameworks: string[];
      languages: string[];
      stack: string[];
      status: "public" | "private";
      projectUrl?: string;
      repoUrl?: string;
      gradient: string;
    }[];
  };
  language: {
    label: string;
    pt: string;
    en: string;
    es: string;
  };
};

const techItems = {
  frontend: ["React", "Angular", "Next.js", "Typescript", "Tailwind", "Vite", "Redux", "GSAP", "Framer Motion"],
  backend: ["Python", "Django", "Flask", "Nest.js", "Java", "Spring Boot", "C#", ".NET"],
  db: ["PostgreSQL", "MySQL", "Prisma", "Docker", "AWS S3", "EC2", "AWS Glue", "Athena"],
  mobile: ["React Native", "Expo", "Swift", "Kotlin", "Flutter", "Fastlane"],
};

const projectMeta = {
  nebula: {
    frameworks: ["React", "TanStack Router", "Framer Motion"],
    languages: ["TypeScript"],
    stack: ["Vite", "Tailwind", "IndexedDB"],
    projectUrl: "https://example.com/nebula-notes",
    repoUrl: "https://github.com/example/nebula-notes",
    gradient: "linear-gradient(135deg, #c4b5fd 0%, #8b5cf6 100%)",
  },
  sync: {
    frameworks: ["React", "Socket.IO", "Express"],
    languages: ["TypeScript", "SQL"],
    stack: ["Node.js", "PostgreSQL", "Prisma"],
    gradient: "linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)",
  },
  pulse: {
    frameworks: ["Next.js", "Framer Motion", "Stripe"],
    languages: ["TypeScript"],
    stack: ["React Query", "Tailwind", "Zod"],
    projectUrl: "https://example.com/pulse-commerce",
    gradient: "linear-gradient(135deg, #f472b6 0%, #db2777 100%)",
  },
  orbit: {
    frameworks: ["NestJS", "Swagger"],
    languages: ["TypeScript"],
    stack: ["Docker", "PostgreSQL", "Redis"],
    repoUrl: "https://github.com/example/orbit-api",
    gradient: "linear-gradient(135deg, #34d399 0%, #10b981 100%)",
  },
};

export const translations: Record<Locale, Dictionary> = {
  pt: {
    localeTag: "pt-BR",
    footer: "feito com intenção · framer motion · gsap · tailwind",
    tech: {
      title: ["TECNO", "LOGIAS"],
      sections: [
        { title: "Frontend:", items: techItems.frontend },
        { title: "Backend:", items: techItems.backend },
        { title: "Db & Serviços:", items: techItems.db },
        { title: "Mobile:", items: techItems.mobile },
      ],
    },
    profile: {
      buildPrefix: "Desenvolvimento de",
      builds: [
        "apps Android.",
        "apps iOS.",
        "apps multiplataforma.",
        "API's.",
        "ERP's.",
        "Landing Pages.",
      ],
      bio: "Campinas/São Carlos/São Paulo - Brasil",
      available: "● Disponível para trabalho",
    },
    contact: {
      title: ["CON", "TATO"],
      linksLabel: "links",
      quack: "Som de pato",
      labels: { github: "GitHub", cv: "CV", gmail: "Gmail", linkedin: "LinkedIn" },
    },
    experience: {
      eyebrow: "trajetória",
      titleBold: "EX",
      titleLight: "PERIÊNCIA",
      rolesLabel: "cargos",
      hint: "passe o mouse · clique abre o balão",
      bubbleLabel: "balão de ideias",
      functionsLabel: "funções",
      techLabel: "tecnologias",
      openDetails: "Abrir detalhes de",
      items: [
        {
          id: "brain4care",
          role: "Mobile Software Engineer",
          company: "brain4care",
          period: "abr. 2026 - Agora",
          type: "Integral",
          location: "São Carlos, SP",
          mode: "Presencial",
          stack: ["React Native", "Kotlin", "Swift", "TypeScript", "Django", "Java", "PostgreSQL", "AWS", "Docker", "Fastlane", "CircleCI", "KMP"],
          preview: "App mobile + backend em health tech de neurologia.",
          description:
            "Health tech de neurologia com app ligado a sensor de pressão intracraniana. Atuo em mobile e backend: features, bugs, arquitetura, testes, CI/CD e deploys nas lojas (nacional e internacional).",
          functions: [
            "Evoluir o app Android/iOS e módulos nativos",
            "Integrar hardware médico e dados em tempo real",
            "Cuidar de arquitetura, libs, docs e releases",
            "Apoiar backend Django/PostgreSQL/AWS",
          ],
        },
        {
          id: "uniqcode",
          role: "Senior Full Stack Developer",
          company: "UNIQCODE",
          period: "fev. 2026 - mar. 2026",
          type: "PJ · Temporário",
          location: "São Paulo, BR",
          mode: "Remoto",
          stack: ["Django", "React", "Java", "Spring Boot", "C#", ".NET", "PostgreSQL", "AWS", "Azure", "Docker"],
          preview: "Arquitetura, entrega e scraping em projetos multi-setor.",
          description:
            "Atuei como PJ definindo arquitetura, escopo e entrega de projetos para vários setores - do desenvolvimento aos testes e deploy.",
          functions: [
            "Definir arquitetura, stack e padrões por projeto",
            "Desenvolver backends e APIs com Python/Java",
            "Criar soluções de scraping e automação",
            "Modelar e otimizar bancos relacionais",
          ],
        },
        {
          id: "modifique",
          role: "Full Stack Developer",
          company: "Modifique digital",
          period: "jun. 2025 - fev. 2026",
          type: "Integral",
          location: "Sorocaba, SP",
          mode: "Remoto",
          stack: ["Node.js", "NestJS", "Django", "Spring Boot", "C#", ".NET", "React", "Next.js", "React Native", "Angular", "PostgreSQL", "MySQL", "MongoDB", "AWS", "Azure", "Docker"],
          preview: "Software house multi-stack em projetos white-label.",
          description:
            "Entrei como júnior/pleno em software house e desenvolvi na stack de cada cliente - bancário, administrativo, turismo, pagamentos, saúde e mais.",
          functions: [
            "Entregar soluções end-to-end multi-stack",
            "Construir APIs e integrações entre sistemas",
            "Atuar em mobile, web e backend",
            "Manter, refatorar e publicar em cloud",
          ],
        },
        {
          id: "pirelli",
          role: "Software Developer",
          company: "Pirelli",
          period: "jan. 2024 - jun. 2025",
          type: "Estágio",
          location: "Campinas, SP",
          mode: "Presencial",
          stack: ["C#", ".NET", "Python", "Flask", "Angular", "Java", "Spring Boot", "PostgreSQL", "AWS", "Azure", "Docker", "Kubernetes", "Rancher"],
          preview: "Apps industriais internos · ~130 apps LATAM.",
          description:
            "Desenvolvi apps internos para fábrica e escritório a partir de dados industriais - estoque de matéria-prima, relatórios e priorização de manutenção. Administrei cerca de 130 apps na LATAM.",
          functions: [
            "Criar apps internos para chão de fábrica",
            "Automatizar extração e relatórios de produção",
            "Manter e evoluir sistemas existentes",
            "Treinar novos estagiários em SQL e Python",
          ],
        },
        {
          id: "autonomo",
          role: "Desenvolvedor Autônomo",
          company: "Freelance",
          period: "jul. 2022 - Agora",
          type: "Autônomo",
          location: "Brasil",
          mode: "Remoto",
          stack: ["Java", "Spring Boot", "Python", "Django", "Flask", "C#", ".NET", "PostgreSQL", "MySQL", "React", "Angular"],
          preview: "Destaque: sistema Emcale (terceirizada Desktop).",
          description:
            "Atuo como autônomo desde jul. 2022. Projeto destaque: sistema Emcale, da terceirizada Desktop - gestão de funcionários, técnicos e ordens de serviço. O sistema está offline após mudança de gerência.",
          functions: [
            "Desenvolver sistemas sob demanda",
            "Entregar o sistema Emcale ponta a ponta",
            "Gerenciar funcionários, técnicos e OS",
            "Acompanhar operação até a transição",
          ],
        },
      ],
    },
    projects: {
      title: ["PROJETO", "SSS"],
      cta: "Ver Projetos",
      modalEyebrow: "laboratório",
      modalTitle: "Projetos",
      stack: "tecnologias",
      github: "GitHub",
      live: "Baixar",
      noLive: "Sem link ao vivo",
      imageLabel: "imagem",
      videoSoon: "vídeo em breve",
    },
    about: {
      title: "SOBRE MIM",
      englishLabel: "Inglês",
      englishLevel: "B2",
      educationLabel: "Formação",
      educationDegree: "Bacharelado em Engenharia de Software",
      educationSchool: "UNASP",
      educationSchoolFull: "Centro Universitário Adventista de São Paulo",
      educationGrad: "12/2027",
      certificatesCta: "Certificados",
      certificatesDesc: "Abrir pasta no Drive…",
    },
    projectsPage: {
      eyebrow: "Portfólio",
      title: "Laboratório de Projetos",
      back: "Voltar",
      viewDetails: "Ver detalhes",
      languages: "Linguagens",
      frameworks: "Frameworks",
      stack: "Stack",
      openProject: "Abrir projeto",
      privateProject: "Projeto privado",
      repo: "Repositório",
      noPublicLink: "Sem link público",
      statusPublic: "Público",
      statusPrivate: "Privado",
      items: [
        {
          id: "nebula-notes",
          name: "Nebula Notes",
          category: "App de Produtividade",
          description: "App de anotações com editor markdown, busca semântica e tags inteligentes.",
          purpose: "Criar um workspace simples para organizar estudos e ideias de projetos.",
          status: "public",
          ...projectMeta.nebula,
        },
        {
          id: "sync-studio",
          name: "Sync Studio",
          category: "Dashboard em Tempo Real",
          description: "Dashboard para acompanhar eventos em tempo real e alertas em cards dinâmicos.",
          purpose: "Facilitar monitoramento de sistemas com visual limpo e foco em ação rápida.",
          status: "private",
          ...projectMeta.sync,
        },
        {
          id: "pulse-commerce",
          name: "Pulse Commerce",
          category: "UI de E-commerce",
          description: "Vitrine interativa com filtros animados, carrinho fluido e checkout guiado.",
          purpose: "Testar experiências de compra com foco em conversão e performance.",
          status: "public",
          ...projectMeta.pulse,
        },
        {
          id: "orbit-api",
          name: "Orbit API",
          category: "Plataforma Backend",
          description: "API modular com auth, billing e observabilidade para aplicativos SaaS.",
          purpose: "Padronizar estrutura backend escalável para novos produtos.",
          status: "private",
          ...projectMeta.orbit,
        },
      ],
    },
    language: { label: "Idioma", pt: "Português", en: "Inglês", es: "Espanhol" },
  },
  en: {
    localeTag: "en-US",
    footer: "built with intent · framer motion · gsap · tailwind",
    tech: {
      title: ["TECH", "STACK"],
      sections: [
        { title: "Frontend:", items: techItems.frontend },
        { title: "Backend:", items: techItems.backend },
        { title: "Db & Services:", items: techItems.db },
        { title: "Mobile:", items: techItems.mobile },
      ],
    },
    profile: {
      buildPrefix: "Development of",
      builds: [
        "Android apps.",
        "iOS apps.",
        "cross-platform apps.",
        "API's.",
        "ERP's.",
        "Landing Pages.",
      ],
      bio: "Campinas/São Carlos/São Paulo - Brasil",
      available: "● Available for work",
    },
    contact: {
      title: ["CON", "TACT"],
      linksLabel: "links",
      quack: "Duck sound",
      labels: { github: "GitHub", cv: "CV", gmail: "Gmail", linkedin: "LinkedIn" },
    },
    experience: {
      eyebrow: "career path",
      titleBold: "EX",
      titleLight: "PERIENCE",
      rolesLabel: "roles",
      hint: "hover preview · click opens bubble",
      bubbleLabel: "thought bubble",
      functionsLabel: "responsibilities",
      techLabel: "technologies",
      openDetails: "Open details for",
      items: [
        {
          id: "brain4care",
          role: "Mobile Software Engineer",
          company: "brain4care",
          period: "Apr 2026 - Present",
          type: "Full-time",
          location: "São Carlos, SP",
          mode: "On-site",
          stack: ["React Native", "Kotlin", "Swift", "TypeScript", "Django", "Java", "PostgreSQL", "AWS", "Docker", "Fastlane", "CircleCI", "KMP"],
          preview: "Mobile + backend at a neurology health tech.",
          description:
            "Neurology health tech with an app connected to an intracranial pressure sensor. I work across mobile and backend: features, bugs, architecture, tests, CI/CD, and store releases (local and international).",
          functions: [
            "Evolve the Android/iOS app and native modules",
            "Integrate medical hardware and realtime data",
            "Own architecture, libraries, docs, and releases",
            "Support Django/PostgreSQL/AWS backend work",
          ],
        },
        {
          id: "uniqcode",
          role: "Senior Full Stack Developer",
          company: "UNIQCODE",
          period: "Feb 2026 - Mar 2026",
          type: "Contract · Temporary",
          location: "São Paulo, BR",
          mode: "Remote",
          stack: ["Django", "React", "Java", "Spring Boot", "C#", ".NET", "PostgreSQL", "AWS", "Azure", "Docker"],
          preview: "Architecture, delivery, and scraping across clients.",
          description:
            "Worked as a contractor defining architecture, scope, and delivery for multi-sector projects - from build and tests to deploy.",
          functions: [
            "Define architecture, stack, and standards per project",
            "Build backends and APIs with Python/Java",
            "Ship scraping and automation solutions",
            "Model and optimize relational databases",
          ],
        },
        {
          id: "modifique",
          role: "Full Stack Developer",
          company: "Modifique digital",
          period: "Jun 2025 - Feb 2026",
          type: "Full-time",
          location: "Sorocaba, SP",
          mode: "Remote",
          stack: ["Node.js", "NestJS", "Django", "Spring Boot", "C#", ".NET", "React", "Next.js", "React Native", "Angular", "PostgreSQL", "MySQL", "MongoDB", "AWS", "Azure", "Docker"],
          preview: "Multi-stack software house · white-label projects.",
          description:
            "Joined as junior/mid in a software house and shipped in whatever stack each client needed - banking, admin, tourism, payments, healthcare, and more.",
          functions: [
            "Deliver end-to-end multi-stack solutions",
            "Build APIs and cross-system integrations",
            "Work across mobile, web, and backend",
            "Maintain, refactor, and ship to cloud",
          ],
        },
        {
          id: "pirelli",
          role: "Software Developer",
          company: "Pirelli",
          period: "Jan 2024 - Jun 2025",
          type: "Internship",
          location: "Campinas, SP",
          mode: "On-site",
          stack: ["C#", ".NET", "Python", "Flask", "Angular", "Java", "Spring Boot", "PostgreSQL", "AWS", "Azure", "Docker", "Kubernetes", "Rancher"],
          preview: "Internal industrial apps · ~130 LATAM apps.",
          description:
            "Built internal apps for factory and office from industrial machine data - raw material levels, production reports, and maintenance prioritization. Managed about 130 apps across LATAM.",
          functions: [
            "Build internal shop-floor applications",
            "Automate production extraction and reports",
            "Maintain and evolve existing systems",
            "Train new interns in SQL and Python",
          ],
        },
        {
          id: "autonomo",
          role: "Freelance Developer",
          company: "Freelance",
          period: "Jul 2022 - Present",
          type: "Freelance",
          location: "Brazil",
          mode: "Remote",
          stack: ["Java", "Spring Boot", "Python", "Django", "Flask", "C#", ".NET", "PostgreSQL", "MySQL", "React", "Angular"],
          preview: "Highlight: Emcale system (Desktop contractor).",
          description:
            "I've been freelancing since Jul 2022. Highlight project: Emcale, for Desktop's contractor - employee, technician, and work-order management. The system is offline after a management change.",
          functions: [
            "Build on-demand systems",
            "Deliver the Emcale system end to end",
            "Manage employees, technicians, and work orders",
            "Support operations through the transition",
          ],
        },
      ],
    },
    projects: {
      title: ["PROJECT", "SSS"],
      cta: "View Projects",
      modalEyebrow: "lab",
      modalTitle: "Projects",
      stack: "technologies",
      github: "GitHub",
      live: "Download",
      noLive: "No live link",
      imageLabel: "image",
      videoSoon: "video soon",
    },
    about: {
      title: "ABOUT ME",
      englishLabel: "English",
      englishLevel: "B2",
      educationLabel: "Education",
      educationDegree: "Bachelor's in Software Engineering",
      educationSchool: "UNASP",
      educationSchoolFull: "Centro Universitário Adventista de São Paulo",
      educationGrad: "12/2027",
      certificatesCta: "Certificates",
      certificatesDesc: "Open Drive folder…",
    },
    projectsPage: {
      eyebrow: "Portfolio",
      title: "Project Lab",
      back: "Back",
      viewDetails: "View details",
      languages: "Languages",
      frameworks: "Frameworks",
      stack: "Stack",
      openProject: "Open project",
      privateProject: "Private project",
      repo: "Repository",
      noPublicLink: "No public link",
      statusPublic: "Public",
      statusPrivate: "Private",
      items: [
        {
          id: "nebula-notes",
          name: "Nebula Notes",
          category: "Productivity App",
          description: "Notes app with markdown editor, semantic search, and smart tags.",
          purpose: "Create a simple workspace to organize studies and project ideas.",
          status: "public",
          ...projectMeta.nebula,
        },
        {
          id: "sync-studio",
          name: "Sync Studio",
          category: "Realtime Dashboard",
          description: "Dashboard to track realtime events and alerts in dynamic cards.",
          purpose: "Make system monitoring cleaner with a focus on fast action.",
          status: "private",
          ...projectMeta.sync,
        },
        {
          id: "pulse-commerce",
          name: "Pulse Commerce",
          category: "E-commerce UI",
          description: "Interactive storefront with animated filters, fluid cart, and guided checkout.",
          purpose: "Explore shopping experiences focused on conversion and performance.",
          status: "public",
          ...projectMeta.pulse,
        },
        {
          id: "orbit-api",
          name: "Orbit API",
          category: "Backend Platform",
          description: "Modular API with auth, billing, and observability for SaaS apps.",
          purpose: "Standardize a scalable backend structure for new products.",
          status: "private",
          ...projectMeta.orbit,
        },
      ],
    },
    language: { label: "Language", pt: "Portuguese", en: "English", es: "Spanish" },
  },
  es: {
    localeTag: "es-ES",
    footer: "hecho con intención · framer motion · gsap · tailwind",
    tech: {
      title: ["TECNO", "LOGÍAS"],
      sections: [
        { title: "Frontend:", items: techItems.frontend },
        { title: "Backend:", items: techItems.backend },
        { title: "Db y Servicios:", items: techItems.db },
        { title: "Mobile:", items: techItems.mobile },
      ],
    },
    profile: {
      buildPrefix: "Desarrollo de",
      builds: [
        "apps Android.",
        "apps iOS.",
        "apps multiplataforma.",
        "API's.",
        "ERP's.",
        "Landing Pages.",
      ],
      bio: "Campinas/São Carlos/São Paulo - Brasil",
      available: "● Disponible para trabajar",
    },
    contact: {
      title: ["CON", "TACTO"],
      linksLabel: "enlaces",
      quack: "Sonido de pato",
      labels: { github: "GitHub", cv: "CV", gmail: "Gmail", linkedin: "LinkedIn" },
    },
    experience: {
      eyebrow: "trayectoria",
      titleBold: "EX",
      titleLight: "PERIENCIA",
      rolesLabel: "roles",
      hint: "pasa el mouse · clic abre la burbuja",
      bubbleLabel: "burbuja de ideas",
      functionsLabel: "funciones",
      techLabel: "tecnologías",
      openDetails: "Abrir detalles de",
      items: [
        {
          id: "brain4care",
          role: "Mobile Software Engineer",
          company: "brain4care",
          period: "abr. 2026 - Ahora",
          type: "Tiempo completo",
          location: "São Carlos, SP",
          mode: "Presencial",
          stack: ["React Native", "Kotlin", "Swift", "TypeScript", "Django", "Java", "PostgreSQL", "AWS", "Docker", "Fastlane", "CircleCI", "KMP"],
          preview: "App mobile + backend en health tech de neurología.",
          description:
            "Health tech de neurología con app conectada a un sensor de presión intracraneal. Trabajo en mobile y backend: features, bugs, arquitectura, tests, CI/CD y releases en las stores (nacional e internacional).",
          functions: [
            "Evolucionar la app Android/iOS y módulos nativos",
            "Integrar hardware médico y datos en tiempo real",
            "Cuidar arquitectura, libs, docs y releases",
            "Apoyar backend Django/PostgreSQL/AWS",
          ],
        },
        {
          id: "uniqcode",
          role: "Senior Full Stack Developer",
          company: "UNIQCODE",
          period: "feb. 2026 - mar. 2026",
          type: "PJ · Temporal",
          location: "São Paulo, BR",
          mode: "Remoto",
          stack: ["Django", "React", "Java", "Spring Boot", "C#", ".NET", "PostgreSQL", "AWS", "Azure", "Docker"],
          preview: "Arquitectura, entrega y scraping en proyectos multi-sector.",
          description:
            "Actué como PJ definiendo arquitectura, alcance y entrega de proyectos para varios sectores - del desarrollo a tests y deploy.",
          functions: [
            "Definir arquitectura, stack y estándares por proyecto",
            "Desarrollar backends y APIs con Python/Java",
            "Crear soluciones de scraping y automatización",
            "Modelar y optimizar bases relacionales",
          ],
        },
        {
          id: "modifique",
          role: "Full Stack Developer",
          company: "Modifique digital",
          period: "jun. 2025 - feb. 2026",
          type: "Tiempo completo",
          location: "Sorocaba, SP",
          mode: "Remoto",
          stack: ["Node.js", "NestJS", "Django", "Spring Boot", "C#", ".NET", "React", "Next.js", "React Native", "Angular", "PostgreSQL", "MySQL", "MongoDB", "AWS", "Azure", "Docker"],
          preview: "Software house multi-stack en proyectos white-label.",
          description:
            "Entré como júnior/pleno en una software house y desarrollé en el stack de cada cliente - banca, administración, turismo, pagos, salud y más.",
          functions: [
            "Entregar soluciones end-to-end multi-stack",
            "Construir APIs e integraciones entre sistemas",
            "Actuar en mobile, web y backend",
            "Mantener, refactorizar y publicar en cloud",
          ],
        },
        {
          id: "pirelli",
          role: "Software Developer",
          company: "Pirelli",
          period: "ene. 2024 - jun. 2025",
          type: "Prácticas",
          location: "Campinas, SP",
          mode: "Presencial",
          stack: ["C#", ".NET", "Python", "Flask", "Angular", "Java", "Spring Boot", "PostgreSQL", "AWS", "Azure", "Docker", "Kubernetes", "Rancher"],
          preview: "Apps industriales internas · ~130 apps LATAM.",
          description:
            "Desarrollé apps internas para fábrica y oficina a partir de datos industriales - materia prima, reportes y priorización de mantenimiento. Administré cerca de 130 apps en LATAM.",
          functions: [
            "Crear apps internas para planta",
            "Automatizar extracción y reportes de producción",
            "Mantener y evolucionar sistemas existentes",
            "Entrenar nuevos becarios en SQL y Python",
          ],
        },
        {
          id: "autonomo",
          role: "Desarrollador Autónomo",
          company: "Freelance",
          period: "jul. 2022 - Ahora",
          type: "Autónomo",
          location: "Brasil",
          mode: "Remoto",
          stack: ["Java", "Spring Boot", "Python", "Django", "Flask", "C#", ".NET", "PostgreSQL", "MySQL", "React", "Angular"],
          preview: "Destacado: sistema Emcale (tercerizada Desktop).",
          description:
            "Trabajo como autónomo desde jul. 2022. Proyecto destacado: sistema Emcale, de la tercerizada Desktop - gestión de empleados, técnicos y órdenes de servicio. El sistema está offline tras un cambio de gerencia.",
          functions: [
            "Desarrollar sistemas bajo demanda",
            "Entregar el sistema Emcale de punta a punta",
            "Gestionar empleados, técnicos y OS",
            "Acompañar la operación hasta la transición",
          ],
        },
      ],
    },
    projects: {
      title: ["PROYECTO", "SSS"],
      cta: "Ver Proyectos",
      modalEyebrow: "laboratorio",
      modalTitle: "Proyectos",
      stack: "tecnologías",
      github: "GitHub",
      live: "Descargar",
      noLive: "Sin link en vivo",
      imageLabel: "imagen",
      videoSoon: "video pronto",
    },
    about: {
      title: "SOBRE MÍ",
      englishLabel: "Inglés",
      englishLevel: "B2",
      educationLabel: "Formación",
      educationDegree: "Licenciatura en Ingeniería de Software",
      educationSchool: "UNASP",
      educationSchoolFull: "Centro Universitário Adventista de São Paulo",
      educationGrad: "12/2027",
      certificatesCta: "Certificados",
      certificatesDesc: "Abrir carpeta en Drive…",
    },
    projectsPage: {
      eyebrow: "Portafolio",
      title: "Laboratorio de Proyectos",
      back: "Volver",
      viewDetails: "Ver detalles",
      languages: "Lenguajes",
      frameworks: "Frameworks",
      stack: "Stack",
      openProject: "Abrir proyecto",
      privateProject: "Proyecto privado",
      repo: "Repositorio",
      noPublicLink: "Sin enlace público",
      statusPublic: "Público",
      statusPrivate: "Privado",
      items: [
        {
          id: "nebula-notes",
          name: "Nebula Notes",
          category: "App de Productividad",
          description: "App de notas con editor markdown, búsqueda semántica y tags inteligentes.",
          purpose: "Crear un workspace simple para organizar estudios e ideas de proyectos.",
          status: "public",
          ...projectMeta.nebula,
        },
        {
          id: "sync-studio",
          name: "Sync Studio",
          category: "Dashboard en Tiempo Real",
          description: "Dashboard para seguir eventos en tiempo real y alertas en cards dinámicos.",
          purpose: "Facilitar el monitoreo de sistemas con visual limpio y acción rápida.",
          status: "private",
          ...projectMeta.sync,
        },
        {
          id: "pulse-commerce",
          name: "Pulse Commerce",
          category: "UI de E-commerce",
          description: "Vitrina interactiva con filtros animados, carrito fluido y checkout guiado.",
          purpose: "Probar experiencias de compra con foco en conversión y performance.",
          status: "public",
          ...projectMeta.pulse,
        },
        {
          id: "orbit-api",
          name: "Orbit API",
          category: "Plataforma Backend",
          description: "API modular con auth, billing y observabilidad para apps SaaS.",
          purpose: "Estandarizar una estructura backend escalable para nuevos productos.",
          status: "private",
          ...projectMeta.orbit,
        },
      ],
    },
    language: { label: "Idioma", pt: "Portugués", en: "Inglés", es: "Español" },
  },
};
