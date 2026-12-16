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
})();
