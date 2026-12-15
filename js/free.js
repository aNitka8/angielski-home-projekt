/* Bezpłatny silnik (bez klucza, bez konta): tłumaczenie (MyMemory) i sprawdzanie gramatyki (LanguageTool).
   Używany, gdy nie ma klucza AI. Przy braku internetu aplikacja wraca do trybu podstawowego (checker.js). */
(function () {
  'use strict';
  var HP = window.HP;
  var cache = {};

  function decode(t) { var x = document.createElement('textarea'); x.innerHTML = t; return x.value; }
  function timeout(p, ms) {
    return Promise.race([p, new Promise(function (_, rej) { setTimeout(function () { rej(new Error('timeout')); }, ms); })]);
  }

  /* dir: 'pl|en' albo 'en|pl' */
  function translate(text, dir) {
    text = String(text).trim().slice(0, 450);
    var k = dir + '|' + text;
    if (cache[k]) return Promise.resolve(cache[k]);
    return timeout(fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) + '&langpair=' + dir), 8000)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var t = d && d.responseData && d.responseData.translatedText;
        if (!t || /MYMEMORY WARNING|QUERY LENGTH|INVALID/i.test(t)) throw new Error('brak tłumaczenia');
        t = decode(t); cache[k] = t; return t;
      });
  }

  var SKIP_SOFT = /^(CASING|PUNCTUATION|TYPOGRAPHY)$/;

  /* Sprawdza angielskie zdanie. opts.soft = pomiń wielkie litery i interpunkcję (np. tekst z mikrofonu). */
  function grammar(text, opts) {
    opts = opts || {};
    text = String(text).slice(0, 600);
    return timeout(fetch('https://api.languagetool.org/v2/check', {
      method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ text: text, language: 'en-GB' })
    }), 9000).then(function (r) { if (!r.ok) throw new Error('lt ' + r.status); return r.json(); }).then(function (d) {
      var ours = HP.check(text);
      var ms = (d.matches || []).filter(function (m) {
        if (!m.replacements || !m.replacements.length) return false;
        if (opts.soft && (SKIP_SOFT.test(m.rule.category.id) || m.rule.id === 'UPPERCASE_SENTENCE_START')) return false;
        return true;
      }).slice(0, 5);
      var jobs = ms.map(function (m) {
        var orig = text.substr(m.offset, m.length), fix = m.replacements[0].value;
        var mine = ours.filter(function (c) { return c.original.indexOf(orig) >= 0 || orig.indexOf(c.original) >= 0; })[0];
        var item = { original: orig, corrected: fix, offset: m.offset, length: m.length, explanation_pl: mine ? mine.explanation_pl : '' };
        if (item.explanation_pl) return Promise.resolve(item);
        return translate(m.message, 'en|pl').then(function (pl) { item.explanation_pl = pl; return item; },
          function () { item.explanation_pl = 'Podpowiedź: „' + orig + '” → „' + fix + '”.'; return item; });
      });
      return Promise.all(jobs).then(function (items) {
        var fixed = text;
        items.slice().sort(function (a, b) { return b.offset - a.offset; }).forEach(function (c) {
          fixed = fixed.slice(0, c.offset) + c.corrected + fixed.slice(c.offset + c.length);
        });
        // nasze reguły, których LanguageTool nie wychwycił
        ours.forEach(function (c) {
          if (opts.soft && /wielką literą/.test(c.explanation_pl)) return;
          if (!items.some(function (i) { return i.original.indexOf(c.original) >= 0 || c.original.indexOf(i.original) >= 0; })) {
            items.push(c); fixed = fixed.replace(c.original, c.corrected);
          }
        });
        return { corrections: items, fixed: fixed };
      });
    });
  }

  HP.free = { translate: translate, grammar: grammar };
})();
