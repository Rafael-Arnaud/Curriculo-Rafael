import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Phone, 
  MapPin, 
  BookOpen, 
  Briefcase, 
  Code, 
  Database, 
  Wrench, 
  Laptop, 
  Rocket, 
  ArrowRight,
  GraduationCap,
  ChevronRight,
  User,
  ExternalLink
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#fcfbf8] text-slate-900 font-sans selection:bg-blue-100">
      {/* Header / Hero Section */}
      <header className="relative py-12 md:py-24 px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600"></div>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white shadow-xl ring-1 ring-slate-200 bg-slate-100">
              <img 
                src="/rafael-new-profile.png" 
                alt="Rafael Victor Rocha Arnaud" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <Badge variant="outline" className="mb-4 px-3 py-1 text-blue-600 border-blue-200 bg-blue-50/50">
              Engenharia da Computação
            </Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-slate-900 leading-tight">
              Rafael Victor <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Rocha Arnaud
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl leading-relaxed">
              Acadêmico de Tecnologia da Informação apaixonado por inovação. 
              <strong> Tenho grande interesse em aprender tecnologias novas e estou totalmente aberto a colaborar em projetos desafiadores e integrar equipes em empresas que buscam crescimento.</strong>
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <Button className="rounded-full bg-blue-600 hover:bg-blue-700 px-6 py-6 h-auto text-base group shadow-lg shadow-blue-200 transition-all hover:scale-105" asChild>
                <a href="mailto:rafael.arnaudpb@gmail.com">
                  Entrar em contato <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button variant="outline" className="rounded-full px-6 py-6 h-auto text-base border-slate-200 hover:bg-white transition-all hover:scale-105" asChild>
                <a href="#experiencia">Ver experiência</a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Info Quick Bar */}
      <div className="bg-white border-y border-slate-100 py-6 px-6 sticky top-0 z-50 backdrop-blur-md bg-white/80">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center md:justify-between items-center gap-6">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
              <Mail className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-slate-600">rafael.arnaudpb@gmail.com</span>
          </div>
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="p-2 bg-indigo-50 rounded-lg group-hover:bg-indigo-100 transition-colors">
              <Phone className="w-5 h-5 text-indigo-600" />
            </div>
            <span className="text-sm font-medium text-slate-600">(83) 99412-3577</span>
          </div>
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="p-2 bg-purple-50 rounded-lg group-hover:bg-purple-100 transition-colors">
              <MapPin className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-sm font-medium text-slate-600">Paraíba, Brasil</span>
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 py-16 space-y-24">
        
        {/* Sobre Mim */}
        <section className="grid md:grid-cols-3 gap-12 items-start">
          <div className="md:col-span-1">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <User className="w-6 h-6 text-blue-600" /> Sobre Mim
            </h2>
            <div className="h-1.5 w-12 bg-blue-600 rounded-full mb-6"></div>
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <p className="text-sm text-slate-500 mb-1">Idade</p>
                <p className="font-semibold">21 anos</p>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <p className="text-sm text-slate-500 mb-1">Localização</p>
                <p className="font-semibold">PB - Brasil</p>
              </div>
            </div>
          </div>
          <div className="md:col-span-2 prose prose-slate prose-lg">
            <p className="text-xl text-slate-600 leading-relaxed italic border-l-4 border-blue-100 pl-6 py-2">
              "Focado em resultados e movido pela curiosidade técnica. Meu maior diferencial é a <strong>vontade constante de aprender</strong> e a experiência prática que venho adquirindo."
            </p>
            <p className="text-slate-600 leading-relaxed mt-6">
              Atualmente cursando <strong>Engenharia da Computação</strong> na UFERSA e com formação técnica pelo IFPB, já atuo no mercado realizando <strong>trabalhos freelancers para empresas terceirizadas</strong>. 
              Essa vivência me permite aplicar meus conhecimentos em situações reais enquanto busco uma oportunidade para evoluir profissionalmente e contribuir em tempo integral.
            </p>
          </div>
        </section>

        {/* Habilidades Grid */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Minhas Habilidades</h2>
            <div className="h-1.5 w-12 bg-blue-600 rounded-full mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkillCard 
              icon={<Code className="w-6 h-6" />}
              title="Programação e Web"
              description="Algoritmos, Lógica de Programação, Desenvolvimento de Aplicações Web e Orientação a Objetos."
              skills={["Lógica", "Web Design", "POO"]}
              color="bg-blue-500"
            />
            <SkillCard 
              icon={<Database className="w-6 h-6" />}
              title="Dados e Automação"
              description="Gestão de Bancos de Dados e processos de automação para otimização de fluxos de trabalho."
              skills={["MySQL", "Gestão de Dados", "Processos"]}
              color="bg-indigo-500"
            />
            <SkillCard 
              icon={<Wrench className="w-6 h-6" />}
              title="Hardware e Suporte"
              description="Montagem e manutenção de computadores, formatação e suporte técnico presencial/remoto."
              skills={["Manutenção", "Hardware", "Suporte"]}
              color="bg-purple-500"
            />
            <SkillCard 
              icon={<Rocket className="w-6 h-6" />}
              title="Marketing Digital"
              description="Gestor de Tráfego com foco em resultados e comunicação estratégica para negócios."
              skills={["Gestão de Tráfego", "Ads", "Performance"]}
              color="bg-pink-500"
            />
            <SkillCard 
              icon={<Laptop className="w-6 h-6" />}
              title="Pacote Office"
              description="Experiência avançada em ferramentas de produtividade para gestão de escritório."
              skills={["Excel", "Word", "PowerPoint"]}
              color="bg-emerald-500"
            />
            <SkillCard 
              icon={<Briefcase className="w-6 h-6" />}
              title="Soft Skills"
              description="Comunicação eficiente em equipe, flexibilidade, relações humanas e ética profissional."
              skills={["Comunicação", "Flexibilidade", "Empatia"]}
              color="bg-orange-500"
            />
          </div>
        </section>

        {/* Experiência e Formação */}
        <section id="experiencia" className="grid md:grid-cols-2 gap-16">
          {/* Experiência Profissional */}
          <div>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-blue-600" /> Experiência
            </h2>
            <div className="space-y-8 border-l-2 border-slate-100 ml-4 pl-8 relative">
              <div className="relative">
                <div className="absolute -left-[41px] top-1 w-5 h-5 bg-blue-600 rounded-full border-4 border-white shadow-sm ring-1 ring-blue-100"></div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Trabalhos Freelance</h3>
                  <p className="text-blue-600 font-medium mb-2">Empresas Terceirizadas</p>
                  <p className="text-sm text-slate-500 mb-4 bg-slate-100 inline-block px-3 py-1 rounded-full uppercase tracking-wider font-semibold">
                    Atualmente
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-3 text-slate-600">
                      <ChevronRight className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
                      <span>Desenvolvimento de soluções sob demanda para clientes corporativos.</span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-600">
                      <ChevronRight className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
                      <span>Aplicação de lógica de programação e gestão de dados em projetos reais.</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900">Estágio Profissional</h3>
                  <p className="text-blue-600 font-medium mb-2">SOFTEC INFORMÁTICA LTDA</p>
                  <p className="text-sm text-slate-500 mb-4 bg-slate-100 inline-block px-3 py-1 rounded-full uppercase tracking-wider font-semibold">
                    Dez 2021 — Mar 2022
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Gestão e organização de ativos e arquivos digitais.",
                      "Manutenção e suporte técnico em hardware e software.",
                      "Gestão de banco de dados corporativo.",
                      "Atendimento consultivo e suporte direto ao cliente.",
                      "Visitas técnicas externas para manutenção de rede e sistemas."
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600">
                        <ChevronRight className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Formação Acadêmica */}
          <div>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-blue-600" /> Formação
            </h2>
            <div className="space-y-6">
              <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 rounded-2xl">
                    <GraduationCap className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight">Engenharia da Computação / TI</h3>
                    <p className="text-slate-500">UFERSA - Universidade Federal Rural do Semi-árido</p>
                    <Badge className="mt-2 bg-blue-100 text-blue-700 hover:bg-blue-100 border-none">Em andamento</Badge>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-indigo-50 rounded-2xl">
                    <BookOpen className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight">Informática</h3>
                    <p className="text-slate-500">IFPB - Campus Sousa</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Disciplinas em destaque */}
            <div className="mt-8">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Competências Técnicas (IFPB)</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Algoritmos", "Banco de Dados", "Redes", "Sistemas Operacionais", 
                  "POO", "Segurança da Informação", "Hardware", "Engenharia de Software"
                ].map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-white border border-slate-200 text-slate-600 font-medium py-1 px-3">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-center text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-blue-600/20 transition-colors duration-700"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Pronto para novos desafios</h2>
            <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
              Estou disponível para estágios, oportunidades de trabalho em tecnologia ou projetos inovadores.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="rounded-full bg-blue-600 hover:bg-blue-700 px-10 py-7 text-lg h-auto shadow-xl shadow-blue-900/40" asChild>
                <a href="mailto:rafael.arnaudpb@gmail.com">Mandar E-mail</a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-slate-700 bg-transparent text-white hover:bg-white hover:text-slate-900 px-10 py-7 text-lg h-auto transition-all" asChild>
                <a href="https://wa.me/5583994123577">WhatsApp</a>
              </Button>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-100 text-center">
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} — Rafael Victor Rocha Arnaud. Construído com foco em inovação.
        </p>
      </footer>
    </div>
  );
};

interface SkillCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  skills: string[];
  color: string;
}

const SkillCard = ({ icon, title, description, skills, color }: SkillCardProps) => (
  <Card className="group border-none shadow-none bg-white rounded-3xl overflow-hidden hover:ring-2 ring-blue-100 transition-all duration-300">
    <CardHeader className="pb-2">
      <div className={`${color} w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-2 shadow-lg shadow-inherit/20 group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-slate-500 mb-6 leading-relaxed">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span key={skill} className="text-[10px] uppercase tracking-widest font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md">
            {skill}
          </span>
        ))}
      </div>
    </CardContent>
  </Card>
);

export default Index;
