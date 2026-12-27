import { Link } from 'react-router-dom';
import { scrollToId } from '../../hooks/scrollToId';
import { useServicesShowcaseEffects } from '../../hooks/useServicesShowcaseEffects';

export default function ServicesShowcase() {
  useServicesShowcaseEffects();

  return (
    <section
      className="services-showcase"
      id="servicos"
      aria-labelledby="services-title"
    >

      <div className="services-showcase-heading">

        <p className="services-showcase-kicker">
          O QUE OFERECEMOS
        </p>

        <h2 id="services-title">
          Nossas soluções
        </h2>

        <p className="services-showcase-description">
          Nosso portfólio reúne três formas independentes
          de atuação, concebidas para diferentes necessidades
          e momentos da jornada em saúde mental.
        </p>

      </div>

      <div
        className="services-gallery"
        id="services-gallery"
        aria-label="Serviços da Maglia"
      >

        

        <article className="service-panel" data-service-index="0">

          

          <div className="service-panel-shade"></div>

          <button
            className="service-panel-cover"
            type="button"
            data-service-open="0"
            aria-expanded="false"
            aria-controls="service-details-0"
          ><span className="n4-fm">Um serviço breve e estruturado</span>

            

            <h3>Orientação Familiar</h3>

            <span className="service-panel-open-label">
              Explorar serviço <span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span>
            </span>

          </button>

          <div
            className="service-panel-detail"
            id="service-details-0"
            aria-hidden="true"
            inert
          >

            <div className="service-detail-topline">
              MAGLIA / SERVIÇOS
            </div>

            <button
              className="service-detail-back"
              type="button"
              data-service-close
              aria-label="Voltar para todos os serviços"
            >← VER TODOS</button>

            <div className="service-detail-body">

              <p className="service-detail-format">
                Um serviço breve e estruturado
              </p>

              <h3>Orientação Familiar</h3>

              <p className="service-detail-audience">
                Para famílias que se sentem desorientadas diante
                do sofrimento psíquico de um familiar. O atendimento
                ajuda a organizar as informações, compreender o que
                está acontecendo e decidir com mais segurança como
                agir, que limites estabelecer e quando buscar apoio.
              </p>

              <div className="service-detail-includes">

                <strong>O que inclui</strong>

                <ul>
                  <li>
                    Sessões de escuta especializada
                    para organizar as dúvidas da família.
                  </li>

                  <li>
                    Orientação prática sobre comunicação,
                    limites e responsabilidades no cuidado.
                  </li>

                  <li>
                    Plano de Orientação Familiar
                    com os próximos passos definidos
                    para cada caso.
                  </li>
                </ul>

              </div>

              <div className="service-detail-actions">

                <Link className="service-detail-link" to="/servicos/orientacao-familiar">
                  Conhecer o serviço <span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span>
                </Link>

                <div className="service-detail-switch">

                  <button
                    type="button"
                    data-service-prev
                    aria-label="Serviço anterior"
                  >←</button>

                  

                  <button
                    type="button"
                    data-service-next
                    aria-label="Próximo serviço"
                  >→</button>

                </div>

              </div>

            </div>

          </div>

        </article>

        

        <article className="service-panel" data-service-index="1">

          

          <div className="service-panel-shade"></div>

          <button
            className="service-panel-cover"
            type="button"
            data-service-open="1"
            aria-expanded="false"
            aria-controls="service-details-1"
          ><span className="n4-fm">Projeto estruturado</span>

            

            <h3>Planejamento Estratégico de&nbsp;Caso</h3>

            <span className="service-panel-open-label">
              Explorar serviço <span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span>
            </span>

          </button>

          <div
            className="service-panel-detail"
            id="service-details-1"
            aria-hidden="true"
            inert
          >

            <div className="service-detail-topline">
              MAGLIA / SERVIÇOS
            </div>

            <button
              className="service-detail-back"
              type="button"
              data-service-close
              aria-label="Voltar para todos os serviços"
            >← VER TODOS</button>

            <div className="service-detail-body">

              <p className="service-detail-format">
                Projeto estruturado
              </p>

              <h3>
                Planejamento Estratégico de&nbsp;Caso</h3>

              <p className="service-detail-audience">
                Um processo breve e intensivo para quem precisa
                de direção para iniciar ou reorganizar o cuidado
                em saúde mental. A Maglia analisa histórico,
                necessidades atuais e os recursos disponíveis
                para definir o que priorizar, quais formas
                de cuidado fazem sentido e os próximos passos.
              </p>

              <div className="service-detail-includes">

                <strong>O que inclui</strong>

                <ul>
                  <li>
                    Escuta individual e análise das informações
                    disponíveis sobre a trajetória e o momento atual.
                  </li>

                  <li>
                    Plano estratégico de cuidado com objetivos,
                    sequência de ações, indicação de profissionais
                    ou serviços e protocolos personalizados.
                  </li>

                  <li>
                    Implementação inicial do plano, com articulação,
                    mediante autorização, dos profissionais e serviços
                    necessários para dar início à estratégia de cuidado.
                  </li>
                </ul>

              </div>

              <div className="service-detail-actions">

                <Link className="service-detail-link" to="/servicos/planejamento-estrategico-de-caso">
                  Conhecer o serviço <span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span>
                </Link>

                <div className="service-detail-switch">

                  <button
                    type="button"
                    data-service-prev
                    aria-label="Serviço anterior"
                  >←</button>

                  

                  <button
                    type="button"
                    data-service-next
                    aria-label="Próximo serviço"
                  >→</button>

                </div>

              </div>

            </div>

          </div>

        </article>

        

        <article className="service-panel" data-service-index="2">

          

          <div className="service-panel-shade"></div>

          <button
            className="service-panel-cover"
            type="button"
            data-service-open="2"
            aria-expanded="false"
            aria-controls="service-details-2"
          ><span className="n4-fm">Acompanhamento contínuo</span>

            

            <h3>Concierge em Saúde Mental</h3>

            <span className="service-panel-open-label">
              Explorar serviço <span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span>
            </span>

          </button>

          <div
            className="service-panel-detail"
            id="service-details-2"
            aria-hidden="true"
            inert
          >

            <div className="service-detail-topline">
              MAGLIA / SERVIÇOS
            </div>

            <button
              className="service-detail-back"
              type="button"
              data-service-close
              aria-label="Voltar para todos os serviços"
            >← VER TODOS</button>

            <div className="service-detail-body">

              <p className="service-detail-format">
                Acompanhamento contínuo
              </p>

              <h3>Concierge em Saúde Mental</h3>

              <p className="service-detail-audience">
                A forma mais completa de acompanhamento da Maglia.
                O Concierge é um serviço exclusivo e personalizado
                de coordenação contínua do cuidado, voltado a casos
                complexos que exigem uma atuação próxima junto ao
                paciente, à família e à rede de tratamento.
              </p>
              <p className="service-detail-audience">
                O escritório se torna a referência do paciente e da
                família para as questões de saúde mental. A partir
                de uma compreensão integral do caso, o escritório
                articula profissionais, serviços e recursos e orienta
                o paciente e a família. Ao longo de todo o percurso
                de cuidado, mantém uma atuação próxima diante das
                mudanças e intercorrências que possam surgir.
              </p>

              <div className="service-detail-includes">

                <strong>O que inclui</strong>

                <ul>
                  <li>
                    Acompanhamento próximo do paciente e da família.
                  </li>

                  <li>
                    Articulação contínua do contato com a rede
                    de tratamento.
                  </li>

                  <li>
                    Coordenação do cuidado, organizando a sequência
                    das ações, conectando profissionais, serviços
                    e recursos, além do acompanhamento contínuo
                    das etapas do tratamento.
                  </li>

                  <li>
                    Atuação diante de mudanças e intercorrências
                    para ajustar a estratégia sempre que o escritório
                    e o paciente reconhecerem, em conjunto,
                    a necessidade.
                  </li>
                </ul>

              </div>

              <div className="service-detail-actions">

                <Link className="service-detail-link" to="/servicos/concierge-em-saude-mental">
                  Conhecer o serviço <span className="maglia-vector-arrow" aria-hidden="true">↗<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></span>
                </Link>

                <div className="service-detail-switch">

                  <button
                    type="button"
                    data-service-prev
                    aria-label="Serviço anterior"
                  >←</button>

                  

                  <button
                    type="button"
                    data-service-next
                    aria-label="Próximo serviço"
                  >→</button>

                </div>

              </div>

            </div>

          </div>

        </article>

      </div>

    <div className="n4 n4-duv"><p>Não sabe qual serviço faz sentido?</p><a className="n4-bt" href="#contato" onClick={scrollToId("contato")}>Converse com a gente<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></a></div></section>

  );
}
