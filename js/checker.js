/* Tryb podstawowy (bez internetu i bez klucza): sprawdza najczęstsze błędy Polaków,
   zgaduje poziom z wypowiedzi i podpowiada zwroty po polsku. */
(function () {
  'use strict';
  var HP = window.HP;

  var IRR = { go: 'goes', have: 'has', do: 'does' };
  function third(v) {
    if (IRR[v]) return IRR[v];
    if (/(s|sh|ch|x|z)$/.test(v)) return v + 'es';
    if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ies';
    return v + 's';
  }
  var VERBS = 'go|have|do|like|want|work|live|need|know|think|say|make|take|come|play|eat|see|speak|study|read|write|watch|drink|love|use|get|give|help|try|start|finish';
  var PART = { went: 'gone', saw: 'seen', ate: 'eaten', took: 'taken', came: 'come', got: 'got', did: 'done', wrote: 'written', drank: 'drunk' };
  var BASE = { went: 'go', saw: 'see', ate: 'eat', took: 'take', came: 'come', got: 'get', did: 'do', had: 'have', made: 'make', bought: 'buy' };

  var RULES = [
    { re: /\bI am agree\b/gi, fix: function () { return 'I agree'; }, why: '„Agree” to czasownik, więc nie używamy przy nim „am”. Mówimy: „I agree” (zgadzam się).' },
    { re: new RegExp('(?<!\\b(?:to|can|will|would|should|must|could|may|might|let|help)\\s)\\b(he|she|it) (' + VERBS + ')\\b', 'gi'),
      fix: function (m, p, v) { return p + ' ' + third(v.toLowerCase()); },
      why: 'Przy he / she / it czasownik w czasie teraźniejszym dostaje końcówkę -s (np. „he works”, „she has”).' },
    { re: /\b(he|she|it) (don't|do not)\b/gi, fix: function (m, p) { return p + " doesn't"; }, why: 'Przy he / she / it używamy „doesn’t”, nie „don’t”.' },
    { re: /\bmore (better|bigger|easier|worse|cheaper|faster|smaller)\b/gi, fix: function (m, a) { return a; }, why: 'Formy typu „better” są już stopniem wyższym – nie dodajemy „more”.' },
    { re: /\binformations\b/gi, fix: function () { return 'information'; }, why: '„Information” jest niepoliczalne – nie ma liczby mnogiej.' },
    { re: /\badvices\b/gi, fix: function () { return 'advice'; }, why: '„Advice” jest niepoliczalne. Powiedz „some advice” lub „a piece of advice”.' },
    { re: /\bfurnitures\b/gi, fix: function () { return 'furniture'; }, why: '„Furniture” (meble) jest niepoliczalne.' },
    { re: /\bI have (\d+) years?( old)?\b/gi, fix: function (m, n) { return 'I am ' + n + ' years old'; }, why: 'Wiek podajemy z „be” (I am), nie z „have”: „I am 30 years old”.' },
    { re: /\bI am (\d+) years(?! old)\b/gi, fix: function (m, n) { return 'I am ' + n + ' years old'; }, why: 'Po wieku dodaj „old”: „I am 30 years old”.' },
    { re: /\bmake (a )?photos?\b/gi, fix: function () { return 'take a photo'; }, why: 'Zdjęcie się „robi” czasownikiem „take”: „take a photo”.' },
    { re: /\bI look forward to (see|meet|hear|talk)\b/gi, fix: function (m, v) { return 'I look forward to ' + v + 'ing'; }, why: 'Po „look forward to” używamy formy -ing: „I look forward to seeing you”.' },
    { re: /\bdepend(s)? from\b/gi, fix: function (m, s) { return 'depend' + (s || '') + ' on'; }, why: '„Zależy od” to „depend ON”.' },
    { re: /\bI didn't (went|saw|ate|took|came|got|did|had|made|bought)\b/gi, fix: function (m, v) { return "I didn't " + BASE[v.toLowerCase()]; }, why: 'Po „didn’t” czasownik jest w formie podstawowej („I didn’t go”).' },
    { re: /\bI have (went|saw|ate|took|came|did|wrote|drank)\b/gi, fix: function (m, v) { return 'I have ' + PART[v.toLowerCase()]; }, why: 'W czasie present perfect potrzebny jest imiesłów (np. „I have gone”, „I have seen”).' },
    { re: /\bI want that you\b/gi, fix: function () { return 'I want you to'; }, why: 'Po polsku „chcę, żebyś”, a po angielsku: „I want you to + czasownik”.' },
    { re: /\bI can to\b/gi, fix: function () { return 'I can'; }, why: 'Po „can” nie ma „to”: „I can swim”.' },
    { re: /\bI must to\b/gi, fix: function () { return 'I must'; }, why: 'Po „must” nie ma „to”.' },
    { re: /\bI will to\b/gi, fix: function () { return 'I will'; }, why: 'Po „will” nie ma „to”.' },
    { re: /\bI very (like|love|want)\b/gi, fix: function (m, v) { return 'I really ' + v; }, why: '„Very” nie stoi przed czasownikiem. Powiedz „I really like…” albo „I like it very much”.' },
    { re: /\bhow much (people|friends|books|days|years|times|students)\b/gi, fix: function (m, n) { return 'how many ' + n; }, why: 'Rzeczy policzalne pytamy „how many”, niepoliczalne „how much”.' },
    { re: /\b(?:good|bad) in (english|maths|math|cooking|sport)\b/gi, fix: function (m, n) { return m.replace(' in ', ' at '); }, why: 'Dobry „w czymś” to „good AT”.' },
    { re: /\blisten (?:the )?(music|radio|song|songs)\b/gi, fix: function (m, n) { return 'listen to ' + n; }, why: '„Słuchać” to „listen TO”.' },
    { re: /\binterested (of|on|about)\b/gi, fix: function () { return 'interested in'; }, why: '„Interesować się” to „be interested IN”.' },
    { re: /\bmarried with\b/gi, fix: function () { return 'married to'; }, why: 'Być żonatym/zamężną „z kimś” to „married TO”.' },
    { re: /\b(?:don't|didn't|can't|won't) (?:know|have|see|understand|want|do|say) nothing\b/gi, fix: function (m) { return m.replace('nothing', 'anything'); }, why: 'W angielskim nie ma podwójnego przeczenia: po „don’t” używamy „anything”.' },
    { re: /\bI'm (live|work|study)\b/gi, fix: function (m, v) { return 'I ' + v; }, why: 'Do stałych czynności nie dodajemy „I’m”: „I live”, „I work”.' },
    { re: /(^|\s)i\s/g, fix: function (m, p) { return p + 'I '; }, why: 'Zaimek „I” (ja) piszemy zawsze wielką literą.' }
  ];

  HP.check = function (text) {
    var out = [];
    RULES.forEach(function (r) {
      var re = new RegExp(r.re.source, r.re.flags);
      var m;
      while ((m = re.exec(text)) !== null) {
        if (m[0] === '') { re.lastIndex++; continue; }
        var fixed = m[0].replace(new RegExp(r.re.source, r.re.flags.replace('g', '')), r.fix);
        if (fixed !== m[0]) out.push({ original: m[0].trim(), corrected: fixed.trim(), explanation_pl: r.why });
        if (!re.global) break;
      }
    });
    return out;
  };

  HP.isPolish = function (t) {
    return /[ąćęłńóśźż]/i.test(t) || /\b(jak|czy|nie|się|jest|ile|gdzie|co|proszę|powiedz|pomóż|chcę|mogę|dziękuję|przepraszam)\b/i.test(t);
  };

  /* Prosta ocena poziomu z wypowiedzi (A2 / B2 / C1). Zwraca null, jeśli za mało tekstu. */
  HP.estimate = function (texts) {
    var all = texts.join(' ').trim();
    var words = all.split(/\s+/).filter(Boolean);
    if (words.length < 8) return null;
    var sentences = all.split(/[.!?]+/).filter(function (x) { return x.trim(); }).length || 1;
    var avg = words.length / sentences;
    var longRatio = words.filter(function (w) { return w.replace(/\W/g, '').length >= 7; }).length / words.length;
    var adv = (all.match(/\b(although|whereas|nevertheless|moreover|furthermore|despite|whom|unless|rather than|would have|had I|if I had|which means)\b/gi) || []).length;
    var mid = (all.match(/\b(because|but|however|if|when|would|could|should|have been|going to|used to|since|while)\b/gi) || []).length;
    var errs = HP.check(all).length;
    var score = avg * 0.5 + longRatio * 10 + adv * 2 + mid * 0.7 - errs * 1.5;
    return score < 4.5 ? 'A2' : score < 8 ? 'B2' : 'C1';
  };

  /* "Jak powiedzieć…?" – szuka po polsku wśród zwrotów i słówek. */
  var STOP = /^(jak|powiedzieć|po|angielsku|mówić|zapytać|się|mi|czy|na|w|do|z|że|to|jest|co|chcę|chciałbym|chciałabym|pomóż|proszę|mogę|powiem|można)$/;
  function stem(w) { return w.length > 5 ? w.slice(0, 5) : w; }
  HP.lookup = function (query) {
    var toks = query.toLowerCase().replace(/[^a-ząćęłńóśźż0-9 ]/g, ' ').split(/\s+/).filter(function (w) { return w && !STOP.test(w); }).map(stem);
    if (!toks.length) return [];
    var pool = [];
    HP.data.situations.forEach(function (s) { s.phrases.forEach(function (p) { pool.push(p); }); });
    ['p', 's', 'z'].forEach(function (l) { HP.data.words[l].forEach(function (w) { pool.push(w); }); });
    return pool.map(function (p) {
      var pl = p.pl.toLowerCase(), sc = 0;
      toks.forEach(function (t) { if (pl.indexOf(t) >= 0) sc++; });
      return { p: p, sc: sc };
    }).filter(function (x) { return x.sc > 0; })
      .sort(function (a, b) { return b.sc - a.sc; }).slice(0, 3).map(function (x) { return x.p; });
  };
})();
