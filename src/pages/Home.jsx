import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useMagliaHomeEffects } from '../hooks/useMagliaHomeEffects';
import { scrollToId } from '../hooks/scrollToId';
import Hero from '../components/home/Hero';
import CareJourney from '../components/home/CareJourney';
import AboutStatement from '../components/home/AboutStatement';
import PillarsGrid from '../components/home/PillarsGrid';
import MethodSection from '../components/home/MethodSection';
import ServicesShowcase from '../components/home/ServicesShowcase';
import TeamSection from '../components/home/TeamSection';
import FaqSection from '../components/home/FaqSection';
import ContactSection from '../components/home/ContactSection';

export default function Home() {
  useDocumentTitle('Maglia — Clareza, direção e continuidade');
  useMagliaHomeEffects();

  return (
    <>
      <main className="site-main" id="main-content">
        <Hero />
        <CareJourney />
        <AboutStatement />
        <PillarsGrid />
        <MethodSection />
        <ServicesShowcase />
        <TeamSection />
        <FaqSection />
        <ContactSection />
      </main>

      <div className="service-hover-close" id="service-hover-close" aria-hidden="true">×</div>

      <a className="n4-bt n4-fix" href="#contato" onClick={scrollToId('contato')}>
        Solicitar uma conversa
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11" /></svg>
      </a>
    </>
  );
}
