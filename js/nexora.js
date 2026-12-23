/* NexoraTech: contact form + newsletter demo handlers (static site, no backend). */
(function () {
  'use strict';

  function showMessage(form, text, ok) {
    var box = form.querySelector('.nx-form-msg');
    if (!box) {
      box = document.createElement('p');
      box.className = 'nx-form-msg';
      form.appendChild(box);
    }
    box.textContent = text;
    box.className = 'nx-form-msg ' + (ok ? 'ok' : 'err');
  }

  var contact = document.getElementById('contact-form');
  if (contact) {
    contact.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = contact.querySelector('input[name="name"]');
      var email = contact.querySelector('input[name="email"]');
      var msg = contact.querySelector('textarea[name="message"]');
      if (!name.value.trim() || !email.value.trim() || !msg.value.trim()) {
        showMessage(contact, 'Please fill in your name, email and message.', false);
        return;
      }
      if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) {
        showMessage(contact, 'Please enter a valid email address.', false);
        return;
      }
      showMessage(contact, 'Thank you, ' + name.value.trim() + '! Your message is ready. We will reply to ' + email.value.trim() + ' soon.', true);
      contact.reset();
    });
  }

  var subs = document.querySelectorAll('.sub-form');
  for (var i = 0; i < subs.length; i++) {
    (function (form) {
      var input = form.querySelector('input');
      var btn = form.querySelector('.btn');
      if (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          if (input && !/^\S+@\S+\.\S+$/.test(input.value.trim())) {
            if (input) input.focus();
            return;
          }
          form.insertAdjacentHTML('afterend', '<p class="nx-sub-msg">Thanks for subscribing!</p>');
          if (input) input.value = '';
        });
      }
    })(subs[i]);
  }
})();
