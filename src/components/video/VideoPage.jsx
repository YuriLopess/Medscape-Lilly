import { Meta } from '../home/FeaturedVideos.jsx';
import { ArrowLeft, Play } from '../ui/Icons.jsx';
import Breadcrumb from './Breadcrumb.jsx';
import ReturnBand from './ReturnBand.jsx';
import Disclosure from '../layout/Disclosure.jsx';
import NotFound from '../NotFound.jsx';
import ShareBar from './ShareBar.jsx';
import { About, TranscriptDownload } from './VideoTabs.jsx';
import { Media, variantAt } from '../ui/Media.jsx';
import Ribbon from '../ui/Ribbon.jsx';
import { useContent } from '../../i18n.jsx';
import { trackCard } from '../../analytics.js';

// Player: usa o vídeo hospedado no próprio site (videoSrc). Sem arquivo ainda, a capa mostra "Em breve" (e a data
// prevista, se houver), em vez de um botão de play que não faz nada.
function VideoPlayer({ item }) {
  const { page, ui } = useContent();

  if (item.videoSrc) {
    return (
      <div className="cp-player">
        {/* Capa antes do play: a versão WebP de 1280 px (~45 KB), não o JPEG original (~200 KB) */}
        <video controls preload="none" poster={variantAt(item.image)} src={item.videoSrc}>
          {item.captionsSrc && <track kind="captions" srcLang="pt" label="Português" src={item.captionsSrc} default />}
        </video>
      </div>
    );
  }

  return (
    <div className="cp-player cp-player--soon">
      <Media src={item.image} focus={item.focus} eager className="cp-player-media">
        <div className="cp-player-soon">
          <span className="soon-badge soon-badge--large">
            <span className="soon-dot" aria-hidden="true" />
            {ui.soon}
          </span>
          {item.dateLabel && <p className="cp-player-soon-date">{ui.soonExpected(item.dateLabel)}</p>}
          <p className="cp-player-soon-note">{page.videoSoon}</p>
        </div>
      </Media>
    </div>
  );
}

/*
  Página de um vídeo: abertura, vídeo em destaque, compartilhamento e abas (transcrição / Sobre o vídeo).
*/
export default function VideoPage({ item }) {
  const { event, page, relatedContent, series, ui } = useContent();
  if (!item) return <NotFound />;

  const related = relatedContent(item);
  const summary = item.summary;
  const sponsor = item.sponsorInfo;
  // Ficha do vídeo na lateral (duração entra quando o vídeo é publicado)
  const facts = [
    [page.event, event.name],
    [ui.duration, item.duration],
    [page.format, page.formatValue],
  ].filter(([, value]) => value);

  return (
    <article className="cp">
      {/* Abertura no azul do banner da Home, com a mesma fita; à direita, o índice da série num cartão branco, onde
          entram as cores da Lilly (vermelho nos números e no vídeo aberto) e o logo dela em vermelho sobre branco */}
      <header className="cp-hero">
        <Ribbon className="cp-ribbon" id="cp" />
        <div className="container cp-hero-inner">
          {/* Só no celular: aviso obrigatório no topo da página */}
          <Disclosure variant="dark" />
          <div className="cp-hero-text">
            <Breadcrumb />
            {/* Só no celular e tablet: no computador o apoio fica no pé do cartão da série. Logo branco sobre o azul */}
            {sponsor && (
              <p className="cp-disclosure cp-disclosure--compact">
                <span className="cp-disclosure-label">{page.sponsoredBy}</span>
                {sponsor.logoWhite ? <img className="cp-disclosure-logo" loading="lazy" src={sponsor.logoWhite} alt={sponsor.name} width="532" height="240" /> : <strong>{sponsor.name}</strong>}
              </p>
            )}
            <p className="cp-eyebrow">
              {event.name} <span aria-hidden="true">·</span> {page.episode(item.number, series.length)}
            </p>
            <h1 className="cp-title">{item.title}</h1>
            {summary && <p className="cp-summary">{summary}</p>}
          </div>
          <aside className="cp-series" aria-label={page.inSeries}>
            <p className="cp-series-label">{page.inSeries}</p>
            <ol className="cp-series-list">
              {series.map((v) => (
                <li key={v.id}>
                  <a className="cp-series-link" href={v.href} aria-current={v.id === item.id ? 'page' : undefined}>
                    <span className="cp-series-n" aria-hidden="true">{v.number}</span>
                    <span className="cp-series-title">
                      <span className="cp-series-text">{v.title}</span>
                      {v.id === item.id && <span className="cp-series-now">{page.nowWatching}</span>}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            {/* Conteúdo com apoio: aviso com o logo da empresa (handoff, pág. 10), em vermelho sobre branco */}
            {sponsor && (
              <p className="cp-disclosure">
                <span className="cp-disclosure-label">{page.sponsoredBy}</span>
                {sponsor.logo ? <img className="cp-disclosure-logo" src={sponsor.logo} alt={sponsor.name} width="532" height="240" /> : <strong>{sponsor.name}</strong>}
              </p>
            )}
          </aside>
        </div>
      </header>

      {/* Duas colunas: à esquerda o vídeo e "Sobre o vídeo"; à direita, compartilhar, a ficha do vídeo e a transcrição em PDF,
          parados no lugar. No celular: vídeo, lateral, "Sobre o vídeo".
          Sem data-reveal no texto: um texto longo nunca teria a fração visível que dispara a animação */}
      <div className="container vp-layout">
        <section data-reveal className="vp-player" aria-label={ui.video}>
          <VideoPlayer item={item} />
        </section>
        <aside data-reveal className="vp-aside">
          <ShareBar item={item} title={item.title} />
          <dl className="vp-facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <TranscriptDownload item={item} />
        </aside>
        <div data-draw className="vp-about"><About item={item} /></div>
      </div>

      {/* Outros vídeos no mesmo desenho da lista de destaques da Home (capa, título, texto e a linha "Em breve ·
          Conteúdo patrocinado"), com o retorno à cobertura no cabeçalho */}
      {related.length > 0 ? (
        <section data-reveal className="cp-more" aria-labelledby="cp-related-title">
          <div className="container">
            <header className="cp-more-head">
              <div>
                <h2 id="cp-related-title" className="section-title">{page.related}</h2>
                <p className="cp-more-lead">{page.relatedSub(event.name)}</p>
              </div>
              <a className="cp-more-back" href="#destaques"><ArrowLeft /> {page.back}</a>
            </header>
            <ul className="cp-more-list">
              {related.map((r, i) => (
                <li key={r.id}>
                  <a className="cp-more-item" href={r.href} onClick={() => trackCard(r, i, 'relacionados')}>
                    <Media src={r.image} focus={r.focus} className="cp-more-media" sizes="(max-width: 640px) 40vw, (max-width: 900px) 32vw, 340px">
                      {!r.upcoming && <span className="fv-play" aria-hidden="true"><Play /></span>}
                    </Media>
                    <span className="cp-more-body">
                      <span className="cp-more-title">{r.title}</span>
                      {r.description && <span className="cp-more-text">{r.description}</span>}
                      <Meta item={r} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : (
        // Sem relacionados: retorno explícito à lista de vídeos, sem depender do Voltar do navegador
        <ReturnBand />
      )}
    </article>
  );
}
