/**
 * Chromatic Chaos — nav.js
 * Handles: hamburger nav toggle, FAQ accordion, contact form demo submit
 */

/* ─── Hamburger / Mobile Nav ─── */
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var drawer = document.querySelector('.nav-drawer');

  if (!toggle || !drawer) return;

  toggle.addEventListener('click', function () {
    var isOpen = toggle.getAttribute('aria-expanded') === 'true';

    toggle.setAttribute('aria-expanded', String(!isOpen));
    drawer.setAttribute('aria-hidden', String(isOpen));

    if (isOpen) {
      drawer.classList.remove('is-open');
      toggle.setAttribute('aria-label', 'Open navigation menu');
      document.body.style.overflow = '';
    } else {
      drawer.classList.add('is-open');
      toggle.setAttribute('aria-label', 'Close navigation menu');
      document.body.style.overflow = 'hidden'; // prevent scroll behind drawer
    }
  });

  // Close drawer when a nav link is clicked
  var drawerLinks = drawer.querySelectorAll('.nav-link');
  drawerLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      toggle.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      drawer.classList.remove('is-open');
      toggle.setAttribute('aria-label', 'Open navigation menu');
      document.body.style.overflow = '';
    });
  });

  // Close drawer on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      toggle.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      drawer.classList.remove('is-open');
      toggle.setAttribute('aria-label', 'Open navigation menu');
      document.body.style.overflow = '';
      toggle.focus();
    }
  });
})();


/* ─── FAQ Accordion ─── */
(function () {
  var faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    var btn    = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');

    if (!btn || !answer) return;

    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');

      // Collapse all others
      faqItems.forEach(function (other) {
        var otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        other.classList.remove('open');
      });

      // Toggle this one
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();


/* ─── Contact Form Demo Submit ─── */
(function () {
  var form    = document.getElementById('contact-form');
  var success = document.getElementById('form-success');

  if (!form || !success) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Basic HTML5 validation check
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Simulate a submission (no real backend)
    var submitBtn = form.querySelector('[type="submit"]');
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(function () {
      form.style.display = 'none';
      success.classList.add('visible');
      success.focus(); // move focus to confirmation for screen readers
    }, 800);
  });
})();
