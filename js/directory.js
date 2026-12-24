/* Static, offline college directory. No school database or network request. */
(function () {
  'use strict';
  var V = App.views, AC = App.actions, F = App.f;
  F.colleges = { region: 'all', type: 'all', q: '' };

  function hero(title, lead) {
    return '<section class="page-hero"><div class="wrap"><span class="eyebrow">' + esc(t('nav_colleges')) + '</span><h1>' + esc(title) + '</h1><p class="lead">' + esc(lead) + '</p></div></section>';
  }
  function chips(items, current, action) {
    return '<div class="chips" role="group">' + items.map(function (item) {
      return '<button type="button" class="chip' + (current === item[0] ? ' on' : '') + '" aria-pressed="' + (current === item[0]) + '" data-act="' + action + '" data-v="' + esc(item[0]) + '">' + esc(item[1]) + '</button>';
    }).join('') + '</div>';
  }
  function filtered() {
    var f = F.colleges, q = f.q.trim().toLowerCase();
    return COLLEGES.filter(function (c) {
      if (f.region !== 'all' && c.region !== f.region) return false;
      if (f.type !== 'all' && c.type !== f.type) return false;
      var haystack = [c.n.en, c.n.hi, c.city.en, c.city.hi, c.exam, L(COLLEGE_TYPES[c.type])].join(' ').toLowerCase();
      return !q || haystack.indexOf(q) > -1;
    });
  }
  function listHTML() {
    var list = filtered();
    var count = document.getElementById('colcount');
    if (count) count.textContent = list.length + ' ' + t('col_results');
    if (!list.length) return '<div class="card empty"><h3>' + esc(t('none')) + '</h3></div>';
    return '<div class="grid g3 college-grid">' + list.map(function (c) {
      return '<article class="card col"><div class="minis"><span class="mini ' + (c.region === 'hry' ? 'ok' : '') + '">' + esc(c.region === 'hry' ? t('hry') : t('india')) + '</span></div>' +
        '<h3>' + esc(L(c.n)) + '</h3><p class="loc">📍 ' + esc(L(c.city)) + '</p>' +
        '<p><small>' + esc(t('col_type')) + '</small><br>' + esc(L(COLLEGE_TYPES[c.type])) + '</p>' +
        '<p><small>' + esc(t('f_exam')) + '</small><br>' + esc(c.exam) + '</p>' + ext(c.url, t('visit')) + '</article>';
    }).join('') + '</div>';
  }
  V.colleges = function () {
    var f = F.colleges;
    var types = [['all', t('all')]].concat(Object.keys(COLLEGE_TYPES).map(function (k) { return [k, L(COLLEGE_TYPES[k])]; }));
    return hero(t('dir_title'), t('dir_lead')) + '<div class="wrap section">' +
      '<div class="filters card"><label class="search"><span class="sr">' + esc(t('col_search_label')) + '</span><input type="search" value="' + esc(f.q) + '" placeholder="🔍 ' + esc(t('col_search_label')) + '" data-input="col_q" aria-label="' + esc(t('col_search_label')) + '"></label>' +
      '<div class="frow"><span>' + esc(t('col_region')) + '</span>' + chips([['all', t('all')], ['hry', t('hry')], ['ind', t('india')]], f.region, 'col_region') + '</div>' +
      '<div class="frow"><span>' + esc(t('col_type')) + '</span>' + chips(types, f.type, 'col_type') + '</div></div>' +
      '<p class="muted dir-count" id="colcount" aria-live="polite"></p><div id="collist" aria-live="polite">' + listHTML() + '</div>' +
      '<div class="notice">' + esc(t('col_static_note')) + ' ' + esc(t('col_verify')) + ' ' + ext('https://admissions.highereduhry.ac.in', 'admissions.highereduhry.ac.in') + '</div></div>';
  };
  AC.col_q = function (el) {
    F.colleges.q = el.value;
    var box = document.getElementById('collist');
    if (box) box.innerHTML = listHTML();
  };
  AC.col_region = function (el) { F.colleges.region = el.getAttribute('data-v'); App.rerender(true); };
  AC.col_type = function (el) { F.colleges.type = el.getAttribute('data-v'); App.rerender(true); };
  AC.col_for = function (el) {
    F.colleges = { region: 'all', type: el.getAttribute('data-v'), q: '' };
    App.go('colleges');
  };
})();
