import FadeInSection from '../components/FadeInSection';

const Servicos = () => {
  return (
    <div className="w-full">
      {/* Header Section */}
      <section className="bg-[var(--color-primary)] text-[var(--color-text-light)] pt-36 pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto opacity-0 animate-fade-up">
          <span className="text-[var(--color-secondary)] uppercase tracking-[0.2em] text-sm font-medium mb-4 block">
            Áreas de Atuação
          </span>
          <h1 className="font-serif text-4xl md:text-6xl mb-8">
            Nossos Serviços
          </h1>
          <p className="text-[var(--color-text-secondary)] text-lg max-w-2xl mx-auto">
            Oferecemos soluções completas para diferentes necessidades, sempre com o mesmo padrão de excelência, criatividade e rigor técnico.
          </p>
        </div>
      </section>

      {/* Serviços Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Residencial */}
          <FadeInSection delay={0} className="bg-[var(--color-surface)] p-10 flex flex-col items-start group hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 bg-white flex items-center justify-center rounded-full mb-8 shadow-sm text-[var(--color-secondary)]">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            </div>
            <h3 className="font-serif text-2xl text-[var(--color-text-primary)] mb-4">
              Projetos Residenciais
            </h3>
            <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8 flex-grow">
              Arquitetura e interiores para casas e apartamentos. Do layout inicial até a escolha de cada peça de decoração. Criamos lares que refletem a essência de quem os habita.
            </p>
            <a href="/orcamento" className="text-[var(--color-secondary)] font-medium uppercase text-sm tracking-wider group-hover:text-[var(--color-primary)] transition-colors">
              Solicitar Orçamento →
            </a>
          </FadeInSection>

          {/* Comercial */}
          <FadeInSection delay={150} className="bg-[var(--color-surface)] p-10 flex flex-col items-start group hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 bg-white flex items-center justify-center rounded-full mb-8 shadow-sm text-[var(--color-secondary)]">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>
            </div>
            <h3 className="font-serif text-2xl text-[var(--color-text-primary)] mb-4">
              Projetos Comerciais
            </h3>
            <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8 flex-grow">
              Escritórios, lojas e restaurantes. Desenvolvemos espaços que não apenas encantam, mas também funcionam. Focamos em identidade de marca e experiência do usuário.
            </p>
            <a href="/orcamento" className="text-[var(--color-secondary)] font-medium uppercase text-sm tracking-wider group-hover:text-[var(--color-primary)] transition-colors">
              Solicitar Orçamento →
            </a>
          </FadeInSection>

          {/* Consultoria */}
          <FadeInSection delay={300} className="bg-[var(--color-surface)] p-10 flex flex-col items-start group hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 bg-white flex items-center justify-center rounded-full mb-8 shadow-sm text-[var(--color-secondary)]">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h10"/><path d="M9 4v16"/><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
            </div>
            <h3 className="font-serif text-2xl text-[var(--color-text-primary)] mb-4">
              Consultoria Express
            </h3>
            <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8 flex-grow">
              Para quem precisa de um direcionamento rápido e preciso. Uma solução acessível para transformar pequenos ambientes com sugestões de layout, cores e mobiliário.
            </p>
            <a href="/orcamento" className="text-[var(--color-secondary)] font-medium uppercase text-sm tracking-wider group-hover:text-[var(--color-primary)] transition-colors">
              Solicitar Orçamento →
            </a>
          </FadeInSection>

        </div>
      </section>
    </div>
  );
};

export default Servicos;
