import { useContent } from '../../i18n.jsx';

// Trilha "Home / Vídeos" das páginas de vídeo: mostra onde a pessoa está e devolve à lista sem o Voltar do navegador.
export default function Breadcrumb() {
  const { nav } = useContent();
  const trail = [
    { label: nav.home, href: '#/' },
    { label: nav.destaques, href: '#destaques' },
  ];

  return (
    <nav className="crumbs" aria-label={nav.destaques}>
      {trail.map((step, i) => (
        <span key={step.href}>
          {i > 0 && <span className="crumbs-sep" aria-hidden="true">/</span>}
          <a href={step.href}>{step.label}</a>
        </span>
      ))}
    </nav>
  );
}
