/* ============================================
   R GAMING 309 — script.js
============================================ */

// Mobile nav toggle
(function () {
  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      menu.classList.toggle('open');
    });
    // Close menu when a link is clicked
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('open');
      });
    });
  }
})();

// Smooth scroll for anchor links
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = anchor.getAttribute('href');
      if (href.length > 1) {
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
})();

// Scroll reveal animation
(function () {
  var elements = document.querySelectorAll('.section, .card');
  elements.forEach(function (el) { el.classList.add('reveal'); });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(function (el) { observer.observe(el); });
})();

// Contact form (mailto fallback)
(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value;
    var email = form.email.value;
    var subject = form.subject.value || 'Website Message';
    var message = form.message.value;

    var body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
    var mailto = 'mailto:contact@rgaming309.com?subject=' + encodeURIComponent(subject) + '&body=' + body;

    window.location.href = mailto;
    form.reset();
    alert('Thanks, ' + name + '! Your mail client should open. If it does not, email us directly at contact@rgaming309.com');
  });
})();

// Auto footer year
(function () {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
