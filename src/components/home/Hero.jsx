import { scrollToId } from '../../hooks/scrollToId';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">

      <div className="hero-background" aria-hidden="true"></div>
      <video
        className="maglia-hero-video" poster="/images/Banner/capa-clara-poster_16x9.webp?v=2"
        autoPlay muted loop playsInline webkit-playsInline
        preload="auto" disablePictureInPicture disableRemotePlayback
        aria-hidden="true" tabIndex="-1"
      >
        <source src="/images/Banner/capa-site-loop-clara_9x16.mp4?v=2" type="video/mp4" media="(orientation:portrait)" />
        <source src="/images/Banner/capa-site-loop-clara_16x9.mp4?v=2" type="video/mp4" />
      </video>
      <div className="hero-overlay" aria-hidden="true"></div>

      <div className="hero-content">

        <p className="hero-eyebrow">
          COORDENAÇÃO DO CUIDADO EM SAÚDE MENTAL
        </p>

        <h1 id="hero-title">
          Clareza, direção e continuidade
          para a jornada de saúde mental
        </h1>

        <p className="hero-description">
          A Maglia é o primeiro escritório de soluções
          em saúde mental. Especializado no gerenciamento de
          casos complexos, o escritório desenvolve estratégias
          individualizadas para pessoas e famílias que precisam
          iniciar, reorganizar ou dar continuidade ao cuidado.
        </p>

        <div className="hero-actions">

          <a className="button button-primary" href="#contato" onClick={scrollToId('contato')}>
            Solicitar uma conversa
            <span aria-hidden="true"><span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span></span>
          </a>

          <a className="button button-secondary" href="#servicos" onClick={scrollToId('servicos')}>
            Conhecer os serviços
            <span aria-hidden="true"><span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span></span>
          </a>

        </div>

      </div>

      <div className="hero-bottom-line" aria-hidden="true">
        <span>DESÇA PARA EXPLORAR ↓</span>
      </div>

    </section>
  );
}
