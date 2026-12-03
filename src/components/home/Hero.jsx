import { ArrowRight } from '../ui/Icons.jsx';
import Disclosure from '../layout/Disclosure.jsx';
import { Media } from '../ui/Media.jsx';
import Ribbon from '../ui/Ribbon.jsx';
import { useContent } from '../../i18n.jsx';

// Frente da Home: banner no padrão das coberturas Medscape (série, chamada, botão). Estilos em styles/home.css.
export default function Hero() {
  const { event, ui } = useContent();

  return (
    <section className="front" aria-labelledby="front-title">
        <Media src={event.heroImage} alt={event.heroAlt} className="front-media" priority />
        {/* Mesmo quadro da foto (1914 × 942, alinhado à direita): a fita contorna a ponta da cidade em qualquer largura, e a
            máscara da foto (styles/home.css) segue a mesma curva */}
        <Ribbon className="front-arcs" id="front" />
        {/* Só no celular: aviso obrigatório em selo de vidro no alto da imagem */}
        <div className="container front-disclosure"><Disclosure variant="dark" /></div>

        <div className="container front-inner">
          <div className="front-text">
            <p className="front-event">{event.eyebrow ?? event.name}</p>
            <h1 id="front-title" className="front-title">
              <span>{event.title[0]}</span> <span>{event.title[1]}</span>
            </h1>
            <p className="front-lead">{event.lead}</p>
            <a className="btn btn--light" href="#destaques">{ui.exploreCoverage} <ArrowRight /></a>
            <p className="front-meta"><span>{event.tagline}</span></p>
          </div>
        </div>
    </section>
  );
}
