import { useEffect } from 'react';

export const FORM_ENDPOINT = '';

export function useContactForm() {
  useEffect(() => {
    const form = document.getElementById('maglia-contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const contactInput = document.getElementById('contact-method');
    const profileInput = document.getElementById('contact-profile');
    const consentInput = document.getElementById('contact-consent');
    const message = document.getElementById('contact-form-message');
    const submitButton = document.getElementById('contact-submit');
    const submitLabel = document.getElementById('contact-submit-label');

    function showMessage(text, success = false) {
      message.textContent = text;
      message.classList.add('is-visible');
      message.classList.toggle('is-success', success);
      message.setAttribute('role', success ? 'status' : 'alert');
    }

    function clearMessage() {
      message.textContent = '';
      message.classList.remove('is-visible', 'is-success');
    }

    function validContact(value) {
      const text = value.trim();
      const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
      const digits = text.replace(/\D/g, '');
      const phone = /^[+()\d\s.-]+$/.test(text) && digits.length >= 10 && digits.length <= 15;
      return email || phone;
    }

    const clearableInputs = [nameInput, contactInput, profileInput];

    const inputHandlers = clearableInputs.map((input) => {
      const handler = () => {
        input.removeAttribute('aria-invalid');
        clearMessage();
      };
      input.addEventListener('input', handler);
      return [input, handler];
    });

    const onConsentChange = () => {
      consentInput.removeAttribute('aria-invalid');
      clearMessage();
    };
    consentInput.addEventListener('change', onConsentChange);

    async function onSubmit(event) {
      event.preventDefault();
      clearMessage();

      const name = nameInput.value.trim();
      const contact = contactInput.value.trim();
      const profile = profileInput.value;
      const consent = consentInput.checked;

      if (!name || !contact) {
        nameInput.setAttribute('aria-invalid', String(!name));
        contactInput.setAttribute('aria-invalid', String(!contact));
        showMessage('Preencha seu nome e um telefone ou e-mail para retornarmos.');
        (!name ? nameInput : contactInput).focus();
        return;
      }

      if (!validContact(contact)) {
        contactInput.setAttribute('aria-invalid', 'true');
        showMessage('Informe um telefone com DDD ou um e-mail válido.');
        contactInput.focus();
        return;
      }

      if (!consent) {
        consentInput.setAttribute('aria-invalid', 'true');
        showMessage('Marque a caixa de concordância para continuar.');
        consentInput.focus();
        return;
      }

      if (!FORM_ENDPOINT) {
        showMessage('O formulário ainda está em configuração. Utilize os canais de contato informados ao lado.');
        return;
      }

      submitButton.disabled = true;
      submitLabel.textContent = 'Enviando...';

      try {
        const data = new FormData();
        data.append('nome', name);
        data.append('contato', contact);
        data.append('perfil', profile);
        data.append('consentimento', 'sim');

        const response = await fetch(FORM_ENDPOINT, { method: 'POST', body: data });
        if (!response.ok) throw new Error('Falha no envio');

        showMessage('Recebemos seu pedido. Nossa equipe retornará em horário comercial.', true);
        form.reset();
      } catch (error) {
        showMessage('Não foi possível enviar seu pedido agora. Tente novamente ou utilize nossos canais de contato.');
      } finally {
        submitButton.disabled = false;
        submitLabel.textContent = 'Solicitar uma conversa';
      }
    }

    form.addEventListener('submit', onSubmit);

    return () => {
      inputHandlers.forEach(([input, handler]) => input.removeEventListener('input', handler));
      consentInput.removeEventListener('change', onConsentChange);
      form.removeEventListener('submit', onSubmit);
    };
  }, []);
}
