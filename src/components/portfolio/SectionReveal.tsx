import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const isPrintMode = () =>
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).has("print");

/**
 * Reusable scroll-reveal wrapper using GPU-accelerated opacity/translate transitions.
 * Automatically renders immediately in print mode and honors reducedMotion="user".
 */
export const SectionReveal = ({
  children,
  className,
  delay = 0,
}: SectionRevealProps) => {
  const printMode = isPrintMode();

  return (
    <motion.div
      data-reveal="true"
      initial={printMode ? false : { opacity: 0, y: 20 }}
      whileInView={printMode ? undefined : { opacity: 1, y: 0 }}
      animate={printMode ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: printMode ? 0 : 0.45, delay: printMode ? 0 : delay, ease: "easeOut" }}
      className={cn("print:!opacity-100 print:!transform-none", className)}
    >
      {children}
    </motion.div>
  );
};
