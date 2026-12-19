(function () {
  'use strict';

  var LANGS = [
    { id: 'en', name: 'English', native: 'English', rtl: false },
    { id: 'ar', name: 'Arabic', native: '\u0627\u0644\u0639\u0631\u0628\u064A\u0629', rtl: true },
    { id: 'zh', name: 'Chinese', native: '\u4E2D\u6587', rtl: false },
    { id: 'de', name: 'German', native: 'Deutsch', rtl: false }
  ];
  /* Flags are drawn, not emoji: emoji flags have no glyph on some devices and
     show as empty boxes there. Same countries as before: GB, SA, CN, DE. */
  function flagSvg(id, cls) {
    var open = '<svg viewBox="0 0 24 16" class="' + (cls || 'flag-svg') + '" aria-hidden="true" focusable="false" role="presentation">';
    var end = '</svg>';
    if (id === 'en') {
      return open +
        '<rect width="24" height="16" fill="#012169"/>' +
        '<path d="M0 0 24 16M24 0 0 16" stroke="#ffffff" stroke-width="3.2"/>' +
        '<path d="M0 0 24 16M24 0 0 16" stroke="#c8102e" stroke-width="1.5"/>' +
        '<path d="M12 0v16M0 8h24" stroke="#ffffff" stroke-width="5.2"/>' +
        '<path d="M12 0v16M0 8h24" stroke="#c8102e" stroke-width="3"/>' + end;
    }
    if (id === 'ar') {
      return open +
        '<rect width="24" height="16" fill="#006c35"/>' +
        '<path d="M4.4 10.9h15.2" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M4.6 8.4c.9-1.1 1.9-1.1 2.8 0s1.8 1.1 2.7 0 1.8-1.1 2.7 0 1.8 1.1 2.7 0 1.7-.9 2.5-.3" fill="none" stroke="#ffffff" stroke-width="1.05" stroke-linecap="round"/>' + end;
    }
    if (id === 'zh') {
      return open +
        '<rect width="24" height="16" fill="#de2910"/>' +
        '<path d="M5 1.7l1 2.9h3l-2.4 1.8.9 2.9L5 7.5 2.5 9.3l.9-2.9L1 4.6h3z" fill="#ffde00"/>' +
        '<circle cx="9.5" cy="2.5" r=".65" fill="#ffde00"/>' +
        '<circle cx="10.7" cy="4.3" r=".65" fill="#ffde00"/>' +
        '<circle cx="10.7" cy="6.4" r=".65" fill="#ffde00"/>' +
        '<circle cx="9.5" cy="8.1" r=".65" fill="#ffde00"/>' + end;
    }
    return open +
      '<rect width="24" height="16" fill="#000000"/>' +
      '<rect y="5.33" width="24" height="5.34" fill="#dd0000"/>' +
      '<rect y="10.67" width="24" height="5.33" fill="#ffce00"/>' + end;
  }
  /* The streak icon is drawn too: the fire emoji has no glyph on some devices
     and shows as an empty box there. */
  function flameSvg(cls) {
    return '<svg viewBox="0 0 16 16" class="' + (cls || 'ico-svg') + '" aria-hidden="true" focusable="false" role="presentation">' +
      '<path d="M8.1 1.1c.5 1.9-.4 3-.9 3.9-.5.9-.9 1.6-.3 2.5.7-.5 1.2-1.2 1.5-2.1 1.4 1.2 2.3 2.6 2.3 4.2 0 2.6-2 4.5-4.6 4.5S1.5 12.2 1.5 9.6c0-2.2 1.4-3.9 3-5.4.9-.9 1.6-1.8 2-3.1.6.5 1.1 1.1 1.6 1.9z" fill="currentColor"/>' +
      '</svg>';
  }
  var SPEECH = { en: 'en-GB', ar: 'ar-EG', zh: 'zh-CN', de: 'de-DE', fr: 'fr-FR', es: 'es-ES' };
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
          s.p = s.p || {}; s.recent = s.recent || []; s.days = s.days || []; s.mistakes = s.mistakes || [];
          s.xp = s.xp || 0; s.badges = s.badges || {};
          s.myLang = s.myLang || 'en';
          s.byUser = s.byUser || {}; s.piUser = s.piUser || null; s.lastPay = s.lastPay || null;
          return s;
        }
      }
    } catch (e) {}
    return { p: {}, recent: [], days: [], mistakes: [], xp: 0, badges: {}, myLang: 'en', byUser: {}, piUser: null, lastPay: null, activeKey: 'guest' };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }

  /* ---------- identity: a guest profile on this device, or a verified Pi account ----------
     There is no name entry and no stored login. The device profile ("guest") holds progress
     with no account behind it. A Pi account is a separate profile, created only after
     Pi.authenticate() and a server-side /api/pi/me check. Nothing is copied between them. */
  var GUEST = 'guest';

  function snapshotProgress() {
    return { p: store.p || {}, recent: store.recent || [], days: store.days || [],
             mistakes: store.mistakes || [], xp: store.xp || 0, badges: store.badges || {} };
  }
  function restoreProgress(s) {
    s = s || {};
    store.p = s.p || {}; store.recent = s.recent || []; store.days = s.days || [];
    store.mistakes = s.mistakes || []; store.xp = s.xp || 0; store.badges = s.badges || {};
  }
  function profileWeight(prof) {
    if (!prof) return 0;
    var langs = prof.p ? Object.keys(prof.p).length : 0;
    var recent = prof.recent ? prof.recent.length : 0;
    return langs * 100 + recent * 10 + (prof.xp || 0);
  }
  /* Older builds saved progress under 'local:<name>'. The fullest of those becomes the
     device profile, so the work stays visible and usable with no name and no login. */
  function legacyDeviceProfile() {
    var best = null, bestW = 0;
    Object.keys(store.byUser || {}).forEach(function (k) {
      if (k.indexOf('local:') !== 0) return;
      var w = profileWeight(store.byUser[k]);
      if (w > bestW) { bestW = w; best = store.byUser[k]; }
    });
    return best;
  }
  /* The profile this device is actually using: the guest profile when it holds
     anything, otherwise the fullest legacy profile, so an empty guest entry can
     never hide older progress. */
  function deviceProfile() {
    var guest = (store.byUser && store.byUser[GUEST]) ? store.byUser[GUEST] : null;
    if (profileHasProgress(guest)) return guest;
    return legacyDeviceProfile() || guest;
  }
  function normalizeIdentity() {
    store.byUser = store.byUser || {};
    var key = store.activeKey || '';
    if (key.indexOf('pi:') === 0) {
      /* Last session ended on a Pi profile: park it, then show the device profile. */
      store.byUser[key] = snapshotProgress();
      restoreProgress(deviceProfile() || null);
    }
    /* A legacy 'local:<name>' key, or no key at all, means the progress already in place
       belongs to this device: it stays exactly where it is. */
    store.activeKey = GUEST;
    store.piUser = null; /* a stored Pi identity is never trusted before verification */
    save();
  }
  function piVerify(accessToken) {
    return fetch('/api/pi/me', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accessToken: accessToken })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        return { ok: r.ok, data: d || {} };
      });
    });
  }
  /* ---------- Pi payment: 1 Pi on Pi mainnet ----------
     Docs: pi-apps.github.io/pi-sdk-docs (platform/Payments, pi-sdk/Core, Launch).
     A User-to-App payment is created in Pi Browser, approved by this app's
     server, signed by the Pioneer's wallet, then completed by the server. The
     mainnet app can only clear real Pi once Pi Core Team has approved its
     Incoming Multisig Wallet and that wallet is connected in the Developer
     Portal; whatever Pi answers is shown here word for word. */
  var PAY_AMOUNT = 1;
  var PAY_MEMO = 'Vexa \u2014 1 Pi payment';
  var payMsg = { text: '', kind: '' };
  var piReady = null;

  function payStatus(msg, kind) {
    payMsg = { text: msg || '', kind: kind || '' };
    var el = document.getElementById('pay-status');
    if (!el) return;
    el.textContent = payMsg.text;
    el.className = 'pay-status' + (payMsg.kind ? ' ' + payMsg.kind : '');
    el.hidden = !payMsg.text;
  }
  function postJson(url, body) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        return { ok: r.ok, status: r.status, body: j || {} };
      });
    });
  }
  function piErrText(res) {
    var b = (res && res.body) || {};
    var e = b.error || b;
    if (e && e.error_message) return e.error_message + (e.error ? ' (' + e.error + ')' : '');
    return (e && (e.message || e.error)) || ('HTTP ' + ((res && res.status) || '?'));
  }
  function piInit() {
    if (!piReady) {
      piReady = Promise.resolve();
      try {
        if (typeof window.Pi.init === 'function') {
          piReady = Promise.resolve(window.Pi.init({ version: '2.0', sandbox: false }));
        }
      } catch (e) { piReady = Promise.resolve(); }
    }
    return piReady;
  }
  function ensurePiPayments() {
    if (!window.Pi || typeof window.Pi.createPayment !== 'function') {
      return Promise.reject(new Error('Payments only work inside the Pi Browser app. Open Vexa in Pi Browser, then tap Pay 1 Pi.'));
    }
    return piInit().then(function () {
      return window.Pi.authenticate(['username', 'payments'], onIncompletePayment);
    }).then(function (auth) {
      if (!auth || !auth.accessToken) throw new Error('Pi sign-in did not return an access token.');
      if (auth.user && auth.user.uid && !store.piUser) {
        store.piUser = { uid: String(auth.user.uid), username: auth.user.username || '' };
        save();
      }
      return auth;
    });
  }
  function approveOnServer(paymentId) {
    return postJson('/api/pi/approve', { paymentId: paymentId });
  }
  function completeOnServer(paymentId, txid) {
    return postJson('/api/pi/complete', {
      paymentId: paymentId,
      txid: txid,
      amount: PAY_AMOUNT,
      username: (store.piUser && store.piUser.username) || null
    });
  }
  /* One payment at a time: the promise settles once, so a repeated callback can
     never approve or complete the same payment twice. */
  function runPayment() {
    return new Promise(function (resolve, reject) {
      var settled = false;
      var fail = function (msg) { if (!settled) { settled = true; reject(new Error(msg)); } };
      var win = function (v) { if (!settled) { settled = true; resolve(v); } };
      try {
        window.Pi.createPayment({
          amount: PAY_AMOUNT,
          memo: PAY_MEMO,
          metadata: { kind: 'vexa_1pi_mainnet', app: 'vexa-mainnet' }
        }, {
          onReadyForServerApproval: function (paymentId) {
            payStatus('Asking the Vexa server to approve the payment\u2026', 'pending');
            approveOnServer(paymentId).then(function (r) {
              if (!r.ok) { fail('The Vexa server could not approve the payment: ' + piErrText(r)); return; }
              payStatus('Server approved it. Confirm the 1 Pi in the Pi payment sheet.', 'pending');
            }, function (e) { fail('The Vexa server could not be reached: ' + ((e && e.message) || e)); });
          },
          onReadyForServerCompletion: function (paymentId, txid) {
            payStatus('Transaction submitted. Asking the Vexa server to complete it\u2026', 'pending');
            completeOnServer(paymentId, txid).then(function (r) {
              if (!r.ok) { fail('The Vexa server could not complete the payment: ' + piErrText(r)); return; }
              win({ paymentId: paymentId, txid: txid, dto: (r.body && r.body.data) || null });
            }, function (e) { fail('The Vexa server could not be reached: ' + ((e && e.message) || e)); });
          },
          onCancel: function () { fail('Payment cancelled in Pi. Nothing was charged.'); },
          onError: function (err) {
            var m = (err && (err.message || err.error || err.error_message)) || 'unknown error';
            fail('Pi reported an error: ' + m);
          }
        });
      } catch (e) {
        fail('Could not start the payment: ' + ((e && e.message) || e));
      }
    });
  }
  /* Pi hands back an unfinished payment after authenticate: settle it so the
     Pioneer is never left with a payment stuck half-done. */
  function onIncompletePayment(payment) {
    if (!payment || !payment.identifier) return;
    var txid = (payment.transaction && payment.transaction.txid) || '';
    if (!txid) return;
    approveOnServer(payment.identifier).then(function () {
      return completeOnServer(payment.identifier, txid);
    }).catch(function () {});
  }
  function payReceipt() {
    var p = store.lastPay;
    if (!p) return '';
    var rows = [
      ['Amount', (p.amount != null ? p.amount + ' Pi' : PAY_AMOUNT + ' Pi')],
      ['Payment id', p.id],
      ['TxID', p.txid || 'not returned'],
      ['From wallet', p.from || 'not returned'],
      ['To wallet', p.to || 'not returned'],
      ['Network', p.network || 'MAINNET'],
      ['When', p.at || '']
    ];
    var html = rows.map(function (r) {
      return '<div class="pay-row"><span class="k">' + esc(r[0]) + '</span><span class="v">' + esc(String(r[1] || '')) + '</span></div>';
    }).join('');
    if (p.verified) html += '<div class="pay-ok">Pi verified this transaction on the Pi blockchain.</div>';
    if (p.explorer) {
      html += '<div class="pay-row"><span class="k">Explorer</span><span class="v"><a href="' + esc(p.explorer) + '" target="_blank" rel="noopener">open the transaction</a></span></div>';
    }
    return '<div class="pay-receipt">' + html + '</div>';
  }
  /* The Pay 1 Pi card exists only so the app owner can make the one mainnet
     payment Pi requires from an app owner. It is not a product and is not
     offered to users, so it renders only for the owner's own Pi account and
     stays invisible to everyone else, signed in or guest. */
  var PAY_ALLOW_UIDS = ['0d776434-4379-428d-a671-2b3e3354f3a9'];

  function payAllowed() {
    return !!(store.piUser && store.piUser.uid &&
      PAY_ALLOW_UIDS.indexOf(String(store.piUser.uid)) >= 0);
  }
  function payCardHtml() {
    if (!payAllowed()) return '';
    var last = store.lastPay;
    return '<div class="card signin pay">' +
      '<div class="name">Pay 1 Pi</div>' +
      '<div class="sub">One payment of 1 Pi on Pi mainnet, from your own Pi wallet to the Vexa app wallet. It runs inside the Pi Browser app, you confirm it in the Pi payment sheet, and nothing repeats on its own.</div>' +
      '<div id="pay-status" class="pay-status' + (payMsg.kind ? ' ' + payMsg.kind : '') + '"' + (payMsg.text ? '' : ' hidden') + '>' + esc(payMsg.text) + '</div>' +
      '<button class="btn primary" id="pay" type="button" style="margin-top:12px">Pay 1 Pi</button>' +
      (last ? '<div class="sub tiny" style="margin-top:14px">Last payment on this device</div>' + payReceipt() +
        '<button class="btn" id="pay-check" type="button" style="margin-top:10px">Check this payment with Pi</button>' : '') +
      '</div>';
  }
  function startPay(btn) {
    if (btn) btn.disabled = true;
    payStatus('Opening the Pi payment sheet\u2026', 'pending');
    var done = false;
    /* Display only: outside the Pi Browser app the SDK can wait forever, so the
       button frees itself and says where the payment really runs. The Pi call
       itself is never cancelled, so it still completes if it answers late. */
    var guard = setTimeout(function () {
      if (done) return;
      payStatus('Pi has not answered. If no payment sheet opened, open Vexa inside the Pi Browser app and tap Pay 1 Pi there.', 'err');
      if (btn) btn.disabled = false;
    }, 15000);
    ensurePiPayments().then(runPayment).then(function (res) {
      done = true;
      clearTimeout(guard);
      var dto = res.dto || {};
      var tx = dto.transaction || {};
      store.lastPay = {
        id: res.paymentId || dto.identifier || '',
        txid: tx.txid || res.txid || '',
        amount: dto.amount != null ? dto.amount : PAY_AMOUNT,
        from: dto.from_address || '',
        to: dto.to_address || '',
        network: dto.network || 'MAINNET',
        verified: !!tx.verified,
        explorer: tx._link || '',
        at: new Date().toISOString()
      };
      save();
      payStatus('Paid ' + store.lastPay.amount + ' Pi. Payment id ' + store.lastPay.id + ' \u00b7 TxID ' + (store.lastPay.txid || 'not returned') + '.', 'ok');
      route();
    }).catch(function (e) {
      done = true;
      clearTimeout(guard);
      payStatus((e && e.message) || String(e), 'err');
      if (btn) btn.disabled = false;
    });
  }
  function checkPay(btn) {
    var p = store.lastPay;
    if (!p || !p.id) return;
    if (btn) btn.disabled = true;
    payStatus('Asking Pi about payment ' + p.id + '\u2026', 'pending');
    fetch('/api/pi/payment?id=' + encodeURIComponent(p.id)).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        return { ok: r.ok, status: r.status, body: j || {} };
      });
    }).then(function (res) {
      if (!res.ok || !res.body.payment) {
        payStatus('Pi did not return this payment: ' + piErrText(res), 'err');
        if (btn) btn.disabled = false;
        return;
      }
      var d = res.body.payment;
      var st = d.status || {};
      var tx = d.transaction || {};
      p.amount = d.amount != null ? d.amount : p.amount;
      p.from = d.from_address || p.from;
      p.to = d.to_address || p.to;
      p.network = d.network || p.network;
      p.txid = tx.txid || p.txid;
      p.verified = !!tx.verified;
      p.explorer = tx._link || p.explorer;
      save();
      payStatus('Pi says: approved ' + (st.developer_approved ? 'yes' : 'no') +
        ' \u00b7 transaction verified ' + (p.verified ? 'yes' : 'no') +
        ' \u00b7 completed ' + (st.developer_completed ? 'yes' : 'no') +
        ' \u00b7 cancelled ' + ((st.cancelled || st.user_cancelled) ? 'yes' : 'no') + '.',
        p.verified ? 'ok' : 'pending');
      route();
    }).catch(function (e) {
      payStatus('Could not reach the Vexa server: ' + ((e && e.message) || e), 'err');
      if (btn) btn.disabled = false;
    });
  }

  function profileHasProgress(prof) {
    if (!prof) return false;
    if ((prof.xp || 0) > 0) return true;
    if (prof.recent && prof.recent.length) return true;
    if (prof.days && prof.days.length) return true;
    if (prof.mistakes && prof.mistakes.length) return true;
    if (prof.badges && Object.keys(prof.badges).length) return true;
    var p = prof.p || {};
    for (var lang in p) {
      var levels = p[lang] || {};
      for (var level in levels) {
        var sections = levels[level] || {};
        for (var sec in sections) {
          var items = sections[sec] || {};
          for (var i in items) { if (items[i]) return true; }
        }
      }
    }
    return false;
  }
  function alreadyMigrated(key) {
    return !!(store.migratedPi && store.migratedPi[key]);
  }
  function applyPiUser(uid, username) {
    store.byUser = store.byUser || {};
    var key = 'pi:' + uid;
    store.byUser[store.activeKey] = snapshotProgress();
    var device = deviceProfile();
    store.piUser = { uid: uid, username: username || '' };
    restoreProgress(store.byUser[key] || null);
    store.activeKey = key;
    var migrated = false;
    /* First verified sign-in on this device: when the Pi profile is still empty and the
       device has progress, copy it once so the learner continues where they were. The
       device profile itself is never changed, and this runs at most once per Pi account. */
    if (!profileHasProgress(snapshotProgress()) && profileHasProgress(device) && !alreadyMigrated(key)) {
      restoreProgress(device);
      store.byUser[key] = snapshotProgress();
      store.migratedPi = store.migratedPi || {};
      store.migratedPi[key] = Date.now();
      migrated = true;
    }
    save();
    setNotice(migrated ? 'Your progress was moved to your Pi account.' : '', migrated ? 9000 : 0);
    route();
  }
  function signOut() {
    if (!store.piUser) return;
    store.byUser[store.activeKey] = snapshotProgress();
    store.piUser = null;
    restoreProgress(deviceProfile() || null);
    store.activeKey = GUEST;
    save();
    setNotice('');
    route();
  }
  var signingIn = false;   /* display state: button label and disabled flag */
  var authPending = false; /* a real Pi authenticate call is in flight */
  var signInGuard = null;

  function signIn() {
    setNotice('');
    if (!window.Pi || typeof window.Pi.authenticate !== 'function') {
      setNotice('Signing in with Pi happens inside the Pi Browser app. Open Vexa there to use your Pi account. The lessons keep working here as a guest.');
      return;
    }
    if (authPending) {
      /* One call at a time: never start a second authenticate while one is open. */
      setNotice('Pi is still waiting for an answer. If no Pi window opened, sign in from inside the Pi Browser app. The lessons keep working as a guest.');
      return;
    }
    authPending = true;
    signingIn = true;
    renderWho();

    var done = false;
    clearTimeout(signInGuard);
    signInGuard = setTimeout(function () {
      if (done) return;
      /* Display only. The Pi sign-in call keeps running untouched: nothing is
         cancelled, rejected, aborted or changed here. If it answers later, the
         sign-in still completes and clears this notice. */
      signingIn = false;
      renderWho();
      setNotice('Pi has not answered yet. If no Pi window opened, sign in from inside the Pi Browser app. The lessons keep working as a guest.');
    }, 20000);

    var finish = function () {
      done = true;
      clearTimeout(signInGuard);
      authPending = false;
      signingIn = false;
      renderWho();
    };

    var init = Promise.resolve();
    try {
      if (typeof window.Pi.init === 'function') {
        init = Promise.resolve(window.Pi.init({ version: '2.0', sandbox: false }));
      }
    } catch (e) {}
    init.then(function () {
      return window.Pi.authenticate(['username', 'payments'], onIncompletePayment);
    }).then(function (auth) {
      if (!auth || !auth.accessToken) throw { stage: 'auth' };
      return piVerify(auth.accessToken).then(function (res) {
        if (!res.ok || !res.data || !res.data.uid) throw { stage: 'verify' };
        applyPiUser(String(res.data.uid), res.data.username || '');
      });
    }).catch(function (err) {
      var stage = err && err.stage;
      setNotice(stage === 'verify'
        ? 'Pi could not verify this account just now. Try again in a moment. The lessons keep working as a guest.'
        : 'Sign-in was not completed. The lessons keep working as a guest.');
    }).then(finish, finish);
  }

  var noticeTimer = null;
  function setNotice(msg, ms) {
    var n = document.getElementById('notice');
    if (!n) return;
    clearTimeout(noticeTimer);
    if (msg) {
      n.textContent = msg;
      n.hidden = false;
      if (ms) noticeTimer = setTimeout(function () { setNotice(''); }, ms);
    } else {
      n.textContent = '';
      n.hidden = true;
    }
  }
  function renderWho() {
    var on = !!(store.piUser && store.piUser.uid);
    var whoEl = document.getElementById('who');
    if (whoEl) whoEl.textContent = on ? '@' + (store.piUser.username || 'pi') : '';
    var btn = document.getElementById('signin');
    if (btn) {
      btn.disabled = signingIn;
      btn.textContent = signingIn ? 'Signing in\u2026' : 'Sign in with Pi';
    }
  }
  function signInCard() {
    if (store.piUser) return '';
    return '<div class="card signin">' +
      '<div class="name">Sign in with Pi</div>' +
      '<div class="sub">Guest: lessons and progress work with no account. Everything stays in this browser.</div>' +
      '<div class="sub">Pi: progress is kept for your verified Pi account, in this browser on this device.</div>' +
      '<div class="sub tiny">Progress is not uploaded to a server in this version.</div>' +
      '<button class="btn primary" id="signin" type="button" style="margin-top:12px">Sign in with Pi</button>' +
      '</div>';
  }

  function data(lang) { return (window.VEXA && window.VEXA[lang]) || null; }
  /* meaning(): the line under an example in the learner's own language, English if the pack has none */
  var MEAN = window.VEXA_MEANING || {};
  function meaning(lang, level, section, li, pi, fallback) {
    var m = MEAN[lang + '|' + level + '|' + section + '|' + li + '|' + pi];
    if (m && store.myLang && m[store.myLang]) return m[store.myLang];
    return fallback;
  }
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
  function today() { return new Date().toISOString().slice(0, 10); }
  function streak() {
    var set = {}; (store.days || []).forEach(function (d) { set[d] = 1; });
    var n = 0, d = new Date();
    for (var k = 0; k < 400; k++) {
      var key = d.toISOString().slice(0, 10);
      if (set[key]) n++;
      else if (k > 0) break;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  function markDay() {
    var t = today();
    if (!store.days) store.days = [];
    if (store.days.indexOf(t) < 0) { store.days.push(t); save(); }
  }

  function ring(done, total) {
    var p = pct(done, total), r = 19, c = 2 * Math.PI * r, off = c * (1 - p / 100);
    return '<div class="ring"><svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true">' +
      '<defs><linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#f4d79b"/><stop offset="100%" stop-color="#b98f42"/></linearGradient></defs>' +
      '<circle class="track" cx="23" cy="23" r="' + r + '" fill="none" stroke-width="3.5"/>' +
      '<circle class="bar" cx="23" cy="23" r="' + r + '" fill="none" stroke-width="3.5" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>' +
      '<span class="pct">' + p + '</span></div>';
  }

  var view = document.getElementById('view');
  var who = document.getElementById('who');
  var streakEl = document.getElementById('streak');

  /* ---------- translate sheet ---------- */
  var sheet = document.getElementById('sheet');
  var GL = (function () {
    var out = {}, src = window.VEXA_GLOSS || {};
    Object.keys(src).forEach(function (lang) {
      out[lang] = {};
      Object.keys(src[lang]).forEach(function (k) {
        out[lang][k] = src[lang][k];
        var lk = k.toLowerCase();
        if (!out[lang][lk]) out[lang][lk] = src[lang][k];
      });
    });
    return out;
  })();
  function gloss(word, lang) {
    var g = GL[lang] || {};
    return g[word] || g[String(word).toLowerCase()] || null;
  }
  function openSheet(word, lang, sentence, translation) {
    var g = gloss(word, lang);
    var sub = '', body = '';
    if (g) {
      var parts = String(g).split(' \u2014 ');
      if (parts.length > 1) { sub = parts[0]; body = parts.slice(1).join(' \u2014 '); }
      else body = g;
    } else {
      sub = '';
      body = 'No single-word gloss yet for this word.';
    }
    document.getElementById('sheet-word').textContent = word;
    document.getElementById('sheet-sub').textContent = sub;
    document.getElementById('sheet-body').innerHTML = esc(body) +
      (sentence ? '<div class="sent">In this sentence: <b>' + esc(sentence) + '</b><br>' + esc(translation) + '</div>' : '');
    var say = document.getElementById('sheet-say');
    say.onclick = function () { speak(word, lang, say); };
    sheet.hidden = false;
  }
  document.getElementById('sheet-close').onclick = function () { sheet.hidden = true; };
  sheet.addEventListener('click', function (e) { if (e.target === sheet) sheet.hidden = true; });

  function words(text, lang) {
    if (lang === 'zh') {
      return text.split('').map(function (ch) {
        if (/[\u4E00-\u9FFF]/.test(ch)) return { w: ch, k: ch };
        return ch;
      });
    }
    return text.split(/(\s+)/).map(function (tok) {
      if (/^\s+$/.test(tok) || !tok) return tok;
      var key = tok.replace(/[^\p{L}']/gu, '');
      return { w: tok, k: key };
    });
  }
  function renderSentence(text, lang, tr) {
    var out = '';
    words(text, lang).forEach(function (t) {
      if (typeof t === 'string') { out += esc(t); return; }
      if (!t.k) { out += esc(t.w); return; }
      var known = gloss(t.k, lang) ? ' known' : '';
      out += '<span class="word' + known + '" role="button" tabindex="0" data-w="' + esc(t.k) + '" data-sent="' + esc(text) + '" data-tr="' + esc(tr) + '">' + esc(t.w) + '</span>';
    });
    return out;
  }
  view.addEventListener('click', function (e) {
    var sayBtn = e.target.closest ? e.target.closest('[data-say]') : null;
    if (sayBtn) { speak(sayBtn.getAttribute('data-say'), view.getAttribute('data-lang'), sayBtn); return; }
    var el = e.target.closest ? e.target.closest('[data-w]') : null;
    if (el) {
      openSheet(el.getAttribute('data-w'), view.getAttribute('data-lang'), el.getAttribute('data-sent'), el.getAttribute('data-tr'));
    }
  });

  /* ---------- speech ---------- */
  var VOICES = [];
  var VOICE_WAITERS = [];
  var LANG_NAME = { en: 'English', ar: 'Arabic', zh: 'Chinese', de: 'German', fr: 'French', es: 'Spanish' };
  function readVoices() {
    try {
      VOICES = (window.speechSynthesis && window.speechSynthesis.getVoices()) || [];
    } catch (e) { VOICES = []; }
    if (VOICES.length) {
      var w = VOICE_WAITERS.slice(); VOICE_WAITERS.length = 0;
      w.forEach(function (fn) { try { fn(); } catch (e) {} });
    }
  }
  if ('speechSynthesis' in window) {
    readVoices();
    try { window.speechSynthesis.addEventListener('voiceschanged', readVoices); } catch (e) {
      try { window.speechSynthesis.onvoiceschanged = readVoices; } catch (e2) {}
    }
  }
  function pickVoice(tag) {
    var want = String(tag).toLowerCase(), base = want.split('-')[0], loose = null;
    for (var i = 0; i < VOICES.length; i++) {
      var v = VOICES[i], vl = String(v.lang || '').toLowerCase();
      if (vl === want) return v;
      if (!loose && vl.split('-')[0] === base) loose = v;
    }
    return loose;
  }
  function sayNotice(btn, msg, text) {
    if (!btn || !btn.parentNode) return;
    var host = (btn.closest && btn.closest('.ex-line')) || btn.parentNode;
    var wrap = host.parentNode || btn.parentNode;
    var old = wrap.querySelector('.say-note');
    if (old) old.parentNode.removeChild(old);
    var n = document.createElement('div');
    n.className = 'say-note';
    n.setAttribute('role', 'status');
    n.dir = 'ltr';
    n.textContent = msg;
    if (text) {
      var d = document.createElement('div');
      d.className = 'say-note-text';
      d.setAttribute('dir', 'auto');
      d.textContent = text;
      n.appendChild(d);
    }
    if (host.nextSibling) wrap.insertBefore(n, host.nextSibling); else wrap.appendChild(n);
    clearTimeout(btn.__noteTimer);
    btn.__noteTimer = setTimeout(function () {
      if (n.parentNode) n.parentNode.removeChild(n);
    }, 9000);
  }
  function speak(text, langId, btn) {
    var tag = SPEECH[langId] || 'en-GB';
    var name = LANG_NAME[langId] || langId;
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      sayNotice(btn, 'This browser cannot speak on this device.', text);
      return;
    }
    var synth = window.speechSynthesis;
    var attempt = function () {
      var v = pickVoice(tag);
      if (!v) {
        sayNotice(btn, 'No ' + name + ' voice on this device. Read the sentence instead.', text);
        return;
      }
      try {
        synth.cancel();
        var u = new window.SpeechSynthesisUtterance(text);
        u.voice = v;
        u.lang = v.lang || tag;
        u.rate = 0.9;
        u.onerror = function (ev) {
          var why = (ev && ev.error) ? ev.error : 'failed';
          if (why === 'interrupted' || why === 'canceled') return;
          sayNotice(btn, 'Speech ' + why + ' on this device. Read the sentence instead.', text);
        };
        synth.speak(u);
      } catch (e) {
        sayNotice(btn, 'Speech failed on this device. Read the sentence instead.', text);
      }
    };
    if (VOICES.length) { attempt(); return; }
    var fired = false;
    var go = function () { if (fired) return; fired = true; attempt(); };
    VOICE_WAITERS.push(go);
    readVoices();
    setTimeout(go, 1200);
  }

  var BADGES = [
    { id: 'first', name: 'First lesson', ico: '\u25C6', test: function (st) { return totalDone() >= 1; } },
    { id: 'five', name: 'Five lessons', ico: '\u25C7', test: function (st) { return totalDone() >= 5; } },
    { id: 'perfect', name: 'Perfect quiz', ico: '\u2605', test: function (st) { return !!st.perfect; } },
    { id: 'streak7', name: 'Seven day streak', ico: flameSvg('ico-svg'), test: function () { return streak() >= 7; } },
    { id: 'level', name: 'A level complete', ico: '\u25B2', test: function () { return anyLevelDone(); } }
  ];
  function totalDone() {
    var n = 0;
    LANGS.forEach(function (l) { n += counts(l.id).done; });
    return n;
  }
  function anyLevelDone() {
    var hit = false;
    LANGS.forEach(function (l) {
      LEVELS.forEach(function (lv) {
        var c = levelCounts(l.id, lv);
        if (c.total > 0 && c.done === c.total) hit = true;
      });
    });
    return hit;
  }
  function syncBadges() {
    store.badges = store.badges || {};
    var st = { perfect: false };
    (store.recent || []).forEach(function (r) { if (r.score === 100) st.perfect = true; });
    BADGES.forEach(function (b) {
      if (!store.badges[b.id] && b.test(st)) store.badges[b.id] = Date.now();
    });
    save();
  }
  function nextStep() {
    for (var li = 0; li < LANGS.length; li++) {
      var l = LANGS[li];
      for (var i = 0; i < LEVELS.length; i++) {
        var lv = LEVELS[i];
        for (var j = 0; j < SECTIONS.length; j++) {
          var sec = SECTIONS[j].id;
          var ls = lessons(l.id, lv, sec);
          for (var k = 0; k < ls.length; k++) {
            var r = rec(l.id, lv, sec, k);
            if (!r || !r.done) {
              return { lang: l, level: lv, section: SECTIONS[j], idx: k, title: ls[k].t };
            }
          }
        }
      }
    }
    return null;
  }

  /* ---------- screens ---------- */
  function home() {
    var cards = LANGS.map(function (l) {
      var c = counts(l.id);
      return '<a class="card" href="#/l/' + l.id + '">' +
        '<div class="row"><div class="flag">' + flagSvg(l.id) + '</div><span class="code">' + l.id.toUpperCase() + '</span></div>' +
        '<div class="name" style="margin-top:12px">' + esc(l.name) + '</div>' +
        (l.native !== l.name ? '<div class="native">' + esc(l.native) + '</div>' : '<div class="native">&nbsp;</div>') +
        '<div class="row" style="align-items:flex-end;margin-top:10px">' +
          '<div class="sub" style="margin:0">' + c.done + ' of ' + c.total + ' lessons</div>' + ring(c.done, c.total) + '</div>' +
        '</a>';
    }).join('');
    var s = streak();
    return '<div class="eyebrow">Your languages</div>' +
      '<h1>' + (store.piUser ? 'Hi ' + esc(store.piUser.username || 'there') : 'Hi there') + '</h1>' +
      '<p class="lead">Pick a language. Every lesson ends with a short quiz; 60% or more marks it complete.</p>' +
      signInCard() +
      payCardHtml() +
      '<div class="grid two">' + cards + '</div>' +
      (s > 1 ? '<p class="lead" style="margin-top:20px">' + s + ' days in a row. Keep it going.</p>' : '');
  }

  function langScreen(id) {
    var l = LANGS.filter(function (x) { return x.id === id; })[0];
    if (!l) return notFound();
    var cards = LEVELS.map(function (lv) {
      var c = levelCounts(id, lv);
      return '<a class="card" href="#/l/' + id + '/' + lv + '">' +
        '<div class="row"><div class="name">' + lv + '</div>' + ring(c.done, c.total) + '</div>' +
        '<div class="sub">' + c.done + ' / ' + c.total + ' lessons</div>' +
        '<div class="barline"><i style="width:' + pct(c.done, c.total) + '%"></i></div>' +
        '</a>';
    }).join('');
    return '<a class="back" href="#/">All languages</a>' +
      '<h1>' + flagSvg(l.id, 'flag-inline') + esc(l.name) + '</h1>' +
      '<p class="lead">' + esc(l.native) + ' \u00B7 six levels, six skills each.</p>' +
      '<div class="grid three">' + cards + '</div>';
  }

  function levelScreen(id, lv) {
    var l = LANGS.filter(function (x) { return x.id === id; })[0];
    if (!l || LEVELS.indexOf(lv) < 0) return notFound();
    var cards = SECTIONS.map(function (sec) {
      var c = sectionCounts(id, lv, sec.id);
      return '<a class="card" href="#/l/' + id + '/' + lv + '/' + sec.id + '">' +
        '<div class="flag-ico">' + sec.ico + '</div>' +
        '<div class="name" style="margin-top:12px">' + sec.label + '</div>' +
        '<div class="sub">' + (c.total ? c.done + ' / ' + c.total + ' done' : 'no lessons yet') + '</div>' +
        '<div class="barline"><i style="width:' + pct(c.done, c.total) + '%"></i></div>' +
        '</a>';
    }).join('');
    return '<a class="back" href="#/l/' + id + '">' + esc(l.name) + '</a>' +
      '<div class="eyebrow">' + esc(l.name) + '</div>' +
      '<h1>' + lv + '</h1>' +
      '<p class="lead">Choose a skill.</p>' +
      '<div class="grid three">' + cards + '</div>';
  }

  function sectionScreen(id, lv, sec) {
    var l = LANGS.filter(function (x) { return x.id === id; })[0];
    var s = SECTIONS.filter(function (x) { return x.id === sec; })[0];
    if (!l || !s) return notFound();
    var ls = lessons(id, lv, sec);
    if (!ls.length) {
      return '<a class="back" href="#/l/' + id + '/' + lv + '">' + lv + '</a><h1>' + s.label + '</h1><p class="lead">No lessons here yet.</p>';
    }
    var items = ls.map(function (les, i) {
      var r = rec(id, lv, sec, i);
      return '<li><a class="li-main" href="#/l/' + id + '/' + lv + '/' + sec + '/' + i + '" style="display:block;min-width:0">' +
        '<div class="li-title">' + (i + 1) + '. ' + esc(les.t) + '</div>' +
        '<div class="li-sub">' + (les.quiz ? les.quiz.length : 0) + ' quiz questions</div></a>' +
        '<div class="li-right">' + (r && r.done ? '\u2713 ' + r.best + '%' : '\u2192') + '</div></li>';
    }).join('');
    return '<a class="back" href="#/l/' + id + '/' + lv + '">' + lv + '</a>' +
      '<h1>' + s.label + '</h1>' +
      '<p class="lead">' + esc(l.name) + ' \u00B7 ' + lv + ' \u00B7 ' + ls.length + ' lesson' + (ls.length > 1 ? 's' : '') + '</p>' +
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
      (les.ex && les.ex.length ? '<div class="ex">' + les.ex.map(function (e, i) {
        var tr = meaning(id, lv, sec, idx, i, e[1]);
        return '<div><div class="ex-line"><div class="ex-text">' + renderSentence(e[0], id, tr) + '</div>' +
          '<button class="icon-btn" data-say="' + esc(e[0]) + '" aria-label="Play">\uD83D\uDD0A</button></div>' +
          '<div class="ex-tr" dir="' + (store.myLang === 'ar' ? 'rtl' : 'ltr') + '">' + esc(tr) + '</div></div>';
      }).join('') + '</div>' : '') +
      '</div>';
    return '<a class="back" href="#/l/' + id + '/' + lv + '/' + sec + '">' + esc(SECTIONS.filter(function (x) { return x.id === sec; })[0].label) + '</a>' +
      '<div class="eyebrow">' + esc(l.name) + ' \u00B7 ' + lv + '</div>' +
      '<h1>' + esc(les.t) + '</h1>' +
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
        '<div class="row"><div><div class="name">' + flagSvg(l.id, 'flag-inline') + esc(l.name) + '</div>' +
        '<div class="sub" style="margin-top:4px">' + c.done + ' of ' + c.total + ' complete \u00B7 average ' + c.avg + '%</div></div>' +
        ring(c.done, c.total) + '</div>' +
        '<div style="margin-top:14px">' + LEVELS.map(function (lv) {
          var lc = levelCounts(l.id, lv);
          return '<div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--text-mute);padding:5px 0;border-top:1px solid rgba(255,255,255,.04)">' +
            '<span>' + lv + '</span><span>' + lc.done + '/' + lc.total + '</span></div>';
        }).join('') + '</div></div>';
    }).join('');

    var recent = (store.recent || []).slice(0, 6).map(function (r) {
      var l = LANGS.filter(function (x) { return x.id === r.lang; })[0];
      var s = SECTIONS.filter(function (x) { return x.id === r.section; })[0];
      return '<li><div class="li-main"><div class="li-title">' + esc(l ? l.name : r.lang) + ' \u00B7 ' + esc(r.level) + ' \u00B7 ' + esc(s ? s.label : r.section) + '</div>' +
        '<div class="li-sub">' + esc(r.title) + '</div></div><div class="li-right">' + r.score + '%</div></li>';
    }).join('');

    var misses = (store.mistakes || []).slice(0, 6).map(function (m) {
      return '<li><div class="li-main"><div class="li-title">' + esc(m.q) + '</div>' +
        '<div class="li-sub">Answer: ' + esc(m.a) + '</div></div><div class="li-right miss">review</div></li>';
    }).join('');

    var done = 0, sum = 0;
    LANGS.forEach(function (l) { var c = counts(l.id); done += c.done; sum += c.avg * c.done; });
    var avgAll = done ? Math.round(sum / done) : 0;
    var s = streak();

    var nx = nextStep();
    var nextCard = nx
      ? '<a class="card next" href="#/l/' + nx.lang.id + '/' + nx.level + '/' + nx.section.id + '/' + nx.idx + '">' +
        '<div class="eyebrow" style="margin:0 0 6px">Continue where you stopped</div>' +
        '<div class="name">' + esc(nx.title) + '</div>' +
        '<div class="sub">' + flagSvg(nx.lang.id, 'flag-inline') + esc(nx.lang.name) + ' \u00B7 ' + nx.level + ' \u00B7 ' + esc(nx.section.label) + '</div>' +
        '<div class="btn primary" style="margin-top:14px;text-align:center">Start this lesson</div></a>'
      : '<div class="card"><div class="name">Everything is complete</div><div class="sub">Reset your progress to start again.</div></div>';

    var badgeRow = BADGES.map(function (b) {
      var got = !!(store.badges || {})[b.id];
      return '<div class="badge' + (got ? ' got' : '') + '"><span class="b-ico">' + b.ico + '</span><span class="b-name">' + esc(b.name) + '</span></div>';
    }).join('');

    return '<h1>Progress</h1>' +
      '<p class="lead">' + (store.piUser
        ? 'Signed in with Pi as <b>@' + esc(store.piUser.username || 'pi') + '</b>. This account keeps its progress in this browser on this device.'
        : 'Using Vexa as a guest. Progress is saved in this browser on this device.') + '</p>' +
      nextCard +
      '<h2>Achievements</h2><div class="badges">' + badgeRow + '</div>' +
      '<div class="grid two" style="margin-bottom:8px">' +
        '<div class="stat"><div class="n">' + done + '</div><div class="l">lessons complete</div></div>' +
        '<div class="stat"><div class="n">' + avgAll + '%</div><div class="l">average score</div></div>' +
        '<div class="stat"><div class="n">' + s + '</div><div class="l">day streak</div></div>' +
        '<div class="stat"><div class="n">' + (store.xp || 0) + '</div><div class="l">XP earned</div></div>' +
      '</div>' +
      '<h2>By language</h2>' + rows +
      '<h2>Review your mistakes</h2>' +
      (misses ? '<ul class="list">' + misses + '</ul>' : '<p class="muted">No mistakes recorded yet. Anything you get wrong shows up here.</p>') +
      '<h2>Recent activity</h2>' +
      (recent ? '<ul class="list">' + recent + '</ul>' : '<p class="muted">No lessons finished yet.</p>') +
      signInCard() +
      payCardHtml() +
      '<div class="btn-row">' +
        (store.piUser
          ? '<button class="btn" id="signout">Sign out</button>'
          : '<button class="btn" id="reset">Reset all progress</button>') +
      '</div>';
  }

  /* ---------- quiz ---------- */
  var quizState = null;

  function dots(i, n) {
    var out = '';
    for (var k = 0; k < n; k++) out += '<i class="' + (k < i ? 'done' : (k === i ? 'now' : '')) + '"></i>';
    return out;
  }

  function renderQuiz() {
    var host = document.getElementById('quiz');
    if (!host || !quizState) return;
    var qs = quizState.les.quiz, i = quizState.i;
    var rtl = quizState.rtl ? ' rtl' : '';

    if (quizState.finished) {
      var score = Math.round((quizState.correct / qs.length) * 100);
      var passed = score >= 60;
      host.innerHTML = '<div class="score"><div class="big">' + score + '%</div><div>' +
        '<div class="lbl">' + (passed ? 'Lesson complete' : 'Not yet') + '</div>' +
        '<div class="sub">' + quizState.correct + ' of ' + qs.length + ' correct' + (passed ? '' : ' \u00B7 60% needed') + '</div></div></div>' +
        '<div class="btn-row"><button class="btn primary" id="retry">Try again</button></div>' +
        '<div class="btn-row"><a class="btn" href="#/l/' + quizState.lang + '/' + quizState.level + '/' + quizState.section + '" style="text-align:center;display:block">Back to lessons</a></div>';
      document.getElementById('retry').addEventListener('click', function () {
        quizState.i = 0; quizState.correct = 0; quizState.finished = false; quizState.answered = false;
        renderQuiz();
      });
      return;
    }

    var q = qs[i];
    var html = '<div class="q' + rtl + '"><div class="q-top"><span class="q-count">Question ' + (i + 1) + ' of ' + qs.length + '</span>' +
      '<span class="q-dots">' + dots(i, qs.length) + '</span></div>' +
      '<div class="qtext">' + esc(q.q) + '</div>';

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
        (quizState.answered ? '' : '<button class="btn primary" id="check" style="margin-top:8px">Check</button>');
    }
    html += '<div class="fb" id="fb"></div></div>' +
      (quizState.answered && i + 1 < qs.length ? '<div class="btn-row"><button class="btn primary" id="next">Next question</button></div>' : '') +
      (quizState.answered && i + 1 === qs.length ? '<div class="btn-row"><button class="btn gold" id="finish">See score</button></div>' : '');
    host.innerHTML = html;

    if (quizState.answered) {
      var fb = document.getElementById('fb');
      fb.className = 'fb ' + (quizState.lastOk ? 'ok' : 'no');
      if (quizState.lastOk) {
        fb.textContent = 'Correct.';
      } else {
        var right = q.o ? q.o[q.a] : q.ans[0];
        fb.innerHTML = 'Correct answer: <b>' + esc(right) + '</b>' +
          (q.w ? '<div class="why">' + esc(q.w) + '</div>' : '');
      }
    }

    Array.prototype.forEach.call(host.querySelectorAll('[data-opt]'), function (b) {
      b.addEventListener('click', function () {
        if (quizState.answered) return;
        quizState.picked = Number(b.getAttribute('data-opt'));
        quizState.answered = true;
        quizState.lastOk = quizState.picked === q.a;
        if (quizState.lastOk) quizState.correct++;
        recordMistake(q, q.o[q.a], quizState.lastOk);
        renderQuiz();
      });
    });
    var check = document.getElementById('check');
    if (check) check.addEventListener('click', function () {
      var el = document.getElementById('typed');
      var v = (el.value || '').trim().toLowerCase();
      if (!v) return;
      quizState.typed = el.value;
      quizState.answered = true;
      quizState.lastOk = q.ans.some(function (a) { return a.toLowerCase() === v; });
      if (quizState.lastOk) quizState.correct++;
      recordMistake(q, q.ans[0], quizState.lastOk);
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
      store.xp = (store.xp || 0) + 10 + (p === 100 ? 5 : 0);
      markDay();
      syncBadges();
      save();
      renderQuiz();
    });
  }

  function recordMistake(q, answer, ok) {
    if (!store.mistakes) store.mistakes = [];
    var idx = -1;
    store.mistakes.forEach(function (m, k) { if (m.q === q.q) idx = k; });
    if (ok) {
      if (idx >= 0) store.mistakes.splice(idx, 1);
    } else {
      var item = { q: q.q, a: answer, lang: quizState.lang, ts: Date.now() };
      if (idx >= 0) store.mistakes.splice(idx, 1);
      store.mistakes.unshift(item);
      store.mistakes = store.mistakes.slice(0, 20);
    }
    save();
  }

  function startQuiz(lang, level, section, idx, les, rtl) {
    quizState = { lang: lang, level: level, section: section, idx: Number(idx), les: les, i: 0, correct: 0, finished: false, answered: false, picked: -1, typed: '', rtl: rtl };
    renderQuiz();
  }

  /* ---------- router ---------- */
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
    renderWho();
    var xpEl = document.getElementById('xp');
    if (xpEl) xpEl.textContent = (store.xp || 0) + ' XP';
    var s = streak();
    streakEl.className = 'streak' + (s > 0 ? ' on' : '');
    streakEl.innerHTML = s > 0 ? flameSvg('ico-svg streak-ico') + '<span>' + s + '</span>' : '';

    Array.prototype.forEach.call(document.querySelectorAll('[data-nav]'), function (a) {
      var k = a.getAttribute('data-nav');
      var on = (k === 'home' && parts.length === 0) || (k === 'progress' && parts[0] === 'progress');
      a.classList.toggle('active', on);
    });
    var mlSel = document.getElementById('mylang');
    if (mlSel) {
      mlSel.value = store.myLang || 'en';
      mlSel.onchange = function () {
        store.myLang = mlSel.value || 'en';
        save();
        route();
      };
    }
    var signinBtn = document.getElementById('signin');
    if (signinBtn) signinBtn.addEventListener('click', signIn);
    var payBtn = document.getElementById('pay');
    if (payBtn) payBtn.addEventListener('click', function () { startPay(payBtn); });
    var payCheckBtn = document.getElementById('pay-check');
    if (payCheckBtn) payCheckBtn.addEventListener('click', function () { checkPay(payCheckBtn); });
    var signoutBtn = document.getElementById('signout');
    if (signoutBtn) signoutBtn.addEventListener('click', signOut);
    var reset = document.getElementById('reset');
    if (reset) reset.addEventListener('click', function () {
      if (!confirm('Reset the progress on this profile?')) return;
      store.p = {}; store.recent = []; store.mistakes = []; store.days = []; save(); route();
    });
    if (parts.length === 5) {
      var l = LANGS.filter(function (x) { return x.id === parts[1]; })[0];
      var les = lessons(parts[1], parts[2], parts[3])[Number(parts[4])];
      if (l && les) startQuiz(parts[1], parts[2], parts[3], parts[4], les, l.rtl);
    }
    window.scrollTo(0, 0);
  }

  /* ---------- boot ---------- */
  normalizeIdentity();
  window.addEventListener('hashchange', route);
  syncBadges();
  route();
})();
