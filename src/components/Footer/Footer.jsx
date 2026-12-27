import { Link } from 'react-router-dom';
import logoBranco from '../../images/Logos maglia SVG/Logos-maglia-primario-branco.svg';
import { scrollToId } from '../../hooks/scrollToId';

export default function Footer() {
  return (
    <footer className="n4 n4-pe" id="footer" aria-label="Rodapé da Maglia">
      <div className="n4-w">
        <div className="g">
          <div>
            <a href="#topo" aria-label="Maglia, início" onClick={scrollToId('topo')}>
              <img src={logoBranco} alt="" width="210" height="118" />
            </a>
            <p>Clareza, direção e continuidade para a jornada em saúde mental.</p>
          </div>
          <nav aria-label="Serviços">
            <Link to="/servicos/orientacao-familiar">Orientação Familiar</Link>
            <Link to="/servicos/planejamento-estrategico-de-caso">Planejamento Estratégico de Caso</Link>
            <Link to="/servicos/concierge-em-saude-mental">Concierge em Saúde Mental</Link>
          </nav>
          <nav aria-label="Páginas">
            <Link to="/sobre">Sobre nós</Link>
            <Link to="/conteudo">Conteúdo</Link>
            <Link to="/profissionais">Sou profissional</Link>
            <a href="/politica-de-privacidade/">Política de privacidade</a>
          </nav>
        </div>
        <p>A Maglia não atende urgências. Em risco imediato, ligue 192 (SAMU) ou vá a um pronto-socorro. Apoio emocional: 188 (CVV), 24 horas.</p>
        <p>
          Responsável técnica: Stella Casaletti, psicóloga, CRP 06/137483. © <span id="maglia-footer-year">{new Date().getFullYear()}</span> Maglia. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
