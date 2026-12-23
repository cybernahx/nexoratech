/* NexoraTech — site scripts (no dependencies) */
(function () {
  'use strict';

  /* ----- Sticky header ----- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ----- Mobile navigation ----- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  /* ----- Reveal on scroll ----- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          var el = entry.target;
          setTimeout(function () { el.classList.add('in'); }, i * 70);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ----- Animated counters ----- */
  function animateCount(el) {
    var raw = el.getAttribute('data-count');
    var target = parseInt(raw, 10);
    if (!target || el.dataset.done) return;
    el.dataset.done = '1';
    var suffix = el.textContent.replace(/[0-9]/g, '');
    var start = performance.now();
    var duration = 1400;
    function tick(now) {
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ----- Contact form (opens email app with a ready message) ----- */
  var form = document.getElementById('contactForm');
  if (form) {
    var note = document.getElementById('formNote');
    var defaultNote = note ? note.textContent : '';
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#name');
      var email = form.querySelector('#email');
      var company = form.querySelector('#company');
      var budget = form.querySelector('#budget');
      var message = form.querySelector('#message');
      var bad = [];
      [name, email, message].forEach(function (inp) {
        var invalid = !inp.value.trim() || (inp === email && !/^\S+@\S+\.\S+$/.test(inp.value));
        inp.classList.toggle('invalid', invalid);
        if (invalid) bad.push(inp);
      });
      if (bad.length) {
        if (note) {
          note.textContent = 'Please fill in your name, a valid email and project details.';
          note.className = 'form-note err';
        }
        bad[0].focus();
        return;
      }
      var subject = 'Project enquiry from ' + name.value.trim();
      var body = 'Name: ' + name.value.trim() +
        '\nEmail: ' + email.value.trim() +
        (company.value.trim() ? '\nCompany: ' + company.value.trim() : '') +
        (budget.value ? '\nBudget: ' + budget.value : '') +
        '\n\nProject details:\n' + message.value.trim();
      var mailto = 'mailto:hello@nexoratech.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      if (note) {
        note.textContent = 'Opening your email app with the message ready. If nothing opens, email us at hello@nexoratech.com.';
        note.className = 'form-note ok';
      }
      window.location.href = mailto;
      setTimeout(function () {
        if (note) {
          note.textContent = defaultNote;
          note.className = 'form-note';
        }
      }, 9000);
    });
    form.querySelectorAll('input, textarea').forEach(function (inp) {
      inp.addEventListener('input', function () { inp.classList.remove('invalid'); });
    });
  }
})();
