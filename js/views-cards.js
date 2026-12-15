/* Fiszki (powtórki w odstępach, metoda Leitnera) i szybki quiz. */
(function () {
  'use strict';
  var HP = window.HP, h = HP.h;
  var GAP = [0, 1, 2, 4, 8, 16]; // dni do kolejnej powtórki dla pudełek 1..5

  function addDays(n) { var d = new Date(); d.setDate(d.getDate() + n); return HP.today(d); }

  HP.views.cards = function (root) {
    var t = HP.today(), st = HP.state.cards;
    var deck = HP.deck(HP.state.level);
    var due = deck.filter(function (x) { return st[x.id] && st[x.id].due <= t; });
    var fresh = deck.filter(function (x) { return !st[x.id]; });
    var queue = HP.shuffle(due).concat(HP.shuffle(fresh)).slice(0, 10);
    var learned = deck.filter(function (x) { return st[x.id] && st[x.id].box >= 4; }).length;

    if (!queue.length) {
      HP.put(root, h('h1', {}, 'Fiszki'),
        h('div', { class: 'hero' }, h('h2', {}, 'Na dziś wszystko powtórzone!'), h('p', {}, 'Wróć jutro – kolejne fiszki będą na Ciebie czekać.')),
        h('a', { class: 'btn block', href: '#/quiz' }, HP.lbl('target', 'Zrób szybki quiz')));
      return;
    }
    var i = 0, shown = false;
    var box = h('div');
    HP.put(root, h('h1', {}, 'Fiszki'),
      h('p', { class: 'muted small' }, 'Nowych: ' + fresh.length + ' · do powtórki: ' + due.length + ' · opanowane: ' + learned + ' z ' + deck.length), box);

    function draw() {
      box.innerHTML = '';
      if (i >= queue.length) {
        HP.addXp(10); HP.confetti();
        box.append(h('div', { class: 'hero' }, h('h2', {}, 'Gotowe!'), h('p', {}, 'Przerobiłeś/aś ' + queue.length + ' fiszek (+10 punktów).')),
          h('a', { class: 'btn block', href: '#/cards', onclick: function () { setTimeout(HP.route, 0); } }, 'Kolejna porcja'),
          h('a', { class: 'btn ghost block', href: '#/home', style: 'margin-top:.6rem' }, 'Wróć na start'));
        return;
      }
      var c = queue[i];
      box.append(h('div', { class: 'progress' }, h('i', { style: 'width:' + Math.round(i / queue.length * 100) + '%' })));
      var card = h('div', { class: 'card flash', onclick: function () { if (!shown) { shown = true; draw(); } } },
        h('div', { class: 'word' }, c.en), HP.speakBtn(c.en),
        shown ? h('div', { class: 'word', style: 'color:var(--primary)' }, c.pl) : h('div', { class: 'muted' }, 'Dotknij, aby zobaczyć tłumaczenie'));
      box.append(card);
      if (HP.state.voice && !shown) HP.speak(c.en);
      if (shown) {
        box.append(h('div', { class: 'row' },
          h('button', { class: 'btn ghost grow', onclick: function () { grade(c, false); } }, HP.lbl('repeat', 'Jeszcze nie')),
          h('button', { class: 'btn grow', onclick: function () { grade(c, true); } }, HP.lbl('thumbs-up', 'Wiem'))));
      }
    }
    function grade(c, ok) {
      var s = st[c.id] || { box: 1 };
      s.box = ok ? Math.min(5, s.box + 1) : 1;
      s.due = addDays(GAP[s.box]);
      st[c.id] = s;
      if (ok) HP.addXp(1); else HP.save();
      i++; shown = false; draw();
    }
    draw();
  };

  /* ---- Quiz ---- */
  HP.views.quiz = function (root) {
    var deck = HP.deck(HP.state.level);
    var pool = deck.length >= 6 ? deck : deck.concat(HP.data.words.p);
    var qs = HP.shuffle(pool).slice(0, 8).map(function (c, n) {
      var type = ['en2pl', 'pl2en', 'listen'][n % 3];
      var others = HP.shuffle(pool.filter(function (x) { return x.id !== c.id; })).slice(0, 3);
      var opts = HP.shuffle([c].concat(others));
      return { c: c, type: type, opts: opts };
    });
    var i = 0, score = 0;
    var box = h('div');
    HP.put(root, h('h1', {}, 'Szybki quiz'), box);

    function draw() {
      box.innerHTML = '';
      if (i >= qs.length) {
        HP.addXp(score * 2); if (score >= 6) HP.confetti();
        box.append(h('div', { class: 'hero' }, h('h1', {}, score >= 6 ? 'Super!' : 'Dobra robota!'),
          h('p', {}, 'Wynik: ' + score + ' z ' + qs.length + ' (+' + score * 2 + ' punktów).')),
          h('a', { class: 'btn block', href: '#/quiz', onclick: function () { setTimeout(HP.route, 0); } }, HP.lbl('repeat', 'Jeszcze raz')),
          h('a', { class: 'btn ghost block', href: '#/home', style: 'margin-top:.6rem' }, 'Wróć na start'));
        return;
      }
      var q = qs[i], answered = false;
      var title = { en2pl: 'Co znaczy po polsku?', pl2en: 'Jak to powiedzieć po angielsku?', listen: 'Posłuchaj i wybierz tłumaczenie' }[q.type];
      box.append(h('div', { class: 'progress' }, h('i', { style: 'width:' + Math.round(i / qs.length * 100) + '%' })),
        h('p', { class: 'muted' }, title),
        h('div', { class: 'card row' },
          q.type === 'pl2en' ? h('b', { class: 'grow' }, q.c.pl) : (q.type === 'listen' ? h('span', { class: 'grow muted' }, 'Dotknij głośnika →') : h('b', { class: 'grow' }, q.c.en)),
          q.type === 'pl2en' ? null : HP.speakBtn(q.c.en)));
      if (q.type === 'listen') setTimeout(function () { HP.speak(q.c.en); }, 250);
      var fb = h('div');
      q.opts.forEach(function (o) {
        var b = h('button', { class: 'opt', onclick: function () {
          if (answered) return; answered = true;
          var ok = o.id === q.c.id;
          if (ok) score++;
          b.classList.add(ok ? 'ok' : 'bad');
          if (!ok) [].forEach.call(box.querySelectorAll('.opt'), function (x) { if (x.dataset.id === q.c.id) x.classList.add('ok'); });
          fb.append(h('div', { class: 'feedback ' + (ok ? 'ok' : 'bad') }, ok ? HP.lbl('circle-check', 'Dobrze!') : HP.lbl('x', 'Poprawnie: ' + q.c.en + ' = ' + q.c.pl)),
            h('button', { class: 'btn block', onclick: function () { i++; draw(); } }, i + 1 >= qs.length ? 'Zobacz wynik' : 'Dalej →'));
        } }, q.type === 'pl2en' ? o.en : o.pl);
        b.dataset.id = o.id;
        box.append(b);
      });
      box.append(fb);
    }
    draw();
  };
})();
