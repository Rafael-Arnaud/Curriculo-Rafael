import { ReactNode } from "react";
import { toast } from "sonner";

interface SocialLinkProps {
  href?: string;
  label: string;
  className: string;
  children: ReactNode;
}

/**
 * Renders an external social anchor when a URL is configured, or a safe button
 * with feedback when the profile link has not yet been provided.
 */
export const SocialLink = ({
  href,
  label,
  className,
  children,
}: SocialLinkProps) => {
  if (href && href.trim().length > 0) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={`${label} (link pendente)`}
      title={`Adicione a URL do ${label} em src/data/portfolio.ts`}
      onClick={() =>
        toast.info(`${label} ainda não vinculado`, {
          description:
            "Informe a URL oficial em src/data/portfolio.ts para ativar este atalho.",
        })
      }
      className={className}
    >
      {children}
    </button>
  );
};
