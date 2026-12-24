
/* =====================================================================
   CORE  — language, storage, helpers, router, header/footer
   (Read this file first if you want to understand how the site works.)
   ===================================================================== */
(function () {
  'use strict';

  /* ---- safe storage: works even where localStorage is blocked (e.g. sandboxed preview) ---- */
  var mem = {};
  var Store = {
    get: function (k, d) {
      try { var v = window.localStorage.getItem('cp_' + k); return v === null ? (k in mem ? mem[k] : d) : JSON.parse(v); }
      catch (e) { return k in mem ? mem[k] : d; }
    },
    set: function (k, v) {
      mem[k] = v;
      try { window.localStorage.setItem('cp_' + k, JSON.stringify(v)); } catch (e) {}
    },
    del: function (k) { delete mem[k]; try { window.localStorage.removeItem('cp_' + k); } catch (e) {} }
  };

  window.EMBLEM = 'assets/logos/haryana-emblem.png';      // the logo file (used in the header and on the certificate)
  var App = window.App = {
    Store: Store,
    lang: 'hi',
    fs: Store.get('fs', 1),
    views: {},      // route name -> function(args) returning HTML
    actions: {},    // data-act name -> function(element, event)
    f: { careers: { lv: 'all', st: 'all', q: '', tag: '' }, colleges: { region: 'all', type: 'all', q: '' }, sch: { mine: false }, tree: '12', links: 'all' },
    treeOpen: {}
  };

  /* ---- language helpers ---- */
  window.L = function (o) {                       // pick the text for the current language
    if (o == null) return '';
    if (typeof o === 'string') return o;
    return o[App.lang] != null ? o[App.lang] : o.en;
  };
  window.t = function (k) {                       // look up a UI string by key
    var d = window.UI[App.lang] || {};
    return d[k] != null ? d[k] : (window.UI.en[k] != null ? window.UI.en[k] : k);
  };
  window.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  window.byId = function (list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; };
  window.ext = function (url, label, cls) {       // external link (opens in new tab)
    return '<a class="' + (cls || 'lnk') + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + ' <span aria-hidden="true">↗</span><span class="sr"> (' + t('newtab') + ')</span></a>';
  };

  /* ---- navigation ---- */
  var NAV = [
    ['home', 'nav_home'], ['detailed-tree', 'nav_tree'], ['assess', 'nav_assess'],
    ['careers', 'nav_careers'], ['pathway-card', 'nav_cards'], ['teacher', 'nav_teacher']
  ];

  function route() {
    var h = (location.hash || '#/').replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    return { name: parts[0] || 'home', args: parts.slice(1) };
  }

  App.go = function (path) { location.hash = '#/' + path; };

  App.render = function () {
    var r = route();
    if (r.name !== 'detailed-tree' && r.name !== 'teacher') {
      App.f.classroom = false;
      document.body.classList.remove('classroom-mode');
    }
    var view = App.views[r.name] || App.views.home;
    var main = document.getElementById('main');
    main.innerHTML = view(r.args);
    var tk = { career: 'nav_careers', results: 'nav_assess', scholarships: 'nav_sch', calendar: 'nav_cal', branch: 'nav_tree', tree: 'nav_tree', 'detailed-tree': 'nav_tree', path: 'nav_tree', 'pathway-card': 'nav_cards', teacher: 'nav_teacher', 'career-card': 'nav_cards', certificate: 'cert_title', gallery: 'nav_gallery', feedback: 'nav_feedback' }[r.name] || 'nav_' + r.name;
    var customTitle = r.name === 'teacher' ? (App.lang === 'hi' ? 'शिक्षक कक्ष' : 'Teacher Classroom') : r.name === 'path' ? (App.lang === 'hi' ? 'करियर मार्ग' : 'Career Pathway') : (r.name === 'pathway-card' || r.name === 'career-card') ? (App.lang === 'hi' ? 'करियर कार्ड स्टूडियो' : 'Career Card Studio') : '';
    document.title = t('site_title') + ' • ' + (r.name === 'home' ? t('site_sub') : (customTitle || t(tk)));
    document.documentElement.lang = App.lang === 'hi' ? 'hi' : 'en';
    document.documentElement.style.setProperty('--fs', App.fs);
    App.chrome(r.name);
    if (App.after && App.after[r.name]) App.after[r.name](r.args);
  };

  App.rerender = function (keepScroll) {
    var y = window.scrollY; App.render(); if (keepScroll) window.scrollTo(0, y);
  };

  App.chrome = function (active) {
    var hi = App.lang === 'hi';
    var labels = {
      home: hi ? 'मुखपृष्ठ' : 'Home',
      'detailed-tree': hi ? 'करियर ट्री' : 'Career Tree',
      assess: hi ? 'करियर आकलन' : 'Assessment',
      careers: hi ? 'करियर निर्देशिका' : 'Career Directory',
      'pathway-card': hi ? 'करियर कार्ड' : 'Career Cards',
      teacher: hi ? 'शिक्षक कक्ष' : 'Teacher Corner'
    };
    var nav = NAV.map(function (n) {
      var on = active === n[0] || (active === 'results' && n[0] === 'assess') || (active === 'career' && n[0] === 'careers') ||
        ((active === 'branch' || active === 'tree' || active === 'path') && n[0] === 'detailed-tree') ||
        ((active === 'career-card' || active === 'pathway-card') && n[0] === 'pathway-card');
      return '<a href="#/' + (n[0] === 'home' ? '' : n[0]) + '"' + (on ? ' aria-current="page" class="on"' : '') + '>' + esc(labels[n[0]]) + '</a>';
    }).join('');
    document.getElementById('hdr').innerHTML =
      '<div class="topbar"><div class="wrap topbar-in"><span class="gov-id"><b lang="hi">हरियाणा सरकार</b><i aria-hidden="true">|</i><span>' + (hi ? 'कक्षा 10 व 12 • विद्यार्थी करियर मार्गदर्शन' : 'Classes 10 & 12 • Student Career Guidance') + '</span></span>' +
      '<span class="topbar-note">' + (hi ? 'द्विभाषी • निजी • ऑफ़लाइन-अनुकूल' : 'Bilingual • private • offline-friendly') + '</span><span class="tools"><button class="chip-btn" data-act="fs" data-v="-1" aria-label="' + t('smaller') + '">A−</button>' +
      '<button class="chip-btn" data-act="fs" data-v="0" aria-label="' + t('normal') + '">A</button><button class="chip-btn" data-act="fs" data-v="1" aria-label="' + t('larger') + '">A+</button></span></div></div>' +
      '<div class="wrap hbar"><a class="brand" href="#/" aria-label="' + t('site_title') + '"><img src="' + window.EMBLEM + '" alt="' + (hi ? 'हरियाणा का राजकीय चिह्न' : 'Government of Haryana emblem') + '" width="42" height="54"><span class="brand-t"><b>' + t('site_title') + '</b><small>' + (hi ? 'पढ़ाई से करियर तक • एक स्पष्ट मार्गदर्शिका' : 'From education to career • a clear guide') + '</small></span></a>' +
      '<div class="header-right"><span class="header-class-badge"><b>10 • 12</b><small>' + (hi ? 'कक्षाएँ' : 'CLASSES') + '</small></span><div class="lang" role="group" aria-label="Language / भाषा">' +
      '<button data-act="lang" data-v="en" class="' + (!hi ? 'on' : '') + '" aria-pressed="' + (!hi) + '">English</button><button data-act="lang" data-v="hi" class="' + (hi ? 'on' : '') + '" aria-pressed="' + hi + '" lang="hi">हिन्दी</button></div>' +
      '<button class="burger" data-act="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button></div></div>' +
      '<div class="nav-strip"><div class="wrap"><nav id="nav" class="nav" aria-label="' + t('nav_label') + '">' + nav + '</nav></div></div>';
    document.getElementById('ftr').innerHTML =
      '<div class="wrap foot"><div class="foot-brand"><div class="foot-brand-line"><img src="' + window.EMBLEM + '" alt=""><b>' + t('site_title') + '</b></div><p>' + (hi ? 'कक्षा 10 और 12 के विद्यार्थियों के लिए द्विभाषी, निजी और ऑफ़लाइन-अनुकूल करियर मार्गदर्शन।' : 'Bilingual, private and offline-friendly career guidance for students in Classes 10 and 12.') + '</p></div>' +
      '<div><b>' + (hi ? 'विद्यार्थी संसाधन' : 'Student resources') + '</b><p><a href="#/careers">' + t('nav_careers') + '</a><br><a href="#/colleges">' + t('nav_colleges') + '</a><br><a href="#/scholarships">' + t('nav_sch') + '</a><br><a href="#/calendar">' + t('nav_cal') + '</a></p></div>' +
      '<div><b>' + (hi ? 'महत्त्वपूर्ण कड़ियाँ' : 'Useful links') + '</b><p><a href="#/detailed-tree">' + t('nav_tree') + '</a><br><a href="#/teacher">' + t('nav_teacher') + '</a><br><a href="#/pathway-card">' + t('nav_cards') + '</a><br><a href="#/certificate">' + t('cert_btn') + '</a><br><a href="#/gallery">' + t('nav_gallery') + '</a><br><a href="#/feedback">' + t('nav_feedback') + '</a><br><a href="#/about">' + t('nav_about') + '</a></p></div></div>' +
      '<div class="wrap foot-b"><span>' + t('credit') + '</span><span class="foot-nav"><a href="#/links">' + t('nav_links') + '</a><a href="#/about">' + t('nav_about') + '</a><span>© 2026</span></span></div>';
  };

  /* ---- global event delegation: any element with data-act="name" calls App.actions.name ---- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var fn = App.actions[el.getAttribute('data-act')];
    if (fn) fn(el, e);
  });
  /* internal links: set the hash from script (also works inside sandboxed / srcdoc previews) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#/"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    var h = a.getAttribute('href');
    if (location.hash === h) App.render(); else location.hash = h;
    var nav = document.getElementById('nav'); if (nav) nav.classList.remove('open');
  });
  document.addEventListener('input', function (e) {
    var el = e.target.closest('[data-input]');
    if (el && App.actions[el.getAttribute('data-input')]) App.actions[el.getAttribute('data-input')](el, e);
  });

  App.actions.lang = function (el) {
    App.lang = el.getAttribute('data-v'); Store.set('lang', App.lang); App.rerender(true);
  };
  App.actions.fs = function (el) {
    var v = +el.getAttribute('data-v');
    App.fs = v === 0 ? 1 : Math.max(0.9, Math.min(1.3, +(App.fs + v * 0.1).toFixed(2)));
    Store.set('fs', App.fs); document.documentElement.style.setProperty('--fs', App.fs);
  };
  App.actions.menu = function (el) {
    var open = document.getElementById('nav').classList.toggle('open');
    el.setAttribute('aria-expanded', open);
  };
  App.actions.print = function () { window.print(); };

  window.addEventListener('hashchange', function () { App.render(); window.scrollTo(0, 0); var m = document.getElementById('main'); if (m) m.focus({ preventScroll: true }); });
  document.addEventListener('DOMContentLoaded', function () { App.render(); });
})();

