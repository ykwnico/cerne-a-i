export type ProjectType = 'Residencial' | 'Comercial' | 'Consultoria';

export interface Project {
  slug: string;
  title: string;
  type: ProjectType;
  area: string;
  location: string;
  year: string;
  image: string;
  gallery: string[];
}

export const projects: Project[] = [
  {
    slug: 'residencia-aurora',
    title: 'Residência Aurora',
    type: 'Residencial',
    area: '350',
    location: 'Jardim Europa, SP',
    year: '2023',
    image: '/images/projects/aurora-main.jpg',
    gallery: [
      '/images/projects/aurora-gal-1.jpg',
      '/images/projects/aurora-gal-2.jpg'
    ]
  },
  {
    slug: 'loft-cidade-jardim',
    title: 'Loft Cidade Jardim',
    type: 'Residencial',
    area: '180',
    location: 'Cidade Jardim, SP',
    year: '2022',
    image: '/images/projects/loft-main.jpg',
    gallery: [
      '/images/projects/loft-gal-1.jpg',
      '/images/projects/loft-gal-2.jpg'
    ]
  },
  {
    slug: 'escritorio-lumen',
    title: 'Escritório Lumen',
    type: 'Comercial',
    area: '420',
    location: 'Faria Lima, SP',
    year: '2023',
    image: '/images/projects/lumen-main.jpg',
    gallery: [
      '/images/projects/lumen-gal-1.jpg',
      '/images/projects/lumen-gal-2.jpg'
    ]
  },
  {
    slug: 'casa-vila-nova',
    title: 'Casa Vila Nova',
    type: 'Residencial',
    area: '280',
    location: 'Vila Nova Conceição, SP',
    year: '2024',
    image: '/images/projects/vila-nova-main.jpg',
    gallery: [
      '/images/projects/vila-nova-gal-1.jpg',
      '/images/projects/vila-nova-gal-2.jpg'
    ]
  },
  {
    slug: 'apartamento-leblon',
    title: 'Apartamento Leblon',
    type: 'Consultoria',
    area: '120',
    location: 'Leblon, RJ',
    year: '2023',
    image: '/images/projects/leblon-main.jpg',
    gallery: [
      '/images/projects/leblon-gal-1.jpg',
      '/images/projects/leblon-gal-2.jpg'
    ]
  },
  {
    slug: 'galeria-oscar',
    title: 'Galeria Oscar',
    type: 'Comercial',
    area: '150',
    location: 'Jardins, SP',
    year: '2022',
    image: '/images/projects/oscar-main.jpg',
    gallery: [
      '/images/projects/oscar-gal-1.jpg',
      '/images/projects/oscar-gal-2.jpg'
    ]
  },
  {
    slug: 'cobertura-pinheiros',
    title: 'Cobertura Pinheiros',
    type: 'Residencial',
    area: '210',
    location: 'Pinheiros, SP',
    year: '2021',
    image: '/images/projects/pinheiros-main.jpg',
    gallery: [
      '/images/projects/pinheiros-gal-1.jpg',
      '/images/projects/pinheiros-gal-2.jpg'
    ]
  },
  {
    slug: 'studio-itaim',
    title: 'Studio Itaim',
    type: 'Consultoria',
    area: '65',
    location: 'Itaim Bibi, SP',
    year: '2024',
    image: '/images/projects/itaim-main.jpg',
    gallery: [
      '/images/projects/itaim-gal-1.jpg',
      '/images/projects/itaim-gal-2.jpg'
    ]
  }
];
