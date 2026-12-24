/* Illustrated Career Growth Tree, focused detail panel, classroom mode and A4 card studio. */
(function () {
  'use strict';
  var V = App.views, AC = App.actions, F = App.f;
  var BI = function (hi, en) { return App.lang === 'hi' ? hi : en; }; /* new studio copy is authored Hindi-first */
  var TV = window.TreeVisuals;
  F.detailedClass = F.detailedClass === '10' ? '10' : '12';
  F.studioSelection = { kind: 'root', id: '' };
  F.studioView = 'map';
  F.studioQuery = '';
  F.classroom = false;
  F.cardClass = '10';
  F.cardCareer = 'polytechnic';
  F.cardName = '';
  F.cardSchool = '';
  F.cardGoal = '';
  F.cardUseFit = true;

  function art(name, color, label) { return TV.art(name, color || '#771d1d', label || ''); }
  function icon(name) { return TV.icon(name); }
  var COLOR_INKS = { maroon: '#771d1d', blue: '#245b8f', green: '#226b45', gold: '#946000', orange: '#a84c00', purple: '#713c83', teal: '#176c66' };
  function inkColor(c) { return COLOR_INKS[c] || c || '#771d1d'; }
  function arr(o) { return o ? (o[App.lang] || o.en || []) : []; }
  function text(o) { return o ? (o[App.lang] || o.en || '') : ''; }
  function cost(n) { return ['', '₹ ' + t('c_low'), '₹₹ ' + t('c_mid'), '₹₹₹ ' + t('c_high')][n] || ''; }
  function uniq(list) { return list.filter(function (x, i) { return list.indexOf(x) === i; }); }
  function classData(cls) { return window.TREE_STUDIO['class' + (cls === '10' ? '10' : '12')]; }
  function career(id) { return byId(CAREERS, id); }
  function careerIds(branches) { return uniq(branches.reduce(function (a, b) { return a.concat(b.careers || []); }, [])); }
  function branchCareerCount(b) { return uniq((b.careers || []).concat((b.nodes || []).filter(function (n) { return n.kind === 'career'; }).map(function (n) { return n.id; }))).length; }
  function ul(items, ordered) {
    return '<' + (ordered ? 'ol' : 'ul') + '>' + (items || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</' + (ordered ? 'ol' : 'ul') + '>';
  }
  function facts(items) {
    return '<div class="studio-facts">' + items.map(function (x) { return '<div><small>' + esc(x[0]) + '</small><b>' + esc(x[1]) + '</b></div>'; }).join('') + '</div>';
  }
  function section(title, content, open, extraClass) {
    return '<details class="studio-detail-block ' + (extraClass || '') + '"' + (open ? ' open' : '') + '><summary>' + esc(title) + '<span aria-hidden="true">＋</span></summary><div class="studio-detail-body">' + content + '</div></details>';
  }
  function tag(txt) { return '<span class="studio-tag">' + esc(txt) + '</span>'; }
  function selected() { return F.studioSelection || { kind: 'root', id: '' }; }
  function isSelected(kind, id) { return selected().kind === kind && selected().id === id; }
  function findBranch(id, preferred) {
    var classes = preferred ? [preferred, preferred === '10' ? '12' : '10'] : ['10', '12'];
    for (var i = 0; i < classes.length; i++) {
      var list = classData(classes[i]).branches;
      for (var j = 0; j < list.length; j++) if (list[j].id === id) return { branch: list[j], cls: classes[i] };
    }
    return null;
  }
  function findPath(id, preferred) {
    var classes = preferred ? [preferred, preferred === '10' ? '12' : '10'] : ['10', '12'];
    for (var i = 0; i < classes.length; i++) {
      var list = classData(classes[i]).branches;
      for (var j = 0; j < list.length; j++) {
        var n = (list[j].nodes || []).filter(function (x) { return x.kind === 'path' && x.id === id; })[0];
        if (n) return { node: n, branch: list[j], cls: classes[i] };
      }
    }
    return null;
  }
  function branchForCareer(id, cls) {
    var b = classData(cls).branches.filter(function (x) { return (x.careers || []).indexOf(id) > -1; })[0];
    return b || null;
  }
  function careerMatchesClass(c, cls) { return !!(c && c.lv && (c.lv.indexOf(cls) > -1 || (cls === '12' && c.lv.indexOf('10') > -1))); }

  function renderLeaf(n, b, cls) {
    var kind = n.kind, label = text(n.name), sub = text(n.short), active = isSelected(kind, n.id);
    return '<button type="button" class="career-leaf' + (active ? ' selected' : '') + '" data-act="studio_select" data-kind="' + kind + '" data-id="' + esc(n.id) + '" data-cls="' + cls + '" aria-pressed="' + active + '" aria-label="' + esc(BI('विवरण खोलें: ', 'Open details: ') + label) + '">' +
      '<span class="leaf-picture" style="color:' + b.color + '">' + icon(n.icon) + '</span><span class="leaf-copy"><b>' + esc(label) + '</b><small>' + esc(sub) + '</small></span><span class="leaf-arrow" aria-hidden="true">›</span></button>';
  }
  function renderBranch(b, cls, index) {
    var active = isSelected('branch', b.id), number = String(index + 1).padStart(2, '0');
    return '<section class="branch-cluster" style="--branch-color:' + b.color + ';--branch-ink:' + inkColor(b.color) + ';--branch-soft:color-mix(in srgb,' + b.color + ' 12%,white)" data-branch-id="' + esc(b.id) + '">' +
      '<button type="button" class="branch-node' + (active ? ' selected' : '') + '" data-act="studio_select" data-kind="branch" data-id="' + esc(b.id) + '" data-cls="' + cls + '" aria-pressed="' + active + '" aria-label="' + esc(BI('करियर दिशा खोलें: ', 'Open pathway: ') + text(b.name)) + '">' +
      '<span class="branch-picture">' + art(b.icon, inkColor(b.color), text(b.name)) + '</span><span class="branch-copy"><small>' + esc(BI('दिशा ', 'PATH ') + number) + '</small><b>' + esc(text(b.name)) + '</b><span>' + esc(text(b.short)) + '</span></span><span class="branch-arrow" aria-hidden="true">↗</span></button>' +
      '<div class="branch-stem" aria-hidden="true"><i></i></div><div class="leaf-list">' + b.nodes.map(function (n) { return renderLeaf(n, b, cls); }).join('') + '</div>' +
      '<button type="button" class="branch-more" data-act="studio_select" data-kind="branch" data-id="' + esc(b.id) + '" data-cls="' + cls + '">' + esc(BI('सभी ', 'All ') + branchCareerCount(b) + BI(' संबंधित करियर', ' related careers')) + '<span aria-hidden="true">→</span></button></section>';
  }
  function rootConnectors() {
    return '<svg class="root-connectors" viewBox="0 0 1200 150" preserveAspectRatio="none" aria-hidden="true"><path d="M600 0C600 55 200 25 200 150M600 0C600 65 600 65 600 150M600 0C600 55 1000 25 1000 150"/><circle cx="200" cy="150" r="4"/><circle cx="600" cy="150" r="4"/><circle cx="1000" cy="150" r="4"/></svg>';
  }
  function renderTreeMap(cls) {
    var d = classData(cls), active = isSelected('root', '');
    return '<div class="organic-tree" data-tree-class="' + cls + '"><div class="tree-root-wrap"><button type="button" class="tree-root-node' + (active ? ' selected' : '') + '" data-act="studio_select" data-kind="root" data-id="" data-cls="' + cls + '" aria-pressed="' + active + '">' +
      '<span class="root-picture">' + art('school', '#771d1d', text(d.root)) + '</span><span><small>' + esc(BI('आपका आरंभ बिंदु', 'YOUR STARTING POINT')) + '</small><strong>' + esc(text(d.root)) + '</strong><em>' + esc(text(d.rootShort)) + '</em></span><span class="root-arrow" aria-hidden="true">＋</span></button></div>' +
      rootConnectors() + '<div class="branch-grid">' + d.branches.map(function (b, i) { return renderBranch(b, cls, i); }).join('') + '</div>' +
      '<div class="growth-caption"><span aria-hidden="true">●</span>' + esc(BI('हर चित्र और नाम एक बटन है। चुनने पर दाईं ओर केवल उसी का विवरण खुलेगा।', 'Every picture and label is a button. Select one to open only its details in the panel.')) + '</div></div>';
  }
  function renderTreeList(cls) {
    var d = classData(cls);
    return '<div class="studio-path-list">' + d.branches.map(function (b) {
      return '<article class="studio-path-row" style="--branch-color:' + b.color + '"><button type="button" data-act="studio_select" data-kind="branch" data-id="' + esc(b.id) + '" data-cls="' + cls + '"><span>' + art(b.icon, inkColor(b.color)) + '</span><span><b>' + esc(text(b.name)) + '</b><small>' + esc(text(b.short)) + '</small></span><em>' + branchCareerCount(b) + ' ' + esc(BI('करियर', 'careers')) + '</em></button><div>' + b.nodes.map(function (n) { return renderLeaf(n, b, cls); }).join('') + '</div></article>';
    }).join('') + '</div>';
  }
  function directionButtons(cls) {
    return '<div class="direction-buttons">' + classData(cls).branches.map(function (b) {
      return '<button type="button" data-act="studio_select" data-kind="branch" data-id="' + esc(b.id) + '" data-cls="' + cls + '"><span style="color:' + b.color + '">' + icon(b.icon) + '</span>' + esc(text(b.name)) + '</button>';
    }).join('') + '</div>';
  }
  function rootPanel(cls) {
    var d = classData(cls);
    return '<div class="panel-root-art">' + art('school', '#771d1d', text(d.root)) + '</div><p class="panel-kicker">' + esc(BI('एक समय में एक स्पष्ट निर्णय', 'ONE CLEAR DECISION AT A TIME')) + '</p><h2 id="studioDetailTitle" tabindex="-1">' + esc(text(d.root)) + '</h2><p class="panel-lead">' + esc(text(d.introduction)) + '</p>' +
      '<div class="root-checklist"><div><b>1</b><span>' + esc(BI('एक दिशा खोलें', 'Open one direction')) + '</span></div><div><b>2</b><span>' + esc(BI('पात्रता और कौशल पढ़ें', 'Read eligibility and skills')) + '</span></div><div><b>3</b><span>' + esc(BI('अगला कदम तय करें', 'Choose your next step')) + '</span></div></div>' +
      '<h3 class="panel-subhead">' + esc(BI('छह करियर दिशाएँ', 'Six career directions')) + '</h3>' + directionButtons(cls) +
      '<div class="panel-note"><b>' + esc(BI('याद रखें', 'Remember')) + '</b><p>' + esc(BI('यह मार्गदर्शन है, अंतिम चयन नहीं। प्रवेश से पहले वर्तमान आधिकारिक नियम जाँचें।', 'This is guidance, not a final choice. Verify current official rules before applying.')) + '</p></div>';
  }
  function careerChips(ids, cls) {
    return '<div class="career-choice-chips">' + uniq(ids).map(function (id) { var c = career(id); if (!c) return ''; return '<button type="button" data-act="studio_select" data-kind="career" data-id="' + esc(c.id) + '" data-cls="' + cls + '">' + icon((window.TREE_STUDIO.careerExtras[c.id] || {}).icon || 'default') + '<span>' + esc(L(c.name)) + '</span></button>'; }).join('') + '</div>';
  }
  function branchSections(b) {
    return section(BI('यह दिशा किसके लिए है?', 'Who is this direction for?'), ul(arr(b.ideal)), true) +
      section(BI('पढ़ाई, विषय और कोर्स', 'Study, subjects and courses'), ul(arr(b.subjects)), true) +
      section(BI('पात्रता और प्रवेश', 'Eligibility and admission'), '<h4>' + esc(BI('पात्रता', 'Eligibility')) + '</h4><p>' + esc(text(b.eligibility)) + '</p><h4>' + esc(BI('प्रवेश मार्ग', 'Admission route')) + '</h4><p>' + esc(text(b.admission)) + '</p>', true) +
      section(BI('अगले तीन कदम', 'Your next three steps'), ul(arr(b.next), true), false) +
      section(BI('एआई युग की तैयारी और सवाल', 'AI-era readiness and questions'), '<p>' + esc(text(b.ai)) + '</p><h4>' + esc(BI('ख़ुद से पूछें', 'Ask yourself')) + '</h4>' + ul(arr(b.questions)), false);
  }
  function branchPanel(b, cls) {
    return '<div class="panel-art" style="--branch-color:' + b.color + '">' + art(b.icon, inkColor(b.color), text(b.name)) + '</div><p class="panel-kicker">' + esc(BI('कक्षा ', 'CLASS ') + cls + BI(' • करियर दिशा', ' • CAREER PATHWAY')) + '</p><h2 id="studioDetailTitle" tabindex="-1">' + esc(text(b.name)) + '</h2><p class="panel-lead">' + esc(text(b.description)) + '</p><div class="studio-tags">' + tag(b.nodes.length + ' ' + BI('प्रमुख मार्ग', 'featured routes')) + tag(branchCareerCount(b) + ' ' + BI('संबंधित करियर', 'related careers')) + '</div>' +
      branchSections(b) + '<h3 class="panel-subhead">' + esc(BI('इस दिशा के करियर — चुनकर विवरण पढ़ें', 'Careers in this direction — select one')) + '</h3>' + careerChips(b.careers, cls) +
      '<div class="panel-actions"><a class="btn" href="#/path/' + esc(b.id) + '/' + cls + '">' + esc(BI('पूरा मार्ग पृष्ठ', 'Open full pathway')) + ' →</a><button type="button" class="btn btn-ghost" data-act="studio_card_for" data-id="' + esc(b.nodes[0].kind === 'career' ? b.nodes[0].id : b.careers[0]) + '" data-cls="' + cls + '">' + icon('certificate') + esc(BI('करियर कार्ड', 'Career card')) + '</button></div>';
  }
  function pathPanel(n, b, cls) {
    return '<div class="panel-art" style="--branch-color:' + b.color + '">' + art(n.icon, inkColor(b.color), text(n.name)) + '</div><p class="panel-kicker">' + esc(BI('कक्षा 10 • स्ट्रीम मार्ग', 'CLASS 10 • STREAM ROUTE')) + '</p><h2 id="studioDetailTitle" tabindex="-1">' + esc(text(n.name)) + '</h2><p class="panel-lead">' + esc(text(n.description)) + '</p>' +
      section(BI('कौन-से विषय मिलेंगे?', 'Which subjects will I study?'), ul(arr(n.subjects)), true) +
      section(BI('पात्रता और प्रवेश', 'Eligibility and admission'), '<p>' + esc(text(n.eligibility)) + '</p><p>' + esc(text(n.admission)) + '</p>', true) +
      section(BI('चयन से पहले तीन कदम', 'Three steps before choosing'), ul(arr(n.next), true), true) +
      '<h3 class="panel-subhead">' + esc(BI('इससे खुलने वाले करियर', 'Careers this can open')) + '</h3>' + careerChips(n.careerIds, cls) +
      '<div class="panel-actions"><a class="btn" href="#/path/' + esc(b.id) + '/' + cls + '/' + esc(n.id) + '">' + esc(BI('पूरा स्ट्रीम विवरण', 'Open full stream details')) + ' →</a></div>';
  }
  function careerPanel(c, cls, branchContext) {
    var ex = window.TREE_STUDIO.careerExtras[c.id] || {}, b = branchContext || branchForCareer(c.id, cls), fit = App.fitFor ? App.fitFor(c) : null;
    var official = (c.links || []).slice(0, 3).map(function (l) { return '<li>' + ext(l[1], l[0]) + '</li>'; }).join('');
    return '<div class="panel-art" style="--branch-color:' + (b ? b.color : '#771d1d') + '">' + art(ex.icon || 'default', b ? inkColor(b.color) : '#771d1d', L(c.name)) + '</div><p class="panel-kicker">' + esc(BI('करियर विवरण • कक्षा ', 'CAREER DETAILS • CLASS ') + cls) + '</p><h2 id="studioDetailTitle" tabindex="-1">' + esc(L(c.name)) + '</h2><p class="panel-lead">' + esc(ex.focus ? text(ex.focus) : L(c.about)) + '</p>' +
      (fit ? '<div class="panel-fit"><b>' + esc(t('your_fit')) + ': ' + fit.prac + '%</b><span>' + esc(t('fit_note')) + '</span></div>' : '') +
      (!c.lv || c.lv.indexOf(cls) < 0 ? '<div class="future-route-note"><b>' + esc(BI('यह आगे का करियर मार्ग है', 'This is a later career route')) + '</b><span>' + esc(BI('कक्षा 10 के बाद पहले बताई गई पढ़ाई या कौशल-नींव पूरी करें, फिर इस करियर की पात्रता जाँचें।', 'After Class 10, complete the relevant study or skill foundation first, then verify eligibility for this career.')) + '</span></div>' : '') +
      facts([[BI('पात्रता', 'Eligibility'), L(c.elig)], [BI('अवधि', 'Duration'), L(c.dur)], [BI('प्रवेश / चयन', 'Entrance / selection'), L(c.exams)], [BI('ख़र्च स्तर', 'Cost level'), cost(c.cost)]]) +
      section(BI('ज़रूरी और एआई-युगीन कौशल', 'Essential and AI-era skills'), ul(arr(ex.skills)), true) +
      section(BI('करियर रोडमैप', 'Career roadmap'), ul(L(c.path), true), false) +
      '<div class="haryana-callout"><span aria-hidden="true">' + icon('govt') + '</span><div><b>' + esc(BI('हरियाणा में आगे', 'Your next step in Haryana')) + '</b><p>' + esc(text(ex.haryana)) + '</p></div></div>' +
      section(BI('आधिकारिक स्रोत', 'Official sources'), '<ul class="studio-links">' + official + '</ul>', false) +
      (b ? '<h3 class="panel-subhead">' + esc(BI('इसी दिशा के अन्य करियर', 'Other careers in this direction')) + '</h3>' + careerChips((b.careers || []).filter(function (id) { return id !== c.id; }).slice(0, 6), cls) : '') +
      '<div class="panel-actions"><a class="btn" href="#/career-card/' + esc(c.id) + '">' + icon('certificate') + esc(BI('करियर कार्ड बनाएँ', 'Build career card')) + '</a><a class="btn btn-ghost" href="#/career/' + esc(c.id) + '">' + esc(BI('पूरा विवरण', 'Full details')) + ' →</a></div>';
  }
  function panelContent(sel, cls) {
    if (sel.kind === 'root') return rootPanel(cls);
    if (sel.kind === 'branch') { var fb = findBranch(sel.id, cls); if (fb) return branchPanel(fb.branch, fb.cls); }
    if (sel.kind === 'path') { var fp = findPath(sel.id, cls); if (fp) return pathPanel(fp.node, fp.branch, fp.cls); }
    if (sel.kind === 'career') { var c = career(sel.id); if (c) { var fb2 = findBranch(sel.branchId || '', cls); return careerPanel(c, cls, fb2 ? fb2.branch : null); } }
    return rootPanel(cls);
  }
  function treeHero(cls) {
    var d = classData(cls), featured = d.branches.reduce(function (n, b) { return n + b.nodes.length; }, 0), total = CAREERS.length;
    return '<section class="studio-hero no-print"><div class="wrap studio-hero-grid"><div><nav class="studio-breadcrumb" aria-label="Breadcrumb"><a href="#/">' + esc(t('nav_home')) + '</a><span>›</span><span>' + esc(BI('करियर ग्रोथ ट्री', 'Career Growth Tree')) + '</span></nav><span class="studio-eyebrow">' + esc(BI('कक्षा ', 'CLASS ') + cls + BI(' के बाद की राहें', ' AND YOUR NEXT MOVE')) + '</span><h1>' + esc(BI('एक पेड़ नहीं, आपके भविष्य का नक्शा।', 'Not just a tree. A map for your future.')) + '</h1><p>' + esc(text(d.introduction)) + '</p></div>' +
      '<div class="studio-hero-summary"><div>' + art('school', '#771d1d') + '</div><span><b>' + d.branches.length + '</b>' + esc(BI('करियर दिशाएँ', 'pathways')) + '</span><span><b>' + featured + '</b>' + esc(BI('प्रमुख मार्ग', 'featured routes')) + '</span><span><b>' + total + '</b>' + esc(BI('करियर निर्देशिका', 'career library')) + '</span></div></div></section>';
  }
  function studioSearchResults(q, cls) {
    q = (q || '').trim().toLowerCase();
    if (!q) return '';
    var d = classData(cls), branches = d.branches.filter(function (b) { return (text(b.name) + ' ' + text(b.short)).toLowerCase().indexOf(q) > -1; });
    var careers = CAREERS.filter(function (c) {
      if (!careerMatchesClass(c, cls) && careerIds(d.branches).indexOf(c.id) < 0) return false;
      var ex = window.TREE_STUDIO.careerExtras[c.id] || {};
      return [c.id, c.name.en, c.name.hi, c.about.en, c.about.hi, text(ex.focus)].join(' ').toLowerCase().indexOf(q) > -1;
    }).slice(0, 8);
    if (!branches.length && !careers.length) return '<div class="studio-no-results"><b>' + esc(BI('कोई मिलान नहीं मिला।', 'No match found.')) + '</b><span>' + esc(BI('“ड्रोन”, “विज्ञान”, “नर्सिंग” या “पुलिस” लिखकर देखें।', 'Try “drone”, “science”, “nursing” or “police”.')) + '</span></div>';
    return '<div class="search-result-heading">' + esc(BI('सीधे परिणाम', 'Direct results')) + '<span>' + (branches.length + careers.length) + '</span></div><div class="studio-search-result-list">' +
      branches.map(function (b) { return '<button type="button" data-act="studio_select" data-kind="branch" data-id="' + esc(b.id) + '" data-cls="' + cls + '">' + art(b.icon, inkColor(b.color)) + '<span><b>' + esc(text(b.name)) + '</b><small>' + esc(BI('करियर दिशा', 'Career pathway')) + '</small></span><i>→</i></button>'; }).join('') +
      careers.map(function (c) { var ex = window.TREE_STUDIO.careerExtras[c.id] || {}, b = branchForCareer(c.id, cls); return '<button type="button" data-act="studio_select" data-kind="career" data-id="' + esc(c.id) + '" data-branch="' + (b ? esc(b.id) : '') + '" data-cls="' + cls + '">' + art(ex.icon || 'default', b ? inkColor(b.color) : '#771d1d') + '<span><b>' + esc(L(c.name)) + '</b><small>' + esc(L(c.dur)) + ' · ' + esc(L(c.elig)) + '</small></span><i>→</i></button>'; }).join('') + '</div>';
  }
  function printTreeMarkup(cls) {
    var d = classData(cls);
    return '<article class="tree-print-sheet"><header><img src="' + esc(window.EMBLEM) + '" alt=""><div><b lang="hi">हरियाणा सरकार</b><span>' + esc(t('site_title')) + '</span></div><strong>' + esc(BI('कक्षा ', 'CLASS ') + cls + BI(' करियर ग्रोथ शीट', ' CAREER GROWTH SHEET')) + '</strong></header><div class="print-tree-root">' + esc(text(d.root)) + '</div><div class="print-tree-branches">' +
      d.branches.map(function (b) { return '<section style="border-color:' + b.color + '"><h2>' + esc(text(b.name)) + '</h2><p>' + esc(text(b.short)) + '</p><ul>' + b.nodes.map(function (n) { return '<li>' + esc(text(n.name)) + '</li>'; }).join('') + '</ul></section>'; }).join('') +
      '</div><section class="print-tree-activity"><h2>' + esc(BI('कक्षा चर्चा और मेरी योजना', 'Class discussion and my plan')) + '</h2><p>' + esc(BI('5 मिनट: अपना सवाल • 15 मिनट: ट्री खोजें • 10 मिनट: तुलना • 10 मिनट: अगला कदम', '5 min: your question • 15 min: explore the tree • 10 min: compare • 10 min: next step')) + '</p><ol><li>' + esc(BI('मुझे कौन-से विषय और किस तरह का काम पसंद है?', 'Which subjects and kinds of work do I enjoy?')) + '</li><li>' + esc(BI('चुने हुए मार्ग की पात्रता और प्रवेश क्या है?', 'What are the eligibility and admission rules for my chosen route?')) + '</li><li>' + esc(BI('एक आधिकारिक स्रोत और एक व्यक्ति से मार्गदर्शन कैसे लूँगा/लूँगी?', 'Which official source and which person will I ask for guidance?')) + '</li></ol><div class="print-tree-notes"><b>' + esc(BI('मेरे दो संभावित मार्ग और अगला कदम', 'My two possible routes and next step')) + '</b><p>1. ________________________________________________________________</p><p>2. ________________________________________________________________</p><p>' + esc(BI('अगला कदम:', 'Next step:')) + ' ____________________________________________________</p></div></section><footer>' + esc(BI('विद्यार्थी चर्चा हेतु शैक्षणिक सहायक सामग्री। प्रवेश से पहले वर्तमान आधिकारिक नियम जाँचें।', 'Classroom discussion aid. Verify current official rules before admission.')) + '</footer></article>';
  }
  V['detailed-tree'] = function (args) {
    if (args[0] === '10' || args[0] === '12') F.detailedClass = args[0];
    if (args[1] && args[2]) F.studioSelection = { kind: args[1], id: args[2], branchId: args[1] === 'branch' ? args[2] : '' };
    var cls = F.detailedClass, d = classData(cls);
    return treeHero(cls) + '<div class="wrap studio-page section"><div class="studio-toolbar no-print"><div class="class-switch" role="group" aria-label="' + esc(BI('कक्षा चुनें', 'Choose class')) + '">' +
      [['10', BI('कक्षा 10 के बाद', 'After Class 10')], ['12', BI('कक्षा 12 के बाद', 'After Class 12')]].map(function (x) { return '<button type="button" class="' + (cls === x[0] ? 'active' : '') + '" data-act="studio_class" data-v="' + x[0] + '" aria-pressed="' + (cls === x[0]) + '"><b>' + x[0] + '</b><span>' + esc(x[1]) + '</span></button>'; }).join('') + '</div>' +
      '<div class="studio-toolbar-actions"><div class="view-switch" role="group" aria-label="' + esc(BI('दृश्य चुनें', 'Choose view')) + '"><button type="button" data-act="studio_view" data-v="map" class="' + (F.studioView === 'map' ? 'active' : '') + '" aria-pressed="' + (F.studioView === 'map') + '">' + icon('school') + esc(BI('ट्री', 'Tree')) + '</button><button type="button" data-act="studio_view" data-v="list" class="' + (F.studioView === 'list' ? 'active' : '') + '" aria-pressed="' + (F.studioView === 'list') + '">' + icon('book') + esc(BI('सूची', 'List')) + '</button></div>' +
      '<button type="button" class="classroom-toggle ' + (F.classroom ? 'active' : '') + '" data-act="studio_classroom" aria-pressed="' + F.classroom + '">' + icon('school') + '<span>' + esc(F.classroom ? BI('सामान्य दृश्य', 'Standard view') : BI('कक्षा मोड', 'Classroom mode')) + '</span></button>' +
      '<button type="button" class="print-tree-button" data-act="studio_print">' + icon('certificate') + '<span>' + esc(BI('कक्षा शीट प्रिंट', 'Print class sheet')) + '</span></button></div></div>' +
      '<div class="studio-search no-print"><label for="studioSearch">' + icon('research') + '<span class="sr">' + esc(BI('करियर या दिशा खोजें', 'Search career or pathway')) + '</span><input id="studioSearch" type="search" value="' + esc(F.studioQuery) + '" data-input="studio_q" placeholder="' + esc(BI('करियर या दिशा खोजें — जैसे ड्रोन, विज्ञान, नर्सिंग', 'Search a career or pathway — try drone, science, nursing')) + '"></label><button type="button" data-act="studio_clear">' + esc(BI('साफ़ करें', 'Clear')) + '</button><div id="studioSearchResults" class="studio-search-results" aria-live="polite">' + studioSearchResults(F.studioQuery, cls) + '</div></div>' +
      '<div class="studio-workspace"><section class="tree-canvas-panel" aria-label="' + esc(BI('करियर ग्रोथ ट्री', 'Career Growth Tree')) + '"><div class="canvas-heading"><div><span class="canvas-live-dot" aria-hidden="true"></span><b>' + esc(text(d.root)) + '</b><small>' + esc(BI('किसी भी चित्र या नाम को चुनें', 'Select any picture or label')) + '</small></div><span>' + esc(BI('6 दिशाएँ • 18 प्रमुख मार्ग', '6 pathways • 18 featured routes')) + '</span></div><div id="studioMapArea">' + (F.studioView === 'map' ? renderTreeMap(cls) : renderTreeList(cls)) + '</div><p id="studioMapEmpty" class="studio-map-empty" hidden>' + esc(BI('इस खोज से कोई दिशा या करियर नहीं मिला। ऊपर दिए सीधे परिणाम या दूसरा शब्द आज़माएँ।', 'No pathway or career matched. Try a direct result above or a different word.')) + '</p></section>' +
      '<aside class="studio-detail-panel" id="studioDetailPanel" aria-live="polite"><div class="detail-panel-top"><span>' + esc(BI('मार्गदर्शन पैनल', 'GUIDANCE PANEL')) + '</span><button type="button" data-act="studio_root" title="' + esc(BI('आरंभ पर लौटें', 'Return to start')) + '" aria-label="' + esc(BI('आरंभ पर लौटें', 'Return to start')) + '">↺</button></div><div id="studioDetailContent">' + panelContent(selected(), cls) + '</div></aside></div>' +
      '<div class="studio-bottom-note no-print"><span>' + icon('shield') + '</span><p><b>' + esc(BI('निजी और ऑफ़लाइन-अनुकूल', 'Private and offline-friendly')) + '</b> ' + esc(BI('इस ट्री के लिए लॉगिन नहीं चाहिए और कोई व्यक्तिगत उत्तर नहीं लिया जाता।', 'No login or personal answers are required to explore this tree.')) + '</p><a href="#/assess">' + esc(BI('व्यक्तिगत आकलन करें', 'Take the personal assessment')) + ' →</a></div>' +
      '<div class="tree-print-only">' + printTreeMarkup(cls) + '</div></div>';
  };
  function setSelectedButtons(sel) {
    document.querySelectorAll('.branch-node,.career-leaf,.tree-root-node').forEach(function (el) {
      var on = el.getAttribute('data-kind') === sel.kind && (el.getAttribute('data-id') || '') === (sel.id || '');
      el.classList.toggle('selected', on); el.setAttribute('aria-pressed', String(on));
    });
  }
  function showPanel() {
    var box = document.getElementById('studioDetailContent');
    if (box) box.innerHTML = panelContent(selected(), F.detailedClass);
    setSelectedButtons(selected());
    if (window.matchMedia && window.matchMedia('(max-width: 1100px)').matches) {
      var panel = document.getElementById('studioDetailPanel');
      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  AC.studio_select = function (el, e) {
    var kind = el.getAttribute('data-kind') || 'root', id = el.getAttribute('data-id') || '', cls = el.getAttribute('data-cls') || F.detailedClass;
    if (cls !== '10' && cls !== '12') cls = F.detailedClass;
    var branchId = el.getAttribute('data-branch') || '';
    if (!branchId && el.closest) { var cluster = el.closest('.branch-cluster'); if (cluster) branchId = cluster.getAttribute('data-branch-id') || ''; }
    F.studioSelection = { kind: kind, id: id, branchId: branchId };
    if (cls !== F.detailedClass) { F.detailedClass = cls; F.studioQuery = ''; App.rerender(true); return; }
    showPanel();
    if (e && e.detail === 0) { var title = document.getElementById('studioDetailTitle'); if (title) title.focus({ preventScroll: true }); }
  };
  AC.studio_root = function () { F.studioSelection = { kind: 'root', id: '' }; showPanel(); };
  AC.studio_class = function (el) {
    F.detailedClass = el.getAttribute('data-v') === '10' ? '10' : '12';
    F.studioSelection = { kind: 'root', id: '' }; F.studioQuery = '';
    App.Store.set('treeClass', F.detailedClass);
    try { history.replaceState(null, '', '#/detailed-tree/' + F.detailedClass); } catch (e) {}
    App.rerender(true);
  };
  AC.studio_view = function (el) { F.studioView = el.getAttribute('data-v') === 'list' ? 'list' : 'map'; App.rerender(true); };
  AC.studio_classroom = function () {
    F.classroom = !F.classroom;
    document.body.classList.toggle('classroom-mode', F.classroom);
    App.rerender(true);
  };
  AC.studio_q = function (el) { F.studioQuery = el.value; updateStudioSearch(); };
  AC.studio_clear = function () { F.studioQuery = ''; var i = document.getElementById('studioSearch'); if (i) i.value = ''; updateStudioSearch(); if (i) i.focus(); };
  function updateStudioSearch() {
    var results = document.getElementById('studioSearchResults');
    if (results) results.innerHTML = studioSearchResults(F.studioQuery, F.detailedClass);
    var q = F.studioQuery.trim().toLowerCase(), visible = 0;
    document.querySelectorAll('.branch-cluster').forEach(function (cluster) {
      var bid = cluster.getAttribute('data-branch-id'), fb = findBranch(bid, F.detailedClass), b = fb && fb.branch;
      if (!b) return;
      var branchText = [text(b.name), text(b.short), text(b.description), (b.careers || []).join(' ')].join(' ').toLowerCase();
      var branchMatch = !q || branchText.indexOf(q) > -1, leafMatches = 0;
      cluster.querySelectorAll('.career-leaf').forEach(function (leaf) {
        var nodeText = (leaf.textContent + ' ' + leaf.getAttribute('data-id')).toLowerCase();
        var match = !q || branchMatch || nodeText.indexOf(q) > -1;
        leaf.hidden = !match; if (match) leafMatches++;
      });
      var show = !q || branchMatch || leafMatches > 0; cluster.hidden = !show; if (show) visible++;
    });
    var empty = document.getElementById('studioMapEmpty');
    if (empty) empty.hidden = !q || visible > 0;
  }
  AC.studio_print = function () {
    document.body.classList.add('printing-tree-sheet');
    var clean = function () { document.body.classList.remove('printing-tree-sheet'); window.removeEventListener('afterprint', clean); };
    window.addEventListener('afterprint', clean); setTimeout(function () { window.print(); }, 40);
  };
  AC.studio_card_for = function (el) {
    var id = el.getAttribute('data-id') || 'polytechnic', c = career(id); if (!c) return;
    var cls = el.getAttribute('data-cls') || F.detailedClass;
    if (!careerMatchesClass(c, cls)) cls = c.lv[0] || '10';
    F.cardClass = cls; F.cardCareer = id; F.classroom = false; document.body.classList.remove('classroom-mode'); App.go('career-card/' + id);
  };
  AC.studio_open = function (el) {
    var cls = el.getAttribute('data-cls') || '12', kind = el.getAttribute('data-kind') || 'branch', id = el.getAttribute('data-id') || '';
    F.detailedClass = cls === '10' ? '10' : '12'; F.studioSelection = { kind: kind, id: id, branchId: kind === 'branch' ? id : '' }; F.studioQuery = '';
    F.classroom = false; document.body.classList.remove('classroom-mode');
  };
  App.after = App.after || {};
  App.after['detailed-tree'] = function () { document.body.classList.toggle('classroom-mode', F.classroom); updateStudioSearch(); };

  V.path = function (args) {
    var id = args[0], cls = args[1] === '10' ? '10' : '12', nodeId = args[2], found = findBranch(id, cls);
    if (!found) return '<div class="wrap section"><div class="card empty"><h2>' + esc(t('none')) + '</h2><a class="btn" href="#/detailed-tree">' + esc(t('nav_tree')) + '</a></div></div>';
    var b = found.branch, focused = nodeId ? (b.nodes || []).filter(function (n) { return n.kind === 'path' && n.id === nodeId; })[0] : null;
    F.detailedClass = cls;
    var body = '';
    if (focused) {
      body += '<section class="path-focus-card" style="--branch-color:' + b.color + '"><div class="path-focus-head">' + art(focused.icon, inkColor(b.color), text(focused.name)) + '<div><span>' + esc(BI('स्ट्रीम मार्ग', 'STREAM ROUTE')) + '</span><h2>' + esc(text(focused.name)) + '</h2><p>' + esc(text(focused.description)) + '</p></div></div>' +
        '<div class="path-information-grid"><section><h3>' + esc(BI('विषय और पढ़ाई', 'Subjects and study')) + '</h3>' + ul(arr(focused.subjects)) + '</section><section><h3>' + esc(BI('पात्रता', 'Eligibility')) + '</h3><p>' + esc(text(focused.eligibility)) + '</p></section><section><h3>' + esc(BI('प्रवेश मार्ग', 'Admission route')) + '</h3><p>' + esc(text(focused.admission)) + '</p></section><section><h3>' + esc(BI('चयन से पहले', 'Before choosing')) + '</h3>' + ul(arr(focused.next), true) + '</section></div></section>' +
        '<section class="path-careers"><h2>' + esc(BI('इस मार्ग से खुलने वाले करियर', 'Careers this route can open')) + '</h2><div class="path-career-grid">' + (focused.careerIds || []).map(function (cid) { var c = career(cid); if (!c) return ''; var ex = window.TREE_STUDIO.careerExtras[cid] || {}; return '<a href="#/career/' + cid + '">' + art(ex.icon || 'default', inkColor(b.color)) + '<span><b>' + esc(L(c.name)) + '</b><small>' + esc(L(c.dur)) + '</small></span><i>→</i></a>'; }).join('') + '</div></section>';
    } else {
      body += '<div class="path-full-sections">' + branchSections(b) + '</div><section class="path-careers"><h2>' + esc(BI('प्रमुख मार्ग — चुनकर विवरण खोलें', 'Featured routes — select for details')) + '</h2><div class="path-featured-grid">' + b.nodes.map(function (n) {
        var href = n.kind === 'path' ? '#/path/' + b.id + '/' + cls + '/' + n.id : '#/career/' + n.id;
        return '<a href="' + href + '">' + art(n.icon, inkColor(b.color)) + '<span><b>' + esc(text(n.name)) + '</b><small>' + esc(text(n.short)) + '</small></span><i>→</i></a>';
      }).join('') + '</div></section><section class="path-careers"><h2>' + esc(BI('सभी संबंधित करियर', 'All related careers')) + '</h2><div class="path-career-grid">' + uniq(b.careers).map(function (cid) { var c = career(cid); if (!c) return ''; var ex = window.TREE_STUDIO.careerExtras[cid] || {}; return '<a href="#/career/' + cid + '">' + art(ex.icon || 'default', inkColor(b.color)) + '<span><b>' + esc(L(c.name)) + '</b><small>' + esc(L(c.dur)) + ' · ' + esc(cost(c.cost)) + '</small></span><i>→</i></a>'; }).join('') + '</div></section>';
    }
    return '<section class="path-hero"><div class="wrap"><nav class="studio-breadcrumb"><a href="#/detailed-tree/' + cls + '">' + esc(BI('करियर ट्री', 'Career Tree')) + '</a><span>›</span><span>' + esc(BI('कक्षा ', 'Class ') + cls) + '</span></nav><div class="path-hero-main"><div class="path-hero-art">' + art(focused ? focused.icon : b.icon, inkColor(b.color)) + '</div><div><span class="studio-eyebrow">' + esc(BI('करियर मार्गदर्शन', 'CAREER PATHWAY')) + '</span><h1>' + esc(text(focused ? focused.name : b.name)) + '</h1><p>' + esc(text(focused ? focused.description : b.description)) + '</p></div></div></div></section>' +
      '<div class="wrap section path-page"><div class="path-main">' + body + '</div><aside class="path-sidebar"><div class="card"><h3>' + esc(BI('एक नज़र में', 'At a glance')) + '</h3>' + facts([[BI('कक्षा', 'Class'), cls], [BI('प्रमुख मार्ग', 'Featured routes'), String(b.nodes.length)], [BI('संबंधित करियर', 'Related careers'), String(branchCareerCount(b))]]) + '<a class="btn block" href="#/detailed-tree/' + cls + '/branch/' + esc(b.id) + '" data-act="studio_open" data-kind="branch" data-id="' + esc(b.id) + '" data-cls="' + cls + '">' + esc(BI('ट्री में देखें', 'View in tree')) + '</a><a class="btn btn-ghost block" href="#/assess">' + esc(BI('अपना आकलन करें', 'Take my assessment')) + '</a></div><div class="card path-questions"><h3>' + esc(BI('शिक्षक / अभिभावक चर्चा', 'Teacher / parent discussion')) + '</h3>' + ul(arr(b.questions)) + '</div><div class="notice">' + esc(BI('प्रवेश, शुल्क और पात्रता बदल सकती हैं। आवेदन से पहले संबंधित आधिकारिक सूचना अवश्य पढ़ें।', 'Admission, fees and eligibility can change. Always read the relevant official notice before applying.')) + '</div></aside></div>';
  };

  function cardFact(label, value, cls) { return '<div class="cc-fact ' + (cls || '') + '"><span>' + esc(label) + '</span><b>' + esc(value) + '</b></div>'; }
  function careerCardMarkup(c, opts) {
    opts = opts || {};
    var heading = opts.standalone ? 'h1' : 'h2';
    var ex = window.TREE_STUDIO.careerExtras[c.id] || {}, cls = opts.cls || F.cardClass || (c.lv && c.lv[0]) || '10';
    var branch = branchForCareer(c.id, cls) || branchForCareer(c.id, cls === '10' ? '12' : '10');
    var student = (opts.name || opts.school || opts.goal) ? '<div class="cc-student">' + (opts.name ? '<span><small>' + esc(BI('विद्यार्थी', 'Student')) + '</small><b>' + esc(opts.name) + '</b></span>' : '') + (opts.school ? '<span><small>' + esc(BI('स्कूल', 'School')) + '</small><b>' + esc(opts.school) + '</b></span>' : '') + (opts.goal ? '<p><small>' + esc(BI('मेरा लक्ष्य', 'My goal')) + '</small> ' + esc(opts.goal) + '</p>' : '') + '</div>' : '';
    var fit = opts.useFit && App.fitFor ? App.fitFor(c) : null;
    var official = (c.links || []).slice(0, 2);
    return '<article class="career-card-sheet" id="careerCardSheet"><header class="cc-header"><img src="' + esc(opts.emblem || window.EMBLEM) + '" alt="' + esc(BI('हरियाणा का राजकीय चिह्न', 'Government of Haryana emblem')) + '"><div><b lang="hi">हरियाणा सरकार</b><span>Government of Haryana</span><small>' + esc(t('site_title')) + '</small></div><div class="cc-header-label"><strong>' + esc(BI('करियर मार्ग कार्ड', 'CAREER PATHWAY CARD')) + '</strong><span>' + esc(BI('कक्षा ', 'CLASS ') + cls) + ' · ' + esc(BI('विद्यार्थी संसाधन', 'STUDENT RESOURCE')) + '</span></div></header>' +
      student + '<section class="cc-title"><div class="cc-title-art">' + art(ex.icon || 'default', branch ? inkColor(branch.color) : '#771d1d', L(c.name)) + '</div><div><p>' + esc(BI('आज की समझ, कल का बेहतर निर्णय', 'UNDERSTAND TODAY. CHOOSE BETTER TOMORROW.')) + '</p><' + heading + '>' + esc(L(c.name)) + '</' + heading + '><span>' + esc(text(ex.focus) || L(c.about)) + '</span></div>' + (fit ? '<div class="cc-fit"><b>' + fit.prac + '%</b><span>' + esc(t('your_fit')) + '</span></div>' : '') + '</section>' +
      '<div class="cc-facts">' + cardFact(BI('पात्रता', 'Eligibility'), L(c.elig)) + cardFact(BI('अवधि', 'Duration'), L(c.dur)) + cardFact(BI('प्रवेश / चयन', 'Entrance / selection'), L(c.exams)) + cardFact(BI('ख़र्च स्तर', 'Cost level'), cost(c.cost)) + '</div>' +
      '<div class="cc-columns"><section><h2>' + esc(BI('ज़रूरी कौशल', 'Skills to build')) + '</h2><ul class="cc-skills">' + arr(ex.skills).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul><h2>' + esc(BI('एआई युग की तैयारी', 'Ready for the AI era')) + '</h2><p>' + esc(BI('इन कौशलों को डिजिटल साक्षरता, सत्यापन और वास्तविक प्रोजेक्ट अभ्यास से जोड़ें।', 'Combine these skills with digital literacy, verification and real project practice.')) + '</p></section>' +
      '<section><h2>' + esc(BI('करियर रोडमैप', 'Career roadmap')) + '</h2><ol class="cc-roadmap">' + L(c.path).slice(0, 4).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></section></div>' +
      '<section class="cc-haryana"><div class="cc-haryana-icon">' + icon('govt') + '</div><div><h2>' + esc(BI('हरियाणा में अगला कदम', 'Your next step in Haryana')) + '</h2><p>' + esc(text(ex.haryana)) + '</p></div></section>' +
      '<section class="cc-planning"><h2>' + esc(BI('मेरी अगली कार्य-योजना', 'My next-step plan')) + '</h2><div><span>' + esc(BI('जिस सूचना / वेबसाइट की जाँच करूँगा या करूँगी', 'Information / website I will verify')) + '</span><i></i></div><div><span>' + esc(BI('किससे मार्गदर्शन लूँगा या लूँगी', 'Who I will ask for guidance')) + '</span><i></i></div><div><span>' + esc(BI('अगली तिथि / सीखने का कदम', 'Next date / learning step')) + '</span><i></i></div></section>' +
      '<section class="cc-official"><b>' + esc(BI('आधिकारिक जानकारी', 'Official information')) + '</b><span>' + official.map(function (l) { return esc(l[0]) + ' — ' + esc(l[1]); }).join(' &nbsp; • &nbsp; ') + '</span></section>' +
      '<footer class="cc-footer"><p><b>' + esc(BI('महत्त्वपूर्ण:', 'Important:')) + '</b> ' + esc(t('career_card_disclaimer')) + ' ' + esc(BI('प्रवेश से पहले वर्तमान पात्रता, शुल्क और तिथियाँ आधिकारिक स्रोत से जाँचें।', 'Verify current eligibility, fees and dates from official sources before applying.')) + '</p><div><span>' + esc(BI('स्थानीय पूर्वावलोकन • व्यक्तिगत विवरण सेव या अपलोड नहीं होते', 'Local preview • personal details are not saved or uploaded')) + '</span><b>' + esc(t('site_title')) + '</b></div></footer></article>';
  }
  function miniCardMarkup(c, cls) {
    var ex = window.TREE_STUDIO.careerExtras[c.id] || {};
    return '<article class="mini-career-card"><header><img src="' + esc(window.EMBLEM) + '" alt=""><span><b lang="hi">हरियाणा सरकार</b><small>' + esc(BI('करियर मार्ग कार्ड', 'CAREER PATHWAY CARD')) + '</small></span><em>' + esc(BI('कक्षा ', 'CLASS ') + cls) + '</em></header><div class="mini-card-title">' + art(ex.icon || 'default', '#771d1d') + '<div><small>' + esc(BI('मेरा संभावित करियर', 'MY POSSIBLE CAREER')) + '</small><h3>' + esc(L(c.name)) + '</h3></div></div><div class="mini-card-facts"><span><small>' + esc(BI('अवधि', 'Duration')) + '</small><b>' + esc(L(c.dur)) + '</b></span><span><small>' + esc(BI('पात्रता', 'Eligibility')) + '</small><b>' + esc(L(c.elig)) + '</b></span><span><small>' + esc(BI('प्रवेश', 'Entrance')) + '</small><b>' + esc(L(c.exams)) + '</b></span><span><small>' + esc(BI('ख़र्च', 'Cost')) + '</small><b>' + esc(cost(c.cost)) + '</b></span></div><footer><span>' + esc(BI('कौशल + रोडमैप + हरियाणा मार्गदर्शन', 'Skills + roadmap + Haryana guidance')) + '</span><b>A4</b></footer></article>';
  }
  function renderCardStudio(id) {
    var c = career(id) || career('polytechnic');
    F.cardCareer = c.id;
    if (!careerMatchesClass(c, F.cardClass)) F.cardClass = c.lv && c.lv[0] ? c.lv[0] : '10';
    var cls = F.cardClass, list = CAREERS.filter(function (x) { return careerMatchesClass(x, cls); }), done = App.A && App.A.step === 'done';
    var opts = { cls: cls, name: F.cardName, school: F.cardSchool, goal: F.cardGoal, useFit: F.cardUseFit };
    return '<section class="card-studio-hero no-print"><div class="wrap"><nav class="studio-breadcrumb"><a href="#/">' + esc(t('nav_home')) + '</a><span>›</span><span>' + esc(BI('करियर कार्ड स्टूडियो', 'Career Card Studio')) + '</span></nav><span class="studio-eyebrow">' + esc(BI('पढ़ें • चुनें • अपनी योजना साथ रखें', 'READ • CHOOSE • KEEP YOUR PLAN')) + '</span><h1>' + esc(BI('सिर्फ़ जानकारी नहीं, एक काम आने वाला करियर कार्ड।', 'More than information. A career card you can use.')) + '</h1><p>' + esc(BI('कक्षा और करियर चुनें, वैकल्पिक नाम जोड़ें और एक व्यवस्थित A4 मार्ग कार्ड प्रिंट या डाउनलोड करें।', 'Choose a class and career, add optional details, and print or download a structured A4 pathway card.')) + '</p></div></section>' +
      '<div class="wrap section card-studio-page"><div class="card-studio-grid no-print"><aside class="card-controls"><div class="card-controls-heading"><span>1</span><div><h2>' + esc(BI('कार्ड तैयार करें', 'Build your card')) + '</h2><p>' + esc(BI('तीन छोटे चरण', 'Three small steps')) + '</p></div></div><section><h3><span>1</span>' + esc(BI('कक्षा और करियर', 'Class and career')) + '</h3><div class="card-class-choice" role="group" aria-label="' + esc(BI('कक्षा चुनें', 'Choose class')) + '">' + [['10', BI('कक्षा 10', 'Class 10')], ['12', BI('कक्षा 12', 'Class 12')]].map(function (x) { return '<button type="button" class="' + (cls === x[0] ? 'active' : '') + '" data-act="card_class" data-v="' + x[0] + '" aria-pressed="' + (cls === x[0]) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div><label for="cardCareerSelect">' + esc(BI('करियर चुनें', 'Choose career')) + '</label><select id="cardCareerSelect" data-change="card_career">' + list.map(function (x) { return '<option value="' + esc(x.id) + '"' + (x.id === c.id ? ' selected' : '') + '>' + esc(L(x.name)) + '</option>'; }).join('') + '</select></section>' +
      '<section><h3><span>2</span>' + esc(BI('वैकल्पिक विवरण', 'Optional details')) + '</h3><label for="cardStudentName">' + esc(BI('विद्यार्थी का नाम', 'Student name')) + '</label><input id="cardStudentName" type="text" maxlength="70" value="' + esc(F.cardName) + '" data-input="card_name" placeholder="' + esc(BI('नाम लिखें', 'Enter name')) + '"><label for="cardSchoolName">' + esc(BI('स्कूल का नाम', 'School name')) + '</label><input id="cardSchoolName" type="text" maxlength="90" value="' + esc(F.cardSchool) + '" data-input="card_school" placeholder="' + esc(BI('स्कूल का नाम लिखें', 'Enter school name')) + '"><label for="cardGoal">' + esc(BI('मेरा लक्ष्य (वैकल्पिक)', 'My goal (optional)')) + '</label><textarea id="cardGoal" maxlength="180" rows="2" data-input="card_goal" placeholder="' + esc(BI('मैं अगला कदम क्या लेना चाहता/चाहती हूँ?', 'What next step do I want to take?')) + '">' + esc(F.cardGoal) + '</textarea><p class="privacy-mini">' + icon('shield') + '<span>' + esc(BI('नाम और स्कूल केवल इस पृष्ठ के पूर्वावलोकन में हैं। सेव या अपलोड नहीं होते।', 'Name and school stay only in this page preview. They are not saved or uploaded.')) + '</span></p></section>' +
      (done ? '<section><label class="fit-check"><input type="checkbox" data-change="card_fit"' + (F.cardUseFit ? ' checked' : '') + '><span>' + esc(BI('मेरे आकलन का उपयुक्तता प्रतिशत दिखाएँ', 'Show my assessment fit percentage')) + '</span></label></section>' : '') +
      '<section><h3><span>3</span>' + esc(BI('प्रिंट या डाउनलोड', 'Print or download')) + '</h3><div class="card-control-buttons"><button type="button" class="btn" data-act="print_career">' + icon('certificate') + esc(BI('A4 प्रिंट करें', 'Print A4')) + '</button><button type="button" class="btn btn-ghost" data-act="download_career_card" data-id="' + esc(c.id) + '">' + icon('certificate') + esc(BI('ऑफ़लाइन कार्ड डाउनलोड', 'Download offline card')) + '</button><button type="button" class="linkbtn" data-act="card_reset">' + esc(BI('व्यक्तिगत विवरण हटाएँ', 'Clear personal details')) + '</button></div></section><div class="card-guide"><b>' + esc(BI('कार्ड में क्या मिलेगा?', 'What is included?')) + '</b><ul><li>' + esc(BI('पात्रता, अवधि, प्रवेश और ख़र्च स्तर', 'Eligibility, duration, entrance and cost level')) + '</li><li>' + esc(BI('कौशल और चार-चरण रोडमैप', 'Skills and a four-step roadmap')) + '</li><li>' + esc(BI('हरियाणा-केंद्रित अगला कदम', 'A Haryana-focused next step')) + '</li><li>' + esc(BI('आधिकारिक स्रोत और सावधानी', 'Official sources and a clear disclaimer')) + '</li></ul></div></aside>' +
      '<section class="card-preview-panel"><div class="card-preview-heading no-print"><div><span class="canvas-live-dot"></span><b>' + esc(BI('लाइव पूर्वावलोकन', 'LIVE PREVIEW')) + '</b></div><span>A4 · ' + esc(BI('एक पृष्ठ', 'One page')) + '</span></div><div id="careerCardPreview" class="career-card-preview">' + careerCardMarkup(c, opts) + '</div><div class="card-preview-caption no-print">' + esc(BI('यह कार्ड शैक्षणिक योजना के लिए है, प्रवेश या नौकरी का प्रमाणपत्र नहीं।', 'This card supports educational planning; it is not an admission or employment certificate.')) + '</div></section></div></div>';
  }
  function refreshCardPreview() {
    var c = career(F.cardCareer), box = document.getElementById('careerCardPreview');
    if (c && box) box.innerHTML = careerCardMarkup(c, { cls: F.cardClass, name: F.cardName, school: F.cardSchool, goal: F.cardGoal, useFit: F.cardUseFit });
  }
  AC.card_class = function (el) {
    F.cardClass = el.getAttribute('data-v') === '12' ? '12' : '10';
    var list = CAREERS.filter(function (c) { return careerMatchesClass(c, F.cardClass); });
    if (!careerMatchesClass(career(F.cardCareer), F.cardClass)) F.cardCareer = list.length ? list[0].id : 'polytechnic';
    try { history.replaceState(null, '', '#/career-card/' + F.cardCareer); } catch (e) {}
    App.rerender(true);
  };
  AC.card_career = function (el) {
    F.cardCareer = el.value; try { history.replaceState(null, '', '#/career-card/' + F.cardCareer); } catch (e) {} refreshCardPreview();
  };
  AC.card_name = function (el) { F.cardName = el.value; refreshCardPreview(); };
  AC.card_school = function (el) { F.cardSchool = el.value; refreshCardPreview(); };
  AC.card_goal = function (el) { F.cardGoal = el.value; refreshCardPreview(); };
  AC.card_fit = function (el) { F.cardUseFit = el.checked; refreshCardPreview(); };
  AC.card_reset = function () {
    F.cardName = ''; F.cardSchool = ''; F.cardGoal = '';
    ['cardStudentName', 'cardSchoolName', 'cardGoal'].forEach(function (id) { var el = document.getElementById(id); if (el) el.value = ''; });
    refreshCardPreview();
  };
  AC.print_career = function () {
    document.body.classList.add('printing-career-card');
    var clean = function () { document.body.classList.remove('printing-career-card'); window.removeEventListener('afterprint', clean); };
    window.addEventListener('afterprint', clean); setTimeout(function () { window.print(); }, 50);
  };
  function downloadCss() {
    return '*{box-sizing:border-box}body{margin:0;padding:22px;background:#f6f1eb;font-family:Roboto,\"Noto Sans Devanagari\",\"Noto Sans\",\"Nirmala UI\",sans-serif;color:#292323;line-height:1.45}.career-card-sheet{width:210mm;max-width:100%;min-height:297mm;margin:auto;background:#fff;border:1px solid #e7d9cc;border-top:7px solid #ff9f08;box-shadow:0 12px 35px #4c251a18;padding:10mm}.cc-header{display:flex;align-items:center;gap:12px;border-bottom:3px solid #771d1d;padding-bottom:12px}.cc-header img{width:45px;height:58px;object-fit:contain}.cc-header>div{display:flex;flex-direction:column}.cc-header b{color:#771d1d;font-size:17px}.cc-header span{font-size:12px}.cc-header small{color:#6a5f5f}.cc-header-label{margin-left:auto;text-align:right}.cc-header-label strong{color:#771d1d;font-size:13px}.cc-title{display:flex;align-items:center;gap:15px;margin:18px 0}.cc-title-art svg{width:68px;height:68px}.cc-title>div:nth-child(2){flex:1}.cc-title p{font-size:10px;letter-spacing:.12em;color:#a55b05;font-weight:700;margin:0}.cc-title h1{font-size:25px;color:#4a2020;margin:3px 0}.cc-title span{font-size:13px;color:#665b5b}.cc-fit{background:#fff3dd;border-radius:10px;padding:8px;text-align:center}.cc-fit b{display:block;color:#771d1d;font-size:20px}.cc-fit span{font-size:10px}.cc-student{display:flex;gap:20px;background:#fff9ef;border-left:4px solid #ff9f08;padding:8px 12px;margin:12px 0}.cc-student span{display:flex;flex-direction:column}.cc-student small{color:#776969}.cc-student p{width:100%;margin:0}.cc-facts{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cc-fact{border:1px solid #eadfd5;border-radius:8px;padding:8px 10px}.cc-fact span{display:block;font-size:10px;text-transform:uppercase;color:#786868}.cc-fact b{font-size:12px}.cc-columns{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:14px}.career-card-sheet h2{font-size:15px;color:#771d1d;margin:10px 0 5px}.cc-skills,.cc-roadmap{padding-left:19px;font-size:12px}.cc-skills li,.cc-roadmap li{margin:4px 0}.cc-columns p{font-size:11px}.cc-haryana{display:flex;gap:12px;background:#f7efe8;border-radius:10px;padding:10px;margin-top:12px}.cc-haryana-icon svg{width:30px;height:30px;color:#771d1d}.cc-haryana h2{margin:0 0 3px}.cc-haryana p{margin:0;font-size:11px}.cc-official{display:flex;flex-direction:column;border-top:1px solid #eadfd5;margin-top:10px;padding-top:8px;font-size:10px;word-break:break-word}.cc-official b{color:#771d1d}.cc-footer{border-top:2px solid #ff9f08;margin-top:12px;padding-top:7px;font-size:9px;color:#655b5b}.cc-footer p{margin:0 0 4px}.cc-footer div{display:flex;justify-content:space-between;gap:10px}.tree-art{width:100%;height:auto}.tree-line-icon{width:24px;height:24px}.cc-planning{margin-top:12px}.cc-planning h2{margin-bottom:6px}.cc-planning>div{display:grid;grid-template-columns:auto 1fr;gap:8px;align-items:end;margin:7px 0}.cc-planning span{font-size:10px;color:#765b50}.cc-planning i{display:block;border-bottom:1px dashed #c8a78f;height:12px}@media print{body{padding:0;background:#fff}.career-card-sheet{border:0;box-shadow:none;width:auto;max-width:none;min-height:0;padding:4mm}@page{size:A4 portrait;margin:8mm}}@media(max-width:700px){body{padding:8px}.career-card-sheet{min-height:0;padding:18px}.cc-header-label{display:none}.cc-columns{grid-template-columns:1fr}}';
  }
  function saveCard(c, emblem) {
    var opts = { cls: F.cardClass, name: F.cardName, school: F.cardSchool, goal: F.cardGoal, useFit: F.cardUseFit, emblem: emblem };
    var html = '<!doctype html><html lang="' + (App.lang === 'hi' ? 'hi' : 'en') + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(t('career_card_title')) + ' — ' + esc(L(c.name)) + '</title><style>' + downloadCss() + '</style></head><body>' + careerCardMarkup(c, Object.assign({}, opts, { standalone: true })) + '</body></html>';
    var blob = new Blob([html], { type: 'text/html;charset=utf-8' }), url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'career-pathway-card-' + c.id + '.html'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
  }
  AC.download_career_card = function (el) {
    var c = career(el.getAttribute('data-id') || F.cardCareer); if (!c) return;
    var fallback = function () { saveCard(c, window.EMBLEM.indexOf('data:') === 0 ? window.EMBLEM : new URL(window.EMBLEM, location.href).href); };
    if (window.EMBLEM.indexOf('data:') === 0) { saveCard(c, window.EMBLEM); return; }
    fetch(window.EMBLEM).then(function (r) { if (!r.ok) throw new Error('emblem unavailable'); return r.blob(); }).then(function (blob) {
      var reader = new FileReader(); reader.onload = function () { saveCard(c, reader.result); }; reader.onerror = fallback; reader.readAsDataURL(blob);
    }).catch(fallback);
  };
  V['career-card'] = function (args) { return renderCardStudio(args[0] || F.cardCareer); };
  V['pathway-card'] = function (args) { return renderCardStudio(args[0] || F.cardCareer); };

  /* ---- compatibility routes: old bookmarks now resolve into the domain-based tree ---- */
  function oldTreeHasBranch(id, cls) {
    var found = false;
    function walk(list) { (list || []).forEach(function (n) { if (typeof n !== 'string') { if (n.id === id) found = true; walk(n.kids); } }); }
    if (window.TREE && window.TREE[cls]) walk(window.TREE[cls].kids);
    return found;
  }
  function legacyTarget(id, requestedClass) {
    var direct = findBranch(id, requestedClass === '10' || requestedClass === '12' ? requestedClass : null);
    if (direct) return { branchId: id, cls: direct.cls };
    var directPath = findPath(id, requestedClass === '10' || requestedClass === '12' ? requestedClass : null);
    if (directPath) return { branchId: directPath.branch.id, pathId: directPath.node.id, cls: directPath.cls };
    var cls = requestedClass === '10' || requestedClass === '12' ? requestedClass : ((id.indexOf('c10-') === 0 || ['plus2', 'poly', 'iti', 'para', 'short', 'jobs'].indexOf(id) > -1) ? '10' : (id === 'any' ? '12' : F.detailedClass));
    if (!requestedClass && !oldTreeHasBranch(id, cls) && oldTreeHasBranch(id, cls === '10' ? '12' : '10')) cls = cls === '10' ? '12' : '10';
    if (id === 'any') return { root: true, cls: cls };
    var maps10 = { plus2: ['c10-plus2'], pcm: ['c10-plus2', 'c10-science'], pcb: ['c10-plus2', 'c10-science'], com: ['c10-plus2', 'c10-commerce'], arts: ['c10-plus2', 'c10-arts'], poly: ['c10-polytechnic'], iti: ['c10-iti'], para: ['c10-health'], short: ['c10-iti'], jobs: ['c10-govt'], voc: ['c10-iti'], 'g-eng': ['c10-plus2', 'c10-science'], 'g-design': ['c10-plus2', 'c10-science'], 'g-pure': ['c10-plus2', 'c10-science'], 'g-def': ['c10-govt'], 'g-health': ['c10-plus2', 'c10-science'], 'g-agri': ['c10-plus2', 'c10-science'], 'g-fin': ['c10-plus2', 'c10-commerce'], 'g-biz': ['c10-plus2', 'c10-commerce'], 'g-tech': ['c10-plus2', 'c10-commerce'], 'g-svc': ['c10-plus2', 'c10-arts'], 'g-media': ['c10-plus2', 'c10-arts'], 'g-creative': ['c10-plus2', 'c10-arts'], 'g-jobs': ['c10-govt'], 'g-skill': ['c10-iti'] };
    var maps12 = { plus2: ['c12-science'], poly: ['c12-skills'], iti: ['c12-skills'], para: ['c12-science'], short: ['c12-skills'], jobs: ['c12-govt'], pcm: ['c12-science'], pcb: ['c12-science'], com: ['c12-commerce'], arts: ['c12-arts'], voc: ['c12-skills'], 'g-eng': ['c12-science'], 'g-design': ['c12-arts'], 'g-pure': ['c12-science'], 'g-def': ['c12-govt'], 'g-health': ['c12-science'], 'g-agri': ['c12-science'], 'g-fin': ['c12-commerce'], 'g-biz': ['c12-commerce'], 'g-tech': ['c12-digital'], 'g-svc': ['c12-arts'], 'g-media': ['c12-arts'], 'g-creative': ['c12-arts'], 'g-jobs': ['c12-govt'], 'g-skill': ['c12-skills'] };
    var mapped = (cls === '10' ? maps10 : maps12)[id];
    if (mapped) return { branchId: mapped[0], pathId: mapped[1] || '', cls: cls };
    var c = career(id);
    if (c) { var b = branchForCareer(id, cls) || branchForCareer(id, cls === '10' ? '12' : '10'); if (b) return { branchId: b.id, careerId: id, cls: cls }; }
    return { root: true, cls: cls };
  }
  function legacyAfter() { document.body.classList.toggle('classroom-mode', F.classroom); updateStudioSearch(); }
  V.tree = function (args) {
    var cls = args[0] === '10' || args[0] === '12' ? args[0] : F.detailedClass;
    F.tree = cls; F.detailedClass = cls; F.studioSelection = { kind: 'root', id: '' }; F.studioQuery = '';
    return V['detailed-tree']([cls]);
  };
  V.branch = function (args) {
    var target = legacyTarget(args[0] || '', args[1]);
    F.tree = target.cls; F.detailedClass = target.cls;
    if (target.root) { F.studioSelection = { kind: 'root', id: '' }; return V['detailed-tree']([target.cls]); }
    if (target.careerId) { F.studioSelection = { kind: 'career', id: target.careerId, branchId: target.branchId }; return V['detailed-tree']([target.cls, 'career', target.careerId]); }
    return V.path([target.branchId, target.cls, target.pathId]);
  };
  V.streams = function () {
    var b = findBranch('c10-plus2', '10').branch, paths = b.nodes.filter(function (n) { return n.kind === 'path'; });
    var cards = paths.map(function (n) {
      return '<article class="legacy-stream-card" style="--branch-color:#771d1d"><div>' + art(n.icon, '#771d1d') + '<span><small>' + esc(text(n.short)) + '</small><h2>' + esc(text(n.name)) + '</h2></span></div><p>' + esc(text(n.description)) + '</p><h3>' + esc(BI('मुख्य विषय', 'Core subjects')) + '</h3>' + ul(arr(n.subjects)) + '<h3>' + esc(BI('इससे जुड़े करियर', 'Connected careers')) + '</h3><div class="legacy-stream-careers">' + (n.careerIds || []).slice(0, 4).map(function (id) { var c = career(id); return c ? '<a href="#/career/' + esc(id) + '">' + esc(L(c.name)) + '</a>' : ''; }).join('') + '</div><a class="btn" href="#/path/c10-plus2/10/' + esc(n.id) + '">' + esc(BI('पूरा स्ट्रीम विवरण', 'Open full stream guide')) + ' →</a></article>';
    }).join('');
    return '<section class="studio-hero"><div class="wrap"><span class="studio-eyebrow">' + esc(BI('कक्षा 10 के बाद', 'AFTER CLASS 10')) + '</span><h1>' + esc(BI('कक्षा 11–12 की स्ट्रीम: रुचि, क्षमता और लक्ष्य三者।', 'Class 11–12 streams: interest, aptitude and your goal.')) + '</h1><p>' + esc(BI('सिर्फ़ अंक या दूसरों का दबाव नहीं — विषय, सीखने का तरीका, आगे के पाठ्यक्रम और करियर के रास्ते साथ में देखें।', 'Look at subjects, learning preferences, future courses and career routes together—not marks or pressure alone.')) + '</p><div class="dept-hero-actions"><a class="dept-btn primary" href="#/detailed-tree/10">' + esc(BI('कक्षा 10 का ट्री खोलें', 'Open Class 10 tree')) + '</a><a class="dept-btn secondary" href="#/assess">' + esc(BI('अपना आकलन करें', 'Take my assessment')) + '</a></div></div></section><div class="wrap section"><div class="legacy-stream-grid">' + cards + '</div><div class="card stream-question-card"><h2>' + esc(BI('चर्चा के तीन सवाल', 'Three questions for discussion')) + '</h2>' + ul(arr(b.questions).slice(0, 3), true) + '</div><div class="notice">' + esc(BI('स्ट्रीम चुनना भविष्य को सील नहीं करता। विषय-परिवर्तन, पात्रता और प्रवेश के वर्तमान नियम संबंधित संस्था से जाँचें।', 'A stream choice does not seal your future. Verify current subject-change, eligibility and admission rules with the relevant institution.')) + '</div></div>';
  };
  App.after.tree = legacyAfter;
  App.after.branch = legacyAfter;
  App.branchesFor = function (cid) {
    var out = '';
    ['10', '12'].forEach(function (cls) {
      classData(cls).branches.forEach(function (b) {
        var direct = (b.nodes || []).filter(function (n) { return n.kind === 'career' && n.id === cid; })[0];
        var stream = (b.nodes || []).filter(function (n) { return n.kind === 'path' && (n.careerIds || []).indexOf(cid) > -1; })[0];
        if (!direct && !stream && (b.careers || []).indexOf(cid) < 0) return;
        var href, trail;
        if (direct) { href = '#/detailed-tree/' + cls + '/career/' + esc(cid); trail = esc(text(b.name)) + ' › ' + esc(text(direct.name)); }
        else if (stream) { href = '#/path/' + esc(b.id) + '/' + cls + '/' + esc(stream.id); trail = esc(text(b.name)) + ' › ' + esc(text(stream.name)); }
        else { href = '#/detailed-tree/' + cls + '/branch/' + esc(b.id); trail = esc(text(b.name)); }
        out += '<li><b class="cls-tag">' + esc(BI('कक्षा ', 'After Class ') + cls) + '</b> <a href="' + href + '">' + trail + '</a></li>';
      });
    });
    return out ? '<div class="card"><h3>🌳 ' + esc(BI('करियर ग्रोथ ट्री में यह करियर कहाँ है?', 'Where this career appears in the Career Growth Tree')) + '</h3><ul class="trails">' + out + '</ul></div>' : '';
  };

  function renderMiniTree(cls) {
    var d = classData(cls), branches = d.branches.slice(0, 3);
    return '<div class="mini-tree-map"><div class="mini-tree-root">' + art('school', '#771d1d') + '<span><small>' + esc(BI('शुरुआत', 'START')) + '</small><b>' + esc(text(d.root)) + '</b></span></div><svg class="mini-tree-lines" viewBox="0 0 600 45" preserveAspectRatio="none" aria-hidden="true"><path d="M300 0C300 25 100 10 100 45M300 0C300 25 300 25 300 45M300 0C300 25 500 10 500 45"/></svg><div class="mini-tree-branches">' + branches.map(function (b) {
      return '<div class="mini-tree-branch" style="--branch-color:' + b.color + '"><a href="#/detailed-tree/' + cls + '/branch/' + esc(b.id) + '" data-act="studio_open" data-kind="branch" data-id="' + esc(b.id) + '" data-cls="' + cls + '" class="mini-branch-node">' + art(b.icon, inkColor(b.color)) + '<span><b>' + esc(text(b.name)) + '</b><small>' + esc(text(b.short)) + '</small></span></a><div class="mini-leaf-list">' + b.nodes.slice(0, 2).map(function (n) { return '<a href="#/detailed-tree/' + cls + '/' + n.kind + '/' + esc(n.id) + '" data-act="studio_open" data-kind="' + n.kind + '" data-id="' + esc(n.id) + '" data-cls="' + cls + '"><span style="color:' + inkColor(b.color) + '">' + icon(n.icon) + '</span>' + esc(text(n.name)) + '<i>›</i></a>'; }).join('') + '</div></div>';
    }).join('') + '</div></div>';
  }
  window.TreeStudio = { miniTree: renderMiniTree, miniCard: miniCardMarkup, careerCard: careerCardMarkup, classData: classData, art: art, icon: icon, BI: BI };
})();
