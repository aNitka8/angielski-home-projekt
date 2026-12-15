/* Ekrany: lista sytuacji, zwroty do sytuacji, ćwiczenie dialogu. */
(function () {
  'use strict';
  var HP = window.HP, h = HP.h;

  HP.views.situations = function (root) {
    HP.put(root, 
      h('h1', {}, 'Wybierz sytuację'),
      h('p', { class: 'muted' }, 'Każda sytuacja ma zwroty, dźwięk i ćwiczenie rozmowy. Zielona ramka = ukończona.'),
      h('div', { class: 'grid' }, HP.data.situations.map(function (s) {
        return HP.tile(HP.icon(s.ico, 28), s.title, '#/situation/' + s.id, HP.state.done[s.id], HP.sitHue(s.id));
      })));
  };

  HP.views.situation = function (root, args) {
    var s = HP.sit(args[0]);
    if (!s) { HP.go('#/situations'); return; }
    var showAll = false;
    var list = h('div', { class: 'card' });
    var names = { p: 'Początkujący', s: 'Średni', z: 'Zaawansowany' };

    function draw() {
      list.innerHTML = '';
      var items = s.phrases.filter(function (p) { return showAll || p.lvl === HP.state.level; });
      if (!items.length) list.append(h('p', { class: 'muted' }, 'Brak zwrotów na tym poziomie.'));
      items.forEach(function (p) {
        list.append(h('div', { class: 'phrase' },
          HP.speakBtn(p.en),
          h('div', { class: 'grow' }, h('div', { class: 'en' }, p.en), h('div', { class: 'pl' }, p.pl)),
          showAll ? h('span', { class: 'badge' }, names[p.lvl]) : null));
      });
    }
    var toggle = h('button', { class: 'btn ghost', onclick: function () {
      showAll = !showAll; toggle.textContent = showAll ? 'Tylko mój poziom' : 'Pokaż wszystkie poziomy'; draw();
    } }, 'Pokaż wszystkie poziomy');
    draw();

    HP.put(root, 
      h('a', { href: '#/situations', class: 'muted small' }, '← wszystkie sytuacje'),
      h('h1', { class: 'row', style: 'gap:.6rem' }, h('span', { class: 'bubble-ic sm', style: '--h:' + HP.sitHue(s.id) }, HP.icon(s.ico, 26)), s.title),
      h('p', { class: 'muted' }, s.desc + ' Kliknij głośnik, aby usłyszeć wymowę.'),
      list,
      h('div', { class: 'row' }, toggle),
      h('div', { style: 'margin-top:1rem' },
        h('a', { class: 'btn accent block', href: '#/practice/' + s.id, style: 'margin-bottom:.6rem' }, HP.lbl('pencil', 'Ćwicz rozmowę w tej sytuacji')),
        h('a', { class: 'btn block', href: '#/chat/' + s.id }, HP.lbl('message-circle', 'Porozmawiaj z nauczycielem o tym'))));
  };

  HP.views.practice = function (root, args) {
    var s = HP.sit(args[0]);
    if (!s) { HP.go('#/situations'); return; }
    var i = 0, good = 0;
    var box = h('div');
    HP.put(root, h('a', { href: '#/situation/' + s.id, class: 'muted small' }, '← ' + s.title), box);

    function step() {
      box.innerHTML = '';
      if (i >= s.play.length) return finish();
      var t = s.play[i];
      var answered = false;
      box.append(
        h('div', { class: 'progress' }, h('i', { style: 'width:' + Math.round(i / s.play.length * 100) + '%' })),
        h('div', { class: 'card' },
          h('div', { class: 'row' }, h('span', { class: 'bubble-ic sm tinted', style: '--h:' + HP.sitHue(s.id) }, HP.icon(s.ico, 24)),
            h('div', { class: 'grow' }, h('b', {}, t[0]), h('div', { class: 'muted small' }, t[1])), HP.speakBtn(t[0]))),
        h('p', { class: 'muted' }, 'Co odpowiesz? Wybierz najlepszą odpowiedź:'));
      if (HP.state.voice) HP.speak(t[0]);
      var fb = h('div');
      HP.shuffle(t[2]).forEach(function (o) {
        var b = h('button', { class: 'opt', onclick: function () {
          if (answered) return; answered = true;
          if (o[1]) { good++; b.classList.add('ok'); HP.addXp(5); fb.append(h('div', { class: 'feedback ok' }, HP.lbl('circle-check', 'Świetnie! To naturalna, poprawna odpowiedź.'))); }
          else {
            b.classList.add('bad');
            var right = t[2].filter(function (x) { return x[1]; })[0][0];
            fb.append(h('div', { class: 'feedback bad' }, h('b', {}, 'Prawie. '), o[2], h('br'), h('b', {}, 'Lepiej: '), right));
            [].forEach.call(box.querySelectorAll('.opt'), function (x) { if (x.textContent === right) x.classList.add('ok'); });
          }
          fb.append(h('button', { class: 'btn block', onclick: function () { i++; step(); } }, i + 1 >= s.play.length ? 'Zobacz wynik' : 'Dalej →'));
        } }, o[0]);
        box.append(b);
      });
      box.append(fb);
    }

    function finish() {
      var all = good === s.play.length;
      HP.state.done[s.id] = true; HP.addXp(10); HP.save(); if (all) HP.confetti();
      box.append(
        h('div', { class: 'hero' }, h('h1', {}, all ? 'Brawo!' : 'Dobra robota!'),
          h('p', {}, 'Dobre odpowiedzi: ' + good + ' z ' + s.play.length + '. Zdobywasz punkty za całą sytuację.')),
        h('a', { class: 'btn block', href: '#/practice/' + s.id, style: 'margin-bottom:.6rem', onclick: function () { setTimeout(HP.route, 0); } }, HP.lbl('repeat', 'Jeszcze raz')),
        h('a', { class: 'btn accent block', href: '#/chat/' + s.id, style: 'margin-bottom:.6rem' }, HP.lbl('message-circle', 'Teraz porozmawiaj swobodnie')),
        h('a', { class: 'btn ghost block', href: '#/situations' }, 'Inne sytuacje'));
    }
    step();
  };
})();
