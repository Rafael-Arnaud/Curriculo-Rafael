import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  Check,
  Copy,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROFILE, QUICK_HIGHLIGHTS } from "@/data/portfolio";
import { SectionReveal } from "./SectionReveal";
import { SocialLink } from "./SocialLink";
import { useCopyEmail } from "./useCopyEmail";

const highlightIcons = {
  graduation: GraduationCap,
  briefcase: Briefcase,
  sparkles: Sparkles,
  shield: ShieldCheck,
};

const heroStepTransition = (step: number) => ({
  duration: 0.45,
  delay: step * 0.09,
  ease: "easeOut" as const,
});

/**
 * Recruiter-first Hero section with staggered GPU entrance, responsive portrait,
 * quick action links, 4 instant-read highlight cards, and About summary.
 */
export const HeroSection = () => {
  const { copied, copyEmail } = useCopyEmail();
  const printMode =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).has("print");

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <section
        id="topo"
        className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20 print:pt-2 print:pb-6"
      >
        {/* Subtle ambient gradient background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden print:hidden"
        >
          <div className="absolute -top-28 right-1/4 h-72 w-72 rounded-full bg-blue-500/10 dark:bg-blue-500/15 blur-3xl" />
          <div className="absolute top-24 -left-24 h-72 w-72 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 print:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 items-center gap-10 lg:gap-12 print:gap-6">
            {/* Hero Photo: centered ABOVE text on mobile, right column on desktop & print */}
            <motion.div
              data-print-visible="true"
              initial={printMode ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={printMode ? { duration: 0 } : heroStepTransition(4)}
              className="order-1 lg:order-2 print:order-2 lg:col-span-5 print:col-span-4 flex justify-center lg:justify-end print:justify-end"
            >
              <div className="relative group w-56 h-72 sm:w-64 sm:h-80 lg:w-80 lg:h-[420px] print:w-48 print:h-64">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-blue-600/25 via-indigo-500/20 to-sky-400/25 opacity-60 blur-xl transition-opacity duration-500 group-hover:opacity-95 print:hidden"
                />
                <div className="relative w-full h-full rounded-[1.75rem] overflow-hidden border-2 border-white dark:border-slate-800 shadow-2xl shadow-slate-900/10 dark:shadow-black/40 ring-1 ring-slate-200/80 dark:ring-slate-700/70 bg-slate-100 dark:bg-slate-900 transition-transform duration-500 group-hover:-translate-y-1 print:shadow-md">
                  <img
                    src={PROFILE.heroImage}
                    alt={PROFILE.heroImageAlt}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </motion.div>

            {/* Hero Copy & CTAs */}
            <div className="order-2 lg:order-1 print:order-1 lg:col-span-7 print:col-span-8 text-center lg:text-left print:text-left flex flex-col items-center lg:items-start print:items-start">
              {/* 1. Status badge */}
              <motion.div
                data-print-visible="true"
                initial={printMode ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={printMode ? { duration: 0 } : heroStepTransition(0)}
              >
                <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70 shadow-sm">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 print:hidden" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  {PROFILE.statusBadge}
                </span>
              </motion.div>

              {/* 2. Name & Technical Subtitle */}
              <motion.div
                data-print-visible="true"
                initial={printMode ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={printMode ? { duration: 0 } : heroStepTransition(1)}
                className="mt-5 print:mt-3"
              >
                <h1 className="text-3xl sm:text-4xl lg:text-5xl print:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                  {PROFILE.firstName}{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 dark:from-blue-400 dark:via-indigo-400 dark:to-sky-400 print:text-blue-700">
                    {PROFILE.lastName}
                  </span>
                </h1>
                <p className="mt-3 print:mt-2 text-sm sm:text-base lg:text-lg font-semibold text-blue-700 dark:text-blue-400 tracking-tight">
                  {PROFILE.subtitle}
                </p>
              </motion.div>

              {/* 3. Recruiter Summary */}
              <motion.p
                data-print-visible="true"
                initial={printMode ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={printMode ? { duration: 0 } : heroStepTransition(2)}
                className="mt-4 print:mt-2.5 text-base sm:text-lg print:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-prose"
              >
                {PROFILE.heroSummary}
              </motion.p>

              {/* Print-only concise contact line */}
              <div className="hidden print:flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs font-medium text-slate-700">
                <span>{PROFILE.email}</span>
                <span>•</span>
                <span>{PROFILE.phoneDisplay}</span>
                <span>•</span>
                <span>{PROFILE.location}</span>
                <span>•</span>
                <span>curriculo-rafael.vercel.app</span>
              </div>

              {/* 4. Primary CTAs + Quick Access Icons */}
              <motion.div
                data-print-visible="true"
                initial={printMode ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={printMode ? { duration: 0 } : heroStepTransition(3)}
                className="mt-7 w-full flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 print:hidden"
              >
                <Button
                  size="lg"
                  onClick={() => scrollToSection("projetos")}
                  className="w-full sm:w-auto min-h-[46px] rounded-full bg-blue-600 hover:bg-blue-700 text-white px-7 font-semibold shadow-lg shadow-blue-600/20 dark:shadow-blue-950/50 transition-all hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  Ver Projetos
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToSection("contato")}
                  className="w-full sm:w-auto min-h-[46px] rounded-full px-7 font-semibold border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  Entrar em Contato
                </Button>
              </motion.div>

              {/* Quick Access Row: GitHub, LinkedIn, Copy Email, PDF */}
              <motion.div
                data-print-visible="true"
                initial={printMode ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={printMode ? { duration: 0 } : heroStepTransition(3.6)}
                className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 print:hidden"
              >
                <SocialLink
                  href={PROFILE.githubUrl}
                  label="GitHub"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </SocialLink>

                <SocialLink
                  href={PROFILE.linkedinUrl}
                  label="LinkedIn"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </SocialLink>

                <button
                  type="button"
                  onClick={copyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        Copiado!
                      </span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4" />
                      <span>Copiar E-mail</span>
                      <Copy className="w-3.5 h-3.5 opacity-60" />
                    </>
                  )}
                </button>

                {PROFILE.cvPdfUrl && (
                  <a
                    href={PROFILE.cvPdfUrl}
                    download="Rafael-Victor-Portfolio.pdf"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-blue-200 dark:border-blue-800/80 bg-blue-50/80 dark:bg-blue-950/60 text-sm font-semibold text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <Download className="w-4 h-4" />
                    <span>Baixar PDF</span>
                  </a>
                )}
              </motion.div>
            </div>
          </div>

          {/* 4 Instant-Read Highlight Cards */}
          <div className="mt-12 sm:mt-14 print:mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-2 gap-4 print:gap-3">
            {QUICK_HIGHLIGHTS.map((item, idx) => {
              const Icon = highlightIcons[item.iconName];
              return (
                <motion.div
                  key={item.id}
                  data-print-visible="true"
                  initial={printMode ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: printMode ? 0 : 0.4,
                    delay: printMode ? 0 : 0.35 + idx * 0.06,
                    ease: "easeOut",
                  }}
                  className="group rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-4 print:p-3 shadow-sm hover:border-blue-500/40 hover:shadow-md transition-all print:break-inside-avoid"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 shrink-0 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sobre Mim */}
      <section
        id="sobre"
        className="scroll-mt-24 py-12 sm:py-16 print:py-5 border-t border-slate-200/60 dark:border-slate-800/70 print:break-inside-avoid"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 print:px-0">
          <SectionReveal className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-8 lg:gap-12 print:gap-6 items-start">
            <div className="lg:col-span-4 print:col-span-4 space-y-5 print:space-y-3">
              <div>
                <h2 className="text-2xl sm:text-3xl print:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                  <User className="w-6 h-6 print:w-5 print:h-5 text-blue-600 dark:text-blue-400" />
                  Sobre Mim
                </h2>
                <div className="h-1.5 w-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mt-3 print:mt-2" />
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-1 print:grid-cols-1 gap-3.5 print:gap-2.5">
                <div className="p-4 print:p-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/70 shadow-sm flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Idade
                    </p>
                    <p className="font-semibold text-sm sm:text-base print:text-sm text-slate-900 dark:text-white">
                      {PROFILE.age}
                    </p>
                  </div>
                </div>

                <div className="p-4 print:p-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/70 shadow-sm flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Localização
                    </p>
                    <p className="font-semibold text-sm sm:text-base print:text-sm text-slate-900 dark:text-white">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 print:col-span-8 space-y-5 print:space-y-2.5">
              <blockquote className="text-lg sm:text-xl print:text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed border-l-4 border-blue-500/70 pl-5 print:pl-4 py-1">
                "{PROFILE.aboutQuote}"
              </blockquote>
              <div className="space-y-4 print:space-y-2 text-slate-600 dark:text-slate-300 leading-relaxed print:text-xs max-w-prose">
                {PROFILE.aboutParagraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
};
