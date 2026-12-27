export default function TeamSection() {
  return (
    <section
      className="team-section"
      id="quem-somos"
      aria-labelledby="team-title"
    >

      <div className="team-container">

        <div className="team-header">

          <p className="team-kicker">
            QUEM CONSTRÓI A MAGLIA
          </p>

          <h2 className="team-title" id="team-title">
            Experiência clínica e visão estratégica
            na construção do cuidado.
          </h2>

        </div>

        <div className="team-grid">

          <article className="team-person team-person--stella">

            <div className="team-portrait">

              <img
                src="/images/equipe/stella-casaletti.webp"
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/equipe/stella-casaletti.jpg'; }}
                alt="Fotografia de Stella Casaletti"
                loading="lazy"
               />

            </div>

            <div className="team-person-information">

              <h3 className="team-person-name">
                Stella Casaletti
              </h3>

              <p className="team-person-role">
                Fundadora e responsável técnica
              </p>

              <p className="team-person-description">
                Psicóloga especialista em Dependência Química,
                com experiência clínica e hospitalar no cuidado
                de pessoas e famílias que enfrentam situações
                complexas em saúde mental. Na Maglia, alia
                conhecimento técnico à atenção à singularidade
                de cada pessoa para contribuir com estratégias
                de cuidado integradas e personalizadas.
              </p>

            </div>

          </article>

          <article className="team-person team-person--mariana">

            <div className="team-portrait">

              <img
                src="/images/equipe/mariana-leal-freitas.webp"
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/equipe/mariana-leal-freitas.jpg'; }}
                alt="Fotografia de Mariana Leal Freitas"
                loading="lazy"
               />

            </div>

            <div className="team-person-information">

              <h3 className="team-person-name">
                Mariana Leal Freitas
              </h3>

              <p className="team-person-role">
                Fundadora
              </p>

              <p className="team-person-description">
                Graduanda do último ano de Psicologia no Mackenzie,
                atua na construção estratégica da Maglia e no
                desenho da experiência de cuidado. Seu trabalho
                reúne organização, comunicação e atenção aos detalhes
                que fazem diferença para cada pessoa e sua família
                ao longo da jornada.
              </p>

            </div>

          </article>

        </div>

      </div>

    </section>

  );
}
