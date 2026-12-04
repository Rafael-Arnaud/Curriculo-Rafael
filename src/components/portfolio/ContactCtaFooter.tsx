import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import {
  ArrowUp,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/data/portfolio";
import { SectionReveal } from "./SectionReveal";
import { SocialLink } from "./SocialLink";
import { useCopyEmail } from "./useCopyEmail";

/**
 * High-contrast dark CTA section, footer, and floating back-to-top button
 * shown after scrolling 50% of the page.
 */
export const ContactCtaFooter = () => {
  const { copied, copyEmail } = useCopyEmail();
  const { scrollYProgress } = useScroll();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setShowBackToTop(latest > 0.5);
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section id="contato" className="scroll-mt-24 py-12 sm:py-16 print:py-3">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 print:px-0">
          <SectionReveal>
            <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.75rem] bg-slate-900 dark:bg-slate-900/95 border border-slate-800 px-6 py-12 sm:px-12 sm:py-16 print:px-6 print:py-6 text-center text-white shadow-2xl group print:break-inside-avoid">
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl transition-colors duration-700 group-hover:bg-blue-600/30"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl transition-colors duration-700 group-hover:bg-indigo-600/30"
              />

              <div className="relative z-10 max-w-2xl mx-auto">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-300 mb-5 print:mb-2.5">
                  Vamos conversar
                </span>

                <h2 className="text-2xl sm:text-4xl lg:text-5xl print:text-2xl font-extrabold tracking-tight leading-tight">
                  Pronto para somar no seu time ou projeto
                </h2>

                <p className="mt-4 print:mt-2 text-base sm:text-lg print:text-sm text-slate-300 leading-relaxed">
                  Disponível para estágio remoto ou híbrido em desenvolvimento
                  web, automação com IA, dados e segurança da informação, além
                  de projetos sob demanda.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 print:hidden">
                  <Button
                    asChild
                    size="lg"
                    className="w-full sm:w-auto min-h-[46px] rounded-full bg-blue-600 hover:bg-blue-500 text-white px-7 font-semibold shadow-lg shadow-blue-950/50 transition-all hover:-translate-y-0.5"
                  >
                    <a href={`mailto:${PROFILE.email}`}>
                      <Mail className="mr-2 w-4 h-4" />
                      Mandar E-mail
                    </a>
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    className="w-full sm:w-auto min-h-[46px] rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-7 font-semibold shadow-lg shadow-emerald-950/40 transition-all hover:-translate-y-0.5"
                  >
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="mr-2 w-4 h-4" />
                      WhatsApp
                    </a>
                  </Button>

                  <SocialLink
                    href={PROFILE.linkedinUrl}
                    label="LinkedIn"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full border border-slate-700 bg-slate-800/80 text-white text-sm font-semibold hover:bg-white hover:text-slate-900 transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </SocialLink>

                  <SocialLink
                    href={PROFILE.githubUrl}
                    label="GitHub"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full border border-slate-700 bg-slate-800/80 text-white text-sm font-semibold hover:bg-white hover:text-slate-900 transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 print:hidden"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </SocialLink>

                  {PROFILE.cvPdfUrl && (
                    <a
                      href={PROFILE.cvPdfUrl}
                      download="Rafael-Victor-Portfolio.pdf"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full border border-blue-400/40 bg-blue-500/15 text-blue-200 text-sm font-semibold hover:bg-white hover:text-slate-900 transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 print:hidden"
                    >
                      <Download className="w-4 h-4" />
                      <span>Baixar PDF</span>
                    </a>
                  )}
                </div>

                <div className="mt-6 print:mt-3 flex flex-wrap items-center justify-center gap-4 text-sm print:text-xs text-slate-400">
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-live="polite"
                    className="inline-flex items-center gap-2 min-h-[40px] px-3 rounded-full hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-300 font-medium">
                          E-mail copiado: {PROFILE.email}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{PROFILE.email}</span>
                      </>
                    )}
                  </button>
                  <span aria-hidden="true" className="hidden sm:inline">
                    •
                  </span>
                  <span>{PROFILE.phoneDisplay}</span>
                  <span aria-hidden="true" className="hidden sm:inline">
                    •
                  </span>
                  <span>{PROFILE.shortLocation}</span>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <footer className="py-10 print:py-2.5 px-4 sm:px-6 border-t border-slate-200/70 dark:border-slate-800 text-center">
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          © {new Date().getFullYear()} — {PROFILE.fullName}. Desenvolvido com
          foco em performance, acessibilidade e prova técnica.
        </p>
      </footer>

      {/* Discreet floating Back to Top button after 50% scroll */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            aria-label="Voltar ao topo"
            title="Voltar ao topo"
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-slate-200/90 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 shadow-lg backdrop-blur-md hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 print:hidden"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="hidden sm:inline text-xs font-semibold">
              Topo
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
