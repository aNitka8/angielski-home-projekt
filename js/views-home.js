/* Ekrany: powitanie (wybór poziomu), ekran główny, ustawienia. */
(function () {
  'use strict';
  var HP = window.HP, h = HP.h;

  function levelCards(onPick, current) {
    return Object.keys(HP.levels).map(function (k) {
      var L = HP.levels[k];
      return h('button', { class: 'level-card' + (current === k ? ' on' : ''), onclick: function () { onPick(k); } },
        h('span', { class: 'em' }, HP.icon(L.ico, 30)),
        h('span', {}, h('b', {}, L.name + ' '), h('span', { class: 'badge' }, L.cefr), h('br'), h('span', { class: 'muted small' }, L.desc)));
    });
  }

  HP.views.start = function (root) {
    HP.put(root,
      h('div', { class: 'hero' },
        h('h1', {}, 'Witaj w ', h('span', { class: 'accent' }, 'Home Projekt English')),
        h('p', {}, 'Nauczysz się angielskiego w prosty sposób – w sytuacjach z życia: w sklepie, w urzędzie, u lekarza, w podróży. Wszystko po polsku.')),
      h('h2', {}, 'Na jakim jesteś poziomie?'),
      h('p', { class: 'muted' }, 'Spokojnie – możesz to zmienić w każdej chwili. Aplikacja sama też podpowie, jeśli zauważy, że radzisz sobie lepiej.'),
      levelCards(function (k) { HP.state.level = k; HP.save(); HP.go('#/home'); }),
      h('button', { class: 'btn ghost block', onclick: function () { HP.go('#/test'); } }, HP.icon('flask-conical', 20), 'Nie wiem – zrób mi krótki test (2 minuty)'),
      h('p', { class: 'foot' }, 'Home Projekt Anita Uchnast-Klimczyk'));
  };

  function dueCount() {
    var t = HP.today(), c = HP.state.cards;
    return HP.deck(HP.state.level).filter(function (x) { return !c[x.id] || c[x.id].due <= t; }).length;
  }

  function stat(ico, val, label) { return h('div', { class: 'stat' }, h('b', {}, HP.icon(ico, 20), ' ' + val), label); }

  HP.views.home = function (root) {
    var s = HP.state, S = HP.data.situations;
    var lesson = S[Math.floor(Date.now() / 864e5) % S.length];
    var due = dueCount();
    var doneN = Object.keys(s.done).length;
    var rk = HP.rank(s.xp);
    HP.put(root,
      h('div', { class: 'hero' },
        h('h1', {}, 'Cześć! Uczymy się?'),
        h('p', {}, s.streak > 1 ? 'Świetnie – uczysz się już ' + s.streak + ' dni z rzędu!' : 'Kilka minut dziennie robi dużą różnicę.'),
        h('div', { class: 'stats' }, stat('flame', s.streak, 'dni z rzędu'), stat('star', s.xp, 'punktów'), stat('circle-check', doneN, 'sytuacji')),
        h('div', { class: 'rank' },
          h('div', { class: 'row between small' }, h('span', {}, h('b', {}, rk.name)), h('span', {}, rk.next ? 'jeszcze ' + rk.need + ' pkt do: ' + rk.next : 'najwyższa ranga!')),
          h('div', { class: 'rank-bar' }, h('i', { style: 'width:' + rk.pct + '%' })))),
      HP.installCard(),
      h('a', { class: 'card lesson tinted-card', href: '#/situation/' + lesson.id, style: '--h:' + HP.sitHue(lesson.id) },
        h('div', { class: 'row' }, h('span', { class: 'bubble-ic' }, HP.icon(lesson.ico, 28)),
          h('div', { class: 'grow' }, h('span', { class: 'badge' }, 'LEKCJA DNIA'), h('h3', { style: 'margin:.15rem 0' }, lesson.title), h('span', { class: 'muted small' }, lesson.desc)),
          h('span', { class: 'btn accent' }, 'Start'))),
      h('div', { class: 'shortcuts' },
        shortcut('message-circle', 'Rozmowa', 'Pisz lub mów', '#/chat', 'c-teal'),
        shortcut('layers', 'Fiszki', due ? due + ' do powtórki' : 'Powtórki słówek', '#/cards', 'c-sun'),
        shortcut('target', 'Quiz', '8 szybkich pytań', '#/quiz', 'c-rose'),
        shortcut('flask-conical', 'Test poziomu', '2 minuty', '#/test', 'c-sky')),
      h('h2', { style: 'margin-top:1.2rem' }, 'Wszystkie sytuacje'),
      h('div', { class: 'mini-grid' }, S.map(function (x) { return tile(HP.icon(x.ico, 24), x.title, '#/situation/' + x.id, s.done[x.id], HP.sitHue(x.id)); })),
      h('p', { class: 'foot' }, 'Home Projekt Anita Uchnast-Klimczyk · wersja ' + (HP.version || '')));
  };

  function shortcut(ico, title, sub, href, cls) {
    return h('a', { class: 'shortcut ' + cls, href: href },
      h('span', { class: 'sc-ic' }, HP.icon(ico, 26)),
      h('span', { class: 'sc-txt' }, h('span', { class: 'sc-t' }, title), h('span', { class: 'sc-s' }, sub)),
      h('span', { class: 'sc-go', 'aria-hidden': 'true' }, HP.icon('arrow-right', 16)));
  }

  /* Każda sytuacja ma swój odcień (pastelowy), żeby łatwo je odróżnić */
  var HUES = [290, 22, 215, 345, 175, 238, 48, 140, 262, 6, 95, 320, 0];
  HP.sitHue = function (id) {
    var i = HP.data.situations.map(function (s) { return s.id; }).indexOf(id);
    return HUES[(i < 0 ? 0 : i) % HUES.length];
  };

  function tile(icon, label, href, done, hue) {
    return h('a', { class: 'tile' + (done ? ' done' : '') + (hue != null ? ' tinted' : ''), href: href, style: hue != null ? '--h:' + hue : null },
      done ? h('span', { class: 'tick' }, HP.icon('check', 14)) : null, h('span', { class: 'big' }, h('span', { class: 'bubble-ic' }, icon)), h('b', {}, label));
  }
  HP.tile = tile;

  HP.views.settings = function (root) {
    var s = HP.state;
    var key = h('input', { type: 'password', placeholder: 'sk-ant-…', autocomplete: 'off', value: s.key || '' });
    var model = h('select', {},
      h('option', { value: 'claude-haiku-5-5' }, 'Haiku 5.5 – szybki i najtańszy (polecany)'),
      h('option', { value: 'claude-sonnet-5-5' }, 'Sonnet 5.5 – dokładniejszy, droższy'));
    model.value = s.model;
    var theme = h('select', {}, HP.themes.map(function (t) { return h('option', { value: t[0] }, t[1]); }));
    theme.value = s.theme;
    var auto = h('input', { type: 'checkbox' }); auto.checked = s.auto;
    var voice = h('input', { type: 'checkbox' }); voice.checked = s.voice;
    HP.put(root, 
      h('h1', {}, 'Ustawienia'),
      h('div', { class: 'card' }, h('h3', {}, 'Twój poziom'),
        levelCards(function (k) { s.level = k; HP.save(); HP.toast('Poziom zmieniony'); HP.go('#/settings'); }, s.level),
        h('label', {}, auto, ' Aplikacja sama podpowiada zmianę poziomu na podstawie rozmów')),
      h('div', { class: 'card' }, h('h3', {}, 'Rozmowa z nauczycielem AI'),
        h('p', { class: 'muted small' }, 'To jest opcjonalne. Bez klucza aplikacja i tak tłumaczy oraz sprawdza zdania bezpłatnie (przez internet). Klucz API z console.anthropic.com daje dokładniejsze, rozmowne odpowiedzi nauczyciela AI i rozpoznawanie poziomu. Klucz zostaje tylko w tej przeglądarce. Płatność wg zużycia (przy modelu Haiku to grosze).'),
        h('label', {}, 'Klucz API'), key, h('label', {}, 'Model'), model),
      HP.installCard(true),
      h('div', { class: 'card' }, h('h3', {}, 'Wygląd i dźwięk'),
        h('label', {}, 'Kolor tła (przycisk u góry też go zmienia)'), theme,
        h('label', {}, voice, ' Odczytuj angielskie zdania na głos')),
      h('button', { class: 'btn block', onclick: function () {
        s.key = key.value.trim(); s.model = model.value; s.theme = theme.value; s.auto = auto.checked; s.voice = voice.checked;
        HP.save(); HP.applyTheme(); HP.toast('Zapisano');
      } }, 'Zapisz ustawienia'),
      h('p', {}, h('button', { class: 'btn ghost block', onclick: function () {
        if (confirm('Na pewno usunąć cały postęp i ustawienia?')) { HP.reset(); HP.go('#/start'); }
      } }, 'Usuń cały postęp')),
      h('p', { class: 'foot' }, 'Home Projekt Anita Uchnast-Klimczyk · wersja ' + HP.version));
  };
})();
