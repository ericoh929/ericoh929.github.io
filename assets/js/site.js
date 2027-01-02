// Small behaviors only. The page reads fine with JavaScript off.
(function () {
  'use strict';

  // ---- Publications: Selected / All ----
  var pubs = document.getElementById('pubs');
  var buttons = document.querySelectorAll('[data-show-btn]');

  function show(mode) {
    if (!pubs) return;
    pubs.setAttribute('data-show', mode);
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-show-btn') === mode));
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { show(b.getAttribute('data-show-btn')); });
  });

  // A link to a paper that is not in "Selected" (from the research map, or a
  // shared URL) switches the list to "All" so the paper is there to land on.
  function revealTarget() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var el = document.getElementById(id);
    if (el && el.classList.contains('pub') && !el.hasAttribute('data-selected')) {
      show('all');
      el.scrollIntoView({ block: 'center' });
    }
  }

  revealTarget();
  window.addEventListener('hashchange', revealTarget);

  // ---- Email ----
  // The address is assembled only when someone reaches for the link, so it
  // never sits in the page source as a harvestable mailto.
  var email = document.querySelector('.js-email');
  if (email) {
    var arm = function () {
      email.href = 'mailto:' + email.getAttribute('data-u') + '@' + email.getAttribute('data-d');
    };
    ['pointerenter', 'focus', 'touchstart'].forEach(function (ev) {
      email.addEventListener(ev, arm, { once: true, passive: true });
    });
  }
})();
