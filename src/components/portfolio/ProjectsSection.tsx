import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Eye, FolderGit2, Github, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { ProjectVisual } from "./ProjectVisual";
import { SectionReveal } from "./SectionReveal";

/**
 * Primary project showcase with animated category filtering, uniform 16:9 covers,
 * hover micro-interactions, and detailed case-study modal.
 */
export const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("Todos");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const printMode =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).has("print");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "Todos") return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      Todos: PROJECTS.length,
      "Web & E-commerce": 0,
      "IA & Automação": 0,
      "Dados & Sistemas": 0,
    };
    for (const p of PROJECTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  return (
    <section
      id="projetos"
      className="scroll-mt-24 py-14 sm:py-20 print:py-4 border-t border-slate-200/60 dark:border-slate-800/70 print:border-t-0 print:break-before-page"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 print:px-0">
        <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 print:mb-5 print:break-after-avoid">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              <FolderGit2 className="w-4 h-4" />
              Prova Técnica
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Vitrine de Projetos
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-prose">
              Aplicações reais em produção, automações com IA e painéis
              analíticos construídos para resolver gargalos de negócio e
              operação.
            </p>
          </div>
        </SectionReveal>

        {/* Animated Category Tabs — horizontal scroll on mobile */}
        <div
          role="tablist"
          aria-label="Filtrar projetos por categoria"
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar print:hidden"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "relative shrink-0 min-h-[44px] px-4 sm:px-5 rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
                  isActive
                    ? "text-white"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectTab"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-600/20 -z-10"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span>{category}</span>
                  <span
                    className={cn(
                      "inline-flex items-center justify-center rounded-full px-2 py-0.5 text-[11px] font-bold",
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                    )}
                  >
                    {categoryCounts[category]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Responsive Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-2 gap-6 print:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                data-print-visible="true"
                layout={!printMode}
                initial={printMode ? false : { opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 8 }}
                transition={{ duration: printMode ? 0 : 0.28, ease: "easeOut" }}
                className="group flex flex-col rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/90 shadow-sm hover:shadow-xl hover:shadow-slate-900/5 dark:hover:shadow-black/40 hover:-translate-y-1.5 hover:border-blue-500/40 dark:hover:border-blue-500/40 transition-all duration-300 overflow-hidden print:break-inside-avoid print:!opacity-100 print:!transform-none"
              >
                {/* Fixed 16:9 cover with slow hover zoom */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Ver detalhes do projeto ${project.title}`}
                  className="block w-full text-left overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                >
                  <ProjectVisual
                    project={project}
                    eager={printMode}
                    imageClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </button>

                <div className="flex flex-1 flex-col p-5 sm:p-6 print:p-4">
                  <div className="flex items-center justify-between gap-2 mb-3 print:mb-2">
                    <Badge
                      variant="secondary"
                      className="rounded-full bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200/70 dark:border-blue-800/70 font-semibold text-xs"
                    >
                      {project.category}
                    </Badge>
                    {!project.demoUrl && !project.repoUrl && project.accessLabel && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                        <Lock className="w-3 h-3" />
                        Privado
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg print:text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm print:text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 print:line-clamp-none">
                    {project.summary}
                  </p>

                  {/* Stack Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-100 dark:bg-slate-800/90 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="rounded-md bg-slate-100 dark:bg-slate-800/90 px-2 py-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="mt-auto pt-5 flex items-center gap-2.5 print:hidden">
                    <Button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="flex-1 min-h-[44px] rounded-full bg-slate-900 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
                    >
                      <Eye className="mr-2 w-4 h-4" />
                      Ver Detalhes
                    </Button>

                    {project.demoUrl && (
                      <Button
                        asChild
                        variant="outline"
                        size="icon"
                        className="min-h-[44px] min-w-[44px] rounded-full border-slate-200 dark:border-slate-700 hover:border-blue-500/50"
                      >
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Abrir demonstração de ${project.title}`}
                          title="Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </Button>
                    )}

                    {project.repoUrl && (
                      <Button
                        asChild
                        variant="outline"
                        size="icon"
                        className="min-h-[44px] min-w-[44px] rounded-full border-slate-200 dark:border-slate-700 hover:border-blue-500/50"
                      >
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Abrir repositório GitHub de ${project.title}`}
                          title="GitHub"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectDetailModal
        project={activeProject}
        open={activeProject !== null}
        onOpenChange={(open) => {
          if (!open) setActiveProject(null);
        }}
      />
    </section>
  );
};
