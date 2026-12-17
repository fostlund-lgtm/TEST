(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    });
  });

  var header = document.querySelector('.site-header');
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  document.getElementById('year').textContent = new Date().getFullYear();

  // Contact form: validates, then opens the visitor's email client.
  var form = document.getElementById('contact-form');
  if (form) {
  var status = form.querySelector('.form-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      status.textContent = 'Please complete all fields with a valid email address.';
      form.reportValidity();
      return;
    }
    var d = new FormData(form);
    var subject = 'Enquiry: ' + d.get('topic') + ' (' + d.get('organisation') + ')';
    var body = 'Name: ' + d.get('name') + '\nOrganisation: ' + d.get('organisation') +
      '\nEmail: ' + d.get('email') + '\nArea of interest: ' + d.get('topic') +
      '\n\n' + d.get('message');
    window.location.href = 'mailto:contact@complivector.com?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    status.textContent = 'Your email client should now open with your enquiry.';
  });
  }
})();

// Sample report tabs
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.sample-tabs [role="tab"]'));
  function select(t) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        select(n); n.focus();
      }
    });
  });
})();
