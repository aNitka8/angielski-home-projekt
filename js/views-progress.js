/* Postępy i test poziomu. */
(function () {
  'use strict';
  var HP = window.HP, h = HP.h;

  var QS = [
    ['She ___ a teacher.', ['is', 'are', 'am'], 0, 'A', 'Przy she używamy „is”.'],
    ['I ___ coffee every morning.', ['drinks', 'drink', 'am drink'], 1, 'A', 'Przy „I” czasownik bez końcówki -s.'],
    ['There ___ two books on the table.', ['is', 'are', 'be'], 1, 'A', 'Liczba mnoga → „are”.'],
    ['What time ___ the shop open?', ['do', 'is', 'does'], 2, 'A', 'Pytanie o „the shop” (it) → „does”.'],
    ['If I ___ more time, I would travel.', ['have', 'had', 'will have'], 1, 'B', 'Drugi okres warunkowy: if + past simple.'],
    ["I've lived here ___ 2019.", ['for', 'since', 'from'], 1, 'B', '„Since” z punktem w czasie, „for” z okresem.'],
    ['The bridge ___ in 1990.', ['built', 'has built', 'was built'], 2, 'B', 'Strona bierna: was built.'],
    ['He asked me where ___.', ['did I live', 'I lived', 'do I live'], 1, 'B', 'W mowie zależnej szyk jak w zdaniu oznajmującym.'],
    ['Hardly ___ the door when the phone rang.', ['I had opened', 'had I opened', 'did I open'], 1, 'C', 'Po „hardly” na początku następuje inwersja.'],
    ['I wish I ___ harder at school.', ['studied', 'would study', 'had studied'], 2, 'C', 'Żal dotyczący przeszłości: wish + past perfect.'],
    ['Not only ___ late, but he also forgot the documents.', ['he was', 'was he', 'is he'], 1, 'C', 'Po „not only” na początku zdania jest inwersja.'],
    ['By next year, I ___ here for ten years.', ['will work', 'have worked', 'will have worked'], 2, 'C', 'Future perfect: will have + imiesłów.']
  ];

  HP.views.test = function (root) {
    var i = 0, score = 0;
    var box = h('div');
    HP.put(root, h('h1', {}, 'Test poziomu'), h('p', { class: 'muted' }, '12 krótkich pytań, od łatwych do trudnych. Nie przejmuj się błędami – to tylko wskazówka.'), box);
    function draw() {
      box.innerHTML = '';
      if (i >= QS.length) {
        var lvl = score <= 5 ? 'p' : score <= 9 ? 's' : 'z', L = HP.levels[lvl];
        box.append(h('div', { class: 'hero' }, h('h1', {}, L.name), h('p', {}, 'Wynik: ' + score + ' z ' + QS.length + '. Proponuję poziom ' + L.cefr + '.')),
          h('button', { class: 'btn block', onclick: function () { HP.state.level = lvl; HP.save(); HP.go('#/home'); } }, 'Ustaw ten poziom i zaczynamy'),
          h('a', { class: 'btn ghost block', style: 'margin-top:.6rem', href: '#/settings' }, 'Wolę wybrać sam/a'));
        return;
      }
      var q = QS[i], done = false;
      box.append(h('div', { class: 'progress' }, h('i', { style: 'width:' + Math.round(i / QS.length * 100) + '%' })),
        h('div', { class: 'card' }, h('b', {}, q[0])));
      var fb = h('div');
      q[1].forEach(function (o, k) {
        var b = h('button', { class: 'opt', onclick: function () {
          if (done) return; done = true;
          var ok = k === q[2]; if (ok) score++;
          b.classList.add(ok ? 'ok' : 'bad');
          box.querySelectorAll('.opt')[q[2]].classList.add('ok');
          fb.append(h('div', { class: 'feedback ' + (ok ? 'ok' : 'bad') }, HP.lbl(ok ? 'circle-check' : 'x', q[4])),
            h('button', { class: 'btn block', onclick: function () { i++; draw(); } }, i + 1 >= QS.length ? 'Zobacz wynik' : 'Dalej →'));
        } }, o);
        box.append(b);
      });
      box.append(fb);
    }
    draw();
  };

  HP.views.progress = function (root) {
    var s = HP.state, days = [];
    for (var n = 6; n >= 0; n--) { var d = new Date(); d.setDate(d.getDate() - n); days.push({ k: HP.today(d), l: d.toLocaleDateString('pl', { weekday: 'short' }) }); }
    var max = Math.max.apply(null, days.map(function (d) { return s.days[d.k] || 0; }).concat([10]));
    var mist = Object.keys(s.mist).sort(function (a, b) { return s.mist[b] - s.mist[a]; }).slice(0, 5);
    var cef = s.est.length ? s.est[s.est.length - 1] : null;
    var L = HP.levels[s.level];
    HP.put(root, 
      h('h1', {}, 'Twoje postępy'),
      h('div', { class: 'hero' }, h('div', { class: 'stats', style: 'margin:0' },
        h('div', { class: 'stat' }, h('b', {}, HP.icon('flame', 20), ' ' + s.streak), 'dni z rzędu'),
        h('div', { class: 'stat' }, h('b', {}, HP.icon('star', 20), ' ' + s.xp), 'punktów'),
        h('div', { class: 'stat' }, h('b', {}, HP.icon('message-circle', 20), ' ' + s.chats), 'wypowiedzi'))),
      h('div', { class: 'card' }, h('h3', {}, 'Ostatnie 7 dni'),
        h('div', { class: 'bars' }, days.map(function (d) {
          return h('div', {}, h('i', { style: 'height:' + Math.round((s.days[d.k] || 0) / max * 90) + 'px' }), d.l);
        }))),
      h('div', { class: 'card' }, h('h3', {}, 'Poziom'),
        h('p', {}, h('b', {}, L.name), ' (' + L.cefr + ')' + (cef ? ' · ostatnia ocena rozmowy: ' + cef : '')),
        h('a', { class: 'btn ghost', href: '#/test' }, HP.lbl('flask-conical', 'Zrób test poziomu'))),
      h('div', { class: 'card' }, h('h3', {}, 'Ukończone sytuacje: ' + Object.keys(s.done).length + ' z ' + HP.data.situations.length),
        h('div', { class: 'row' }, HP.data.situations.map(function (x) { return h('span', { class: 'bubble-ic sm tinted', title: x.title, style: '--h:' + HP.sitHue(x.id) + ';opacity:' + (s.done[x.id] ? 1 : .3) }, HP.icon(x.ico, 22)); }))),
      h('div', { class: 'card' }, h('h3', {}, 'Odznaki (' + Object.keys(s.badges || {}).length + ' z ' + HP.BADGES.length + ')'),
        h('div', { class: 'badges' }, HP.BADGES.map(function (b) {
          var got = (s.badges || {})[b[0]];
          return h('div', { class: 'badge-card' + (got ? ' got' : ''), title: b[3] },
            h('span', { class: 'badge-ic' }, HP.icon(got ? b[1] : 'lock', 24)), h('b', {}, b[2]), h('span', { class: 'small muted' }, b[3]));
        }))),
      h('div', { class: 'card' }, h('h3', {}, 'Najczęstsze błędy do poprawy'),
        mist.length ? mist.map(function (k) { return h('p', { class: 'small' }, '• ' + k + ' (' + s.mist[k] + '×)'); }) : h('p', { class: 'muted' }, 'Na razie brak – porozmawiaj z nauczycielem, a zbiorę tu Twoje typowe błędy.')),
      h('a', { class: 'btn ghost block', href: '#/settings' }, HP.lbl('settings', 'Ustawienia')),
      h('p', { class: 'foot' }, 'Home Projekt Anita Uchnast-Klimczyk'));
  };
})();
