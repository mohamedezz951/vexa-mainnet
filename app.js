(function () {
  'use strict';

  var LANGS = [
    { id: 'en', name: 'English', native: 'English', flag: '\uD83C\uDDEC\uD83C\uDDE7', rtl: false },
    { id: 'ar', name: 'Arabic', native: '\u0627\u0644\u0639\u0631\u0628\u064A\u0629', flag: '\uD83C\uDDF8\uD83C\uDDE6', rtl: true },
    { id: 'zh', name: 'Chinese', native: '\u4E2D\u6587', flag: '\uD83C\uDDE8\uD83C\uDDF3', rtl: false },
    { id: 'de', name: 'German', native: 'Deutsch', flag: '\uD83C\uDDE9\uD83C\uDDEA', rtl: false }
  ];
  var SPEECH = { en: 'en-GB', ar: 'ar-SA', zh: 'zh-CN', de: 'de-DE' };
  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var SECTIONS = [
    { id: 'reading', label: 'Reading', ico: '\u25A4' },
    { id: 'writing', label: 'Writing', ico: '\u270E' },
    { id: 'listening', label: 'Listening', ico: '\u25C9' },
    { id: 'speaking', label: 'Speaking', ico: '\u25B6' },
    { id: 'grammar', label: 'Grammar', ico: '\u2261' },
    { id: 'vocabulary', label: 'Vocabulary', ico: '\u25C8' }
  ];

  var KEY = 'vexa.v1';
  var store = load();

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && typeof s === 'object') {
          s.p = s.p || {};
          s.recent = s.recent || [];
          return s;
        }
      }
    } catch (e) {}
    return { name: '', p: {}, recent: [] };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
  }
  function data(lang) { return (window.VEXA && window.VEXA[lang]) || null; }
  function lessons(lang, level, section) {
    var d = data(lang);
    if (!d || !d.levels || !d.levels[level]) return [];
    return d.levels[level][section] || [];
  }
  function rec(lang, level, section, i) {
    var l = store.p[lang];
    return l && l[level] && l[level][section] ? l[level][section][i] : null;
  }
  function setRec(lang, level, section, i, val) {
    store.p[lang] = store.p[lang] || {};
    store.p[lang][level] = store.p[lang][level] || {};
    store.p[lang][level][section] = store.p[lang][level][section] || {};
    store.p[lang][level][section][i] = val;
    save();
  }

  function counts(lang) {
    var total = 0, done = 0, sum = 0;
    LEVELS.forEach(function (lv) {
      SECTIONS.forEach(function (sec) {
        lessons(lang, lv, sec.id).forEach(function (_, i) {
          total++;
          var r = rec(lang, lv, sec.id, i);
          if (r && r.done) { done++; sum += (r.best || 0); }
        });
      });
    });
    return { total: total, done: done, avg: done ? Math.round(sum / done) : 0 };
  }
  function levelCounts(lang, level) {
    var total = 0, done = 0;
    SECTIONS.forEach(function (sec) {
      lessons(lang, level, sec.id).forEach(function (_, i) {
        total++;
        var r = rec(lang, level, sec.id, i);
        if (r && r.done) done++;
      });
    });
    return { total: total, done: done };
  }
  function sectionCounts(lang, level, section) {
    var ls = lessons(lang, level, section), done = 0;
    ls.forEach(function (_, i) {
      var r = rec(lang, level, section, i);
      if (r && r.done) done++;
    });
    return { total: ls.length, done: done };
  }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var view = document.getElementById('view');
  var who = document.getElementById('who');

  function go(hash) { location.hash = hash; }

  function home() {
    var cards = LANGS.map(function (l) {
      var c = counts(l.id);
      return '<a class="card" href="#/l/' + l.id + '">' +
        '<span class="code">' + l.id.toUpperCase() + '</span>' +
        '<div class="flag">' + l.flag + '</div>' +
        '<div class="name">' + esc(l.name) + '</div>' +
        '<div class="native">' + esc(l.native) + '</div>' +
        '<div class="sub">' + c.done + ' of ' + c.total + ' lessons complete</div>' +
        '<div class="bar"><i style="width:' + pct(c.done, c.total) + '%"></i></div>' +
        '</a>';
    }).join('');
    return '<h1>Hi ' + esc(store.name || 'there') + '</h1>' +
      '<p class="lead">Pick a language. Every lesson ends with a short quiz; 60% or more marks it complete.</p>' +
      '<div class="grid two">' + cards + '</div>';
  }

  function langScreen(id) {
    var l = LANGS.filter(function (x) { return x.id === id; })[0];
    if (!l) return notFound();
    var cards = LEVELS.map(function (lv) {
      var c = levelCounts(id, lv);
      return '<a class="card" href="#/l/' + id + '/' + lv + '">' +
        '<span class="code">' + lv + '</span>' +
        '<div class="name">' + lv + '</div>' +
        '<div class="sub">' + c.done + ' / ' + c.total + ' lessons</div>' +
        '<div class="bar gold"><i style="width:' + pct(c.done, c.total) + '%"></i></div>' +
        '</a>';
    }).join('');
    return '<a class="back" href="#/">All languages</a>' +
      '<h1>' + l.flag + ' ' + esc(l.name) + '</h1>' +
      '<p class="lead">' + esc(l.native) + ' · six levels, six skills each.</p>' +
      '<div class="grid three">' + cards + '</div>';
  }

  function levelScreen(id, lv) {
    var l = LANGS.filter(function (x) { return x.id === id; })[0];
    if (!l || LEVELS.indexOf(lv) < 0) return notFound();
    var cards = SECTIONS.map(function (sec) {
      var c = sectionCounts(id, lv, sec.id);
      return '<a class="card' + (c.total ? '' : ' lock') + '" href="#/l/' + id + '/' + lv + '/' + sec.id + '">' +
        '<div class="flag">' + sec.ico + '</div>' +
        '<div class="name">' + sec.label + '</div>' +
        '<div class="sub">' + (c.total ? c.done + ' / ' + c.total + ' done' : 'no lessons yet') + '</div>' +
        '<div class="bar"><i style="width:' + pct(c.done, c.total) + '%"></i></div>' +
        '</a>';
    }).join('');
    return '<a class="back" href="#/l/' + id + '">' + esc(l.name) + '</a>' +
      '<h1>' + lv + ' · ' + esc(l.name) + '</h1>' +
      '<p class="lead">Choose a skill.</p>' +
      '<div class="grid three">' + cards + '</div>';
  }

  function sectionScreen(id, lv, sec) {
    var l = LANGS.filter(function (x) { return x.id === id; })[0];
    var s = SECTIONS.filter(function (x) { return x.id === sec; })[0];
    if (!l || !s) return notFound();
    var ls = lessons(id, lv, sec);
    if (!ls.length) {
      return '<a class="back" href="#/l/' + id + '/' + lv + '">' + lv + '</a>' +
        '<h1>' + s.label + '</h1><p class="lead">No lessons here yet.</p>';
    }
    var items = ls.map(function (les, i) {
      var r = rec(id, lv, sec, i);
      return '<li><a class="li-main" href="#/l/' + id + '/' + lv + '/' + sec + '/' + i + '" style="display:block;min-width:0">' +
        '<div class="li-title">' + (i + 1) + '. ' + esc(les.t) + '</div>' +
        '<div class="li-sub">' + esc(les.sub || (les.quiz ? les.quiz.length + ' quiz questions' : '')) + '</div></a>' +
        '<div class="li-right">' + (r && r.done ? '✓ ' + r.best + '%' : '→') + '</div></li>';
    }).join('');
    return '<a class="back" href="#/l/' + id + '/' + lv + '">' + lv + '</a>' +
      '<h1>' + s.label + '</h1>' +
      '<p class="lead">' + esc(l.name) + ' · ' + lv + ' · ' + ls.length + ' lesson' + (ls.length > 1 ? 's' : '') + '</p>' +
      '<ul class="list">' + items + '</ul>';
  }

  function lessonScreen(id, lv, sec, idx) {
    var l = LANGS.filter(function (x) { return x.id === id; })[0];
    var les = lessons(id, lv, sec)[idx];
    if (!l || !les) return notFound();
    var rtlClass = l.rtl ? ' rtl' : '';
    var body = '<div class="lesson-body' + rtlClass + '">' +
      '<p>' + esc(les.intro) + '</p>' +
      (les.pts && les.pts.length ? '<ul>' + les.pts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' : '') +
      (les.ex && les.ex.length ? '<div class="ex">' + les.ex.map(function (e) {
        return '<div><b>' + esc(e[0]) + '<button class="say" data-say="' + esc(e[0]) + '" aria-label="Play">\uD83D\uDD0A</button></b><span>' + esc(e[1]) + '</span></div>';
      }).join('') + '</div>' : '') +
      '</div>';
    return '<a class="back" href="#/l/' + id + '/' + lv + '/' + sec + '">' + esc(SECTIONS.filter(function (x) { return x.id === sec; })[0].label) + '</a>' +
      '<h1>' + esc(les.t) + '</h1>' +
      '<p class="lead">' + esc(l.name) + ' · ' + lv + ' · lesson ' + (Number(idx) + 1) + '</p>' +
      body +
      '<div id="quiz"></div>';
  }

  function notFound() {
    return '<h1>Not found</h1><p class="lead">That screen does not exist. <a href="#/">Go home</a>.</p>';
  }

  function progressScreen() {
    var rows = LANGS.map(function (l) {
      var c = counts(l.id);
      return '<div class="card" style="margin-bottom:12px">' +
        '<div class="name">' + l.flag + ' ' + esc(l.name) + '</div>' +
        '<div class="sub">' + c.done + ' of ' + c.total + ' lessons complete · average ' + c.avg + '%</div>' +
        '<div class="bar gold"><i style="width:' + pct(c.done, c.total) + '%"></i></div>' +
        '<div style="margin-top:14px">' + LEVELS.map(function (lv) {
          var lc = levelCounts(l.id, lv);
          return '<div style="display:flex;justify-content:space-between;font-size:13px;color:var(--muted);padding:4px 0">' +
            '<span>' + lv + '</span><span>' + lc.done + '/' + lc.total + '</span></div>';
        }).join('') + '</div></div>';
    }).join('');

    var recent = (store.recent || []).slice(0, 8).map(function (r) {
      var l = LANGS.filter(function (x) { return x.id === r.lang; })[0];
      var s = SECTIONS.filter(function (x) { return x.id === r.section; })[0];
      return '<li><div class="li-main"><div class="li-title">' + esc(l ? l.name : r.lang) + ' · ' + esc(r.level) + ' · ' + esc(s ? s.label : r.section) + '</div>' +
        '<div class="li-sub">' + esc(r.title) + '</div></div><div class="li-right">' + r.score + '%</div></li>';
    }).join('');

    var done = 0, sum = 0, best = 0;
    LANGS.forEach(function (l) {
      var c = counts(l.id);
      done += c.done; sum += c.avg * c.done; if (c.done) best = Math.max(best, c.avg);
    });
    var avgAll = done ? Math.round(sum / done) : 0;

    return '<h1>Progress</h1>' +
      '<p class="lead">Signed in on this device as <b>' + esc(store.name || '—') + '</b>.</p>' +
      '<div class="grid three" style="margin-bottom:20px">' +
        '<div class="stat"><div class="n">' + done + '</div><div class="l">lessons complete</div></div>' +
        '<div class="stat"><div class="n">' + avgAll + '%</div><div class="l">average score</div></div>' +
        '<div class="stat"><div class="n">' + (store.recent || []).length + '</div><div class="l">sessions</div></div>' +
      '</div>' +
      '<h2>By language</h2>' + rows +
      '<h2>Recent activity</h2>' +
      (recent ? '<ul class="list">' + recent + '</ul>' : '<p class="muted">No lessons finished yet. Your recent scores will show here.</p>') +
      '<div class="btn-row"><button class="btn" id="reset">Reset all progress</button></div>';
  }

  // ---------- quiz ----------
  var quizState = null;

  function renderQuiz() {
    var host = document.getElementById('quiz');
    if (!host || !quizState) return;
    var les = quizState.les, qs = les.quiz, i = quizState.i;
    var rtl = quizState.rtl ? ' rtl' : '';

    if (quizState.finished) {
      var pctScore = Math.round((quizState.correct / qs.length) * 100);
      var passed = pctScore >= 60;
      host.innerHTML = '<div class="score"><div class="big">' + pctScore + '%</div><div>' +
        '<div style="font-weight:700">' + (passed ? 'Lesson complete' : 'Not yet') + '</div>' +
        '<div class="muted" style="font-size:13px">' + quizState.correct + ' of ' + qs.length + ' correct' +
        (passed ? '' : ' · 60% needed to complete') + '</div></div></div>' +
        '<div class="btn-row"><button class="btn primary" id="retry">Try again</button></div>' +
        '<div class="btn-row"><a class="btn row" href="#/l/' + quizState.lang + '/' + quizState.level + '/' + quizState.section + '">Back to lessons</a></div>';
      document.getElementById('retry').addEventListener('click', function () {
        quizState.i = 0; quizState.correct = 0; quizState.finished = false; quizState.answered = false;
        renderQuiz();
      });
      return;
    }

    var q = qs[i];
    var html = '<h2>Quiz · ' + (i + 1) + ' of ' + qs.length + '</h2><div class="q' + rtl + '"><div class="qtext">' + esc(q.q) + '</div>';

    if (q.o) {
      html += q.o.map(function (o, k) {
        var cls = 'opt';
        if (quizState.answered) {
          if (k === q.a) cls += ' right';
          else if (k === quizState.picked) cls += ' wrong';
        }
        return '<button class="' + cls + '" data-opt="' + k + '">' + esc(o) + '</button>';
      }).join('');
    } else {
      html += '<input id="typed" class="opt" type="text" placeholder="Type your answer" autocomplete="off"' +
        (quizState.answered ? ' disabled' : '') + ' value="' + esc(quizState.typed || '') + '">' +
        (quizState.answered ? '' : '<button class="btn primary" id="check" style="margin-top:6px">Check</button>');
    }
    html += '<div class="fb" id="fb"></div></div>' +
      (quizState.answered && i + 1 < qs.length ? '<div class="btn-row"><button class="btn primary" id="next">Next question</button></div>' : '') +
      (quizState.answered && i + 1 === qs.length ? '<div class="btn-row"><button class="btn primary" id="finish">See score</button></div>' : '');
    host.innerHTML = html;

    if (quizState.answered) {
      var fb = document.getElementById('fb');
      fb.className = 'fb ' + (quizState.lastOk ? 'ok' : 'no');
      fb.textContent = quizState.lastOk ? 'Correct.' : 'Correct answer: ' + (q.o ? q.o[q.a] : q.ans[0]);
    }

    Array.prototype.forEach.call(host.querySelectorAll('[data-opt]'), function (b) {
      b.addEventListener('click', function () {
        if (quizState.answered) return;
        quizState.picked = Number(b.getAttribute('data-opt'));
        quizState.answered = true;
        quizState.lastOk = quizState.picked === q.a;
        if (quizState.lastOk) quizState.correct++;
        renderQuiz();
      });
    });
    var check = document.getElementById('check');
    if (check) check.addEventListener('click', function () {
      var v = (document.getElementById('typed').value || '').trim().toLowerCase();
      if (!v) return;
      quizState.typed = document.getElementById('typed').value;
      quizState.answered = true;
      quizState.lastOk = q.ans.some(function (a) { return a.toLowerCase() === v; });
      if (quizState.lastOk) quizState.correct++;
      renderQuiz();
    });
    var next = document.getElementById('next');
    if (next) next.addEventListener('click', function () {
      quizState.i++; quizState.answered = false; quizState.typed = ''; renderQuiz();
    });
    var finish = document.getElementById('finish');
    if (finish) finish.addEventListener('click', function () {
      quizState.finished = true;
      var p = Math.round((quizState.correct / qs.length) * 100);
      var prev = rec(quizState.lang, quizState.level, quizState.section, quizState.idx);
      setRec(quizState.lang, quizState.level, quizState.section, quizState.idx, {
        done: (prev && prev.done) || p >= 60,
        best: Math.max(p, (prev && prev.best) || 0)
      });
      store.recent.unshift({
        lang: quizState.lang, level: quizState.level, section: quizState.section,
        title: quizState.les.t, score: p, ts: Date.now()
      });
      store.recent = store.recent.slice(0, 20);
      save();
      renderQuiz();
    });
  }

  function startQuiz(lang, level, section, idx, les, rtl) {
    quizState = { lang: lang, level: level, section: section, idx: Number(idx), les: les, i: 0, correct: 0, finished: false, answered: false, picked: -1, typed: '', rtl: rtl };
    renderQuiz();
  }

  // ---------- router ----------
  function route() {
    var h = (location.hash || '#/').replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    var html = '';
    if (parts.length === 0) html = home();
    else if (parts[0] === 'progress') html = progressScreen();
    else if (parts[0] === 'l' && parts[1]) {
      if (parts.length === 2) html = langScreen(parts[1]);
      else if (parts.length === 3) html = levelScreen(parts[1], parts[2]);
      else if (parts.length === 4) html = sectionScreen(parts[1], parts[2], parts[3]);
      else if (parts.length === 5) html = lessonScreen(parts[1], parts[2], parts[3], parts[4]);
      else html = notFound();
    } else html = notFound();

    view.innerHTML = html;
    view.setAttribute('data-lang', parts[1] || 'en');
    who.textContent = store.name || '';
    Array.prototype.forEach.call(document.querySelectorAll('[data-nav]'), function (a) {
      var k = a.getAttribute('data-nav');
      var on = (k === 'home' && parts.length === 0) || (k === 'progress' && parts[0] === 'progress');
      a.classList.toggle('active', on);
    });
    var reset = document.getElementById('reset');
    if (reset) reset.addEventListener('click', function () {
      if (!confirm('Reset all progress? Your name stays.')) return;
      store.p = {}; store.recent = []; save(); route();
    });
    if (parts.length === 5) {
      var l = LANGS.filter(function (x) { return x.id === parts[1]; })[0];
      var les = lessons(parts[1], parts[2], parts[3])[Number(parts[4])];
      if (l && les) startQuiz(parts[1], parts[2], parts[3], parts[4], les, l.rtl);
    }
    window.scrollTo(0, 0);
  }

  function speak(text, langId) {
    try {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = SPEECH[langId] || 'en-GB';
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  view.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-say]') : null;
    if (!b) return;
    speak(b.getAttribute('data-say'), view.getAttribute('data-lang'));
  });

  // ---------- gate ----------
  var gate = document.getElementById('gate');
  var gateForm = document.getElementById('gate-form');
  var gateName = document.getElementById('gate-name');
  if (!store.name) {
    gate.hidden = false;
  }
  gateForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = (gateName.value || '').trim();
    if (!n) return;
    store.name = n.slice(0, 24);
    save();
    gate.hidden = true;
    route();
  });

  window.addEventListener('hashchange', route);
  route();
})();
