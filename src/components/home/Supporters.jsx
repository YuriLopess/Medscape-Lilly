import { supporters } from '../../data/content.js';
import { useContent } from '../../i18n.jsx';

// Apoiadores (fim da Home): título entre dois fios e as logos paradas, no centro. Lista em content.js → supporters.
// Logo da Lilly com a tagline: nunca abaixo de 45 px de altura (brandbook), por isso o mínimo de 46 px no CSS.
export default function Supporters() {
  const { ui } = useContent();
  if (supporters.length === 0) return null;

  return (
    <section id="apoiadores" data-reveal className="section supporters" aria-labelledby="apoiadores-title">
      <div className="container">
        <div className="sp-head">
          <h2 id="apoiadores-title" className="section-title">{ui.supportersTitle}</h2>
        </div>
        <ul className="sp-single">
          {supporters.map((s) => (
            <li key={s.name}><img src={s.logo} alt={s.name} width="532" height="240" loading="lazy" /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
