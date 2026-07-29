import { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import FadeInSection from '../components/FadeInSection';
import { projects, type ProjectType } from '../lib/projects';

const Portfolio = () => {
  const [filter, setFilter] = useState<ProjectType | 'Todos'>('Todos');

  const filteredProjects = filter === 'Todos' 
    ? projects 
    : projects.filter(p => p.type === filter);

  return (
    <div className="w-full">
      {/* Header Section */}
      <section className="bg-[var(--color-surface)] pt-36 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center opacity-0 animate-fade-up">
          <h1 className="font-serif text-4xl md:text-5xl text-[var(--color-text-primary)] mb-6">
            Nosso Portfólio
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto text-lg font-light">
            Explore nossa seleção de projetos residenciais, comerciais e de consultoria. Cada espaço é único e desenhado para conectar emoção, estética e funcionalidade.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4">
          {['Todos', 'Residencial', 'Comercial', 'Consultoria'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type as ProjectType | 'Todos')}
              className={`px-6 py-2 border text-sm uppercase tracking-wider font-medium transition-colors ${
                filter === type 
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-text-light)]' 
                  : 'border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-text-primary)]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-24 px-6 min-h-[50vh]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
          {filteredProjects.map((project, index) => (
            <FadeInSection key={`${project.slug}-${filter}`} delay={index * 100}>
              <ProjectCard project={project} />
            </FadeInSection>
          ))}
          {filteredProjects.length === 0 && (
            <div className="col-span-full text-center py-20 text-[var(--color-text-secondary)]">
              Nenhum projeto encontrado para esta categoria.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
