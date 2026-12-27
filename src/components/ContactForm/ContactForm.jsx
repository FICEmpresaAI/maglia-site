import { useContactForm } from './useContactForm';

export default function ContactForm() {
  useContactForm();

  return (
    <form id="maglia-contact-form" noValidate>
      <label htmlFor="contact-name">Seu nome</label>
      <input type="text" id="contact-name" name="nome" autoComplete="name" maxLength="120" required />
      <label htmlFor="contact-method">Telefone ou e-mail</label>
      <input type="text" id="contact-method" name="contato" maxLength="160" required />
      <label htmlFor="contact-profile">Você é (opcional)</label>
      <div className="n4-sel">
        <select id="contact-profile" name="perfil" defaultValue="">
          <option value="">Selecione uma opção</option>
          <option value="Familiar ou responsável">Familiar ou responsável</option>
          <option value="Paciente">Paciente</option>
          <option value="Profissional ou parceiro">Profissional ou parceiro</option>
          <option value="Outro">Outro</option>
        </select>
      </div>
      <label className="ok">
        <input type="checkbox" id="contact-consent" name="consentimento" value="sim" required />
        <span>
          Concordo que a Maglia use estes dados apenas para retornar meu contato, conforme a{' '}
          <a href="/politica-de-privacidade/">política de privacidade</a>.
        </span>
      </label>
      <p className="contact-form-message" id="contact-form-message" role="status" aria-live="polite"></p>
      <button id="contact-submit" type="submit">
        <span id="contact-submit-label">Solicitar uma conversa</span>
      </button>
    </form>
  );
}
