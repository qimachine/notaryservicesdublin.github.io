(function () {
  'use strict';

  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Hide portrait frame if the image has not been added yet
  var portrait = document.querySelector('.portrait img');
  if (portrait) {
    portrait.addEventListener('error', function () {
      portrait.parentNode.classList.add('no-photo');
    });
  }

  // Conversion tracking: pushes call and email clicks to dataLayer (Google Tag Manager)
  // and fires gtag events if Google Ads / GA4 is installed. Safe if neither exists.
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (!el) return;
    var name = el.getAttribute('data-track');
    var type = name.indexOf('call') === 0 ? 'phone_click' : 'email_click';
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: type, cta_location: name });
    if (typeof window.gtag === 'function') {
      window.gtag('event', type, { cta_location: name });
    }
  });
})();
