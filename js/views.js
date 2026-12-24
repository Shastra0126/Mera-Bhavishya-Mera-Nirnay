
/* =====================================================================
   VIEWS  — one function per page. Each returns an HTML string.
   Pages: home, tree, streams, careers, career/<id>, colleges, scholarships,
          calendar, links, about.   (Assessment pages live in assessment.js)
   ===================================================================== */
(function () {
  'use strict';
  var V = App.views, AC = App.actions, F = App.f;
  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    hi: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर']
  };
  function hero(eyebrow, title, lead, cls) {
    return '<section class="page-hero ' + (cls || '') + '"><div class="wrap"><span class="eyebrow">' + eyebrow + '</span><h1>' + title + '</h1>' + (lead ? '<p class="lead">' + lead + '</p>' : '') + '</div></section>';
  }
  function chipRow(items, current, act, extra) {
    return '<div class="chips" role="group">' + items.map(function (i) {
      return '<button type="button" class="chip' + (current === i[0] ? ' on' : '') + '" aria-pressed="' + (current === i[0]) + '" data-act="' + act + '" data-v="' + i[0] + '" ' + (extra || '') + '>' + i[1] + '</button>';
    }).join('') + '</div>';
  }
  function costTxt(n) { return ['', '₹ ' + t('c_low'), '₹₹ ' + t('c_mid'), '₹₹₹ ' + t('c_high')][n]; }
  function code(ri) { return ri.split('').map(function (x) { return '<b class="cdot" style="background:' + RIASEC[x].c + '" title="' + esc(L(RIASEC[x].name)) + '">' + x + '</b>'; }).join(''); }
  function leaves(n, set) { if (typeof n === 'string') set[n] = 1; else n.kids.forEach(function (k) { leaves(k, set); }); return set; }
  function leafCount(n) { return Object.keys(leaves(n, {})).length; }

  /* ------------------------------ HOME ------------------------------ */
  V.home = function () {
    var m = new Date().getMonth() + 1, n1 = (m % 12) + 1, n2 = (n1 % 12) + 1;
    var upcoming = CALENDAR.filter(function (r) { return r.m.length && (r.m.indexOf(m) > -1 || r.m.indexOf(n1) > -1 || r.m.indexOf(n2) > -1); }).slice(0, 3);
    var tiles = [['assess', '🧭', 'nav_assess', 'hm_t1'], ['detailed-tree', '🌳', 'nav_tree', 'hm_t2'], ['streams', '🔀', 'nav_streams', 'hm_t3'], ['careers', '💼', 'nav_careers', 'hm_t4'],
      ['colleges', '🏫', 'nav_colleges', 'hm_t5'], ['scholarships', '🎁', 'nav_sch', 'hm_t6'], ['calendar', '🗓️', 'nav_cal', 'hm_t7'], ['links', '🔗', 'nav_links', 'hm_t8']];
    var emerg = CAREERS.filter(function (c) { return c.tag && c.tag.indexOf('emerging') > -1; });
    var ask = App.A && App.A.step === 'done';
    return '<section class="hero"><div class="wrap hero-in"><div class="hero-copy"><span class="eyebrow">' + t('hm_eyebrow') + '</span>' +
      '<h1>' + t('hm_h1') + '</h1><p class="hero-gov">' + (App.lang === 'hi' ? 'हरियाणा सरकार' : 'Government of Haryana') + '</p><p class="lead">' + t('hm_lead') + '</p>' +
      '<div class="cta-row"><a class="btn btn-lg" href="#/assess">' + t('hm_cta1') + ' →</a>' + (ask ? '<a class="btn btn-ghost-light btn-lg" href="#/results">' + t('as_see_res') + '</a>' : '<a class="btn btn-ghost-light btn-lg" href="#/careers">' + t('hm_cta2') + '</a>') + '</div>' +
      '<ul class="trust"><li>✔ ' + t('hm_tr1') + '</li><li>✔ ' + t('hm_tr2') + '</li><li>✔ ' + t('hm_tr3') + '</li></ul></div>' +
      '<div class="hero-side"><figure class="home-tree-art"><img src="assets/images/ai-career-tree-hero-web.jpg" alt="' + esc(t('home_tree_image_alt')) + '"><figcaption>' + esc(t('ai_hero_label')) + '</figcaption></figure><p class="side-h">' + t('hm_where') + '</p>' +
      '<a class="gate g10" href="#/detailed-tree" data-act="tree_go" data-v="10"><span class="gate-n">10</span><span><b>' + t('hm_c10') + '</b><small>' + t('hm_c10d') + '</small></span><i>→</i></a>' +
      '<a class="gate g12" href="#/detailed-tree" data-act="tree_go" data-v="12"><span class="gate-n">12</span><span><b>' + t('hm_c12') + '</b><small>' + t('hm_c12d') + '</small></span><i>→</i></a>' +
      '<p class="quote">“' + t('quote') + '” <small>— ' + t('quote_by') + '</small></p></div></div></section>' +

      '<div class="wrap"><div class="stats">' +
      [[CAREERS.length, 'st_careers'], [COLLEGES.length, 'st_colleges'], [SCHOLARSHIPS.length, 'st_sch'], [LINKS.length, 'st_links']].concat([[2, 'st_langs']]).map(function (s) {
        return '<div><b>' + s[0] + '</b><span>' + t(s[1]) + '</span></div>'; }).join('') + '</div></div>' +

      '<section class="wrap section"><h2 class="sec-t">' + t('hm_find') + '</h2><div class="grid g4 tiles">' + tiles.map(function (x, i) {
        return '<a class="card tile t' + (i % 4) + '" href="#/' + x[0] + '"><span class="ico-tile">' + x[1] + '</span><h3>' + t(x[2]) + '</h3><p>' + t(x[3]) + '</p><span class="go">→</span></a>'; }).join('') + '</div></section>' +

      '<section class="wrap section"><div class="grid g3 home-actions"><a class="card goldcard sb" href="#/certificate"><span class="ico-tile">🎓</span><div><h3>' + t('hm_cert') + '</h3><p>' + t('hm_cert_p') + '</p></div></a>' +
      '<a class="card sb" href="#/gallery"><span class="ico-tile">🖼️</span><div><h3>' + t('home_gallery') + '</h3><p>' + t('home_gallery_p') + '</p></div></a>' +
      '<a class="card sb" href="#/feedback"><span class="ico-tile">📊</span><div><h3>' + t('home_feedback') + '</h3><p>' + t('home_feedback_p') + '</p></div></a></div></section>' +

      '<section class="band"><div class="wrap section"><h2 class="sec-t">' + t('hm_how') + '</h2><p class="muted">' + t('hm_how_p') + '</p><div class="grid g4">' +
      [['❤️', 'hw1', 'hw1d'], ['🧮', 'hw2', 'hw2d'], ['💰', 'hw3', 'hw3d'], ['🎯', 'hw4', 'hw4d']].map(function (x) {
        return '<div class="card how"><span class="ico-tile">' + x[0] + '</span><h3>' + t(x[1]) + '</h3><p>' + t(x[2]) + '</p></div>'; }).join('') + '</div>' +
      '<p class="cta-row"><a class="btn" href="#/assess">' + t('hm_cta1') + ' →</a></p></div></section>' +

      '<section class="wrap section"><div class="feature-art-grid">' +
      '<a class="card feature-art" href="#/detailed-tree"><img src="assets/images/ai-career-tree-hero-web.jpg" alt="' + esc(t('home_tree_image_alt')) + '"><div><span>' + esc(t('ai_hero_label')) + '</span><h3>' + esc(t('nav_tree')) + '</h3><p>' + esc(t('hm_t2')) + '</p><b>' + esc(t('tree_map_title')) + ' →</b></div></a>' +
      '<a class="card feature-art" href="#/colleges"><img src="assets/images/ai-colleges-web.jpg" alt="' + esc(t('home_colleges_image_alt')) + '"><div><span>' + esc(t('ai_hero_label')) + '</span><h3>' + esc(t('nav_colleges')) + '</h3><p>' + esc(t('hm_t5')) + '</p><b>' + esc(t('dir_title')) + ' →</b></div></a>' +
      '<a class="card feature-art" href="#/scholarships"><img src="assets/images/ai-scholarships-web.jpg" alt="' + esc(t('home_scholarships_image_alt')) + '"><div><span>' + esc(t('ai_hero_label')) + '</span><h3>' + esc(t('nav_sch')) + '</h3><p>' + esc(t('hm_t6')) + '</p><b>' + esc(t('sch_title')) + ' →</b></div></a></div></section>' +

      '<section class="wrap section"><div class="sec-head"><h2 class="sec-t">🚀 ' + t('hm_new') + '</h2><a class="more" href="#/careers" data-act="car_tag">' + t('see_all') + ' →</a></div><div class="hscroll">' +
      emerg.map(function (c) { return '<a class="card mini-c" href="#/career/' + c.id + '"><span class="ico-tile">' + c.ico + '</span><h4>' + L(c.name) + '</h4><p>' + esc(L(c.about).split('. ')[0]) + '.</p></a>'; }).join('') + '</div></section>' +

      '<section class="wrap section"><div class="grid g2"><div class="card"><div class="sec-head"><h3>🗓️ ' + t('hm_up') + '</h3><a class="more" href="#/calendar">' + t('see_all') + ' →</a></div>' +
      upcoming.map(function (r) { return '<div class="up"><b>' + L(r.exam) + '</b><span>' + t('apply_by') + ': ' + L(r.apply) + '</span></div>'; }).join('') + '</div>' +
      '<div class="card goldcard"><h3>🎁 ' + t('hm_money') + '</h3><p>' + t('hm_money_p') + '</p><a class="btn btn-light" href="#/scholarships">' + t('nav_sch') + ' →</a></div></div></section>';
  };
  AC.tree_go = function (el) { F.tree = el.getAttribute('data-v'); F.detailedClass = F.tree === '10' ? '10' : '12'; F.studioSelection = { kind: 'root', id: '' }; };
  AC.car_tag = function () { F.careers = { lv: 'all', st: 'all', q: '', tag: 'emerging' }; };

  /* ------------------------------ TREE ------------------------------ */
  function treeNode(n, depth, col, tk) {
    if (typeof n === 'string') {
      var c = byId(CAREERS, n); if (!c) return '';
      return '<li class="leaf-li"><a class="leaf" href="#/career/' + c.id + '"><span class="ico">' + c.ico + '</span><span class="lt"><b>' + L(c.name) + '</b><small>' + L(c.dur) + '</small></span></a></li>';
    }
    var key = tk + ':' + n.id, open = App.treeOpen[key], cc = n.c || col;
    return '<li class="node d' + depth + ' ' + (cc || '') + (open ? ' open' : '') + '"><div class="node-row"><button class="node-b" data-act="tnode" data-id="' + key + '" aria-expanded="' + !!open + '">' +
      '<span class="ico">' + n.ico + '</span><span class="nt"><b>' + L(n.name) + '</b>' + (n.note ? '<small>' + L(n.note) + '</small>' : '') + '</span><span class="cnt" title="' + t('tr_careers') + '">' + leafCount(n) + '</span><span class="chev" aria-hidden="true">▾</span></button>' +
      '<a class="node-more" href="#/branch/' + n.id + '/' + tk + '" aria-label="' + t('tr_details') + ': ' + esc(L(n.name)) + '">' + t('tr_details') + ' →</a></div>' +
      (open ? '<ul class="kids">' + n.kids.map(function (k) { return treeNode(k, depth + 1, cc, tk); }).join('') + '</ul>' : '') + '</li>';
  }
  V.tree = function () {
    var T = TREE[F.tree];
    return hero(t('nav_tree'), t('tr_title'), t('tr_lead')) + '<div class="wrap section">' +
      '<div class="tree-tools">' + chipRow([['10', t('cls_10')], ['12', t('cls_12')]], F.tree, 'tree_tab') +
      '<span><button class="btn btn-ghost sm" data-act="tree_all" data-v="1">' + t('expand') + '</button> <button class="btn btn-ghost sm" data-act="tree_all" data-v="0">' + t('collapse') + '</button></span></div>' +
      '<div class="tree-root"><div class="root-node"><span>🎓</span><b>' + L(T.name) + '</b></div><ul class="tree">' + T.kids.map(function (k) { return treeNode(k, 1, '', F.tree); }).join('') + '</ul></div>' +
      '<p class="muted center">' + t('tr_hint') + '</p></div>';
  };
  AC.tree_tab = function (el) { F.tree = el.getAttribute('data-v'); App.rerender(true); };
  AC.tnode = function (el) { var id = el.getAttribute('data-id'); App.treeOpen[id] = !App.treeOpen[id]; App.rerender(true); };
  AC.tree_all = function (el) {
    var on = el.getAttribute('data-v') === '1';
    (function walk(list) { list.forEach(function (n) { if (typeof n !== 'string') { App.treeOpen[F.tree + ':' + n.id] = on; walk(n.kids); } }); })(TREE[F.tree].kids);
    App.rerender(true);
  };

  /* ------------------------------ STREAMS ------------------------------ */
  var STREAMS = [
    { c: 'c-blue', ico: '🧪', b: [['pcm', 'PCM'], ['pcb', 'PCB']], name: { en: 'Science', hi: 'विज्ञान' },
      d: { en: 'Study of nature — matter, energy and life. Physics (matter & motion), Chemistry (how substances change), Maths (numbers & logic), Biology (living things).', hi: 'प्रकृति का अध्ययन — पदार्थ, ऊर्जा और जीवन। भौतिकी, रसायन, गणित (संख्या व तर्क), जीव विज्ञान (पौधों, जीवों व मानव शरीर का अध्ययन)।' },
      sub: [{ en: 'PCM → Engineering, Architecture, Computer/AI, Pilot, NDA (Air Force / Navy), Research', hi: 'PCM → इंजीनियरिंग, आर्किटेक्चर, कंप्यूटर/AI, पायलट, NDA (वायुसेना/नौसेना), रिसर्च' },
        { en: 'PCB → Doctor (MBBS/BDS/AYUSH), Nursing, Paramedical, Pharmacy, Agriculture, Biotech', hi: 'PCB → डॉक्टर (MBBS/BDS/आयुष), नर्सिंग, पैरामेडिकल, फ़ार्मेसी, कृषि, बायोटेक' },
        { en: 'PCMB → both doors open — more effort, more options', hi: 'PCMB → दोनों दरवाज़े खुले — मेहनत ज़्यादा, विकल्प भी ज़्यादा' }],
      tags: [{ en: 'Regular study needed', hi: 'रोज़ नियमित पढ़ाई ज़रूरी' }, { en: 'Choose if you like Maths / Biology', hi: 'गणित/जीवविज्ञान में रुचि हो तो चुनें' }] },
    { c: 'c-amber', ico: '📒', b: [['com', '']], name: { en: 'Commerce', hi: 'वाणिज्य' },
      d: { en: 'Trade, money and accounts. Accountancy (income-expense records), Business Studies (how business runs), Economics (money, markets and the economy), Maths.', hi: 'व्यापार, धन और हिसाब-किताब की पढ़ाई। अकाउंटेंसी, बिज़नेस स्टडीज़, अर्थशास्त्र (धन, बाज़ार व अर्थव्यवस्था), गणित।' },
      sub: [{ en: 'Next: B.Com, BBA, CA, CS, CMA, Banking, Insurance, Stock market, Fintech, own business', hi: 'आगे: B.Com, BBA, CA, CS, CMA, बैंकिंग, बीमा, स्टॉक-मार्केट, फ़िनटेक व स्वयं का व्यवसाय' }],
      tags: [{ en: 'Banking & finance world', hi: 'बैंक व फ़ाइनेंस की दुनिया' }, { en: 'Entrepreneurship', hi: 'उद्यमिता (अपना कारोबार)' }] },
    { c: 'c-magenta', ico: '📚', b: [['arts', '']], name: { en: 'Arts / Humanities', hi: 'कला / मानविकी' },
      d: { en: 'Study of people, society and ideas — History, Geography, Political Science, Psychology, Sociology, Languages, Music, Fine Arts, Physical Education.', hi: 'मनुष्य, समाज और विचारों की पढ़ाई — इतिहास, भूगोल, राजनीति विज्ञान, मनोविज्ञान, समाजशास्त्र, भाषाएँ, संगीत, ललित कला, शारीरिक शिक्षा।' },
      sub: [{ en: 'It is a myth that Arts is for weak students — lawyers, journalists, teachers, psychologists and civil servants (IAS / IPS / HCS) all come from here.', hi: 'यह धारणा ग़लत है कि कला कमज़ोर बच्चों की स्ट्रीम है — वकील, पत्रकार, शिक्षक, मनोवैज्ञानिक और सिविल सेवक (IAS/IPS/HCS) इसी स्ट्रीम से बनते हैं।' }],
      tags: [{ en: 'Strong base for UPSC / HCS', hi: 'UPSC/HCS की मज़बूत नींव' }, { en: 'Language & society', hi: 'भाषा व समाज में रुचि' }] },
    { c: 'c-teal', ico: '🔧', b: [['voc', '']], name: { en: 'Vocational / Skill', hi: 'व्यावसायिक / कौशल' },
      d: { en: 'Learn a trade along with school education — IT, retail, automotive, healthcare, agriculture and more, where available in your school.', hi: 'स्कूली शिक्षा के साथ हुनर सीखें — IT, रिटेल, ऑटोमोटिव, हेल्थकेयर, कृषि आदि, जहाँ आपके स्कूल में उपलब्ध हो।' },
      sub: [{ en: 'Combine with ITI, polytechnic or short-term courses for early employment.', hi: 'जल्दी रोज़गार हेतु ITI, पॉलिटेक्निक या शॉर्ट-टर्म कोर्स के साथ जोड़ें।' }],
      tags: [{ en: 'Learn + earn', hi: 'सीखें + कमाएँ' }] }
  ];
  V.streams = function () {
    var qs = ['sq1', 'sq2', 'sq3', 'sq4'];
    return hero(t('nav_streams'), t('stm_title'), t('stm_lead')) + '<div class="wrap section"><div class="grid g2">' + STREAMS.map(function (s) {
      return '<article class="card stream ' + s.c + '"><h3><span class="ico-tile">' + s.ico + '</span>' + L(s.name) + '</h3><p>' + L(s.d) + '</p><ul>' + s.sub.map(function (x) { return '<li>' + L(x) + '</li>'; }).join('') + '</ul><div class="minis">' + s.tags.map(function (x) { return '<span class="mini">' + L(x) + '</span>'; }).join('') + '</div>' +
        '<div class="card-actions">' + s.b.map(function (b) { return '<a class="btn btn-ghost sm" href="#/branch/' + b[0] + '/10">🌳 ' + t('explore_branch') + (b[1] ? ' — ' + b[1] : '') + ' →</a>'; }).join('') + '</div></article>';
    }).join('') + '</div>' +
      '<div class="card goldcard q4"><h3>❓ ' + t('stm_4q') + '</h3><div class="grid g2">' + qs.map(function (k, i) { return '<p><b>' + (i + 1) + '.</b> ' + t(k) + '</p>'; }).join('') + '</div></div>' +
      '<div class="notice">' + t('stm_warn') + '</div><p class="cta-row"><a class="btn" href="#/assess">' + t('hm_cta1') + ' →</a><a class="btn btn-ghost" href="#/detailed-tree">' + t('nav_tree') + '</a></p></div>';
  };

  /* ------------------------------ CAREERS ------------------------------ */
  function careerList() {
    var f = F.careers, q = f.q.trim().toLowerCase();
    var list = CAREERS.filter(function (c) {
      if (f.lv !== 'all' && c.lv.indexOf(f.lv) < 0) return false;
      if (f.st !== 'all' && c.st.indexOf(f.st) < 0 && c.st.indexOf('any') < 0) return false;
      if (f.tag && !(c.tag && c.tag.indexOf(f.tag) > -1)) return false;
      if (q && (c.name.en + ' ' + c.name.hi + ' ' + c.about.en + ' ' + c.about.hi + ' ' + c.exams.en).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    if (!list.length) return '<div class="card empty"><h3>' + t('none') + '</h3></div>';
    return '<div class="grid g3">' + list.map(function (c) {
      return '<a class="card car" href="#/career/' + c.id + '"><div class="car-h"><span class="ico-tile">' + c.ico + '</span><div><h3>' + L(c.name) + '</h3><small>' + L(c.dur) + '</small></div></div><p>' + L(c.about).split('. ')[0] + '.</p>' +
        '<div class="minis">' + c.lv.map(function (l) { return '<span class="mini lv">' + t('after') + ' ' + l + '</span>'; }).join('') + '<span class="mini">' + costTxt(c.cost) + '</span>' + (c.tag ? '<span class="mini new">🚀 ' + t('new26') + '</span>' : '') + '</div><div class="codes">' + code(c.ri) + '</div></a>';
    }).join('') + '</div>';
  }
  V.careers = function () {
    var f = F.careers;
    return hero(t('nav_careers'), t('car_title'), t('car_lead')) + '<div class="wrap section"><div class="filters card">' +
      '<label class="search"><span class="sr">' + t('search') + '</span><input type="search" id="cq" value="' + esc(f.q) + '" placeholder="🔍 ' + t('car_search') + '" data-input="car_q" aria-label="' + esc(t('search')) + '"></label>' +
      '<div class="frow"><span>' + t('level') + '</span>' + chipRow([['all', t('all')], ['10', t('after') + ' 10'], ['12', t('after') + ' 12']], f.lv, 'car_lv') + '</div>' +
      '<div class="frow"><span>' + t('stream') + '</span>' + chipRow([['all', t('all')], ['pcm', t('st_pcm')], ['pcb', t('st_pcb')], ['commerce', t('st_commerce')], ['arts', t('st_arts')]], f.st, 'car_st') + '</div>' +
      '<div class="frow"><span>' + t('filter') + '</span>' + chipRow([['', t('all')], ['emerging', '🚀 ' + t('new26')]], f.tag, 'car_tg') + '</div></div>' +
      '<div id="clist" aria-live="polite">' + careerList() + '</div></div>';
  };
  AC.car_q = function (el) { F.careers.q = el.value; document.getElementById('clist').innerHTML = careerList(); };
  AC.car_lv = function (el) { F.careers.lv = el.getAttribute('data-v'); App.rerender(true); };
  AC.car_st = function (el) { F.careers.st = el.getAttribute('data-v'); App.rerender(true); };
  AC.car_tg = function (el) { F.careers.tag = el.getAttribute('data-v'); App.rerender(true); };

  var CTYPE = { eng: ['engineering', 'cs-ai', 'cyber', 'space', 'architecture', 'ev-green', 'drone', 'polytechnic'], med: ['medicine', 'nursing', 'pharma', 'paramedical'], edu: ['teaching'], agri: ['agri-dairy'],
    mgmt: ['management', 'ca-cs', 'commerce-fin', 'entrepreneur'], law: ['law'], design: ['design-arts', 'avgc', 'media', 'hotel'], sci: ['science-research'], uni: ['civil-services', 'teaching', 'psych-social', 'commerce-fin', 'media'], other: ['iti', 'shortterm', 'sports', 'polytechnic'] };
  function collegeTypeFor(id) { for (var k in CTYPE) if (CTYPE[k].indexOf(id) > -1) return k; return 'all'; }

  V.career = function (a) {
    var c = byId(CAREERS, a[0]);
    if (!c) return '<div class="wrap section"><div class="card empty"><h2>' + t('none') + '</h2><a class="btn" href="#/careers">' + t('nav_careers') + '</a></div></div>';
    var rel = CAREERS.filter(function (x) { return x.id !== c.id && x.ri[0] === c.ri[0]; }).slice(0, 4);
    var fit = App.fitFor ? App.fitFor(c) : null;
    var facts = [['🎓', 'f_elig', L(c.elig)], ['⏱️', 'f_dur', L(c.dur)], ['📝', 'f_exam', L(c.exams)], ['💰', 'f_cost', costTxt(c.cost)], ['⏳', 'f_earn', c.earn + ' ' + t('yrs')], ['📍', 'f_loc', c.reloc ? t('may_move') : t('local_ok')]];
    return '<section class="page-hero career-hero"><div class="wrap"><a class="back" href="#/careers">← ' + t('nav_careers') + '</a><div class="ch"><span class="ico-tile xl">' + c.ico + '</span><div><h1>' + L(c.name) + '</h1><div class="minis light">' +
      c.lv.map(function (l) { return '<span class="mini">' + t('after') + ' ' + l + '</span>'; }).join('') + c.st.map(function (s) { return '<span class="mini">' + t('st_' + s) + '</span>'; }).join('') + (c.tag ? '<span class="mini">🚀 ' + t('new26') + '</span>' : '') + '</div></div></div></div></section>' +
      '<div class="wrap section detail"><div class="main-col"><div class="card"><h2>' + t('overview') + '</h2><p class="big">' + L(c.about) + '</p></div>' +
      '<div class="card"><h2>' + t('roadmap') + '</h2><ol class="road">' + L(c.path).map(function (s, i) { return '<li><span>' + (i + 1) + '</span>' + esc(s) + '</li>'; }).join('') + '</ol></div>' +
      '<div class="card"><h2>' + t('facts') + '</h2><div class="facts">' + facts.map(function (f) { return '<div><span class="fi">' + f[0] + '</span><small>' + t(f[1]) + '</small><b>' + esc(f[2]) + '</b></div>'; }).join('') + '</div></div></div>' +
      '<aside class="side-col">' + (fit ? '<div class="card goldcard"><h3>🎯 ' + t('your_fit') + '</h3><div class="bigfit">' + fit.prac + '%</div><p class="hint">' + t('fit_note') + '</p><div class="bar"><span class="bar-l">' + t('fit_int') + '</span><span class="bar-t"><i style="width:' + fit.i + '%"></i></span><b>' + fit.i + '%</b></div></div>' : '<div class="card"><h3>🎯 ' + t('your_fit') + '</h3><p>' + t('fit_none') + '</p><a class="btn sm" href="#/assess">' + t('hm_cta1') + '</a></div>') +
      '<div class="card"><h3>🧬 ' + t('holland') + '</h3><div class="codes lg">' + code(c.ri) + '</div><p class="hint">' + c.ri.split('').map(function (x) { return L(RIASEC[x].name).split(' — ')[0]; }).join(' · ') + '</p></div>' +
      '<div class="card"><h3>🔗 ' + t('official') + '</h3><ul class="linklist">' + c.links.map(function (l) { return '<li>' + ext(l[1], l[0]) + '</li>'; }).join('') + '</ul></div>' +
      (App.branchesFor ? App.branchesFor(c.id) : '') + '<div class="card"><h3>➡️ ' + t('explore') + '</h3><a class="btn btn-ghost block" href="#/career-card/' + c.id + '">🖨️ ' + t('result_full_card') + '</a><a class="btn btn-ghost block" href="#/colleges" data-act="col_for" data-v="' + collegeTypeFor(c.id) + '">🏫 ' + t('nav_colleges') + '</a><a class="btn btn-ghost block" href="#/scholarships">🎁 ' + t('nav_sch') + '</a><a class="btn btn-ghost block" href="#/calendar">🗓️ ' + t('nav_cal') + '</a></div></aside></div>' +
      (rel.length ? '<div class="wrap section"><h3 class="sec-s">' + t('related') + '</h3><div class="pills">' + rel.map(function (r) { return '<a class="pill" href="#/career/' + r.id + '">' + r.ico + ' ' + L(r.name) + '</a>'; }).join('') + '</div></div>' : '');
  };

  /* COLLEGES & SCHOOLS directory → see directory.js */

  /* ------------------------------ SCHOLARSHIPS ------------------------------ */
  V.scholarships = function () {
    var has = App.A && App.A.profile && App.A.profile.cls;
    var list = SCHOLARSHIPS.map(function (s) { return { s: s, m: App.matchSch(s) }; });
    if (F.sch.mine && has) list = list.filter(function (x) { return x.m.score > 0; });
    list.sort(function (a, b) { return (b.m ? b.m.score : 0) - (a.m ? a.m.score : 0); });
    return hero(t('nav_sch'), t('sch_title'), t('sch_lead')) + '<div class="wrap section">' +
      (has ? '<div class="card tog"><span>' + t('sch_mine_t') + '</span>' + chipRow([[false, t('all')], [true, t('sch_mine')]].map(function (x) { return [String(x[0]), x[1]]; }), String(F.sch.mine), 'sch_tog') + '</div>' :
        '<div class="notice">' + t('sch_hint') + ' <a href="#/assess">' + t('hm_cta1') + ' →</a></div>') +
      '<div class="grid g2">' + list.map(function (x) {
        var s = x.s, m = x.m;
        return '<article class="card sch' + (m && m.score > 1 ? ' hi' : '') + '"><div class="sch-h"><h3>' + L(s.name) + '</h3>' + (m && m.score > 0 ? '<span class="badge">' + t('likely') + '</span>' : '') + '</div><p>' + L(s.who) + '</p>' +
          (m && m.reasons.length ? '<div class="minis">' + m.reasons.map(function (k) { return '<span class="mini ok">✓ ' + t(k) + '</span>'; }).join('') + (m.later ? '<span class="mini">' + t('sm_later') + '</span>' : '') + '</div>' : '') +
          (s.url ? '<p>' + ext(s.url, s.site) + '</p>' : '<p><small>' + t('ask_inst') + '</small></p>') + '</article>';
      }).join('') + '</div>' +
      '<div class="grid g2 sch-b"><div class="card"><h3>📋 ' + t('sch_rules') + '</h3><ul class="ticks">' + SCH_RULES[App.lang].map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card"><h3>🏦 ' + t('loan_t') + '</h3><p>' + t('loan_p') + '</p>' + ext('https://www.vidyalakshmi.co.in', 'vidyalakshmi.co.in') + '</div></div>' +
      '<div class="notice">' + t('sch_note') + ' ' + ext('https://scholarships.gov.in', 'scholarships.gov.in') + '</div></div>';
  };
  AC.sch_tog = function (el) { F.sch.mine = el.getAttribute('data-v') === 'true'; App.rerender(true); };

  /* ------------------------------ CALENDAR ------------------------------ */
  V.calendar = function () {
    var m = new Date().getMonth() + 1;
    return hero(t('nav_cal'), t('cal_title'), t('cal_lead')) + '<div class="wrap section"><div class="card tbl-card"><table class="tbl"><thead><tr><th>' + t('cal_month') + '</th><th>' + t('cal_exam') + '</th><th>' + t('cal_apply') + '</th><th>' + t('cal_site') + '</th></tr></thead><tbody>' +
      CALENDAR.map(function (r) {
        var now = r.m.indexOf(m) > -1;
        var mon = r.m.length ? (r.m.length === 1 ? MONTHS[App.lang][r.m[0] - 1] : MONTHS[App.lang][r.m[0] - 1] + ' – ' + MONTHS[App.lang][r.m[r.m.length - 1] - 1]) : t('cal_year');
        return '<tr' + (now ? ' class="now"' : '') + '><td data-l="' + t('cal_month') + '"><b>' + mon + '</b>' + (now ? ' <span class="badge">' + t('cal_now') + '</span>' : '') + '</td><td data-l="' + t('cal_exam') + '">' + L(r.exam) + '</td><td data-l="' + t('cal_apply') + '">' + L(r.apply) + '</td><td data-l="' + t('cal_site') + '">' + r.site.map(function (s) { return ext(s[1], s[0]); }).join('<br>') + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<h2 class="sec-t">' + t('tl_title') + '</h2><div class="timeline">' + TIMELINE.map(function (x, i) { return '<div class="tl"><span>' + (i + 1) + '</span><h4>' + L(x.t) + '</h4><p>' + L(x.d) + '</p></div>'; }).join('') + '</div>' +
      '<div class="notice">' + t('cal_note') + '</div></div>';
  };

  /* ------------------------------ LINKS ------------------------------ */
  V.links = function () {
    var groups = [['all', t('all')], ['exam', t('lg_exam')], ['job', t('lg_job')], ['learn', t('lg_learn')], ['money', t('lg_money')]];
    var list = LINKS.filter(function (l) { return F.links === 'all' || l.g === F.links; });
    return hero(t('nav_links'), t('lnk_title'), t('lnk_lead')) + '<div class="wrap section"><div class="filters card"><div class="frow">' + chipRow(groups, F.links, 'lnk_g') + '</div></div><div class="grid g3">' +
      list.map(function (l) {
        var host = l.url.replace(/^https?:\/\/(www\.)?/, '');
        return '<a class="card linkcard" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer"><span class="ico-tile">' + l.ico + '</span><div><b>' + L(l.name) + '</b><small>' + esc(host) + ' ↗</small></div><span class="sr">(' + t('newtab') + ')</span></a>';
      }).join('') + '</div><div class="card rules"><h3>🏆 ' + t('rules_t') + '</h3><ol>' + ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'r10'].map(function (k) { return '<li>' + t(k) + '</li>'; }).join('') + '</ol></div></div>';
  };
  AC.lnk_g = function (el) { F.links = el.getAttribute('data-v'); App.rerender(true); };

  /* ------------------------------ ABOUT ------------------------------ */
  V.about = function () {
    return hero(t('nav_about'), t('ab_title'), t('ab_lead')) + '<div class="wrap section"><div class="grid g2"><div class="card"><h3>🏛️ ' + t('ab_init') + '</h3><p>' + t('ab_init_p') + '</p></div>' +
      '<div class="card"><h3>🔒 ' + t('about_priv_t') + '</h3><p>' + t('about_priv_p') + '</p></div>' +
      '<div class="card"><h3>♿ ' + t('ab_a11y') + '</h3><p>' + t('ab_a11y_p') + '</p></div>' +
      '<div class="card"><h3>🔬 ' + t('rs_t') + '</h3><ul>' + ['rs_1', 'rs_2', 'rs_3', 'rs_4', 'rs_5'].map(function (k) { return '<li>' + t(k) + '</li>'; }).join('') + '</ul><p class="note">' + t('rs_note') + '</p></div></div>' +
      '<div class="notice">' + t('disc') + '</div></div>';
  };
})();




/* =====================================================================
   BRANCH PAGE  —  #/branch/<id>/<10|12>
   Every box of the Career Tree opens here: what the branch is, what you study, who can enter,
   exams, advice, the sub-branches inside it and a table of ALL careers under it.
   Text comes from data/branches.js; structure from data/tree.js; careers from data/careers.js.
   ===================================================================== */
(function () {
  'use strict';
  var V = App.views, F = App.f;

  function findPath(list, id, acc) {
    for (var i = 0; i < list.length; i++) {
      var n = list[i]; if (typeof n === 'string') continue;
      var p = acc.concat([n]);
      if (n.id === id) return p;
      var r = findPath(n.kids, id, p); if (r) return r;
    }
    return null;
  }
  function careersOf(n, seen, out) {                     // every career under a node, in order, no repeats
    (typeof n === 'string' ? [n] : n.kids).forEach(function (k) {
      if (typeof k === 'string') { if (!seen[k]) { seen[k] = 1; var c = byId(CAREERS, k); if (c) out.push(c); } } else careersOf(k, seen, out);
    });
    return out;
  }
  function subBranches(n) { return n.kids.filter(function (k) { return typeof k !== 'string'; }); }
  function costTxt(n) { return ['', '₹ ' + t('c_low'), '₹₹ ' + t('c_mid'), '₹₹₹ ' + t('c_high')][n]; }
  function list(a) { return '<ul class="ticks">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }

  /* where does this career sit in the trees?  (used on the career page) */
  App.branchesFor = function (cid) {
    var out = '';
    ['10', '12'].forEach(function (tk) {
      var rows = [];
      (function walk(list, trail) {
        list.forEach(function (n) {
          if (typeof n === 'string') { if (n === cid) rows.push(trail); return; }
          walk(n.kids, trail.concat([n]));
        });
      })(TREE[tk].kids, []);
      var seen = {};
      rows.forEach(function (trail) {
        var key = trail.map(function (n) { return n.id; }).join('>'); if (seen[key]) return; seen[key] = 1;
        out += '<li><b class="cls-tag">' + t('after') + ' ' + tk + '</b> ' + trail.map(function (n, i) {
          return '<a href="#/branch/' + n.id + '/' + tk + '">' + n.ico + ' ' + esc(L(n.name)) + '</a>';
        }).join(' <span aria-hidden="true">›</span> ') + '</li>';
      });
    });
    return out ? '<div class="card"><h3>🌳 ' + t('br_where') + '</h3><ul class="trails">' + out + '</ul></div>' : '';
  };

  V.branch = function (args) {
    var id = args[0], tk = args[1], path = null;
    if (TREE[tk]) path = findPath(TREE[tk].kids, id, []);
    if (!path) { tk = F.tree; path = findPath(TREE[tk].kids, id, []); }
    if (!path) { tk = tk === '10' ? '12' : '10'; path = findPath(TREE[tk].kids, id, []); }
    if (!path) return '<div class="wrap section"><div class="card empty"><h2>' + t('none') + '</h2><a class="btn" href="#/detailed-tree">' + t('nav_tree') + '</a></div></div>';
    F.tree = tk;
    var n = path[path.length - 1], B = window.BRANCHES[id] || {}, parent = path.length > 1 ? path[path.length - 2] : null;
    var careers = careersOf(n, {}, []), subs = subBranches(n), done = App.A && App.A.step === 'done';
    var siblings = (parent ? parent.kids : TREE[tk].kids).filter(function (k) { return typeof k !== 'string' && k.id !== id; });

    var crumbs = '<nav class="crumbs" aria-label="' + t('br_crumb') + '"><a href="#/detailed-tree" data-act="tree_go" data-v="' + tk + '">🌳 ' + t('nav_tree') + '</a><span>›</span><a href="#/detailed-tree" data-act="tree_go" data-v="' + tk + '">' + esc(L(TREE[tk].name)) + '</a>' +
      path.map(function (p, i) { return '<span>›</span>' + (i < path.length - 1 ? '<a href="#/branch/' + p.id + '/' + tk + '">' + esc(L(p.name)) + '</a>' : '<b aria-current="page">' + esc(L(p.name)) + '</b>'); }).join('') + '</nav>';

    var html = '<section class="page-hero branch-hero ' + (path[0].c || '') + '"><div class="wrap">' + crumbs + '<h1><span class="ico-tile big-ico">' + n.ico + '</span> ' + esc(L(n.name)) + '</h1>' +
      (n.note ? '<p class="lead">' + esc(L(n.note)) + '</p>' : '') + '</div></section><div class="wrap section"><div class="detail"><div class="main-col">';

    if (B.d) html += '<div class="card"><h2>' + t('br_about') + '</h2><p class="big">' + esc(L(B.d)) + '</p></div>';
    html += '<div class="grid g2">' +
      (B.study ? '<div class="card"><h3>📖 ' + t('br_study') + '</h3>' + list(B.study[App.lang] || B.study.en) + '</div>' : '') +
      (B.elig ? '<div class="card"><h3>✅ ' + t('br_elig') + '</h3><p>' + esc(L(B.elig)) + '</p></div>' : '') +
      (B.exams ? '<div class="card"><h3>📝 ' + t('br_exams') + '</h3><p>' + esc(L(B.exams)) + '</p></div>' : '') +
      (B.tip ? '<div class="card goldcard"><h3>💡 ' + t('br_tip') + '</h3><p>' + esc(L(B.tip)) + '</p></div>' : '') + '</div>';

    if (subs.length) {
      html += '<h2 class="sec-t">🌿 ' + t('br_inside') + ' (' + subs.length + ')</h2><div class="grid g2 branch-grid">' + subs.map(function (k) {
        var kb = window.BRANCHES[k.id] || {}, cs = careersOf(k, {}, []);
        return '<a class="card branch-card ' + (k.c || path[0].c || '') + '" href="#/branch/' + k.id + '/' + tk + '"><div class="car-h"><span class="ico-tile">' + k.ico + '</span><div><h3>' + esc(L(k.name)) + '</h3><small>' + cs.length + ' ' + t('tr_careers') + '</small></div></div>' +
          '<p>' + esc(L(k.note || (kb.d ? { en: kb.d.en.split('. ')[0] + '.', hi: kb.d.hi.split('। ')[0] + '।' } : ''))) + '</p>' +
          '<div class="pills">' + cs.slice(0, 4).map(function (c) { return '<span class="pill">' + c.ico + ' ' + esc(L(c.name)) + '</span>'; }).join('') + (cs.length > 4 ? '<span class="pill">+' + (cs.length - 4) + '</span>' : '') + '</div><span class="go">' + t('tr_details') + ' →</span></a>';
      }).join('') + '</div>';
    }

    html += '<h2 class="sec-t">💼 ' + t('br_all') + ' (' + careers.length + ')</h2><p class="muted">' + t('br_all_p') + '</p><div class="grid g2 br-careers">' + careers.map(function (c) {
      var fit = done ? App.fitFor(c) : null;
      return '<a class="card car" href="#/career/' + c.id + '"><div class="car-h"><span class="ico-tile">' + c.ico + '</span><div><h3>' + esc(L(c.name)) + '</h3><small>' + esc(L(c.dur)) + '</small></div></div><p>' + esc(L(c.about).split('. ')[0]) + '.</p>' +
        '<p class="mini-row"><small>' + t('f_elig') + '</small> ' + esc(L(c.elig)) + '</p><p class="mini-row"><small>' + t('f_exam') + '</small> ' + esc(L(c.exams)) + '</p>' +
        '<div class="minis"><span class="mini">' + costTxt(c.cost) + '</span><span class="mini">⏳ ' + (c.earn <= 1 ? '≤1' : c.earn) + ' ' + t('yrs') + '</span>' + (fit ? '<span class="mini ok">🎯 ' + t('your_fit') + ' ' + fit.prac + '%</span>' : '') + '</div><span class="go">' + t('br_read') + ' →</span></a>';
    }).join('') + '</div>';

    if (careers.length > 1) {
      html += '<div class="card tbl-card"><h3>📊 ' + t('br_compare') + '</h3><table class="tbl"><thead><tr><th>' + t('br_career') + '</th><th>' + t('f_dur') + '</th><th>' + t('f_elig') + '</th><th>' + t('f_exam') + '</th><th>' + t('f_cost') + '</th></tr></thead><tbody>' +
        careers.map(function (c) {
          return '<tr><td data-l="' + t('br_career') + '"><a href="#/career/' + c.id + '"><b>' + c.ico + ' ' + esc(L(c.name)) + '</b></a></td><td data-l="' + t('f_dur') + '">' + esc(L(c.dur)) + '</td><td data-l="' + t('f_elig') + '">' + esc(L(c.elig)) + '</td><td data-l="' + t('f_exam') + '">' + esc(L(c.exams)) + '</td><td data-l="' + t('f_cost') + '">' + costTxt(c.cost) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    html += '</div><aside class="side-col">' +
      '<div class="card"><h3>🧭 ' + t('br_here') + '</h3><div class="facts one"><div><small>' + t('br_n_sub') + '</small><b>' + subs.length + '</b></div><div><small>' + t('br_n_car') + '</small><b>' + careers.length + '</b></div></div>' +
      (parent ? '<a class="btn btn-ghost block" href="#/branch/' + parent.id + '/' + tk + '">↑ ' + esc(L(parent.name)) + '</a>' : '') +
      '<a class="btn btn-ghost block" href="#/detailed-tree" data-act="tree_go" data-v="' + tk + '">🌳 ' + t('br_back') + '</a></div>' +
      (siblings.length ? '<div class="card"><h3>🔀 ' + t('br_sib') + '</h3><div class="pills">' + siblings.map(function (k) { return '<a class="pill" href="#/branch/' + k.id + '/' + tk + '">' + k.ico + ' ' + esc(L(k.name)) + '</a>'; }).join('') + '</div></div>' : '') +
      '<div class="card"><h3>➡️ ' + t('explore') + '</h3><a class="btn btn-ghost block" href="#/colleges">🏫 ' + t('nav_colleges') + '</a><a class="btn btn-ghost block" href="#/scholarships">🎁 ' + t('nav_sch') + '</a><a class="btn btn-ghost block" href="#/calendar">🗓️ ' + t('nav_cal') + '</a>' +
      (done ? '' : '<a class="btn block" href="#/assess">🧭 ' + t('hm_cta1') + '</a>') + '</div></aside></div></div>';
    return html;
  };
})();


/* =====================================================================
   CERTIFICATE  —  #/certificate
   The student types name, class and school; the page builds a 2-page A4 certificate
   (page 1 = front: certificate of participation, page 2 = back: personal career profile)
   for DOUBLE-SIDED printing on ONE sheet.
   The name / school typed here are used ONLY to draw the page. They are never saved or sent anywhere.
   ===================================================================== */
(function () {
  'use strict';
  var V = App.views, AC = App.actions, F = App.f;
  F.cert = F.cert || { name: '', cls: '', school: '', date: '' };
  var EMBLEM = window.EMBLEM;

  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function fmtDate(iso) {
    var p = (iso || today()).split('-'), M = { en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], hi: ['जन॰', 'फ़र॰', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुल॰', 'अग॰', 'सित॰', 'अक्टू॰', 'नव॰', 'दिस॰'] };
    return +p[2] + ' ' + M[App.lang][+p[1] - 1] + ' ' + p[0];
  }
  var BI = function (en, hi) { return '<span class="bi"><span class="en">' + en + '</span><span class="hi" lang="hi">' + hi + '</span></span>'; };

  /* ---------------------------- page 1: front ---------------------------- */
  function front(c, R) {
    var name = esc(c.name.trim()) || '<span class="ph">' + esc(t('cert_ph_name')) + '</span>', school = esc(c.school.trim()) || '<span class="ph">' + esc(t('cert_ph_school')) + '</span>';
    var chosenClass = c.cls || R.cls || (App.A && App.A.profile && App.A.profile.cls) || '10';
    var cl = chosenClass === '12' ? { en: 'Class 12', hi: 'कक्षा 12' } : { en: 'Class 10', hi: 'कक्षा 10' };
    var code = R.r.code.split('').map(function (x) { return '<span class="rc" style="background:' + RIASEC[x].c + '"><b>' + x + '</b>' + esc(L(RIASEC[x].name).split(' — ')[0]) + '</span>'; }).join('');
    return '<div class="sheet front"><div class="frame"><i class="cn tl"></i><i class="cn tr"></i><i class="cn bl"></i><i class="cn br"></i></div>' +
      '<img class="wm" src="' + EMBLEM + '" alt="">' +
      '<div class="inner">' +
      '<header class="ch"><img src="' + EMBLEM + '" alt="" class="em"><div class="gov"><b lang="hi">हरियाणा सरकार</b><b>Government of Haryana</b></div></header>' +
      '<p class="prog"><span lang="hi">मेरा भविष्य, मेरा निर्णय</span> · Career Guidance Programme</p>' +
      '<div class="rule"><span>✦</span></div>' +
      '<h1 class="ct"><span lang="hi">सहभागिता प्रमाण-पत्र</span><small>CERTIFICATE OF PARTICIPATION</small></h1>' +
      '<p class="cert-that">' + BI('This is to certify that', 'प्रमाणित किया जाता है कि') + '</p>' +
      '<div class="cname">' + name + '</div>' +
      '<p class="cmeta"><b>' + cl.en + ' / <span lang="hi">' + cl.hi + '</span></b></p><p class="cschool">' + school + '</p>' +
      '<p class="cbody en">has successfully completed the <b>Career Assessment</b> — Interests, Aptitude, Learning Style and Personal Situation — and has received a personalised career profile to help in choosing the right stream, course and career.</p>' +
      '<p class="cbody hi" lang="hi">ने <b>करियर आकलन</b> — रुचि, अभिरुचि, सीखने की शैली व व्यक्तिगत परिस्थिति — सफलतापूर्वक पूरा किया है तथा सही स्ट्रीम, कोर्स व करियर चुनने हेतु अपनी व्यक्तिगत करियर प्रोफ़ाइल प्राप्त की है।</p>' +
      '<div class="rcode"><span class="lbl">' + BI('My interest code', 'मेरा रुचि-कोड') + '</span>' + code + '</div>' +
      '<div class="sigs"><div><i></i>' + BI('Career Guidance Teacher', 'करियर मार्गदर्शन शिक्षक') + '</div><div class="seal"><span>' + BI('School seal', 'विद्यालय मुहर') + '</span></div><div><i></i>' + BI('Principal', 'प्रधानाचार्य') + '</div></div>' +
      '<p class="cdate">' + BI('Date', 'दिनांक') + ': <b>' + fmtDate(c.date) + '</b></p>' +
      '<p class="cfoot">' + BI('This certificate recognises participation. It is guidance, not an examination result or a qualification.', 'यह प्रमाण-पत्र सहभागिता का है। यह मार्गदर्शन है, परीक्षा-परिणाम या शैक्षिक योग्यता नहीं।') + '</p>' +
      '</div></div>';
  }

  /* ---------------------------- page 2: back ---------------------------- */
  function bar(label, pct, col) { return '<div class="pb"><span>' + esc(label) + '</span><i><u style="width:' + Math.max(4, pct) + '%;background:' + col + '"></u></i><b>' + pct + '%</b></div>'; }
  function careerRow(s, kind) {
    var c = s.c, v = Math.round(kind === 'prac' ? s.prac : s.dream);
    return '<li><span class="ci">' + c.ico + '</span><div><b>' + esc(L(c.name)) + '</b><small>' + esc(L(c.dur)) + ' · ' + ['', '₹', '₹₹', '₹₹₹'][c.cost] + '</small></div><em>' + v + '%</em></li>';
  }
  function back(c, R) {
    var r = R.r, ls = R.ls, cls = c.cls || R.cls || (App.A && App.A.profile && App.A.profile.cls) || '10';
    var name = esc(c.name.trim()) || '—', school = esc(c.school.trim());
    var top3 = r.order.slice(0, 3).map(function (x) {
      return '<div class="t3"><b style="background:' + RIASEC[x].c + '">' + x + '</b><div><strong>' + esc(L(RIASEC[x].name)) + '</strong><span>' + esc(L(RIASEC[x].d)) + '</span></div></div>';
    }).join('');
    var apt = Object.keys(r.apt).map(function (k) { return bar(L(APTITUDE_NAMES[k]), r.apt[k], '#2b6cd4'); }).join('');
    var steps = (R.cls === '10' ? ['ns10_1', 'ns10_2', 'ns10_3', 'ns10_4'] : ['ns12_1', 'ns12_2', 'ns12_3', 'ns12_4']).map(function (k) { return '<li>' + esc(t(k)) + '</li>'; }).join('');
    var sch = R.sch.slice(0, 3).map(function (x) { return '<li>' + esc(L(x.s.name)) + (x.s.site ? ' <small>(' + esc(x.s.site) + ')</small>' : '') + '</li>'; }).join('');
    var streamLine = R.cls === '10' && R.streams && R.streams.length ? '<div class="strm">🛤️ <b>' + esc(t('res_stream')) + ':</b> ' + esc(t('st_' + R.streams[0])) + (R.streams[1] ? ' / ' + esc(t('st_' + R.streams[1])) : '') + '</div>' : (R.cls === '12' && App.A.profile && App.A.profile.stream ? '<div class="strm">🛤️ <b>' + esc(t('res_stream')) + ':</b> ' + esc(t('st_' + App.A.profile.stream)) + '</div>' : '');
    var sites = ['scholarships.gov.in', 'nta.ac.in', 'ncs.gov.in', 'swayam.gov.in', 'digilocker.gov.in', 'vidyalakshmi.co.in'];
    return '<div class="sheet back"><div class="inner">' +
      '<header class="bh"><img src="' + EMBLEM + '" alt="" class="em"><div class="bt"><h2>' + BI('My Career Profile', 'मेरी करियर प्रोफ़ाइल') + '</h2><p>' + t('site_title') + '</p></div>' +
      '<div class="who"><b>' + name + '</b><span>' + esc(L(cls === '12' ? { en: 'Class 12', hi: 'कक्षा 12' } : { en: 'Class 10', hi: 'कक्षा 10' })) + (school ? ' · ' + school : '') + '</span></div></header>' +
      '<div class="b-grid">' +
      '<section class="bx"><h3>🧬 ' + esc(t('res_int')) + '</h3><div class="rw"><div class="rdr">' + App.radarSvg(r) + '</div><div class="t3s">' + top3 + '</div></div></section>' +
      '<section class="bx"><h3>🧮 ' + esc(t('res_apt')) + '</h3>' + apt + '<h3 class="mt">' + ls.ico + ' ' + esc(t('res_learn')) + ': ' + esc(L(ls.name)) + '</h3><p class="sm">' + esc(L(ls.tip)) + '</p></section>' +
      '</div>' + streamLine +
      '<div class="b-grid">' +
      '<section class="bx"><h3>⭐ ' + esc(t('res_dream')) + '</h3><ul class="cl">' + R.dream.map(function (s) { return careerRow(s, 'dream'); }).join('') + '</ul></section>' +
      '<section class="bx"><h3>🎯 ' + esc(t('res_prac')) + '</h3><ul class="cl">' + R.prac.map(function (s) { return careerRow(s, 'prac'); }).join('') + '</ul></section>' +
      '</div><div class="b-grid">' +
      '<section class="bx"><h3>✅ ' + esc(t('res_next')) + '</h3><ol class="sm-l">' + steps + '</ol></section>' +
      '<section class="bx"><h3>🎁 ' + esc(t('res_sch')) + '</h3><ul class="sm-l">' + (sch || '<li>' + esc(t('sch_hint')) + '</li>') + '</ul><h3 class="mt">🔗 ' + esc(t('nav_links')) + '</h3><p class="sites">' + sites.join(' · ') + '</p></section>' +
      '</div><p class="bfoot">' + esc(t('res_disc')) + '</p></div></div>';
  }

  /* ---------------------------- page ---------------------------- */
  V.certificate = function () {
    var R = App.report(), c = F.cert;
    if (!c.cls) c.cls = (App.A && App.A.profile && App.A.profile.cls) || '10';
    if (!c.date) c.date = today();
    var html = '<section class="page-hero no-print"><div class="wrap"><span class="eyebrow">' + t('cert_eyebrow') + '</span><h1>' + t('cert_title') + '</h1><p class="lead">' + t('cert_lead') + '</p></div></section>';
    if (!R) return html + '<div class="wrap section no-print"><div class="card empty"><h2>' + t('res_none') + '</h2><p>' + t('cert_need') + '</p><a class="btn" href="#/assess">' + t('as_begin') + ' →</a></div></div>';
    html += '<div class="wrap section cert-ui no-print"><div class="grid g2 cert-top"><form class="card" id="certform" autocomplete="off" onsubmit="return false">' +
      '<h2>✍️ ' + t('cert_details') + '</h2>' +
      '<label class="fld"><span>' + t('cert_name') + ' *</span><input data-input="ct_f" data-k="name" maxlength="60" value="' + esc(c.name) + '" placeholder="' + esc(t('cert_ph_name')) + '" id="ct_name"></label>' +
      '<label class="fld"><span>' + t('cert_class') + ' *</span><select data-input="ct_f" data-k="cls"><option value="10"' + (c.cls === '10' ? ' selected' : '') + '>' + t('cls_10') + '</option><option value="12"' + (c.cls === '12' ? ' selected' : '') + '>' + t('cls_12') + '</option></select></label>' +
      '<label class="fld"><span>' + t('cert_school') + ' *</span><input data-input="ct_f" data-k="school" maxlength="120" value="' + esc(c.school) + '" placeholder="' + esc(t('cert_ph_school')) + '" id="ct_school"></label>' +
      '<label class="fld"><span>' + t('cert_date') + '</span><input type="date" data-input="ct_f" data-k="date" value="' + esc(c.date) + '" max="' + today() + '"></label>' +
      '<p class="hint">🔒 ' + t('priv_certificate_p') + '</p></form>' +
      '<div class="card print-help"><h2>🖨️ ' + t('cert_print_t') + '</h2><ol class="ticks num"><li>' + t('cert_p1') + '</li><li>' + t('cert_p2') + '</li><li>' + t('cert_p3') + '</li><li>' + t('cert_p4') + '</li></ol>' +
      '<p class="cta-row"><button class="btn btn-lg" data-act="ct_print" data-v="both">🖨 ' + t('cert_print') + '</button></p>' +
      '<p class="hint">' + t('cert_single') + '</p><p class="cta-row"><button class="btn btn-ghost sm" data-act="ct_print" data-v="front">' + t('cert_only_f') + '</button><button class="btn btn-ghost sm" data-act="ct_print" data-v="back">' + t('cert_only_b') + '</button></p></div></div>' +
      '<h2 class="sec-t">👁 ' + t('cert_preview') + '</h2></div>' +
      '<div class="sheets-wrap"><div class="sheet-box"><div class="sheet-lbl no-print">' + t('cert_front') + '</div><div id="ct_front">' + front(c, R) + '</div></div>' +
      '<div class="sheet-box"><div class="sheet-lbl no-print">' + t('cert_back') + '</div><div id="ct_back">' + back(c, R) + '</div></div></div>';
    return html;
  };

  function scale() {
    var w = document.documentElement.clientWidth - 32, s = Math.min(1, w / 793.7);
    document.documentElement.style.setProperty('--sc', s.toFixed(4));
  }
  App.after = App.after || {};
  App.after.certificate = function () { scale(); };
  window.addEventListener('resize', scale);

  function redraw() {
    var R = App.report(), c = F.cert, f = document.getElementById('ct_front'), b = document.getElementById('ct_back');
    if (R && f && b) { f.innerHTML = front(c, R); b.innerHTML = back(c, R); }
  }
  AC.ct_f = function (el) {
    F.cert[el.getAttribute('data-k')] = el.value;
    redraw();
  };
  AC.ct_print = function (el) {
    var which = el.getAttribute('data-v'), c = F.cert;
    if (!c.name.trim()) { var n = document.getElementById('ct_name'); if (n) { n.focus(); n.classList.add('bad'); } return; }
    var cls = which === 'front' ? 'print-front' : which === 'back' ? 'print-back' : '';
    if (cls) document.body.classList.add(cls);
    document.body.classList.add('printing-cert');
    setTimeout(function () { window.print(); }, 50);
    var clean = function () { document.body.classList.remove('print-front', 'print-back', 'printing-cert'); window.removeEventListener('afterprint', clean); };
    window.addEventListener('afterprint', clean);
  };
})();

