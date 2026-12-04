import { motion } from "framer-motion";
import {
  Cloud,
  Cpu,
  Layout,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";
import { SectionReveal } from "./SectionReveal";

const skillIcons = {
  layout: Layout,
  terminal: Terminal,
  brain: Cpu,
  shield: ShieldCheck,
  cloud: Cloud,
  wrench: Wrench,
};

/**
 * Six-block technical skills grid with interactive micro-scaled technology badges.
 */
export const SkillsSection = () => {
  return (
    <section
      id="habilidades"
      className="scroll-mt-24 py-14 sm:py-20 print:py-4 border-t border-slate-200/60 dark:border-slate-800/70 print:border-t-0 print:break-before-page"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 print:px-0">
        <SectionReveal className="text-center max-w-2xl mx-auto mb-12 print:mb-6 print:break-after-avoid">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            <Sparkles className="w-4 h-4" />
            Stack Técnica
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Habilidades Técnicas
          </h2>
          <p className="mt-2.5 text-slate-600 dark:text-slate-300">
            Competências organizadas entre desenvolvimento web, back-end,
            inteligência artificial, segurança da informação e infraestrutura.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-2 gap-6 print:gap-4">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = skillIcons[group.iconName];
            return (
              <SectionReveal key={group.id} delay={idx * 0.05} className="print:break-inside-avoid">
                <div className="group h-full flex flex-col rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 print:p-4 shadow-sm hover:shadow-lg hover:border-blue-500/40 dark:hover:border-blue-500/40 transition-all duration-300 print:break-inside-avoid">
                  <div className="flex items-center gap-3.5 mb-3">
                    <div
                      className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${group.accentClass} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300 shrink-0`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {group.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                    {group.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.15 }}
                        className="cursor-default rounded-lg border border-slate-200/80 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/80 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 dark:hover:bg-blue-950/70 dark:hover:text-blue-300 dark:hover:border-blue-800 transition-colors"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
