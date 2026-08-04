import { useState } from 'react';

/**
 * Selo de assinatura "Glassmorphism" — componente reutilizável.
 * Copie este arquivo para qualquer projeto React e importe no Footer.
 * Uso: <DevSignature /> ou <DevSignature url="..." name="..." />
 */
export function DevSignature({
  url = 'https://ykwnicodev.com.br',
  name = 'ykwnico .dev',
}: {
  url?: string;
  name?: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '6px 14px',
        // Fundo translúcido com efeito vidro
        background: hovered ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: `1px solid ${hovered ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)'}`,
        borderRadius: '9999px',
        color: hovered ? '#fff' : 'rgba(255,255,255,0.7)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: '13px',
        textDecoration: 'none',
        // Transição suave em todas as propriedades
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '0 4px 30px rgba(0,0,0,0.1)',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        cursor: 'pointer',
      }}
    >
      {/* Bolinha verde pulsante indicando "online" */}
      <span
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '6px',
          height: '6px',
          background: '#10b981',
          borderRadius: '50%',
          boxShadow: '0 0 8px #10b981',
        }}
      />
      <span>
        by{' '}
        <strong style={{ fontWeight: 600 }}>{name}</strong>
      </span>
    </a>
  );
}