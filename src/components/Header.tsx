import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Portfólio', path: '/portfolio' },
    { name: 'Serviços', path: '/servicos' },
    { name: 'Sobre', path: '/sobre' },
  ];

  // Verifica se a página ativa possui um hero escuro no topo
  const isDarkHero = 
    location.pathname === '/' || 
    location.pathname === '/sobre' || 
    location.pathname === '/servicos' || 
    (location.pathname.startsWith('/portfolio/') && location.pathname !== '/portfolio');

  // Classes dinâmicas para o Header
  const headerClass = scrolled 
    ? 'bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)] shadow-sm' 
    : 'bg-transparent border-b border-transparent';

  const logoTitleClass = scrolled
    ? 'text-[var(--color-primary)]'
    : isDarkHero
      ? 'text-white'
      : 'text-[var(--color-primary)]';

  const logoSubClass = scrolled
    ? 'text-[var(--color-secondary)]'
    : isDarkHero
      ? 'text-[var(--color-accent)]'
      : 'text-[var(--color-secondary)]';

  const linkClass = (path: string) => {
    const isActive = location.pathname === path;
    if (scrolled) {
      return isActive 
        ? 'text-[var(--color-secondary)] font-medium' 
        : 'text-[var(--color-text-primary)] hover:text-[var(--color-secondary)]';
    } else {
      if (isDarkHero) {
        return isActive 
          ? 'text-[var(--color-accent)] font-semibold' 
          : 'text-white/80 hover:text-white';
      } else {
        return isActive 
          ? 'text-[var(--color-secondary)] font-medium' 
          : 'text-[var(--color-text-primary)] hover:text-[var(--color-secondary)]';
      }
    }
  };

  const buttonClass = scrolled
    ? 'btnPrimary'
    : isDarkHero
      ? 'border border-white/80 text-white hover:bg-white hover:text-[var(--color-primary)] transition-all duration-300 px-7 py-3.5 text-sm font-medium tracking-widest uppercase cursor-pointer'
      : 'btnPrimary';

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${headerClass}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex flex-col items-start hover:opacity-80 transition-opacity">
          <span className={`font-serif text-2xl tracking-[0.2em] font-bold uppercase transition-colors duration-300 ${logoTitleClass}`}>
            Cerne
          </span>
          <span className={`font-sans text-[0.6rem] tracking-[0.3em] uppercase transition-colors duration-300 ${logoSubClass}`}>
            Arquitetura & Interiores
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm uppercase tracking-wider font-medium transition-colors duration-300 ${linkClass(link.path)}`}
            >
              {link.name}
            </Link>
          ))}
          
          <Link 
            to="/orcamento" 
            className={buttonClass}
          >
            Orçamento
          </Link>
        </nav>

        {/* Mobile menu indicator/button */}
      </div>
    </header>
  );
};

export default Header;
