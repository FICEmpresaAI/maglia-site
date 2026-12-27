import { useFaqAccordion } from '../../hooks/useFaqAccordion';

export default function FaqSection() {
  useFaqAccordion();

  return (
    <section
      className="faq-section"
      id="perguntas-frequentes"
      aria-labelledby="faq-title"
    >

      <div className="faq-container">

        <div className="faq-heading">

          <p className="faq-kicker">
            PERGUNTAS FREQUENTES
          </p>

          <h2 id="faq-title">
            A atuação da Maglia, na prática.
          </h2>

        </div>

        <div className="faq-list">

          

          <div className="faq-item">

            <h3>
              <button
                className="faq-question"
                type="button"
                id="faq-q1"
                aria-controls="faq-a1"
                aria-expanded="false"
              >
                <span>A Maglia é uma clínica?</span>
                <span className="faq-icon" aria-hidden="true"></span>
              </button>
            </h3>

            <div
              className="faq-answer"
              id="faq-a1"
              role="region"
              aria-labelledby="faq-q1"
              inert
            >

              <div className="faq-answer-inner">

                <p>
                  Não. A Maglia é um escritório especializado
                  no gerenciamento de casos complexos em saúde mental.
                  O escritório define prioridades e articula os
                  profissionais e serviços em torno de uma estratégia
                  de cuidado individualizada. A psicoterapia e as
                  consultas médicas ficam a cargo dos profissionais
                  responsáveis pelo atendimento clínico.
                </p>

              </div>

            </div>

          </div>

          

          <div className="faq-item">

            <h3>
              <button
                className="faq-question"
                type="button"
                id="faq-q2"
                aria-controls="faq-a2"
                aria-expanded="false"
              >
                <span>
                  Preciso ter um diagnóstico para procurar a Maglia?
                </span>
                <span className="faq-icon" aria-hidden="true"></span>
              </button>
            </h3>

            <div
              className="faq-answer"
              id="faq-a2"
              role="region"
              aria-labelledby="faq-q2"
              inert
            >

              <div className="faq-answer-inner">

                <p>
                  A Maglia pode ser procurada antes mesmo de um
                  diagnóstico definido. O histórico e o momento atual
                  orientam as primeiras decisões sobre o cuidado,
                  incluindo a busca por uma avaliação especializada,
                  quando pertinente. O escritório atende pessoas
                  a partir dos 18 anos e suas famílias.
                </p>

              </div>

            </div>

          </div>

          

          <div className="faq-item">

            <h3>
              <button
                className="faq-question"
                type="button"
                id="faq-q3"
                aria-controls="faq-a3"
                aria-expanded="false"
              >
                <span>Como e onde é realizado o atendimento?</span>
                <span className="faq-icon" aria-hidden="true"></span>
              </button>
            </h3>

            <div
              className="faq-answer"
              id="faq-a3"
              role="region"
              aria-labelledby="faq-q3"
              inert
            >

              <div className="faq-answer-inner">

                <p>
                  O atendimento pode ocorrer online,
                  presencialmente em São Paulo ou em domicílio.
                  O formato é definido de acordo com o serviço
                  e as necessidades de cada caso.
                </p>

              </div>

            </div>

          </div>

          

          <div className="faq-item">

            <h3>
              <button
                className="faq-question"
                type="button"
                id="faq-q4"
                aria-controls="faq-a4"
                aria-expanded="false"
              >
                <span>Como são definidos os valores dos serviços?</span>
                <span className="faq-icon" aria-hidden="true"></span>
              </button>
            </h3>

            <div
              className="faq-answer"
              id="faq-a4"
              role="region"
              aria-labelledby="faq-q4"
              inert
            >

              <div className="faq-answer-inner">

                <p>
                  Os valores são definidos conforme o serviço
                  indicado e o escopo da atuação. Antes da contratação,
                  a Maglia apresenta uma proposta com o que está incluído,
                  o valor e as condições de pagamento.
                </p>

              </div>

            </div>

          </div>

          

          <div className="faq-item">

            <h3>
              <button
                className="faq-question"
                type="button"
                id="faq-q5"
                aria-controls="faq-a5"
                aria-expanded="false"
              >
                <span>A Maglia atende situações de urgência?</span>
                <span className="faq-icon" aria-hidden="true"></span>
              </button>
            </h3>

            <div
              className="faq-answer"
              id="faq-a5"
              role="region"
              aria-labelledby="faq-q5"
              inert
            >

              <div className="faq-answer-inner">

                <p>
                  Não. A atuação da Maglia é voltada ao planejamento
                  e à coordenação do cuidado em saúde mental.
                  Em situações de risco imediato, procure
                  um pronto-socorro ou ligue para o SAMU pelo 192.
                  Para apoio emocional, o Centro de Valorização
                  da Vida (CVV) oferece escuta gratuita e sigilosa,
                  24 horas por dia, pelo 188.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  );
}
