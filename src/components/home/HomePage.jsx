import Hero from './Hero.jsx';
import AboutSeries from './AboutSeries.jsx';
import FeaturedVideos from './FeaturedVideos.jsx';

// Home da série: Banner → Sobre a série → Assista à série (4 vídeos: um grande e três menores).
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSeries />
      <FeaturedVideos />
    </>
  );
}
