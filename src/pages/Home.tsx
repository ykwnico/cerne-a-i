import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import FadeInSection from '../components/FadeInSection';
import { projects } from '../lib/projects';

const Home = () => {
  // Pegamos os 4 primeiros projetos para destaque na home
  const featuredProjects = projects.slice(0, 4);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[90vh] bg-[var(--color-primary)] flex items-center justify-center overflow-hidden">
        {/* O hero usa a primeira imagem como bg */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/projects/aurora-main.jpg" 
            alt="Arquitetura de interiores" 
            className="w-full h-full object-cover opacity-40 animate-fade-in"
          />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center opacity-0 animate-fade-up">
          <span className="text-[var(--color-secondary)] uppercase tracking-[0.3em] text-sm md:text-base mb-6 block font-medium">
            O Essencial Transformado em Arte
          </span>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white leading-tight mb-8">
            Espaços com alma, proporção e elegância.
          </h1>
          <Link to="/orcamento" className="btnPrimary">
            Solicitar Orçamento
          </Link>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 md:py-32 px-6">
        <FadeInSection className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-text-primary)] mb-8">
            A essência do viver bem.
          </h2>
          <p className="text-[var(--color-text-secondary)] text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light">
            Na Cerne, acreditamos que a arquitetura deve transcender o visual. Criamos projetos que conectam a natureza humana ao espaço, utilizando materiais nobres, luz e proporção para desenhar ambientes atemporais.
          </p>
          <div className="mt-12">
            <Link to="/sobre" className="btnSecondary inline-block">
              Conheça o Escritório
            </Link>
          </div>
        </FadeInSection>
      </section>

      {/* Featured Projects Grid */}
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-6">
          <FadeInSection className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-[var(--color-secondary)] uppercase tracking-[0.2em] text-sm font-medium mb-2 block">
                Portfólio
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-text-primary)]">
                Projetos em Destaque
              </h2>
            </div>
            <Link to="/portfolio" className="btnSecondary">
              Ver Todos os Projetos
            </Link>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {featuredProjects.map((project, index) => (
              <FadeInSection key={project.slug} delay={index * 150}>
                <ProjectCard project={project} />
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-[var(--color-background)] text-center border-t border-[var(--color-border)]">
        <FadeInSection className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-text-primary)] mb-8">
            Vamos construir o seu próximo espaço?
          </h2>
          <p className="text-[var(--color-text-secondary)] text-lg md:text-xl font-light mb-12">
            Nossa equipe está pronta para entender suas necessidades e transformar o seu projeto em realidade.
          </p>
          <Link to="/orcamento" className="btnPrimary">
            Iniciar Projeto
          </Link>
        </FadeInSection>
      </section>
    </div>
  );
};

export default Home;
