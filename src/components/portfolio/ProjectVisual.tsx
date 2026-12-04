import { Code2, Puzzle, ShieldCheck } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
  imageClassName?: string;
  eager?: boolean;
}

const placeholderIcons = {
  puzzle: Puzzle,
  shield: ShieldCheck,
  code: Code2,
};

/**
 * Renders a project's screenshot in a 16:9 container, or a clean brand-aligned
 * placeholder when no screenshot was provided in the batch.
 */
export const ProjectVisual = ({
  project,
  className,
  imageClassName,
  eager = false,
}: ProjectVisualProps) => {
  if (project.image) {
    return (
      <div
        className={cn(
          "relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-900",
          className
        )}
      >
        <img
          src={project.image}
          alt={project.imageAlt ?? project.title}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className={cn(
            "h-full w-full object-cover object-top",
            imageClassName
          )}
        />
      </div>
    );
  }

  const PlaceholderIcon =
    placeholderIcons[project.placeholderIcon ?? "code"] ?? Code2;

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 flex flex-col items-center justify-center p-6 text-center select-none",
        className
      )}
    >
      {/* Subtle geometric grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.45) 1px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-10 -right-10 h-36 w-36 rounded-full bg-blue-500/20 blur-2xl"
      />

      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/15 text-blue-300 shadow-lg shadow-blue-950/50 transition-transform duration-500 group-hover:scale-110">
          <PlaceholderIcon className="h-7 w-7" />
        </div>
        {project.placeholderTag && (
          <span className="inline-flex items-center rounded-full border border-blue-400/25 bg-slate-900/70 px-3 py-1 text-xs font-semibold tracking-wide text-blue-200">
            {project.placeholderTag}
          </span>
        )}
      </div>
    </div>
  );
};
