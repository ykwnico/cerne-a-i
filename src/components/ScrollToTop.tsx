import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Componente que observa mudanças de rota e rola para o topo da página
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
