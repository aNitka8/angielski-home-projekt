/* Nagrody: rangi (pasek do następnej rangi), odznaki, konfetti. */
(function () {
  'use strict';
  var HP = window.HP;

  var RANKS = [[0, 'Nowicjusz'], [50, 'Uczeń'], [150, 'Rozmówca'], [300, 'Podróżnik'], [600, 'Znawca'], [1000, 'Mistrz angielskiego']];
  HP.rank = function (xp) {
    var i = 0;
    RANKS.forEach(function (r, k) { if (xp >= r[0]) i = k; });
    var cur = RANKS[i], next = RANKS[i + 1];
    return { name: cur[1], next: next ? next[1] : null, need: next ? next[0] - xp : 0, pct: next ? Math.round((xp - cur[0]) / (next[0] - cur[0]) * 100) : 100 };
  };

  function learned() {
    var c = HP.state.cards, n = 0;
    for (var k in c) if (c[k].box >= 4) n++;
    return n;
  }
  /* id, ikona, nazwa, opis, warunek */
  HP.BADGES = [
    ['first', 'message-circle', 'Pierwsze słowa', 'Pierwsza wypowiedź w rozmowie', function (s) { return s.chats >= 1; }],
    ['speak', 'mic', 'Mówca', 'Pierwsza rozmowa głosowa', function (s) { return (s.spoke || 0) >= 1; }],
    ['sit1', 'flag', 'Pierwsza sytuacja', 'Ukończona pierwsza sytuacja', function (s) { return Object.keys(s.done).length >= 1; }],
    ['sit5', 'compass', 'Podróżnik', '5 ukończonych sytuacji', function (s) { return Object.keys(s.done).length >= 5; }],
    ['sitall', 'trophy', 'Mistrz sytuacji', 'Wszystkie sytuacje ukończone', function (s) { return Object.keys(s.done).length >= HP.data.situations.length; }],
    ['st3', 'flame', '3 dni z rzędu', 'Nauka 3 dni pod rząd', function (s) { return s.streak >= 3; }],
    ['st7', 'zap', 'Tydzień nauki', 'Nauka 7 dni pod rząd', function (s) { return s.streak >= 7; }],
    ['xp100', 'star', '100 punktów', 'Zdobyte 100 punktów', function (s) { return s.xp >= 100; }],
    ['xp500', 'award', '500 punktów', 'Zdobyte 500 punktów', function (s) { return s.xp >= 500; }],
    ['cards', 'layers', 'Fiszkowicz', '20 dobrze opanowanych fiszek', function () { return learned() >= 20; }]
  ];

  HP.checkBadges = function () {
    var s = HP.state; s.badges = s.badges || {};
    var fresh = [];
    HP.BADGES.forEach(function (b) { if (!s.badges[b[0]] && b[4](s)) { s.badges[b[0]] = HP.today(); fresh.push(b); } });
    if (fresh.length) {
      HP.save();
      HP.confetti();
      HP.toast('Nowa odznaka: ' + fresh.map(function (b) { return b[2]; }).join(', ') + '!');
    }
  };

  /* Konfetti – kilkadziesiąt kolorowych kawałków spadających po ekranie */
  HP.confetti = function () {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = HP.h('div', { class: 'confetti', 'aria-hidden': 'true' });
    var colors = ['#f2b705', '#12a1b3', '#f0708a', '#6a8cff', '#3ccf91', '#ff9a56'];
    for (var i = 0; i < 46; i++) {
      var p = HP.h('i', { style: 'left:' + Math.round(Math.random() * 100) + '%;background:' + colors[i % colors.length] +
        ';animation-delay:' + (Math.random() * 0.5).toFixed(2) + 's;animation-duration:' + (1.8 + Math.random() * 1.4).toFixed(2) + 's;transform:rotate(' + Math.round(Math.random() * 360) + 'deg)' });
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 3600);
  };

  /* Trzy skaczące kropki – „nauczyciel pisze” */
  HP.dots = function (label) {
    return HP.h('div', { class: 'bubble bot' }, HP.h('span', { class: 'dots' }, HP.h('i'), HP.h('i'), HP.h('i')), label ? HP.h('span', { class: 'muted small', style: 'margin-left:.5rem' }, label) : null);
  };
})();
