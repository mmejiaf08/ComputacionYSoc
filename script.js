'use strict';

const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = 'La validación fue correcta. Este formulario de demostración no envía mensajes.';
});

form.addEventListener('input', () => {
  formStatus.textContent = '';
});

submitButton.disabled = false;
