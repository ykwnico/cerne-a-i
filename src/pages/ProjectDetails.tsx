import { useParams, Link } from 'react-router-dom';
import FadeInSection from '../components/FadeInSection';
import { projects } from '../lib/projects';

const ProjectDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  // Se o projeto não for encontrado, exibe uma mensagem elegante
  if (!project) {
    return (
      <div className="w-full pt-32 pb-24 text-center min-h-[70vh] flex flex-col items-center justify-center px-6">
        <h1 className="font-serif text-3xl md:text-5xl text-[var(--color-text-primary)] mb-6">
          Projeto Não Encontrado
        </h1>
        <p className="text-[var(--color-text-secondary)] mb-8 max-w-md">
          O projeto que você está procurando não existe ou foi removido.
        </p>
        <Link to="/portfolio" className="btnPrimary">
          Voltar ao Portfólio
        </Link>
      </div>
    );
  }

  // Gera uma descrição premium padrão baseada no tipo de projeto
  const getDescription = () => {
    switch (project.type) {
      case 'Residencial':
        return `O projeto ${project.title} reinterpreta o conceito de morar bem, integrando soluções modernas de arquitetura com o conforto essencial de um lar. Focamos no uso de iluminação natural abundante, materiais terrosos e uma paleta de cores neutras e sofisticadas que promovem relaxamento e bem-estar. Cada detalhe foi desenhado sob medida para dialogar com a rotina e os desejos dos proprietários.`;
      case 'Comercial':
        return `Desenvolvido para inspirar e otimizar a experiência do usuário, o projeto comercial ${project.title} equilibra funcionalidade operacional e identidade visual premium. A escolha de acabamentos, o layout fluído e as áreas de convivência foram minuciosamente planejados para transmitir sofisticação e profissionalismo, reforçando o posicionamento da marca no mercado de alto padrão.`;
      case 'Consultoria':
        return `A consultoria para o ${project.title} focou na revitalização do espaço através de soluções ágeis, precisas e de altíssimo impacto estético. Trabalhamos na redefinição do layout de mobiliário, especificação de paleta de cores atemporais e inserção de peças de design estratégico que trouxeram nova vida ao ambiente sem a necessidade de grandes intervenções civis.`;
      default:
        return '';
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section do Projeto */}
      <section className="relative w-full h-[65vh] bg-[var(--color-primary)] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
          <span className="text-[var(--color-accent)] uppercase tracking-[0.3em] text-sm mb-4 block font-medium">
            {project.type}
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-white leading-tight mb-4">
            {project.title}
          </h1>
          <p className="text-[var(--color-surface)] text-sm md:text-base tracking-[0.1em] uppercase font-light">
            {project.location} &bull; {project.year}
          </p>
        </div>
      </section>

      {/* Detalhes e Ficha Técnica */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Coluna de Descrição */}
          <FadeInSection delay={0} className="lg:col-span-2">
            <h2 className="font-serif text-3xl text-[var(--color-text-primary)] mb-8">
              Sobre o Projeto
            </h2>
            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed font-light mb-8">
              {getDescription()}
            </p>
            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed font-light">
              Nossa abordagem valorizou a verdade dos materiais brutais e naturais: madeira, pedra e concreto, combinados com metais elegantes para criar um contraste refinado e atemporal.
            </p>
          </FadeInSection>

          {/* Coluna Ficha Técnica */}
          <FadeInSection delay={200} className="bg-[var(--color-surface)] p-8 lg:p-10 border border-[var(--color-border)] h-fit">
            <h3 className="font-serif text-2xl text-[var(--color-text-primary)] mb-6 pb-4 border-b border-[var(--color-border)]">
              Ficha Técnica
            </h3>
            <ul className="space-y-4">
              <li className="flex justify-between">
                <span className="text-[var(--color-text-secondary)] font-medium">Localização:</span>
                <span className="text-[var(--color-text-primary)] text-right">{project.location}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-[var(--color-text-secondary)] font-medium">Área:</span>
                <span className="text-[var(--color-text-primary)] text-right">{project.area} m²</span>
              </li>
              <li className="flex justify-between">
                <span className="text-[var(--color-text-secondary)] font-medium">Ano:</span>
                <span className="text-[var(--color-text-primary)] text-right">{project.year}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-[var(--color-text-secondary)] font-medium">Categoria:</span>
                <span className="text-[var(--color-text-primary)] text-right">{project.type}</span>
              </li>
            </ul>
          </FadeInSection>
        </div>
      </section>

      {/* Galeria de Imagens do Projeto */}
      <section className="py-16 bg-[var(--color-surface)] px-6">
        <div className="max-w-7xl mx-auto">
          <FadeInSection className="text-center mb-12">
            <h2 className="font-serif text-3xl text-[var(--color-text-primary)]">
              Galeria do Projeto
            </h2>
          </FadeInSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Imagem Principal na Galeria */}
            <FadeInSection delay={0} className="relative overflow-hidden aspect-[4/3] group border border-[var(--color-border)]">
              <img 
                src={project.image} 
                alt={`${project.title} - Principal`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white text-sm uppercase tracking-wider">Imagem Principal</span>
              </div>
            </FadeInSection>

            {/* Imagens de Galeria */}
            {project.gallery.map((imgUrl, index) => (
              <FadeInSection key={index} delay={(index + 1) * 150} className="relative overflow-hidden aspect-[4/3] group border border-[var(--color-border)]">
                <img 
                  src={imgUrl} 
                  alt={`${project.title} - Detalhe ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white text-sm uppercase tracking-wider">Perspectiva {index + 1}</span>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Rodapé CTA */}
      <section className="py-24 px-6 text-center max-w-4xl mx-auto">
        <FadeInSection>
        <h3 className="font-serif text-3xl md:text-4xl text-[var(--color-text-primary)] mb-6">
          Gostou deste projeto?
        </h3>
        <p className="text-[var(--color-text-secondary)] mb-10 max-w-lg mx-auto font-light">
          Entre em contato conosco e vamos conversar sobre como transformar a sua ideia em um espaço real, atemporal e com alma.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/orcamento" className="btnPrimary">
            Solicitar Orçamento
          </Link>
          <Link to="/portfolio" className="btnSecondary">
            Voltar ao Portfólio
          </Link>
        </div>
        </FadeInSection>
      </section>
    </div>
  );
};

export default ProjectDetails;
