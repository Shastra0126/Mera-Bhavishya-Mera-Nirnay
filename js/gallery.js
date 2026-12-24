/* AI-labelled, people-free work poster slideshow. All artwork is local. */
(function () {
  'use strict';
  var V = App.views, AC = App.actions, F = App.f;
  F.gallery = F.gallery || { index: 0 };
  var posterPlaying = true, posterTimer = null;
  var POSTERS = [
    { src: 'assets/images/ai-work-engineering.jpg', title: { en: 'Engineering and robotics', hi: 'इंजीनियरिंग व रोबोटिक्स' }, desc: { en: 'Machines, circuits and practical engineering work.', hi: 'मशीनें, सर्किट और व्यावहारिक इंजीनियरिंग कार्य।' } },
    { src: 'assets/images/ai-work-healthcare.jpg', title: { en: 'Healthcare and care', hi: 'स्वास्थ्य सेवा व देखभाल' }, desc: { en: 'A work-related illustration of medical and care professions.', hi: 'चिकित्सा व देखभाल व्यवसायों का कार्य-संबंधी चित्र।' } },
    { src: 'assets/images/ai-work-agriculture.jpg', title: { en: 'Agriculture and drones', hi: 'कृषि व ड्रोन' }, desc: { en: 'Farm technology, precision agriculture and drone work.', hi: 'खेती की तकनीक, सटीक कृषि व ड्रोन कार्य।' } },
    { src: 'assets/images/ai-work-digital.jpg', title: { en: 'Digital creative work', hi: 'डिजिटल रचनात्मक कार्य' }, desc: { en: 'Design, media and digital content creation.', hi: 'डिज़ाइन, मीडिया व डिजिटल सामग्री निर्माण।' } },
    { src: 'assets/images/ai-career-path.jpg', title: { en: 'Choosing a career path', hi: 'करियर पथ चुनना' }, desc: { en: 'A visual guide to exploring career directions.', hi: 'करियर दिशाओं को खोजने की दृश्य मार्गदर्शिका।' } }
  ];
  function current() { return POSTERS[(F.gallery.index + POSTERS.length) % POSTERS.length]; }
  function hero() {
    return '<section class="page-hero"><div class="wrap"><span class="eyebrow">' + esc(t('nav_gallery')) + '</span><h1>' + esc(t('gallery_title')) + '</h1><p class="lead">' + esc(t('gallery_lead')) + '</p></div></section>';
  }
  V.gallery = function () {
    var p = current(), i = (F.gallery.index + POSTERS.length) % POSTERS.length;
    return hero() + '<div class="wrap section"><div class="ai-notice"><b>' + esc(t('ai_label')) + '</b><span>' + esc(t('ai_note')) + '</span></div>' +
      '<figure class="poster-slide"><div class="poster-image-wrap"><img id="posterImage" src="' + esc(p.src) + '" alt="' + esc(L(p.title)) + ' — ' + esc(t('ai_label')) + '"><span class="ai-stamp">' + esc(t('ai_label')) + '</span></div>' +
      '<figcaption aria-live="polite"><span class="poster-count">' + (i + 1) + ' / ' + POSTERS.length + '</span><h2>' + esc(L(p.title)) + '</h2><p>' + esc(L(p.desc)) + '</p><small>' + esc(t('ai_note')) + '</small></figcaption></figure>' +
      '<div class="poster-controls no-print"><button class="btn btn-ghost" data-act="poster_prev">← ' + esc(t('gallery_prev')) + '</button><button class="btn" data-act="poster_play">' + esc(posterPlaying ? t('gallery_pause') : t('gallery_play')) + '</button><button class="btn btn-ghost" data-act="poster_next">' + esc(t('gallery_next')) + ' →</button></div>' +
      '<div class="poster-thumbs no-print" role="group" aria-label="' + esc(t('nav_gallery')) + '">' + POSTERS.map(function (x, n) {
        return '<button type="button" class="poster-thumb' + (n === i ? ' on' : '') + '" data-act="poster_dot" data-v="' + n + '" aria-pressed="' + (n === i) + '"><img src="' + esc(x.src) + '" alt="' + esc(L(x.title) + ' — ' + t('ai_label')) + '"><span>' + (n + 1) + '</span></button>';
      }).join('') + '</div><p class="hint center">' + esc(t('ai_note')) + '</p></div>';
  };
  function show() { App.rerender(true); }
  AC.poster_prev = function () { F.gallery.index = (F.gallery.index - 1 + POSTERS.length) % POSTERS.length; show(); };
  AC.poster_next = function () { F.gallery.index = (F.gallery.index + 1) % POSTERS.length; show(); };
  AC.poster_dot = function (el) { F.gallery.index = +el.getAttribute('data-v'); show(); };
  AC.poster_play = function () { posterPlaying = !posterPlaying; if (!posterPlaying && posterTimer) { clearInterval(posterTimer); posterTimer = null; } show(); };
  function startTimer() {
    if (posterTimer) { clearInterval(posterTimer); posterTimer = null; }
    if (!posterPlaying) return;
    posterTimer = setInterval(function () {
      if (!document.getElementById('posterImage')) { clearInterval(posterTimer); posterTimer = null; return; }
      F.gallery.index = (F.gallery.index + 1) % POSTERS.length;
      App.rerender(true);
    }, 6000);
  }
  App.after = App.after || {};
  App.after.gallery = startTimer;
})();
