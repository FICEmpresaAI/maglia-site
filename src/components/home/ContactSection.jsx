import ContactForm from '../ContactForm/ContactForm';

export default function ContactSection() {
  return (
    <section className="n4 n4-con" id="contato" aria-labelledby="contact-title"><div className="n4-w"><div><p className="n4-k" data-a>Como começar</p><h2 id="contact-title" data-a style={{'--i': 1}}>O primeiro passo é uma conversa.</h2><p className="tx1" data-a style={{'--i': 2}}>Ao receber sua solicitação, a equipe da Maglia entra em contato em horário comercial para agendar a primeira conversa. Esse encontro é dedicado a compreender o que motivou a procura, esclarecer dúvidas e orientar sobre os serviços que podem fazer sentido para a situação.</p><p className="tx1" data-a style={{'--i': 3}}>Para este primeiro contato, basta informar seu nome e um telefone ou <span style={{whiteSpace: 'nowrap'}}>e-mail</span>. Os detalhes ficam para uma conversa reservada, com tempo e atenção dedicados a você.</p><dl data-a style={{'--i': 4}}><div><dt>WhatsApp</dt><dd>(11) [número]</dd></div><div><dt>E-mail</dt><dd>contato@[domínio]</dd></div></dl></div>
      <div data-a style={{'--i': 2}}><ContactForm /></div>
    </div></section>
  );
}
