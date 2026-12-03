import { useContent } from '../../i18n.jsx';

// "Sobre a série" (Home, #sobre): título à esquerda; texto e os temas da série à direita. Textos em
// locales/<idioma>.js → about.
export default function AboutSeries() {
  const { about } = useContent();
  if (!about) return null;

  return (
    <section id="sobre" data-reveal className="section about" aria-labelledby="sobre-title">
      <div className="container about-grid">
        <header className="about-head">
          <p className="eyebrow about-eyebrow">{about.eyebrow}</p>
          <h2 id="sobre-title" className="section-title">{about.title}</h2>
        </header>
        <div className="about-body">
          <p className="about-text">{about.text}</p>
          <ul className="about-tags" aria-label={about.tagsLabel}>
            {about.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
