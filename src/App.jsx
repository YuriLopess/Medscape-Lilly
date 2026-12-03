import { useEffect } from 'react';
import SiteHeader from './components/layout/SiteHeader.jsx';
import SiteFooter from './components/layout/SiteFooter.jsx';
import HomePage from './components/home/HomePage.jsx';
import VideoPage from './components/video/VideoPage.jsx';
import NotFound from './components/NotFound.jsx';
import { useContent } from './i18n.jsx';
import { useRoute } from './hooks/useRoute.js';
import { useReveal } from './hooks/useReveal.js';
import { trackRoute } from './analytics.js';
import { EVENT_NAME } from './data/edition.js';

const SITE_TITLE = `${EVENT_NAME} · Medscape`;

export default function App() {
  const route = useRoute();
  const { getContent, page, ui } = useContent();

  const item = route.page === 'content' ? getContent(route.topic, route.slug) : null;

  // Identidade da rota: reinicia as animações de entrada e dispara o evento de página
  const routeKey = [route.page, route.topic, route.slug].filter(Boolean).join(':');
  useReveal(routeKey, route.anchor ?? null);

  useEffect(() => {
    const titles = { content: item?.title };
    const name = route.page === 'home' ? null : titles[route.page] ?? page.notFound;
    document.title = name ? `${name} · ${SITE_TITLE}` : SITE_TITLE;
    trackRoute(route, item);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  function currentPage() {
    switch (route.page) {
      case 'content':
        return <VideoPage key={routeKey} item={item} />;
      case 'notFound':
        return <NotFound />;
      default:
        return <HomePage />;
    }
  }

  return (
    <>
      <a className="skip" href="#conteudo">{ui.skip}</a>
      <SiteHeader />
      {/* key: cada rota remonta a página, então a animação de entrada roda a cada navegação */}
      <main id="conteudo" key={routeKey}>{currentPage()}</main>
      <SiteFooter />
    </>
  );
}
