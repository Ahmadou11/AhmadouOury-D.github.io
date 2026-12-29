/**
 * Formulaire de contact pour site statique (GitHub Pages) :
 * ouvre la messagerie du visiteur avec un e-mail prérempli.
 */
(function () {
  "use strict";

  const form = document.querySelector('#contact-form');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const data = new FormData(form);
    const subject = data.get('subject').trim();
    const message = data.get('message').trim().replace(/\r?\n/g, '\r\n');
    const body = message + '\r\n\r\n' + data.get('name').trim();

    form.querySelector('.contact-status').hidden = false;
    window.location.href = 'mailto:' + form.dataset.email +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  });
})();
