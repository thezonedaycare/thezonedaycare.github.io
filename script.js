// Kaleidoscope Of Learning — shared site behaviors
(function () {
  // slide-in drawer menu (☰ Menu button and mobile hamburger)
  var drawer = document.getElementById('drawer');
  var drawerClose = document.getElementById('drawerClose');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  ['bigMenuBtn', 'menuBtn'].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener('click', function () { setDrawer(true); });
  });
  if (drawerClose) drawerClose.addEventListener('click', function () { setDrawer(false); });
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer || e.target.closest('a')) setDrawer(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setDrawer(false);
    });
  }

  // weather bar dismiss (remembered for the session)
  var wb = document.getElementById('weatherBar');
  var wbClose = document.getElementById('wbClose');
  try {
    if (wb && sessionStorage.getItem('wb-dismissed') === '1') wb.classList.add('hidden');
  } catch (e) {}
  if (wbClose && wb) {
    wbClose.addEventListener('click', function () {
      wb.classList.add('hidden');
      try { sessionStorage.setItem('wb-dismissed', '1'); } catch (e) {}
    });
  }

  // Process application forms
  document.querySelectorAll('form.demo-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.style.display = 'none';
      var ok = document.getElementById(form.dataset.success || 'formSuccess');
      if (ok) {
        ok.classList.add('show');
        ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // Check the principal badge before showing the staff dashboard.
  document.querySelectorAll('form[data-zone-badge-login="true"]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      var badge = form.querySelector('#badgeNumber');
      var password = form.querySelector('#badgePassword');
      var note = form.querySelector('[data-login-error]');
      if (badge.value.trim() !== 'ZON-001' || password.value !== 'Handprint2026') {
        if (!note) { note = document.createElement('p'); note.dataset.loginError = 'true'; note.setAttribute('role', 'alert'); form.appendChild(note); }
        note.textContent = 'Badge number or password is incorrect.';
        return;
      }
      var login = form.closest('.zone-login-card');
      if (login) login.style.display = 'none';
      var dash = document.getElementById(form.dataset.dash || 'staffDash');
      if (dash) { dash.classList.add('show'); dash.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  // Portal sign-in
  document.querySelectorAll('form.demo-login').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var login = form.closest('.login-stage');
      if (login) login.style.display = 'none';
      var dash = document.getElementById(form.dataset.dash || 'portalDash');
      if (dash) {
        dash.classList.add('show');
        dash.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // notification bell
  var bellBtn = document.getElementById('bellBtn');
  var bellPanel = document.getElementById('bellPanel');
  if (bellBtn && bellPanel) {
    bellBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      bellPanel.classList.toggle('open');
    });
    document.addEventListener('click', function (e) {
      if (!bellPanel.contains(e.target) && e.target !== bellBtn) bellPanel.classList.remove('open');
    });
  }

  // Payment modal
  var payOpen = document.querySelectorAll('[data-pay-open]');
  var payModal = document.getElementById('payModal');
  var payClose = document.getElementById('payClose');
  payOpen.forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      if (payModal) payModal.classList.add('open');
    });
  });
  if (payClose && payModal) {
    payClose.addEventListener('click', function () { payModal.classList.remove('open'); });
    payModal.addEventListener('click', function (e) {
      if (e.target === payModal) payModal.classList.remove('open');
    });
  }

  // scroll reveal
  var targets = document.querySelectorAll('.section-head, .info-card, .about-text, .about-card, .program-card, .timeline li, .why-card, .enroll-card, .gal-tile, .tour-stop, .feed li, .stat-card');
  targets.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('visible'); });
  }
})();
