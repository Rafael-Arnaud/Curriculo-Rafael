import { ContactCtaFooter } from "@/components/portfolio/ContactCtaFooter";
import { ExperienceAndEducationSection } from "@/components/portfolio/ExperienceAndEducationSection";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { Navbar } from "@/components/portfolio/Navbar";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { ReadingProgress } from "@/components/portfolio/ReadingProgress";
import { SkillsSection } from "@/components/portfolio/SkillsSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#fcfbf8] dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-blue-600 focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Pular para o conteúdo principal
      </a>

      <ReadingProgress />
      <Navbar />

      <main id="conteudo-principal">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceAndEducationSection />
      </main>

      <ContactCtaFooter />
    </div>
  );
};

export default Index;
