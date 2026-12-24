/* Lightweight navigation for the standalone front-page/tree/card design preview. */
(function () {
  'use strict';
  var labels = {
    home: ['मुखपृष्ठ', 'Home'],
    'detailed-tree': ['करियर ट्री', 'Career Tree'],
    'pathway-card': ['करियर कार्ड', 'Career Cards'],
    teacher: ['शिक्षक कक्ष', 'Teacher Corner']
  };
  App.chrome = function (active) {
    var hi = App.lang === 'hi';
    var nav = Object.keys(labels).map(function (key) {
      var on = active === key || (key === 'pathway-card' && active === 'career-card') || (key === 'detailed-tree' && active === 'path');
      return '<a href="#/' + (key === 'home' ? '' : key) + '"' + (on ? ' class="on" aria-current="page"' : '') + '>' + labels[key][hi ? 0 : 1] + '</a>';
    }).join('');
    document.getElementById('hdr').innerHTML =
      '<div class="topbar"><div class="wrap topbar-in"><span class="gov-id"><b lang="hi">हरियाणा सरकार</b><i>|</i><span>' + (hi ? 'करियर ट्री और कार्ड • इंटरैक्टिव डिज़ाइन पूर्वावलोकन' : 'Career tree & card • interactive design preview') + '</span></span><span class="topbar-note">' + (hi ? 'स्थानीय • निजी • ऑफ़लाइन' : 'Local • private • offline') + '</span></div></div>' +
      '<div class="wrap hbar"><a class="brand" href="#/"><img src="' + window.EMBLEM + '" alt=""><span class="brand-t"><b>' + t('site_title') + '</b><small>' + (hi ? 'फ्रंट पेज, करियर ट्री और कार्ड का लाइव पूर्वावलोकन' : 'Live front-page, career-tree and card preview') + '</small></span></a><div class="header-right"><div class="lang"><button data-act="lang" data-v="en" class="' + (!hi ? 'on' : '') + '">English</button><button data-act="lang" data-v="hi" class="' + (hi ? 'on' : '') + '" lang="hi">हिन्दी</button></div></div></div>' +
      '<div class="nav-strip"><div class="wrap"><nav id="nav" class="nav">' + nav + '</nav></div></div>';
    document.getElementById('ftr').innerHTML =
      '<div class="wrap foot-b"><a href="index-standalone.html">' + (hi ? 'पूर्ण ऑफ़लाइन पोर्टल खोलें →' : 'Open the complete offline portal →') + '</a><span>© 2026</span></div>';
  };
  ['assess', 'careers', 'colleges', 'scholarships', 'calendar', 'links', 'gallery', 'feedback', 'about', 'certificate', 'streams', 'tree', 'branch', 'career', 'results'].forEach(function (name) {
    App.views[name] = function () {
      var hi = App.lang === 'hi';
      return '<section class="studio-hero"><div class="wrap"><span class="studio-eyebrow">' + (hi ? 'डिज़ाइन पूर्वावलोकन' : 'DESIGN PREVIEW') + '</span><h1>' + (hi ? 'यह संसाधन पूर्ण पोर्टल में उपलब्ध है।' : 'This resource is available in the complete portal.') + '</h1><p>' + (hi ? 'यह अलग फ़ाइल केवल फ्रंट पेज, करियर ट्री, शिक्षक कक्ष और करियर कार्ड का इंटरैक्टिव नमूना है।' : 'This separate file is an interactive sample of the front page, career tree, teacher classroom and career card.') + '</p><div class="dept-hero-actions"><a class="dept-btn primary" href="#/">' + (hi ? 'फ्रंट पेज पर लौटें' : 'Return to front page') + '</a><a class="dept-btn secondary" href="index-standalone.html">' + (hi ? 'पूर्ण पोर्टल खोलें' : 'Open complete portal') + '</a></div></div></section>';
    };
  });
})();
