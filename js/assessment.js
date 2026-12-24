
/* =====================================================================
   ASSESSMENT  — questionnaire flow, scoring, matching and the results page
   Flow:  intro → profile (situation) → 30 questions → results
   Scoring (all in the browser, nothing is sent anywhere):
     interest fit  = how close your RIASEC scores are to the career's code   (0–100)
     aptitude fit  = your score in the skills the career needs                (0–100)
     feasibility   = cost vs. budget/loan, years-to-earn, moving away, internet (0–100)
     "Dream"  list = 70% interest + 30% aptitude          (what suits you)
     "Practical"   = 45% interest + 15% aptitude + 40% feasibility (what suits you AND your situation)
   ===================================================================== */
(function () {
  'use strict';
  var A = App.A = App.Store.get('assess', null) || { step: 'intro', i: 0, profile: {}, ans: {} };
  function save() { App.Store.set('assess', A); }

  var NI = INTEREST_ITEMS.length, NA = APTITUDE_ITEMS.length, NL = LEARN_ITEMS.length, NQ = NI + NA + NL;
  var FACES = [['😖', 'sc1'], ['🙁', 'sc2'], ['😐', 'sc3'], ['🙂', 'sc4'], ['😍', 'sc5']];

  /* ------------------------------ views ------------------------------ */
  App.views.assess = function () {
    if (A.step === 'profile') return profileView();
    if (A.step === 'q') return questionView();
    return introView();
  };

  function introView() {
    var started = A.step !== 'intro' || Object.keys(A.ans).length;
    var steps = [['👤', 'as_s1', 'as_s1d'], ['❤️', 'as_s2', 'as_s2d'], ['🧮', 'as_s3', 'as_s3d'], ['📖', 'as_s4', 'as_s4d']];
    return '<section class="page-hero"><div class="wrap"><span class="eyebrow">' + t('nav_assess') + '</span><h1>' + t('as_title') + '</h1><p class="lead">' + t('as_lead') + '</p></div></section>' +
      '<div class="wrap section"><div class="grid g4 steps">' + steps.map(function (s, i) {
        return '<div class="card step"><span class="step-n">' + (i + 1) + '</span><div class="ico-tile">' + s[0] + '</div><h3>' + t(s[1]) + '</h3><p>' + t(s[2]) + '</p></div>';
      }).join('') + '</div>' +
      '<div class="cta-row"><button class="btn btn-lg" data-act="a_start">' + (started ? t('as_restart') : t('as_begin')) + ' →</button>' +
      (started && A.step !== 'done' && A.step !== 'intro' ? '<button class="btn btn-ghost btn-lg" data-act="a_resume">' + t('as_resume') + '</button>' : '') +
      (A.step === 'done' ? '<a class="btn btn-ghost btn-lg" href="#/results">' + t('as_see_res') + '</a>' : '') +
      '<span class="muted">⏱ ' + t('as_time') + ' · 🔒 ' + t('as_priv') + '</span></div>' +
      '<div class="notice privacy-inline"><b>🔒 ' + t('priv_assess_t') + '</b><p>' + t('priv_assess_p') + '</p></div>' +
      '<div class="card research"><h3>🔬 ' + t('rs_t') + '</h3><p>' + t('rs_p') + '</p><ul>' +
      ['rs_1', 'rs_2', 'rs_3', 'rs_4', 'rs_5'].map(function (k) { return '<li>' + t(k) + '</li>'; }).join('') + '</ul>' +
      '<p class="note">' + t('rs_note') + '</p></div></div>';
  }

  function profileView() {
    var p = A.profile;
    var html = '<section class="page-hero slim"><div class="wrap"><span class="eyebrow">' + t('as_step') + ' 1 / 4</span><h1>' + t('pf_title') + '</h1><p class="lead">' + t('pf_lead') + '</p></div></section><div class="wrap section"><div class="card form">';
    PROFILE_FIELDS.forEach(function (f) {
      if (f.only) { for (var k in f.only) if (p[k] !== f.only[k]) return; }
      html += '<fieldset><legend>' + L(f.q) + '</legend>' + (f.hint ? '<p class="hint">' + L(f.hint) + '</p>' : '') + '<div class="chips" role="radiogroup">' +
        f.o.map(function (o) {
          var on = p[f.id] === o[0];
          return '<button type="button" role="radio" aria-checked="' + on + '" class="chip' + (on ? ' on' : '') + '" data-act="a_prof" data-f="' + f.id + '" data-v="' + o[0] + '">' + L(o[1]) + '</button>';
        }).join('') + '</div></fieldset>';
    });
    html += '<p id="pf_err" class="err" role="alert" hidden>' + t('pf_err') + '</p><div class="cta-row"><button class="btn btn-ghost" data-act="a_home">← ' + t('back') + '</button><button class="btn btn-lg" data-act="a_prof_next">' + t('next') + ' →</button></div></div></div>';
    return html;
  }

  function qInfo(i) {
    if (i < NI) return { sec: 'int', n: i + 1, tot: NI, item: INTEREST_ITEMS[i] };
    if (i < NI + NA) return { sec: 'apt', n: i - NI + 1, tot: NA, item: APTITUDE_ITEMS[i - NI] };
    return { sec: 'lrn', n: i - NI - NA + 1, tot: NL, item: LEARN_ITEMS[i - NI - NA] };
  }

  function questionView() {
    var i = A.i, q = qInfo(i), cur = A.ans[i], pct = Math.round(i / NQ * 100);
    var secName = { int: 'as_s2', apt: 'as_s3', lrn: 'as_s4' }[q.sec];
    var body = '';
    if (q.sec === 'int') {
      body = '<p class="q-pre">' + t('q_int') + '</p><h2 class="q">' + L(q.item[1]) + '</h2><div class="scale" role="radiogroup" aria-label="' + t('q_int') + '">' +
        FACES.map(function (f, k) {
          return '<button role="radio" aria-checked="' + (cur === k + 1) + '" class="face' + (cur === k + 1 ? ' on' : '') + '" data-act="a_ans" data-v="' + (k + 1) + '"><span class="em">' + f[0] + '</span><span>' + t(f[1]) + '</span></button>';
        }).join('') + '</div>';
    } else if (q.sec === 'apt') {
      body = '<h2 class="q">' + L(q.item.q) + '</h2><div class="opts" role="radiogroup">' + q.item.o.map(function (o, k) {
        return '<button role="radio" aria-checked="' + (cur === k) + '" class="opt' + (cur === k ? ' on' : '') + '" data-act="a_ans" data-v="' + k + '"><b>' + 'ABCD'[k] + '</b>' + L(o) + '</button>';
      }).join('') + '</div><button class="linkbtn" data-act="a_ans" data-v="-1">' + t('skip') + '</button>';
    } else {
      body = '<h2 class="q">' + L(q.item.q) + '</h2><div class="opts" role="radiogroup">' + q.item.o.map(function (o, k) {
        return '<button role="radio" aria-checked="' + (cur === k) + '" class="opt' + (cur === k ? ' on' : '') + '" data-act="a_ans" data-v="' + k + '"><b>' + 'ABCD'[k] + '</b>' + L(o[1]) + '</button>';
      }).join('') + '</div>';
    }
    return '<div class="wrap section qwrap"><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>' +
      '<div class="q-meta"><span class="tag">' + t(secName) + '</span><span>' + t('question') + ' ' + (i + 1) + ' / ' + NQ + '</span></div>' +
      '<div class="card qcard">' + body + '</div>' +
      '<div class="cta-row between"><button class="btn btn-ghost" data-act="a_back">← ' + t('back') + '</button>' +
      (cur != null ? '<button class="btn" data-act="a_next">' + (i === NQ - 1 ? t('as_finish') : t('next')) + ' →</button>' : '<span class="muted">' + t('pick_one') + '</span>') + '</div></div>';
  }

  /* ----------------------------- actions ----------------------------- */
  var ac = App.actions;
  ac.a_start = function () { A.step = 'profile'; A.i = 0; A.ans = {}; save(); App.rerender(); window.scrollTo(0, 0); };
  ac.a_resume = function () { App.rerender(); window.scrollTo(0, 0); };
  ac.a_home = function () { A.step = 'intro'; save(); App.rerender(); };
  ac.a_prof = function (el) {
    A.profile[el.getAttribute('data-f')] = el.getAttribute('data-v');
    if (A.profile.cls === '10') delete A.profile.stream;
    save(); App.rerender(true);
  };
  ac.a_prof_next = function () {
    var p = A.profile;
    if (!p.cls || (p.cls === '12' && !p.stream)) { var e = document.getElementById('pf_err'); e.hidden = false; e.scrollIntoView({ block: 'center' }); return; }
    A.step = 'q'; A.i = 0; save(); App.rerender(); window.scrollTo(0, 0);
  };
  ac.a_ans = function (el) {
    A.ans[A.i] = +el.getAttribute('data-v'); save(); App.rerender(true);
    setTimeout(function () { if (A.step === 'q') ac.a_next(); }, 280);
  };
  ac.a_next = function () {
    if (A.ans[A.i] == null) return;
    if (A.i >= NQ - 1) { A.step = 'done'; save(); App.go('results'); App.render(); window.scrollTo(0, 0); return; }
    A.i++; save(); App.rerender(); window.scrollTo(0, 0);
  };
  ac.a_back = function () { if (A.i === 0) { A.step = 'profile'; } else A.i--; save(); App.rerender(); window.scrollTo(0, 0); };

  /* ------------------------------ scoring ------------------------------ */
  var DEF = { income: '3', earn: 'mid', away: 'yes', loan: 'maybe', net: 'phone', gender: 'o', cat: 'gen', dis: 'n' };
  function P(k) { return A.profile[k] != null ? A.profile[k] : DEF[k]; }

  function compute() {
    var types = 'RIASEC'.split(''), sum = {}, cnt = {};
    types.forEach(function (x) { sum[x] = 0; cnt[x] = 0; });
    INTEREST_ITEMS.forEach(function (it, i) { sum[it[0]] += (A.ans[i] || 3); cnt[it[0]]++; });
    var ri = {}; types.forEach(function (x) { ri[x] = Math.round((sum[x] / cnt[x] - 1) / 4 * 100); });
    var order = types.slice().sort(function (a, b) { return ri[b] - ri[a] || types.indexOf(a) - types.indexOf(b); });
    var ap = { num: [0, 0], log: [0, 0], verb: [0, 0], spa: [0, 0] }, right = 0;
    APTITUDE_ITEMS.forEach(function (it, i) { ap[it.k][1]++; if (A.ans[NI + i] === it.a) { ap[it.k][0]++; right++; } });
    var apt = {}; for (var k in ap) apt[k] = Math.round(ap[k][0] / ap[k][1] * 100);
    var lc = { V: 0, A: 0, R: 0, K: 0 };
    LEARN_ITEMS.forEach(function (it, i) { var v = A.ans[NI + NA + i]; if (v != null && it.o[v]) lc[it.o[v][0]]++; });
    var lorder = Object.keys(lc).sort(function (a, b) { return lc[b] - lc[a]; });
    return { ri: ri, order: order, code: order.slice(0, 3).join(''), apt: apt, aptRight: right, lc: lc, lstyle: lorder[0], lstyle2: lc[lorder[1]] === lc[lorder[0]] ? lorder[1] : null };
  }

  function interestFit(c, r) {
    var w = [3, 2, 1], s = 0, ws = 0;
    c.ri.split('').forEach(function (ch, i) { s += w[i] * r.ri[ch]; ws += w[i]; });
    return s / ws;
  }
  function aptFit(c, r) {
    if (!c.ap.length) return 60;
    var s = 0; c.ap.forEach(function (k) { s += r.apt[k]; }); return s / c.ap.length;
  }
  function feasibility(c) {
    var f = 100, why = [];
    var a = { '1': 0, '2': 1, '3': 2, '4': 3 }[P('income')] + (P('loan') === 'yes' ? 1 : P('loan') === 'maybe' ? 0.5 : 0);
    var pen = Math.max(0, (c.cost - 1 - a)) * 25; f -= pen; if (pen) why.push('cost');
    var allowed = { soon: 2.5, mid: 4.5, long: 99 }[P('earn')];
    if (c.earn > allowed) { f -= Math.min(40, (c.earn - allowed) * 15); why.push('time'); }
    if (c.reloc && P('away') === 'no') { f -= 30; why.push('away'); } else if (c.reloc && P('away') === 'state') f -= 10;
    if (P('net') === 'none' && c.tag && c.tag.indexOf('emerging') > -1) { f -= 10; why.push('net'); }
    return { v: Math.max(0, f), why: why };
  }
  function scoreAll(list, r) {
    return list.map(function (c) {
      var i = interestFit(c, r), a = aptFit(c, r), fe = feasibility(c);
      return { c: c, i: i, a: a, f: fe.v, why: fe.why, dream: 0.7 * i + 0.3 * a, prac: 0.45 * i + 0.15 * a + 0.4 * fe.v };
    });
  }
  function pool(r) {
    var cls = A.profile.cls, st = A.profile.stream;
    if (cls === '12') return CAREERS.filter(function (c) { return c.lv.indexOf('12') > -1 && (c.st.indexOf('any') > -1 || c.st.indexOf(st) > -1); });
    return CAREERS.filter(function (c) { return c.lv.indexOf('10') > -1; });
  }
  function top(arr, key, n) { return arr.slice().sort(function (a, b) { return b[key] - a[key]; }).slice(0, n); }

  /* ---- scholarships that match the profile (also used by the Scholarships page) ---- */
  App.matchSch = function (s) {
    var m = [], cls = +(A.profile.cls || 12), tg = s.tags;
    if (!A.profile.cls) return null;
    var cat = P('cat'), inc = +P('income');
    if (tg.indexOf('girls') > -1 && P('gender') === 'f') m.push('sm_girl');
    if (tg.indexOf('sc') > -1 && cat === 'sc') m.push('sm_sc');
    if (tg.indexOf('bc') > -1 && cat === 'bc') m.push('sm_bc');
    if (tg.indexOf('disabled') > -1 && P('dis') === 'y') m.push('sm_dis');
    if (tg.indexOf('income') > -1 && inc <= 3 && !(tg.indexOf('sc') > -1 || tg.indexOf('bc') > -1) ) m.push('sm_inc');
    if (tg.indexOf('merit') > -1 && m.indexOf('sm_inc') < 0) m.push('sm_merit');
    if (tg.indexOf('loan') > -1 && (P('loan') !== 'no' || inc >= 3)) m.push('sm_loan');
    if (tg.indexOf('stem') > -1 && (A.profile.stream === 'pcm' || A.profile.stream === 'pcb' || cls === 10) && m.length === 0) m.push('sm_stem');
    if (tg.indexOf('all') > -1 && m.length === 0) m.push('sm_all');
    if (tg.indexOf('inst') > -1) m.push('sm_inst');
    var strong = m.some(function (x) { return x !== 'sm_merit' && x !== 'sm_stem'; });
    return { reasons: m, score: m.length ? (strong ? 2 : 1) : 0, later: s.from > cls };
  };

  /* ---- everything the results page and the certificate need, computed once ---- */
  App.report = function () {
    if (A.step !== 'done') return null;
    var r = compute(), cls = A.profile.cls, sc = scoreAll(pool(r), r);
    var R = { r: r, cls: cls, sc: sc, ls: LEARN_STYLES[r.lstyle], dream: top(sc, 'dream', 3), prac: top(sc, 'prac', 3), more: top(sc, 'prac', 9).slice(3) };
    if (cls === '10') {
      var long = top(sc, 'dream', 8), cnt = {};
      long.forEach(function (s, idx) { var k = s.c.rs || s.c.st[0]; if (k !== 'any') cnt[k] = (cnt[k] || 0) + (8 - idx); });
      R.streams = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; });
      R.direct = top(scoreAll(CAREERS.filter(function (c) { return c.lv.indexOf('10') > -1; }), r), 'prac', 3);
    }
    R.sch = SCHOLARSHIPS.map(function (s) { return { s: s, m: App.matchSch(s) }; }).filter(function (x) { return x.m && x.m.score > 0; })
      .sort(function (a, b) { return b.m.score - a.m.score; }).slice(0, 4);
    return R;
  };

  /* ------------------------------ results ------------------------------ */
  function radar(r) {
    var types = 'RIASEC'.split(''), cx = 150, cy = 140, R = 95, pts = [], grid = '', axes = '', labels = '';
    for (var g = 1; g <= 4; g++) {
      var gp = types.map(function (_, i) { var an = -Math.PI / 2 + i * Math.PI / 3; return (cx + R * g / 4 * Math.cos(an)).toFixed(1) + ',' + (cy + R * g / 4 * Math.sin(an)).toFixed(1); }).join(' ');
      grid += '<polygon points="' + gp + '" fill="none" stroke="#d9dfeb" stroke-width="1"/>';
    }
    types.forEach(function (x, i) {
      var an = -Math.PI / 2 + i * Math.PI / 3, v = Math.max(8, r.ri[x]) / 100;
      pts.push((cx + R * v * Math.cos(an)).toFixed(1) + ',' + (cy + R * v * Math.sin(an)).toFixed(1));
      axes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + R * Math.cos(an)).toFixed(1) + '" y2="' + (cy + R * Math.sin(an)).toFixed(1) + '" stroke="#d9dfeb"/>';
      var lx = cx + (R + 22) * Math.cos(an), ly = cy + (R + 22) * Math.sin(an);
      labels += '<circle cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" r="14" fill="' + RIASEC[x].c + '"/><text x="' + lx.toFixed(1) + '" y="' + (ly + 5).toFixed(1) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">' + x + '</text>';
    });
    return '<svg viewBox="0 0 300 280" class="radar" role="img" aria-label="' + t('res_radar') + '">' + grid + axes + '<polygon points="' + pts.join(' ') + '" fill="rgba(226,154,31,.28)" stroke="#e29a1f" stroke-width="2.5" stroke-linejoin="round"/>' + labels + '</svg>';
  }
  function bar(label, pct, color) {
    return '<div class="bar"><span class="bar-l">' + label + '</span><span class="bar-t"><i style="width:' + Math.max(3, pct) + '%;background:' + color + '"></i></span><b>' + pct + '%</b></div>';
  }
  function chips(s) {
    var out = ['<span class="mini">' + ['', '₹ ' + t('c_low'), '₹₹ ' + t('c_mid'), '₹₹₹ ' + t('c_high')][s.c.cost] + '</span>',
      '<span class="mini">⏳ ' + (s.c.earn <= 1 ? '≤1' : s.c.earn) + ' ' + t('yrs') + '</span>',
      '<span class="mini">' + (s.c.reloc ? '🚆 ' + t('may_move') : '🏠 ' + t('local_ok')) + '</span>'];
    return out.join('');
  }
  function recCard(s, r, kind) {
    var c = s.c, topLetters = r.code.split(''), match = c.ri.split('').filter(function (x) { return topLetters.indexOf(x) > -1; });
    var val = Math.round(kind === 'prac' ? s.prac : s.dream);
    var label = val >= 70 ? t('fit_great') : val >= 52 ? t('fit_good') : t('fit_poss');
    var notes = [];
    if (match.length) notes.push(t('why_int') + ' ' + match.map(function (x) { return L(RIASEC[x].name).split(' — ')[0]; }).join(' + '));
    var wmap = { cost: 'why_cost', time: 'why_time', away: 'why_away', net: 'why_net' };
    if (kind === 'prac' && s.why.length) notes.push('⚠ ' + s.why.map(function (w) { return t(wmap[w]); }).join(' · '));
    return '<a class="card rec" href="#/career/' + c.id + '"><div class="rec-h"><span class="ico-tile">' + c.ico + '</span><div><h4>' + L(c.name) + '</h4><span class="fit f' + (val >= 70 ? 3 : val >= 52 ? 2 : 1) + '">' + label + ' · ' + val + '%</span></div></div>' +
      '<div class="meter"><i style="width:' + val + '%"></i></div><p class="why">' + notes.join('<br>') + '</p><div class="minis">' + chips(s) + '</div></a>';
  }

  App.radarSvg = function (r) { return radar(r); };
  App.fitFor = function (c) {
    if (A.step !== 'done') return null;
    var s = scoreAll([c], compute())[0];
    return { prac: Math.round(s.prac), i: Math.round(s.i) };
  };

  App.views.results = function () {
    if (A.step !== 'done') return '<div class="wrap section"><div class="card empty"><h1>' + t('res_none') + '</h1><p>' + t('res_none_p') + '</p><a class="btn" href="#/assess">' + t('as_begin') + ' →</a></div></div>';
    var R = App.report(), r = R.r, cls = R.cls, ls = R.ls;
    var top = R.prac.slice(0, 3), topIds = top.map(function (s) { return s.c.id; });
    var others = R.sc.filter(function (s) { return topIds.indexOf(s.c.id) < 0; }).sort(function (a, b) { return b.prac - a.prac; }).slice(0, 6);
    var incomeText = ['', t('inc1'), t('inc2'), t('inc3'), t('inc4')][+P('income')];

    function resultCareerCard(s, index, kind) {
      var c = s.c, val = Math.round(kind === 'prac' ? s.prac : s.dream);
      var label = val >= 70 ? t('fit_great') : val >= 52 ? t('fit_good') : t('fit_poss');
      return '<article class="card result-career-card" data-career-id="' + c.id + '"><div class="result-card-number">' + (index + 1) + '</div><div class="result-career-head"><span class="ico-tile">' + c.ico + '</span><div><h3>' + esc(L(c.name)) + '</h3><p>' + esc(L(c.dur)) + ' · ' + esc(c.ri) + '</p></div><span class="fit f' + (val >= 70 ? 3 : val >= 52 ? 2 : 1) + '">' + label + ' · ' + val + '%</span></div>' +
        '<div class="meter"><i style="width:' + val + '%"></i></div><p class="result-card-about">' + esc(L(c.about)) + '</p>' +
        '<dl class="result-facts"><div><dt>' + esc(t('f_elig')) + '</dt><dd>' + esc(L(c.elig)) + '</dd></div><div><dt>' + esc(t('f_exam')) + '</dt><dd>' + esc(L(c.exams)) + '</dd></div><div><dt>' + esc(t('f_cost')) + '</dt><dd>' + esc(['', '₹ ' + t('c_low'), '₹₹ ' + t('c_mid'), '₹₹₹ ' + t('c_high')][c.cost]) + '</dd></div><div><dt>' + esc(t('f_earn')) + '</dt><dd>' + esc(c.earn + ' ' + t('yrs')) + '</dd></div></dl>' +
        '<details class="result-roadmap"><summary>' + esc(t('roadmap')) + '</summary><ol>' + L(c.path).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></details>' +
        '<div class="cta-row"><a class="btn btn-ghost sm" href="#/career/' + c.id + '">' + esc(t('result_career_details')) + ' →</a><a class="btn btn-ghost sm" href="#/career-card/' + c.id + '">🖨️ ' + esc(t('result_card')) + '</a></div></article>';
    }

    var html = '<section class="page-hero results-hero"><div class="wrap"><span class="eyebrow">' + esc(t('res_eyebrow')) + '</span><h1>' + esc(t('result_best')) + '</h1><p class="lead">' + esc(t('result_best_p')) + '</p>' +
      '<div class="code-line"><span>' + esc(t('res_code')) + '</span>' + r.code.split('').map(function (x) { return '<b style="background:' + RIASEC[x].c + '">' + x + '</b>'; }).join('') + '</div>' +
      '<div class="cta-row no-print"><button class="btn btn-light" data-act="print">🖨 ' + esc(t('print')) + '</button><a class="btn btn-light" href="#/certificate">🎓 ' + esc(t('cert_btn')) + '</a><a class="btn btn-ghost-light" href="#/assess">↺ ' + esc(t('retake')) + '</a></div></div></section>' +
      '<div class="wrap section result-layout"><div class="notice result-warning">' + esc(t('result_guide_note')) + '</div>';

    var streamKeys = cls === '10' && R.streams && R.streams.length ? R.streams : [cls === '12' && A.profile.stream ? A.profile.stream : 'any'];
    var streamKey = streamKeys[0] || 'any';
    html += '<section class="result-stream"><h2 class="sec-t">🛤️ ' + esc(t('res_stream')) + '</h2><div class="card stream-card"><div class="stream-big">' + esc(t('st_' + streamKey) === 'st_' + streamKey ? t('st_any') : t('st_' + streamKey)) + '</div><p>' + esc(t('res_stream_p')) + (streamKeys[1] ? ' ' + esc(t('res_stream_2')) + ' <b>' + esc(t('st_' + streamKeys[1])) + '</b>.' : '') + '</p></div></section>';

    html += '<section class="result-paths"><div class="sec-head"><div><h2 class="sec-t">🎯 ' + esc(t('result_top')) + '</h2><p class="muted">' + esc(t('result_top_p')) + '</p></div></div><div class="grid g3 top-career-grid">' + top.map(function (s, i) { return resultCareerCard(s, i, 'prac'); }).join('') + '</div></section>';

    html += '<details class="result-disclosure card"><summary><span>🔀 ' + esc(t('result_other_fit')) + '</span><span class="disclosure-count">' + others.length + '</span></summary><p class="muted">' + esc(t('result_other_p')) + '</p><div class="grid g3">' + others.map(function (s) { return recCard(s, r, 'prac'); }).join('') + '</div></details>';

    html += '<details class="result-disclosure card result-profile-details"><summary><span>👤 ' + esc(t('result_profile')) + '</span><span class="disclosure-count">✓</span></summary><p class="muted">' + esc(t('result_profile_p')) + '</p><div class="grid g2 res-top">' +
      '<div class="card"><h3>' + esc(t('res_int')) + '</h3><div class="radar-wrap">' + radar(r) + '<div class="bars">' + r.order.map(function (x) { return bar(L(RIASEC[x].name).split(' — ')[0], r.ri[x], RIASEC[x].c); }).join('') + '</div></div></div>' +
      '<div class="card"><h3>' + esc(t('res_top3')) + '</h3>' + r.order.slice(0, 3).map(function (x) { return '<div class="type"><b class="tdot" style="background:' + RIASEC[x].c + '">' + x + '</b><div><h4>' + esc(L(RIASEC[x].name)) + '</h4><p>' + esc(L(RIASEC[x].d)) + '</p></div></div>'; }).join('') + '</div>' +
      '<div class="card"><h3>' + esc(t('res_apt')) + '</h3><p class="hint">' + esc(t('res_apt_h')) + ' ' + r.aptRight + ' / ' + NA + '</p>' + Object.keys(r.apt).map(function (k) { return bar(L(APTITUDE_NAMES[k]), r.apt[k], '#2b6cd4'); }).join('') + '</div>' +
      '<div class="card"><h3>' + ls.ico + ' ' + esc(t('res_learn')) + ': ' + esc(L(ls.name)) + (r.lstyle2 ? ' + ' + esc(L(LEARN_STYLES[r.lstyle2].name)) : '') + '</h3><p>' + esc(L(ls.tip)) + (r.lstyle2 ? ' ' + esc(L(LEARN_STYLES[r.lstyle2].tip)) : '') + '</p><p class="hint">' + esc(t('res_learn_h')) + '</p><p class="ctx"><b>' + esc(t('res_ctx')) + ':</b> ' + esc(t('cls_' + cls)) + (A.profile.stream ? ' · ' + esc(t('st_' + A.profile.stream)) : '') + ' · ' + esc(incomeText) + ' · ' + esc(t('earn_' + P('earn'))) + ' · ' + esc(t('away_' + P('away'))) + '</p></div></div></details>';

    html += '<section class="result-scholarships"><h2 class="sec-t">🎁 ' + esc(t('res_sch')) + '</h2>';
    if (R.sch.length) {
      html += '<div class="grid g2">' + R.sch.map(function (x) { return '<div class="card sch-mini"><h4>' + esc(L(x.s.name)) + '</h4><p>' + esc(L(x.s.who)) + '</p><div class="minis">' + x.m.reasons.map(function (k) { return '<span class="mini ok">✓ ' + esc(t(k)) + '</span>'; }).join('') + (x.m.later ? '<span class="mini">' + esc(t('sm_later')) + '</span>' : '') + '</div>' + (x.s.url ? ext(x.s.url, x.s.site) : '') + '</div>'; }).join('') + '</div>';
    } else html += '<div class="notice">' + esc(t('result_no_sch')) + '</div>';
    html += '<p><a class="btn btn-ghost" href="#/scholarships">' + esc(t('res_sch_all')) + ' →</a></p></section>';

    var steps = cls === '10' ? ['ns10_1', 'ns10_2', 'ns10_3', 'ns10_4'] : ['ns12_1', 'ns12_2', 'ns12_3', 'ns12_4'];
    html += '<section class="result-next"><h2 class="sec-t">✅ ' + esc(t('res_next')) + '</h2><ol class="next card">' + steps.map(function (k) { return '<li>' + esc(t(k)) + '</li>'; }).join('') + '</ol></section>' +
      '<section class="result-feedback card"><div><h2>' + esc(t('result_feedback')) + '</h2><p>' + esc(t('result_feedback_p')) + '</p><span class="feedback-total-inline"><b>129</b> ' + esc(t('feedback_total')) + '</span></div><div class="cta-row"><button class="btn btn-ghost" data-act="download_feedback">⬇ ' + esc(t('download_summary')) + '</button><a class="btn btn-ghost" href="#/feedback">' + esc(t('nav_feedback')) + ' →</a></div></section>' +
      '<div class="notice">' + esc(t('res_disc')) + '</div></div>';
    return html;
  };
})();

