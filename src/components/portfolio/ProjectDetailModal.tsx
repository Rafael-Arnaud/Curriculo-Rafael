import { motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Lock,
  MessageSquare,
  Target,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProjectItem } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Detailed case-study modal displaying Problem -> Architecture & Deliverables -> Stack -> Links.
 */
export const ProjectDetailModal = ({
  project,
  open,
  onOpenChange,
}: ProjectDetailModalProps) => {
  if (!project) return null;

  const handleRequestDemo = () => {
    onOpenChange(false);
    const contactEl = document.getElementById("contato");
    if (contactEl) {
      window.setTimeout(() => {
        contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0 gap-0 rounded-3xl border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <ProjectVisual
            project={project}
            eager
            className="rounded-t-3xl border-b border-slate-200/80 dark:border-slate-800"
          />

          <div className="p-6 sm:p-8 space-y-6">
            <DialogHeader className="text-left space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-800 hover:bg-blue-50">
                  {project.category}
                </Badge>
                {project.accessLabel && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Lock className="w-3.5 h-3.5" />
                    {project.accessLabel}
                  </span>
                )}
              </div>
              <DialogTitle className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                {project.title}
              </DialogTitle>
              <DialogDescription className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {project.summary}
              </DialogDescription>
            </DialogHeader>

            {/* Problema */}
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4 sm:p-5 space-y-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Problema
              </h4>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.problem}
              </p>
            </div>

            {/* Arquitetura & Entregas */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                Arquitetura & Entregas
              </h4>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.architecture}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {project.deliverables.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200/70 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 p-3 text-sm text-slate-700 dark:text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack Completa */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Stack Completa
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="rounded-lg bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/70 px-3 py-1 text-xs font-semibold"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Links / Ações */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2.5">
                {project.demoUrl && (
                  <Button
                    asChild
                    className="min-h-[44px] rounded-full bg-blue-600 hover:bg-blue-700 text-white px-5"
                  >
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Abrir Demo
                      <ExternalLink className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                )}

                {project.repoUrl && (
                  <Button
                    asChild
                    variant="outline"
                    className="min-h-[44px] rounded-full px-5"
                  >
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="mr-2 w-4 h-4" />
                      Ver Repositório
                    </a>
                  </Button>
                )}

                {!project.demoUrl && !project.repoUrl && (
                  <Button
                    type="button"
                    onClick={handleRequestDemo}
                    className="min-h-[44px] rounded-full bg-blue-600 hover:bg-blue-700 text-white px-5"
                  >
                    <MessageSquare className="mr-2 w-4 h-4" />
                    Solicitar demonstração
                  </Button>
                )}
              </div>

              <Button
                type="button"
                variant="ghost"
                onClick={() => onOpenChange(false)}
                className="min-h-[44px] rounded-full px-5 text-slate-600 dark:text-slate-300"
              >
                Fechar
              </Button>
            </div>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};
