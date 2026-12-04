export type ProjectCategory =
  | "Todos"
  | "Web & E-commerce"
  | "IA & Automação"
  | "Dados & Sistemas";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "Todos">;
  summary: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  placeholderIcon?: "puzzle" | "shield" | "code";
  placeholderTag?: string;
  problem: string;
  architecture: string;
  deliverables: string[];
  repoUrl?: string;
  demoUrl?: string;
  accessLabel?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
  iconName: "layout" | "terminal" | "brain" | "shield" | "cloud" | "wrench";
  accentClass: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  isCurrent: boolean;
  badgeLabel: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: string;
  isCurrent: boolean;
  details: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  focus: string;
}

export interface HighlightCard {
  id: string;
  label: string;
  value: string;
  iconName: "graduation" | "briefcase" | "sparkles" | "shield";
}

export const PROFILE = {
  fullName: "Rafael Victor Rocha Arnaud",
  firstName: "Rafael Victor",
  lastName: "Rocha Arnaud",
  shortBrand: "Rafael Arnaud",
  statusBadge: "Disponível para estágio remoto/híbrido e projetos",
  subtitle: "Desenvolvedor Web • Automação com IA • Segurança da Informação",
  heroSummary:
    "Graduando em BTI e Engenharia da Computação na UFERSA, com base técnica pelo IFPB. Desenvolvo aplicações web modernas, automações com IA (Gemini) e sistemas orientados a dados com foco em segurança e performance.",
  aboutQuote:
    "Focado em entrega técnica, clareza arquitetural e aprendizado contínuo para resolver problemas reais de negócio com software, dados e segurança.",
  aboutParagraphs: [
    "Atualmente cursando Bacharelado em Tecnologia da Informação (BTI) e Engenharia da Computação na UFERSA, com formação técnica integrada em Informática pelo IFPB Campus Sousa.",
    "Combino experiência prática em suporte e infraestrutura de TI com o desenvolvimento freelance de aplicações web, e-commerces, dashboards comerciais e soluções de automação com Inteligência Artificial.",
    "Também atuo ativamente em extensão universitária na UFERSA, ministrando palestras sobre Segurança da Informação e atuando como instrutor voluntário de HTML.",
  ],
  age: "21 anos",
  location: "Paraíba, Brasil",
  shortLocation: "PB - Brasil",
  email: "rafael.arnaudpb@gmail.com",
  phoneDisplay: "(83) 99412-3577",
  whatsappUrl: "https://wa.me/5583994123577",
  // Preencha com as URLs reais quando desejar publicar links externos diretos:
  githubUrl: "https://github.com/Rafael-Arnaud",
  linkedinUrl: "",
  cvPdfUrl: "/Rafael-Victor-Portfolio.pdf",
  heroImage: "/images/rafael-victor-hero.jpg",
  heroImageAlt: "Retrato profissional de Rafael Victor Rocha Arnaud",
  siteUrl: "https://curriculo-rafael.vercel.app",
};

export const NAV_LINKS = [
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "habilidades", label: "Habilidades" },
  { id: "experiencia", label: "Experiência" },
  { id: "formacao", label: "Formação" },
  { id: "contato", label: "Contato" },
] as const;

export const QUICK_HIGHLIGHTS: HighlightCard[] = [
  {
    id: "formacao-dupla",
    label: "Formação Dupla",
    value: "BTI + Engenharia da Computação (UFERSA)",
    iconName: "graduation",
  },
  {
    id: "base-pratica",
    label: "Base Prática",
    value: "Experiência em TI (Softec) + Projetos Freelance",
    iconName: "briefcase",
  },
  {
    id: "projetos-reais",
    label: "Projetos Reais",
    value: "Web, E-commerce, Dashboards e IA (Gemini)",
    iconName: "sparkles",
  },
  {
    id: "comunidade-seguranca",
    label: "Comunidade & Segurança",
    value: "Palestras em Segurança da Informação e Extensão",
    iconName: "shield",
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Todos",
  "Web & E-commerce",
  "IA & Automação",
  "Dados & Sistemas",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "manto-store",
    title: "Manto Store — E-commerce e Catálogo Esportivo",
    category: "Web & E-commerce",
    summary:
      "Vitrine dark mode responsiva, automação de catálogo JSON via scripts Python e checkout integrado ao WhatsApp.",
    stack: [
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Python",
      "Cloudinary",
      "Vercel",
    ],
    image: "/images/projetos/manto-store.jpg",
    imageAlt:
      "Interface dark mode da Manto Store exibindo catálogo de camisas esportivas",
    problem:
      "Estruturar um catálogo esportivo extenso com carregamento instantâneo, experiência mobile fluida e atualização automatizada de produtos sem depender de um backend pesado.",
    architecture:
      "Aplicação React estilizada com Tailwind CSS e transições em Framer Motion, alimentada por scripts em Python que padronizam e geram o catálogo em JSON, mídias otimizadas no Cloudinary e entrega contínua pela Vercel.",
    deliverables: [
      "Vitrine dark mode de alto contraste com busca rápida e navegação por ligas",
      "Pipeline em Python para conversão e validação automática do catálogo JSON",
      "Fluxo de pedido e solicitação direta integrado ao WhatsApp",
      "Otimização de ativos visuais com Cloudinary e deploy na Vercel",
    ],
    accessLabel: "Projeto em produção (Sob demanda)",
  },
  {
    id: "garimpoia-pro",
    title: "GarimpoIA Pro — Extensão Chrome com IA",
    category: "IA & Automação",
    summary:
      "Monitoramento em tempo real de anúncios (OLX e Marketplace) com filtros locais e análise automatizada via IA.",
    stack: ["JavaScript", "Manifest V3", "API Google Gemini", "HTML/CSS"],
    placeholderIcon: "puzzle",
    placeholderTag: "Extensão Chrome • Manifest V3",
    problem:
      "Monitorar dezenas de anúncios em marketplaces manualmente consome tempo e dificulta identificar boas oportunidades antes de outros compradores.",
    architecture:
      "Extensão desenvolvida na arquitetura Manifest V3 com scripts em JavaScript para filtragem local em tempo real e integração com a API Google Gemini para leitura semântica e ranqueamento de ofertas.",
    deliverables: [
      "Monitoramento contínuo em tempo real na OLX e Marketplace",
      "Motor de filtros locais para palavras-chave, preço e localização",
      "Avaliação automática de anúncios e detecção de alertas com API Google Gemini",
      "Interface leve e responsiva em HTML/CSS no padrão Manifest V3",
    ],
    accessLabel: "Extensão proprietária",
  },
  {
    id: "assistente-ia-triagem",
    title: "Assistente Virtual com IA para Triagem",
    category: "IA & Automação",
    summary:
      "Chat web com engenharia de prompt, guardrails de negócio e consulta a base de conhecimento própria.",
    stack: ["Node.js", "React", "API Google Gemini", "SQL / Supabase"],
    image: "/images/projetos/assistente-ia-triagem.jpg",
    imageAlt:
      "Interface do Assistente IA exibindo chat inteligente, fluxo de funcionamento e painel de triagem",
    problem:
      "Reduzir o tempo de primeira resposta no atendimento comercial e direcionar corretamente demandas de clientes sem alucinações ou respostas fora da política da empresa.",
    architecture:
      "Frontend conversacional em React conectado a uma API Node.js que aplica engenharia de prompt com guardrails, consulta base de conhecimento em SQL/Supabase e registra histórico e métricas de resolução.",
    deliverables: [
      "Chat web inteligente com painel lateral de informações do visitante",
      "Engenharia de prompt com guardrails rígidos de negócio e tom institucional",
      "Consulta estruturada à base de conhecimento e ações rápidas de encaminhamento",
      "Painel de métricas com taxa de resolução, tempo médio e volume de atendimentos",
    ],
    accessLabel: "Solução corporativa",
  },
  {
    id: "dashboard-performance-comercial",
    title: "Dashboard Interativo de Performance Comercial",
    category: "Dados & Sistemas",
    summary:
      "Consolidação de receita, ticket médio, conversão e margem com filtros dinâmicos e exportação de relatórios.",
    stack: ["React", "JavaScript", "Chart.js", "Python", "SQL"],
    image: "/images/projetos/dashboard-performance-comercial.jpg",
    imageAlt:
      "Dashboard Business Analytics exibindo KPIs de receita, gráficos comparativos, vendas por região e visualização mobile",
    problem:
      "Centralizar métricas financeiras e comerciais dispersas em um painel executivo único, permitindo comparações rápidas por canal, produto, região e período.",
    architecture:
      "Interface interativa em React com visualizações em Chart.js, apoiada por rotinas de tratamento de dados em Python e modelagem de consultas SQL para indicadores em tempo real.",
    deliverables: [
      "Cards de KPIs executivos: receita total, vendas realizadas, ticket médio e margem",
      "Gráficos de evolução temporal, desempenho por canal e vendas por região",
      "Filtros dinâmicos combinados e comparativos anuais (YoY)",
      "Visualização responsiva desktop/mobile e exportação de relatórios",
    ],
    accessLabel: "Projeto analítico",
  },
  {
    id: "sistema-gestao-operacional",
    title: "Sistema Web de Gestão Operacional",
    category: "Dados & Sistemas",
    summary:
      "Controle de acesso por perfil, CRUD completo com busca em tempo real e indicadores de produtividade.",
    stack: ["React", "Node.js", "Firebase", "Tailwind CSS"],
    image: "/images/projetos/sistema-gestao-operacional.jpg",
    imageAlt:
      "Painel administrativo GestãoOps com KPIs de entregas, tabela de tarefas por status e volume semanal",
    problem:
      "Dar visibilidade clara às equipes sobre demandas em andamento, cumprimento de prazos (SLA), responsáveis e gargalos semanais de entrega.",
    architecture:
      "Aplicação web em React e Tailwind CSS conectada a backend Node.js e Firebase para autenticação baseada em perfil, CRUD reativo e atualização em tempo real dos indicadores.",
    deliverables: [
      "Controle de acesso por perfil administrativo e operacional",
      "CRUD completo de demandas com busca instantânea e filtros por status e prioridade",
      "Monitoramento de entregas no prazo, tempo médio e gráfico de volume semanal",
      "Tabela interativa com estados claros (A fazer, Em andamento, Concluído)",
    ],
    accessLabel: "Sistema web privado",
  },
  {
    id: "landing-page-servicos",
    title: "Landing Page de Alta Conversão para Empresa de Serviços",
    category: "Web & E-commerce",
    summary:
      "Página mobile-first focada em captação de leads, carregamento rápido, prova social e CTAs estratégicos.",
    stack: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "SEO"],
    image: "/images/projetos/landing-page-servicos.jpg",
    imageAlt:
      "Mockup em notebook e celular da landing page ProDigital com nota 98 no Google PageSpeed Insights",
    problem:
      "Elevar a taxa de conversão de visitantes em solicitações de orçamento através de uma página institucional rápida, confiável e adaptada para tráfego mobile.",
    architecture:
      "Landing page construída em React e Tailwind CSS com marcação semântica em HTML5, otimização de assets, SEO técnico e métricas Core Web Vitals alinhadas ao PageSpeed.",
    deliverables: [
      "Design responsivo mobile-first validado em desktop e smartphone",
      "Estrutura orientada à conversão com benefícios, prova social e FAQ",
      "Desempenho otimizado com pontuação de referência 98+ no PageSpeed Insights",
      "CTAs estratégicos para captação qualificada de leads e orçamentos",
    ],
    accessLabel: "Projeto comercial",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Front-end & Web",
    description:
      "Interfaces responsivas, acessíveis e otimizadas para velocidade, conversão e SEO técnico.",
    skills: [
      "React",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "SEO Técnico",
    ],
    iconName: "layout",
    accentClass: "from-blue-600 to-cyan-500",
  },
  {
    id: "backend",
    title: "Back-end & Linguagens",
    description:
      "Lógica sólida, integração de APIs, automação de rotinas e fundamentos fortes de computação.",
    skills: [
      "Node.js",
      "Python",
      "C",
      "APIs REST",
      "POO",
      "Estruturas de Dados",
    ],
    iconName: "terminal",
    accentClass: "from-indigo-600 to-blue-600",
  },
  {
    id: "dados-ia",
    title: "Dados & Inteligência Artificial",
    description:
      "Modelagem de dados, painéis gerenciais e soluções com LLMs aplicadas a fluxos reais.",
    skills: [
      "SQL",
      "Supabase",
      "Firebase",
      "Power BI",
      "API Gemini",
      "Automação",
    ],
    iconName: "brain",
    accentClass: "from-violet-600 to-indigo-600",
  },
  {
    id: "seguranca",
    title: "Segurança da Informação",
    description:
      "Boas práticas de proteção de aplicações, redes, controle de acesso e disseminação de cultura segura.",
    skills: [
      "Cibersegurança",
      "Redes",
      "Boas Práticas",
      "Controle de Acesso",
      "Palestras",
    ],
    iconName: "shield",
    accentClass: "from-emerald-600 to-teal-600",
  },
  {
    id: "cloud-tools",
    title: "Cloud, Git & Ferramentas",
    description:
      "Versionamento colaborativo, conteinerização, gestão de mídia em nuvem e deploy contínuo.",
    skills: ["Git", "GitHub", "Docker", "Vercel", "Cloudinary", "Linux"],
    iconName: "cloud",
    accentClass: "from-sky-600 to-blue-600",
  },
  {
    id: "infra",
    title: "Infraestrutura & Suporte",
    description:
      "Base prática em manutenção, diagnóstico técnico, redes locais e ambientes corporativos.",
    skills: [
      "Hardware",
      "Diagnóstico",
      "Redes Locais",
      "Sistemas Operacionais",
    ],
    iconName: "wrench",
    accentClass: "from-slate-700 to-slate-900",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "freelance-dev-ia",
    role: "Desenvolvedor Web & Soluções com IA (Freelance / Independente)",
    organization: "Projetos Sob Demanda & Consultoria",
    period: "Atual",
    isCurrent: true,
    badgeLabel: "Atual",
    highlights: [
      "Desenvolvimento de aplicações web responsivas, e-commerces e landing pages de alta conversão com React, Tailwind CSS e Vercel.",
      "Criação de automações e assistentes inteligentes utilizando API Google Gemini, Node.js, Python e bancos SQL/Firebase.",
      "Entrega de dashboards analíticos e portais seguros orientados à tomada de decisão e produtividade operacional.",
    ],
  },
  {
    id: "softec-estagio",
    role: "Estagiário de TI",
    organization: "Softec Soluções Empresariais",
    period: "Dez 2021 — Mar 2022",
    isCurrent: false,
    badgeLabel: "Dez 2021 — Mar 2022",
    highlights: [
      "Gestão de banco de dados corporativo e organização estruturada de ativos e arquivos digitais.",
      "Manutenção e suporte técnico presencial e remoto em hardware, software e infraestrutura de redes.",
      "Atendimento consultivo direto ao cliente e visitas técnicas externas para diagnóstico e continuidade operacional.",
    ],
  },
  {
    id: "ufersa-extensao",
    role: "Extensão, Pesquisa e Palestras",
    organization: "UFERSA — Universidade Federal Rural do Semi-árido",
    period: "2024 — Atual",
    isCurrent: true,
    badgeLabel: "2024 — Atual",
    highlights: [
      "Ministração de palestras sobre Segurança da Informação, conscientização digital e proteção de dados.",
      "Atuação como instrutor voluntário de HTML, apoiando estudantes nos primeiros passos em desenvolvimento web.",
      "Participação ativa em projetos de extensão acadêmica conectando tecnologia, ensino e comunidade.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "ufersa",
    degree: "Bacharelado em Tecnologia da Informação (BTI) & Engenharia da Computação",
    institution: "UFERSA — Universidade Federal Rural do Semi-árido",
    status: "Em andamento",
    isCurrent: true,
    details:
      "Formação sólida em algoritmos, estruturas de dados, arquitetura de software, redes de computadores e sistemas computacionais.",
  },
  {
    id: "ifpb",
    degree: "Técnico Integrado em Informática",
    institution: "IFPB — Campus Sousa",
    status: "Concluído",
    isCurrent: false,
    details:
      "Base técnica completa em programação, banco de dados, POO, sistemas operacionais, hardware, redes e segurança da informação.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "dio-riachuelo",
    issuer: "DIO / Riachuelo",
    title: "Cibersegurança",
    focus: "Segurança da Informação",
  },
  {
    id: "cisco-ifce",
    issuer: "Cisco Networking Academy / IFCE",
    title: "Introdução à Cibersegurança",
    focus: "Defesa & Redes",
  },
  {
    id: "ada-nuclea",
    issuer: "Ada / Núclea",
    title: "Ser+ Tech IA",
    focus: "Inteligência Artificial",
  },
];
