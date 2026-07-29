import { Link } from 'react-router-dom';
import type { Project } from '../lib/projects';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Link to={`/portfolio/${project.slug}`} className="group block w-full overflow-hidden bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] transition-colors duration-300">
      {/* Imagem com efeito zoom */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {/* Usando a imagem real do projeto (ou fallback se não carregada) */}
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            // Placeholder de cor sólida caso a imagem não exista
            target.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22800%22%20height%3D%22600%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20preserveAspectRatio%3D%22none%22%3E%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22%23EFE7DF%22%2F%3E%3Ctext%20x%3D%22400%22%20y%3D%22300%22%20fill%3D%22%23A87F4D%22%20font-family%3D%22sans-serif%22%20font-size%3D%2224%22%20text-anchor%3D%22middle%22%3EImagem%20n%C3%A3o%20encontrada%3C%2Ftext%3E%3C%2Fsvg%3E';
          }}
        />
        {/* Overlay sutil */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
      
      {/* Detalhes */}
      <div className="p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-[var(--color-text-secondary)] mb-3">
          <span>{project.type}</span>
          <span className="w-1 h-1 bg-[var(--color-secondary)] rounded-full"></span>
          <span>{project.location}</span>
          <span className="w-1 h-1 bg-[var(--color-secondary)] rounded-full"></span>
          <span>{project.year}</span>
        </div>
        <h3 className="font-serif text-2xl text-[var(--color-text-primary)] group-hover:text-[var(--color-secondary)] transition-colors duration-300">
          {project.title}
        </h3>
      </div>
    </Link>
  );
};

export default ProjectCard;
