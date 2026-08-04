import { Link } from 'react-router-dom';
import { DevSignature } from './SignatureTags';

const Footer = () => {
  return (
    <footer className="bg-[var(--color-primary)] text-[var(--color-text-light)] py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Coluna 1: Logo */}
        <div className="flex flex-col">
          <Link to="/" className="flex flex-col items-start mb-4">
            <span className="font-serif text-3xl tracking-[0.2em] font-bold uppercase text-white">
              Cerne
            </span>
            <span className="font-sans text-xs tracking-[0.3em] text-[var(--color-secondary)] uppercase">
              Arquitetura & Interiores
            </span>
          </Link>
          <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mt-2 max-w-xs">
            Transformando espaços e elevando o padrão do morar com sofisticação, essência e design atemporal.
          </p>
          {/* Selo de assinatura do desenvolvedor */}
          <div className="mt-4">
            <DevSignature />
          </div>
        </div>

        {/* Coluna 2: Links */}
        <div className="flex flex-col">
          <h4 className="font-serif text-lg text-white mb-6 tracking-wide">Navegação</h4>
          <ul className="flex flex-col gap-3">
            <li><Link to="/" className="text-[var(--color-text-secondary)] hover:text-white transition-colors text-sm">Home</Link></li>
            <li><Link to="/portfolio" className="text-[var(--color-text-secondary)] hover:text-white transition-colors text-sm">Portfólio</Link></li>
            <li><Link to="/servicos" className="text-[var(--color-text-secondary)] hover:text-white transition-colors text-sm">Serviços</Link></li>
            <li><Link to="/sobre" className="text-[var(--color-text-secondary)] hover:text-white transition-colors text-sm">Sobre Nós</Link></li>
            <li><Link to="/orcamento" className="text-[var(--color-text-secondary)] hover:text-white transition-colors text-sm">Solicitar Orçamento</Link></li>
          </ul>
        </div>

        {/* Coluna 3: Contatos */}
        <div className="flex flex-col">
          <h4 className="font-serif text-lg text-white mb-6 tracking-wide">Contato</h4>
          <ul className="flex flex-col gap-4">
            <li className="text-[var(--color-text-secondary)] text-sm">
              <span className="block text-[var(--color-secondary)] mb-1 text-xs uppercase tracking-wider">Endereço</span>
              Av. Brigadeiro Faria Lima, 1234<br/>Jardim Paulistano, São Paulo - SP
            </li>
            <li className="text-[var(--color-text-secondary)] text-sm">
              <span className="block text-[var(--color-secondary)] mb-1 text-xs uppercase tracking-wider">Contato</span>
              contato@cernearquitetura.com.br<br/>+55 11 99999-9999
            </li>
            <li className="text-[var(--color-text-secondary)] text-sm mt-2">
              <a href="#" className="hover:text-white transition-colors underline underline-offset-4">Instagram</a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-xs text-[var(--color-text-secondary)]">
        © 2026 Cerne Arquitetura & Interiores. Todos os direitos reservados.
      </div>

    </footer>
  );
};

export default Footer;
