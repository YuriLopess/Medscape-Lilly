import Hero from './Hero.jsx';
import AboutSeries from './AboutSeries.jsx';
import FeaturedVideos from './FeaturedVideos.jsx';
import Supporters from './Supporters.jsx';

// Home da série: Banner → Sobre a série → Assista à série (4 vídeos: um grande e três menores) → Apoiadores.
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSeries />
      <FeaturedVideos />
      <Supporters />
    </>
  );
}
