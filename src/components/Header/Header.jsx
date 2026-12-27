import { Link } from 'react-router-dom';
import logoAzul from '../../images/Logos maglia SVG/Logos-maglia-primario-azul.svg';
import { scrollToId } from '../../hooks/scrollToId';
import { useHeaderInteractions } from '../../hooks/useHeaderInteractions';

export default function Header() {
  useHeaderInteractions();

  return (
    <>
  <header className="site-header" id="topo">

    <div className="header-container">

      <a
        href="#topo"
        onClick={scrollToId('topo')}
        className="header-logo-link"
        aria-label="Maglia — início"
      >
        <img
          src={logoAzul}
          alt="Maglia"
          className="header-logo"
          width="210"
          height="118"
         />
      </a>

      <nav
        className="desktop-nav"
        aria-label="Navegação principal"
      >

        <button
          className="header-services-trigger"
          id="header-services-trigger"
          type="button"
          aria-expanded="false"
          aria-controls="maglia-services-popover"
          aria-haspopup="true"
        >
          Serviços
          <span className="header-chevron" aria-hidden="true"></span>
        </button>

        <Link to="/sobre">Sobre nós, quem somos</Link>

        <Link to="/conteudo">Conteúdo</Link>

        <Link to="/profissionais">Sou profissional</Link>

      </nav>

      <a className="header-cta" href="#contato" onClick={scrollToId('contato')}>
        Fale conosco
        <span aria-hidden="true"><span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span></span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label="Abrir menu"
        aria-expanded="false"
        aria-controls="mobile-navigation"
      >
        <span></span>
        <span></span>
      </button>

    </div>

    <nav
      className="mobile-nav"
      id="mobile-navigation"
      aria-label="Navegação mobile"
      inert
    >

      <button
        className="mobile-services-trigger"
        type="button"
        id="mobile-services-trigger"
        aria-expanded="false"
        aria-controls="mobile-services-submenu"
      >
        Serviços
        <span className="header-chevron" aria-hidden="true"></span>
      </button>

      <div
        className="mobile-services-submenu"
        id="mobile-services-submenu"
        inert
      >

        <div className="mobile-services-submenu-inner">

          <Link to="/servicos/orientacao-familiar">
            <strong>Orientação Familiar</strong>
            <small>
              Para famílias que precisam compreender uma situação
              e decidir como agir.
            </small>
          </Link>

          <a href="#servicos" data-open-service="1" onClick={scrollToId('servicos')}>
            <strong>Planejamento Estratégico de Caso</strong>
            <small>
              Para quem precisa de direção para iniciar
              ou reorganizar o cuidado.
            </small>
          </a>

          <a href="#servicos" data-open-service="2" onClick={scrollToId('servicos')}>
            <strong>Concierge em Saúde Mental</strong>
            <small>
              Para jornadas complexas que exigem coordenação
              e acompanhamento contínuo.
            </small>
          </a>

          <a href="#servicos" onClick={scrollToId('servicos')}>
            <strong>Ver todos os serviços <span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span></strong>
          </a>

        </div>

      </div>

      <Link to="/sobre">Sobre nós</Link>
      <Link to="/conteudo">Conteúdo</Link>
      <Link to="/profissionais">Sou profissional</Link>

      <a className="mobile-nav-cta" href="#contato" onClick={scrollToId('contato')}>
        Fale conosco
        <span aria-hidden="true"><span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span></span>
      </a>

    </nav>

  </header>

  

  <div
    id="maglia-services-popover"
    aria-labelledby="header-services-trigger"
    inert
  >

    <span className="service-menu-label">
      CONHEÇA NOSSOS SERVIÇOS
    </span>

    <Link
      className="service-menu-option"
      to="/servicos/orientacao-familiar"
    >
      <span className="service-menu-copy">

        <strong className="service-menu-title">
          Orientação Familiar
        </strong>

        <span className="service-menu-description">
          Para famílias que precisam compreender uma situação
          e decidir como agir.
        </span>

      </span>

      <span className="service-menu-arrow" aria-hidden="true"><span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span></span>
    </Link>

    <a
      className="service-menu-option"
      href="#servicos"
      data-open-service="1"
      onClick={scrollToId('servicos')}
    >
      <span className="service-menu-copy">

        <strong className="service-menu-title">
          Planejamento Estratégico de Caso
        </strong>

        <span className="service-menu-description">
          Para quem precisa de direção para iniciar
          ou reorganizar o cuidado.
        </span>

      </span>

      <span className="service-menu-arrow" aria-hidden="true"><span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span></span>
    </a>

    <a
      className="service-menu-option"
      href="#servicos"
      data-open-service="2"
      onClick={scrollToId('servicos')}
    >
      <span className="service-menu-copy">

        <strong className="service-menu-title">
          Concierge em Saúde Mental
        </strong>

        <span className="service-menu-description">
          Para jornadas complexas que exigem coordenação
          e acompanhamento contínuo.
        </span>

      </span>

      <span className="service-menu-arrow" aria-hidden="true"><span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span></span>
    </a>

    <a className="service-menu-footer" href="#servicos" onClick={scrollToId('servicos')}>
      Ver todos os serviços <span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span>
    </a>

  </div>

    </>
  );
}
