import FadeInSection from '../components/FadeInSection';

const Sobre = () => {
  return (
    <div className="w-full">
      {/* Hero Sobre */}
      <section className="relative w-full h-[60vh] bg-[var(--color-primary)] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/projects/loft-main.jpg" 
            alt="Nossa essência" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto opacity-0 animate-fade-up">
          <h1 className="font-serif text-4xl md:text-6xl text-white mb-6">
            Acreditamos no <br/> poder dos espaços.
          </h1>
        </div>
      </section>

      {/* História e Conceito */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeInSection delay={0}>
            <span className="text-[var(--color-secondary)] uppercase tracking-[0.2em] text-sm font-medium mb-4 block">
              Nossa História
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-text-primary)] mb-6">
              O Cerne da Questão
            </h2>
            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed mb-6">
              A Cerne Arquitetura nasceu do desejo de criar espaços que não fossem apenas bonitos, mas que tivessem significado. Acreditamos que a verdadeira elegância reside na proporção perfeita, na escolha cuidadosa dos materiais e no respeito à essência de quem habitará o espaço.
            </p>
            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed">
              Com mais de 10 anos de experiência, nosso escritório desenvolve projetos residenciais e comerciais pautados por um design atemporal e uma execução impecável.
            </p>
          </FadeInSection>
          
          <FadeInSection delay={200} className="relative aspect-[3/4] w-full">
            <img 
              src="/images/projects/oscar-main.jpg" 
              alt="Detalhe de projeto arquitetônico" 
              className="w-full h-full object-cover shadow-2xl"
            />
            {/* Elemento decorativo */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-[var(--color-secondary)] z-[-1]"></div>
          </FadeInSection>
        </div>
      </section>

      {/* Valores */}
      <section className="py-24 bg-[var(--color-surface)] px-6">
        <FadeInSection className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-[var(--color-text-primary)]">
            Nossos Pilares
          </h2>
        </FadeInSection>
        
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <FadeInSection delay={0} className="text-center">
            <span className="font-serif text-6xl text-[var(--color-secondary)] opacity-30 block mb-4">01</span>
            <h3 className="font-serif text-2xl text-[var(--color-text-primary)] mb-3">Atemporalidade</h3>
            <p className="text-[var(--color-text-secondary)]">Projetos que resistem ao tempo, fugindo de modismos passageiros em favor de uma beleza duradoura.</p>
          </FadeInSection>
          <FadeInSection delay={150} className="text-center">
            <span className="font-serif text-6xl text-[var(--color-secondary)] opacity-30 block mb-4">02</span>
            <h3 className="font-serif text-2xl text-[var(--color-text-primary)] mb-3">Essência</h3>
            <p className="text-[var(--color-text-secondary)]">Compreensão profunda das necessidades e personalidade de cada cliente, traduzidas em espaço físico.</p>
          </FadeInSection>
          <FadeInSection delay={300} className="text-center">
            <span className="font-serif text-6xl text-[var(--color-secondary)] opacity-30 block mb-4">03</span>
            <h3 className="font-serif text-2xl text-[var(--color-text-primary)] mb-3">Precisão</h3>
            <p className="text-[var(--color-text-secondary)]">Rigor técnico e acompanhamento minucioso em todas as etapas, da concepção à entrega final.</p>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
};

export default Sobre;

