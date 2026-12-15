/* Rozmowa głosowa w dwie strony:
   🇵🇱→🇬🇧 mówisz po polsku, a apka mówi, jak to powiedzieć po angielsku (i sprawdza Twoje powtórzenie),
   EN→PL mówisz po angielsku, a apka poprawia i tłumaczy po polsku. */
(function () {
  'use strict';
  var HP = window.HP, h = HP.h;
  var mode = 'pl2en';
  var logs = { pl2en: [], en2pl: [] };

  function norm(t) { return String(t).toLowerCase().replace(/[^a-z0-9ąćęłńóśźż' ]/g, ' ').replace(/\s+/g, ' ').trim(); }

  function listen(lang, onText, onState) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { HP.toast('Ta przeglądarka nie rozpoznaje mowy – wpisz tekst poniżej.'); return null; }
    var r = new SR();
    r.lang = lang; r.interimResults = false; r.maxAlternatives = 1;
    r.onresult = function (e) { onText(e.results[0][0].transcript); };
    r.onerror = function (e) { HP.toast(e.error === 'not-allowed' ? 'Zezwól na mikrofon w przeglądarce.' : 'Nie usłyszałem – spróbuj jeszcze raz.'); };
    r.onend = function () { onState(false); };
    try { r.start(); onState(true); } catch (e) { onState(false); }
    return r;
  }

  function similarity(target, said) {
    var t = norm(target).split(' ').filter(Boolean), s = norm(said).split(' ');
    if (!t.length) return 0;
    var hit = t.filter(function (w) { return s.indexOf(w) >= 0; }).length;
    return Math.round(hit / t.length * 100);
  }

  function applyFixes(text, items) {
    items.forEach(function (c) { text = text.replace(c.original, c.corrected); });
    return text;
  }

  /* --- Odpowiedzi: AI albo tryb podstawowy --- */
  function systemPrompt(m) {
    var L = HP.levels[HP.state.level];
    return 'Jesteś tłumaczem i trenerem angielskiego dla Polaków. Poziom ucznia: ' + L.name + ' (' + L.cefr + '). ' +
      (m === 'pl2en'
        ? 'Uczeń mówi PO POLSKU. Podaj naturalne angielskie zdanie, jakiego użyłby rodzimy użytkownik, dopasowane prostotą do poziomu ucznia, w polu "en". "pl" = polskie znaczenie (poprawione, jeśli trzeba). "say_pl" = uproszczona polska transkrypcja wymowy angielskiego zdania. "alt" = ewentualnie jedna prostsza lub grzeczniejsza alternatywa po angielsku. "note_pl" = krótka wskazówka po polsku (np. kiedy tak się mówi). "corrections" = [].'
        : 'Uczeń mówi PO ANGIELSKU (tekst z rozpoznawania mowy, pomiń drobne błędy interpunkcji). Pole "en" = poprawna, naturalna wersja jego zdania (jeśli było poprawne – to samo zdanie). "pl" = polskie tłumaczenie. "corrections" = lista błędów {"original","corrected","explanation_pl"} z krótkim, miłym wyjaśnieniem PO POLSKU. "note_pl" = krótka wskazówka po polsku, jak powiedzieć to naturalniej. "say_pl" = "", "alt" = "".') +
      ' Odpowiedz WYŁĄCZNIE jednym obiektem JSON bez markdown: {"en":"","pl":"","say_pl":"","alt":"","note_pl":"","corrections":[]}';
  }

  function process(m, text) {
    if (HP.ai.ready()) {
      return HP.ai.run(systemPrompt(m), [{ role: 'user', content: text }]).then(function (r) {
        var o = {};
        try { o = JSON.parse(r.raw.slice(r.raw.indexOf('{'), r.raw.lastIndexOf('}') + 1)); } catch (e) { o = { en: r.reply || '' }; }
        o.corrections = Array.isArray(o.corrections) ? o.corrections : [];
        return o;
      }).catch(function (e) { var o = offline(m, text); o.err = e.message; return o; });
    }
    return free(m, text).catch(function () { return offline(m, text); });
  }

  /* Bezpłatny silnik: tłumaczenie i gramatyka bez klucza */
  function free(m, text) {
    if (m === 'pl2en') {
      return HP.free.translate(text, 'pl|en').then(function (en) {
        return { en: en, pl: text, corrections: [], note_pl: 'Tłumaczenie automatyczne – przy ważnych sprawach warto je jeszcze sprawdzić.' };
      });
    }
    return HP.free.grammar(text, { soft: true }).then(function (g) {
      return HP.free.translate(g.fixed, 'en|pl').then(function (pl) { return pl; }, function () { return ''; }).then(function (pl) {
        return { en: g.fixed, pl: pl, corrections: g.corrections, note_pl: g.corrections.length ? '' : 'Nie widzę błędów – brzmi dobrze!' };
      });
    });
  }

  function offline(m, text) {
    if (m === 'pl2en') {
      var f = HP.lookup(text)[0];
      return f ? { en: f.en, pl: f.pl, corrections: [], note_pl: 'Tryb podstawowy znajduje gotowe zwroty z aplikacji. Dla dowolnych zdań dodaj klucz AI w Ustawieniach.' }
               : { en: '', corrections: [], note_pl: 'Nie znalazłem gotowego zwrotu. Spróbuj prościej (np. „ile to kosztuje”) albo dodaj klucz AI w Ustawieniach – wtedy przetłumaczę każde zdanie.' };
    }
    var items = HP.check(text), fixed = applyFixes(text, items);
    var match = null;
    HP.data.situations.forEach(function (s) { s.phrases.forEach(function (p) { if (norm(p.en) === norm(fixed)) match = p; }); });
    return { en: fixed, pl: match ? match.pl : '', corrections: items, note_pl: items.length ? '' : 'Nie wykryłem błędów (tryb podstawowy łapie tylko częste).' };
  }

  HP.views.voice = function (root) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var box = h('div', { class: 'chat' });
    var input = h('input', { type: 'text', placeholder: 'Albo wpisz tutaj…' });
    var live = false, rec = null;

    var seg = h('div', { class: 'seg' },
      h('button', { class: mode === 'pl2en' ? 'on' : '', onclick: function () { mode = 'pl2en'; HP.route(); } }, 'PL → EN', h('br'), h('span', { class: 'small' }, 'Mówię po polsku')),
      h('button', { class: mode === 'en2pl' ? 'on' : '', onclick: function () { mode = 'en2pl'; HP.route(); } }, 'EN → PL', h('br'), h('span', { class: 'small' }, 'Mówię po angielsku')));

    var mic = h('button', { class: 'mic-big', 'aria-label': 'Naciśnij i mów', onclick: function () {
      if (live && rec) { rec.stop(); return; }
      rec = listen(mode === 'pl2en' ? 'pl-PL' : 'en-GB', handle, function (s) { live = s; mic.classList.toggle('live', s); mic.innerHTML = ''; mic.appendChild(HP.icon(s ? 'mic-off' : 'mic', 44)); hint.textContent = s ? 'Słucham… mów teraz' : 'Naciśnij mikrofon i mów'; });
    } }, HP.icon('mic', 44));
    var hint = h('div', { class: 'muted' }, 'Naciśnij mikrofon i mów');

    function handle(text) {
      var log = logs[mode];
      log.push({ me: text, busy: true });
      draw();
      process(mode, text).then(function (r) {
        log[log.length - 1] = { me: text, r: r };
        HP.addXp(3); HP.state.chats++; HP.state.spoke = (HP.state.spoke || 0) + 1;
        if (r.corrections && r.corrections.length) r.corrections.forEach(function (c) { var k = String(c.explanation_pl).slice(0, 90); HP.state.mist[k] = (HP.state.mist[k] || 0) + 1; });
        HP.save(); draw();
        if (HP.state.voice && r.en) HP.speak(r.en);
      });
    }

    function practice(card, target) {
      var out = card.querySelector('.res');
      out.textContent = 'Słucham… powiedz to po angielsku'; out.className = 'res muted';
      listen('en-GB', function (said) {
        var sc = similarity(target, said);
        out.innerHTML = '';
        out.append(h('div', { class: 'score' }, sc + '%'),
          h('div', { class: 'small muted' }, 'Usłyszałem: „' + said + '”'),
          h('div', {}, sc >= 85 ? 'Świetnie! Brzmi bardzo dobrze.' : sc >= 55 ? 'Prawie! Spróbuj jeszcze raz, wyraźniej.' : 'Posłuchaj wzoru (głośnik) i spróbuj ponownie.'));
        if (sc >= 85) HP.addXp(5);
      }, function () {});
    }

    function draw() {
      box.innerHTML = '';
      var log = logs[mode];
      if (!log.length) box.append(h('div', { class: 'card flat muted' }, mode === 'pl2en'
        ? 'Powiedz coś po polsku, np. „Poproszę kawę z mlekiem” – pokażę Ci, jak to brzmi po angielsku, i sprawdzę, jak je powtarzasz.'
        : 'Powiedz coś po angielsku, np. „I am agree with you” – poprawię błąd i wytłumaczę po polsku.'));
      log.forEach(function (m) {
        box.append(h('div', { class: 'bubble me' }, m.me));
        if (m.busy) { box.append(HP.dots('Chwileczkę')); return; }
        var r = m.r, card = h('div', { class: 'card' });
        if (r.err) card.append(h('div', { class: 'feedback bad' }, HP.lbl('triangle-alert', r.err + ' Pokazuję wynik z trybu podstawowego.')));
        if (r.en) {
          card.append(h('div', { class: 'row' }, h('div', { class: 'grow' },
            h('div', { class: 'muted small' }, mode === 'pl2en' ? 'Po angielsku:' : 'Poprawnie brzmi:'), h('b', { style: 'font-size:1.15rem' }, r.en)), HP.speakBtn(r.en)));
          if (r.say_pl) card.append(h('div', { class: 'small muted' }, 'Wymowa: ' + r.say_pl));
          if (r.pl) card.append(h('div', {}, HP.lbl('languages', r.pl)));
          if (r.alt) card.append(h('div', { class: 'small' }, 'Można też: ', h('b', {}, r.alt), ' '), HP.speakBtn(r.alt));
        }
        (r.corrections || []).forEach(function (c) {
          card.append(h('div', { class: 'corr', style: 'margin-top:.5rem;max-width:100%' }, h('span', { class: 'wrong' }, c.original), ' → ', h('span', { class: 'right' }, c.corrected), h('br'), c.explanation_pl));
        });
        if (mode === 'en2pl' && r.en && !(r.corrections || []).length) card.append(h('div', { class: 'corr good', style: 'margin-top:.5rem;max-width:100%' }, HP.lbl('circle-check', 'Brzmi dobrze!')));
        if (r.note_pl) card.append(h('div', { class: 'small', style: 'margin-top:.5rem' }, HP.lbl('lightbulb', r.note_pl)));
        if (r.en) {
          card.append(h('div', { class: 'res', style: 'margin-top:.6rem' }), h('button', { class: 'btn ghost block', style: 'margin-top:.4rem', onclick: function () { practice(card, r.en); } }, HP.lbl('mic', 'Powtórz po angielsku – sprawdzę wymowę')));
        }
        box.append(card);
      });
      window.scrollTo(0, document.body.scrollHeight);
    }

    function sendTyped() { var t = input.value.trim(); if (t) { input.value = ''; handle(t); } }
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') sendTyped(); });

    HP.put(root, 
      h('div', { class: 'row between', style: 'margin-bottom:.6rem' }, h('h1', { style: 'margin:0' }, 'Rozmowa głosowa'),
        h('span', { class: 'badge' }, HP.icon(HP.ai.ready() ? 'bot' : 'globe', 14), ' ' + (HP.ai.ready() ? 'AI' : 'bezpłatnie'))),
      HP.modeSwitch('speak'), seg, box,
      SR ? h('div', { class: 'mic-wrap' }, mic, hint) : null,
      h('div', { class: 'row' }, input, h('button', { class: 'btn', onclick: sendTyped }, 'Wyślij')),
      h('p', { class: 'muted small', style: 'margin-top:.8rem' }, SR ? 'Za pierwszym razem przeglądarka zapyta o zgodę na mikrofon – wybierz „Zezwól”. Wynik oceny wymowy to wskazówka, nie egzamin.' : 'Ta przeglądarka nie obsługuje mikrofonu, więc wpisz tekst. Na telefonie spróbuj Chrome (Android) lub Safari (iPhone).'));
    draw();
  };
})();
