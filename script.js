// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  // Simple scroll-reveal for elements marked .reveal
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Contact form — no backend yet, so just confirm submission locally.
  // NOTE: To actually receive messages by email, connect this form to a
  // free service like Formspree (formspree.io) — see the comment near
  // the <form> tag in contact.html for instructions.
  var form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      if (form.getAttribute('action') && form.getAttribute('action').indexOf('formspree') === -1) {
        // real action set by user, let it submit normally
        return;
      }
      e.preventDefault();
      var msg = document.createElement('p');
      msg.textContent = "Thanks — this demo form doesn't send yet. See the setup note in contact.html to connect it.";
      msg.style.color = '#5C7266';
      msg.style.fontWeight = '600';
      form.appendChild(msg);
    });
  }
});
