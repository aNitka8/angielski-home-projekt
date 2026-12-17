/* Rdzeń aplikacji: stan zapisany w przeglądarce, pomocnicze funkcje, przełączanie ekranów. */
(function () {
  'use strict';
  var KEY = 'hp-english-v1';
  var HP = window.HP = { views: {}, data: {}, version: '0.22.0' };

  var DEF = {
    level: null,          // 'p' początkujący, 's' średni, 'z' zaawansowany
    auto: true,           // czy aplikacja sama podpowiada zmianę poziomu
    xp: 0, streak: 0, last: '', days: {},
    cards: {}, done: {}, est: [], mist: {}, chats: 0, spoke: 0, badges: {}, hideInstall: false,
    key: '', model: 'claude-haiku-5-5', voice: true, theme: 'graphite'
  };

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  HP.state = Object.assign(JSON.parse(JSON.stringify(DEF)), load());
  if (HP.state.theme === 'black') HP.state.theme = 'graphite';
  /* Jednorazowo ujednolić wygląd na wszystkich urządzeniach (potem wybór użytkownika jest zapamiętany) */
  if (HP.state.themeMig !== 3) { HP.state.theme = 'graphite'; HP.state.themeMig = 3; try { localStorage.setItem(KEY, JSON.stringify(HP.state)); } catch (e) {} }
  HP.save = function () { try { localStorage.setItem(KEY, JSON.stringify(HP.state)); } catch (e) { /* tryb prywatny */ } };
  HP.reset = function () { try { localStorage.removeItem(KEY); } catch (e) {} HP.state = JSON.parse(JSON.stringify(DEF)); };

  HP.levels = {
    p: { name: 'Początkujący', cefr: 'A1–A2', ico: 'sprout', desc: 'Pierwsze słowa, proste zdania, podstawowe sytuacje.' },
    s: { name: 'Średni', cefr: 'B1–B2', ico: 'leaf', desc: 'Swobodniejsze rozmowy, opowiadanie, załatwianie spraw.' },
    z: { name: 'Zaawansowany', cefr: 'C1+', ico: 'tree-pine', desc: 'Płynna, precyzyjna mowa, formalne i zawodowe sytuacje.' }
  };
  HP.cefrToLevel = function (c) {
    c = String(c || '').toUpperCase();
    if (/^A/.test(c)) return 'p';
    if (/^B/.test(c)) return 's';
    if (/^C/.test(c)) return 'z';
    return null;
  };
  HP.cefrNum = function (c) { return { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 }[String(c).toUpperCase()] || 0; };

  HP.today = function (d) { return (d || new Date()).toLocaleDateString('sv'); };
  HP.addXp = function (n) {
    var s = HP.state, t = HP.today();
    s.xp += n;
    s.days[t] = (s.days[t] || 0) + n;
    if (s.last !== t) {
      var y = new Date(); y.setDate(y.getDate() - 1);
      s.streak = (s.last === HP.today(y)) ? s.streak + 1 : 1;
      s.last = t;
    }
    HP.save();
    if (HP.checkBadges) HP.checkBadges();
  };

  /* Tworzenie elementów: h('div', {class:'x', onclick: fn}, 'tekst', inny element) */
  HP.h = function (tag, props) {
    var el = document.createElement(tag);
    for (var k in (props || {})) {
      var v = props[k];
      if (v == null || v === false) continue;
      if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  };
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { add(el, x); });
    else el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }
  /* Dodaje elementy do strony; puste wartości (null) są pomijane */
  HP.put = function (el) { for (var i = 1; i < arguments.length; i++) add(el, arguments[i]); return el; };
  HP.shuffle = function (a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };

  /* Wymowa (głos z przeglądarki) */
  HP.speak = function (text, slow) {
    if (!('speechSynthesis' in window)) { HP.toast('Ta przeglądarka nie czyta na głos.'); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB'; u.rate = slow ? 0.7 : 0.92;
      var v = window.speechSynthesis.getVoices().filter(function (x) { return /^en/i.test(x.lang); })[0];
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  };
  HP.speakBtn = function (text) {
    return HP.h('button', { class: 'icon-btn', 'aria-label': 'Posłuchaj', title: 'Posłuchaj', onclick: function (e) { e.stopPropagation(); HP.speak(text); } }, HP.icon('volume-2', 20));
  };

  HP.toast = function (msg) {
    var t = HP.h('div', { class: 'toast', role: 'status' }, msg);
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2600);
  };

  HP.go = function (hash) { if (location.hash === hash) HP.route(); else location.hash = hash; };

  /* Motyw jasny / ciemny */
  HP.themes = [['light', 'Jasnoszary'], ['turkus', 'Turkusowy pastel'], ['lawenda', 'Lawendowy pastel'], ['piasek', 'Piaskowy pastel'], ['graphite', 'Ciemnoszary'], ['dark', 'Ciemna zieleń'], ['auto', 'Automatycznie']];
  HP.applyTheme = function () {
    var t = HP.state.theme;
    if (t === 'auto') t = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'graphite' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name=theme-color]');
    if (m) m.setAttribute('content', { light: '#111c19', turkus: '#111c19', lawenda: '#111c19', piasek: '#111c19', graphite: '#212427', dark: '#0b1411' }[t] || '#111c19');
  };
  HP.nextTheme = function () {
    var order = ['light', 'turkus', 'lawenda', 'piasek', 'graphite', 'dark'];
    var cur = HP.state.theme === 'auto' ? 'light' : HP.state.theme;
    HP.state.theme = order[(order.indexOf(cur) + 1) % order.length];
    HP.save(); HP.applyTheme();
    HP.toast('Motyw: ' + HP.themes.filter(function (x) { return x[0] === HP.state.theme; })[0][1]);
  };

  var TAB = { home: 'home', situations: 'situations', situation: 'situations', practice: 'situations',
              chat: 'chat', voice: 'chat', cards: 'cards', quiz: 'cards', progress: 'progress', test: 'progress', settings: 'progress' };

  HP.route = function () {
    var parts = (location.hash.replace(/^#\/?/, '') || 'home').split('/');
    var name = parts[0];
    if (!HP.state.level && name !== 'start' && name !== 'test') { location.hash = '#/start'; return; }
    var view = HP.views[name] || HP.views.home;
    var root = document.getElementById('view');
    root.innerHTML = '';
    window.scrollTo(0, 0);
    document.body.classList.toggle('no-tabs', name === 'start');
    var tabs = document.getElementById('tabs');
    tabs.style.display = name === 'start' ? 'none' : '';
    [].forEach.call(tabs.querySelectorAll('a'), function (a) { a.classList.toggle('on', a.dataset.tab === TAB[name]); });
    var chip = document.getElementById('levelChip');
    var L = HP.levels[HP.state.level];
    chip.innerHTML = ''; if (L) chip.appendChild(HP.icon(L.ico, 16)); chip.appendChild(document.createTextNode(' ' + (L ? L.name : 'Wybierz poziom')));
    try { view(root, parts.slice(1)); } catch (e) {
      root.appendChild(HP.h('div', { class: 'card' }, HP.h('h2', {}, 'Ups, coś poszło nie tak'), HP.h('p', {}, String(e && e.message || e))));
    }
  };

  /* Instalacja na ekranie głównym telefonu */
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; var c = document.getElementById('installCard'); if (c) c.style.display = ''; });
  window.addEventListener('appinstalled', function () { deferred = null; HP.toast('Zainstalowano!'); });
  HP.isInstalled = function () { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; };
  HP.installCard = function (force) {
    if (HP.isInstalled() || (!force && HP.state.hideInstall)) return null;
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var help = HP.h('div', { class: 'small muted', style: 'display:none;margin-top:.6rem' },
      ios ? 'Na iPhonie: naciśnij przycisk „Udostępnij” (kwadracik ze strzałką na dole Safari) i wybierz „Do ekranu początkowego”.'
          : 'Na Androidzie: naciśnij menu ⋮ w Chrome (prawy górny róg) i wybierz „Zainstaluj aplikację” albo „Dodaj do ekranu głównego”.');
    var card = HP.h('div', { class: 'card', id: 'installCard' },
      HP.h('div', { class: 'row' }, HP.h('span', { class: 'bubble-ic', style: 'flex:none' }, HP.icon('smartphone', 26)),
        HP.h('div', { class: 'grow' }, HP.h('b', {}, 'Dodaj apkę na ekran główny'), HP.h('div', { class: 'muted small' }, 'Będzie jak zwykła aplikacja i zadziała też bez internetu.')),
        HP.h('button', { class: 'btn accent', onclick: function () {
          if (deferred) { deferred.prompt(); deferred.userChoice.then(function () { deferred = null; card.style.display = 'none'; }); }
          else help.style.display = help.style.display === 'none' ? 'block' : 'none';
        } }, 'Dodaj'),
        force ? null : HP.h('button', { class: 'icon-btn', 'aria-label': 'Zamknij', title: 'Nie pokazuj więcej', onclick: function () { HP.state.hideInstall = true; HP.save(); card.remove(); } }, HP.icon('x', 18))), help);
    return card;
  };

  HP.init = function () {
    HP.applyTheme();
    var tb = document.getElementById('themeBtn'); if (tb) { tb.appendChild(HP.icon('sun-moon', 18)); tb.addEventListener('click', HP.nextTheme); }
    [].forEach.call(document.querySelectorAll('[data-ico]'), function (el) { el.appendChild(HP.icon(el.getAttribute('data-ico'), 24)); });
    window.addEventListener('hashchange', HP.route);
    if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', HP.applyTheme);
    if ('speechSynthesis' in window) window.speechSynthesis.getVoices();
    HP.route();
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    }
  };
})();
