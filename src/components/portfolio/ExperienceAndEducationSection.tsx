import {
  Award,
  BookOpen,
  Briefcase,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CERTIFICATIONS, EDUCATION, EXPERIENCES } from "@/data/portfolio";
import { SectionReveal } from "./SectionReveal";

/**
 * Side-by-side timeline for Experience & Extension alongside Academic Education and Certifications.
 */
export const ExperienceAndEducationSection = () => {
  return (
    <section className="py-14 sm:py-20 print:py-4 border-t border-slate-200/60 dark:border-slate-800/70 print:border-t-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 print:px-0 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 print:gap-8">
        {/* Experiência e Extensão */}
        <div id="experiencia" className="scroll-mt-24 print:break-before-page">
          <SectionReveal className="print:break-after-avoid">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              <Briefcase className="w-4 h-4" />
              Trajetória
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Experiência & Extensão
            </h2>
            <div className="h-1.5 w-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mt-3 mb-8 print:mb-5" />
          </SectionReveal>

          <div className="relative ml-3.5 pl-7 sm:pl-8 border-l-2 border-slate-200 dark:border-slate-800 space-y-8 print:space-y-4">
            {EXPERIENCES.map((exp, idx) => (
              <SectionReveal key={exp.id} delay={idx * 0.08} className="print:break-inside-avoid">
                <div className="relative rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 sm:p-6 shadow-sm hover:border-blue-500/40 transition-colors print:break-inside-avoid">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[41px] sm:-left-[45px] top-6 flex h-5 w-5 items-center justify-center rounded-full bg-white dark:bg-slate-950 ring-2 ring-blue-600 dark:ring-blue-400 shadow-sm"
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        exp.isCurrent
                          ? "bg-emerald-500"
                          : "bg-blue-600 dark:bg-blue-400"
                      }`}
                    />
                  </span>

                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                        {exp.organization}
                      </p>
                    </div>

                    <Badge
                      variant="secondary"
                      className={
                        exp.isCurrent
                          ? "rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70 font-semibold"
                          : "rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-semibold"
                      }
                    >
                      {exp.badgeLabel}
                    </Badge>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {exp.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <ChevronRight className="w-4 h-4 text-blue-500 dark:text-blue-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>

        {/* Formação & Certificações */}
        <div id="formacao" className="scroll-mt-24 print:break-before-page">
          <SectionReveal className="print:break-after-avoid">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              <GraduationCap className="w-4 h-4" />
              Base Acadêmica
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Formação & Certificações
            </h2>
            <div className="h-1.5 w-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mt-3 mb-8 print:mt-2 print:mb-4" />
          </SectionReveal>

          <div className="space-y-5 print:space-y-2.5">
            {EDUCATION.map((edu, idx) => (
              <SectionReveal key={edu.id} delay={idx * 0.08} className="print:break-inside-avoid">
                <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 sm:p-6 print:p-4 shadow-sm hover:border-blue-500/40 hover:shadow-md transition-all print:break-inside-avoid">
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-2xl shrink-0 ${
                        edu.isCurrent
                          ? "bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400"
                          : "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400"
                      }`}
                    >
                      {edu.isCurrent ? (
                        <GraduationCap className="w-6 h-6" />
                      ) : (
                        <BookOpen className="w-6 h-6" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge
                          className={
                            edu.isCurrent
                              ? "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border-none"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-none"
                          }
                        >
                          {edu.status}
                        </Badge>
                      </div>
                      <h3 className="mt-2 font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-snug">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-0.5">
                        {edu.institution}
                      </p>
                      <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {edu.details}
                      </p>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}

            {/* Bloco Compacto de Certificações */}
            <SectionReveal delay={0.16} className="print:break-inside-avoid">
              <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-5 sm:p-6 print:p-4 print:break-inside-avoid">
                <div className="flex items-center gap-2.5 mb-4 print:mb-2.5">
                  <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Certificações em Destaque
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.id}
                      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 hover:border-blue-500/40 transition-colors"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                        {cert.issuer}
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {cert.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {cert.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
