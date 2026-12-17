/* Czytnik i tłumacz – wspólny plik trzech apek (English, Bezglutenowa Aldona, Kuchnia).
   Apkę wybiera atrybut data-app: english | gluten | vege. Zdjęcie czyta pośrednik w Cloudflare (/read). */
(function () {
  'use strict';
  var URL_READ = 'https://swiat-efki-zdjecia.aanita.workers.dev/read';
  var app = (document.currentScript && document.currentScript.getAttribute('data-app')) || 'english';
  var CFG = {
    english: { box: 'view', homes: ['', 'home', 'start'], warn: [], what: 'menu, etykiety lub napisu' },
    gluten: { box: 'app', homes: [''], warn: ['gluten'], what: 'menu lub składu produktu' },
    vege: { box: 'app', homes: ['', 'home'], warn: ['mięso', 'ryby', 'mleko', 'jajka', 'miód', 'żelatyna'], what: 'menu lub składu produktu' }
  }[app];
  var TAGS = ['gluten', 'mleko', 'jajka', 'orzechy', 'mięso', 'ryby', 'soja', 'miód', 'żelatyna', 'alkohol'];
  /* druga siatka bezpieczeństwa: słowa w polskim tłumaczeniu, gdyby model pominął znacznik */
  var WORDS = {
    gluten: /spaghetti|pizz|lasagn|tortill|naleśnik|pierog|kluski|sznycel|pszen|pszenn|żytn|jęczm|orkisz|chleb|bułk|bułe|makaron|panier|piwo|piwn|grzank|ciast/,
    mleko: /sernik|carbonar|tiramisu|mlek|mlecz|śmietan|masło|maśl|(^|[^a-ząćęłńóśźż])ser(a|em|y|ek|ka)?($|[^a-ząćęłńóśźż])|jogurt|serwatk|laktoz|parmezan|mozzarel/,
    jajka: /jaj|majonez/,
    orzechy: /orzech|migdał|pistacj|arachid/,
    'mięso': /mięs|wołow|wieprz|kurcz|kurczak|drobi|indyk|szynk|boczek|bekon|kiełbas|jagnięc|kaczk|salami/,
    ryby: /(^|[^a-ząćęłńóśźż])ryb|łoso|tuńczyk|dorsz|krewet|owoce morza|małż|kalmar|ośmiorn|anchois/,
    soja: /soj/, 'miód': /miód|miodu|miodem|miodow/, 'żelatyna': /żelatyn/, alkohol: /alkohol|wino|winem|piwo|rum($|[^a-ząćęłńóśźż])|wódk|likier/
  };
  var LANGS = { en: 'en-GB', de: 'de-DE', it: 'it-IT', es: 'es-ES', fr: 'fr-FR', cs: 'cs-CZ', sk: 'sk-SK', hr: 'hr-HR', el: 'el-GR', pt: 'pt-PT', ka: 'ka-GE', hy: 'hy-AM', nl: 'nl-NL', sv: 'sv-SE', da: 'da-DK', no: 'nb-NO', hu: 'hu-HU', tr: 'tr-TR', uk: 'uk-UA', ru: 'ru-RU', bg: 'bg-BG', ro: 'ro-RO', sl: 'sl-SI', ja: 'ja-JP', zh: 'zh-CN', ar: 'ar-SA', pl: 'pl-PL' };
  /* języki tłumacza (English): kod, nazwa, „po …”, głos */
  var TALK = [['en', 'angielski', 'po angielsku', 'en-GB'], ['de', 'niemiecki', 'po niemiecku', 'de-DE'], ['fr', 'francuski', 'po francusku', 'fr-FR'], ['it', 'włoski', 'po włosku', 'it-IT'],
    ['cs', 'czeski', 'po czesku', 'cs-CZ'], ['sk', 'słowacki', 'po słowacku', 'sk-SK'], ['hr', 'chorwacki', 'po chorwacku', 'hr-HR'], ['uk', 'ukraiński', 'po ukraińsku', 'uk-UA'], ['ru', 'rosyjski', 'po rosyjsku', 'ru-RU'], ['zh', 'chiński', 'po chińsku', 'zh-CN'], ['ka', 'gruziński', 'po gruzińsku', 'ka-GE'], ['hy', 'armeński', 'po ormiańsku', 'hy-AM']];
  var KEY = 'czytnik-' + app, FISZKI = 'czytnik-fiszki';
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var warn = load(KEY, CFG.warn), last = null, overlay = null, stack = [], out = null, busy = false, rec = null;

  function el(tag, props) {
    var e = document.createElement(tag);
    for (var k in (props || {})) {
      if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), props[k]);
      else if (k === 'class') e.className = props[k];
      else e.setAttribute(k, props[k]);
    }
    for (var i = 2; i < arguments.length; i++) if (arguments[i] != null) e.appendChild(arguments[i].nodeType ? arguments[i] : document.createTextNode(arguments[i]));
    return e;
  }

  var css = '.cz-card{display:flex;gap:12px;align-items:center;width:100%;text-align:left;margin:12px 0;padding:13px 14px;border:0;border-radius:16px;background:linear-gradient(135deg,#1c6f7a,#0b4f58);color:#fff;font:inherit;cursor:pointer;box-shadow:0 3px 12px rgba(11,79,88,.28)}' +
    '.cz-card .i{font-size:30px}.cz-card b{display:block;font-size:1.1rem}.cz-card small{display:block;color:#fff!important;opacity:.95;line-height:1.35}.cz-card .a{margin-left:auto;background:#f2b705;color:#17211f;border-radius:20px;padding:6px 12px;font-weight:800;white-space:nowrap}' +
    '.cz{position:fixed;inset:0;z-index:1000;overflow:auto;color:#14302f;background-color:#eef0ed;background-image:linear-gradient(rgba(28,111,122,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(28,111,122,.08) 1px,transparent 1px);background-size:22px 22px;font-size:16px;line-height:1.45}' +
    '.cz-top{position:sticky;top:0;display:flex;align-items:center;gap:10px;background:#1c6f7a;color:#fff;padding:12px 14px}.cz-top b{font-size:1.15rem}.cz-top small{display:block;color:#fff!important;opacity:.9}' +
    '.cz-back{background:rgba(255,255,255,.18);border:0;color:#fff;border-radius:50%;width:40px;height:40px;font-size:20px;cursor:pointer;flex:none}' +
    '.cz-in{max-width:560px;margin:0 auto;padding:14px 14px 40px}.cz p{margin:8px 0}' +
    '.cz-btn{display:block;width:100%;margin:8px 0;padding:13px;border:1px solid rgba(28,111,122,.35);border-radius:14px;background:#fff;color:#14302f;font:700 1rem inherit;font-family:inherit;cursor:pointer;text-align:center}.cz-btn.main{background:#f2b705;border-color:#f2b705;color:#17211f}' +
    '.cz-chips{display:flex;flex-wrap:wrap;gap:6px}.cz-chip{border:1px solid rgba(28,111,122,.4);background:#fff;color:#14302f;border-radius:20px;padding:5px 12px;font:inherit;cursor:pointer}.cz-chip.on{background:#1c6f7a;color:#fff}' +
    '.cz textarea{width:100%;box-sizing:border-box;border-radius:14px;border:1px solid rgba(28,111,122,.35);padding:10px;font:inherit;background:#fff;color:#14302f;min-height:64px}' +
    '.cz-two{display:flex;gap:8px}.cz-item{background:#fff;border-radius:14px;padding:10px 12px;margin:8px 0}.cz-item i{display:block;font-style:normal;color:#56706f}.cz-item b{display:block}.cz-warn{color:#a33a10;font-weight:700}' +
    '.cz-mini{border:1px solid rgba(28,111,122,.35);background:#fff;color:#14302f;border-radius:20px;padding:3px 11px;margin:6px 6px 0 0;font:inherit;font-size:.9rem;cursor:pointer}.cz-note{font-size:.86rem;color:#4d6664}.cz-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.cz-grid .cz-btn{margin:0}.cz-num{display:block;width:100%;box-sizing:border-box;font:700 1.6rem inherit;font-family:inherit;padding:12px;border-radius:14px;border:2px solid #1c6f7a!important;background:#fff!important;color:#14302f!important}.cz summary{list-style:none}.cz-duo{display:block;cursor:default}.cz-duo .cz-two{margin-top:8px}.cz-duo .cz-btn{margin:0;flex:1}.cz-big{padding:22px;font-size:1.2rem}.cz-btn.cz-go{background:#f2b705;color:#17211f;border:3px solid #0b4f58;padding:18px;font-size:1.15rem;box-shadow:0 4px 14px rgba(11,79,88,.3)}.cz-said b{font-size:1.5rem;line-height:1.3}.cz-heard{color:#56706f;min-height:1.4em}.cz-say{display:block;margin-top:4px;color:#1c6f7a;font-size:1.1rem}.cz-pick{display:block;font-weight:700;margin:4px 0 8px}.cz-lang{font:inherit;padding:8px 12px;border-radius:12px;border:1px solid rgba(28,111,122,.4);background:#fff;color:#14302f}';
  document.head.appendChild(el('style', {}, css));

  /* English: karta z dwoma przyciskami – czytnik (zdjęcie) i tłumacz głosowy */
  function card() {
    if (app === 'english') return el('div', { class: 'cz-card cz-duo', id: 'czCard' },
      el('div', {}, el('b', {}, 'Tłumacz w podróży'), el('small', {}, 'Powiedz coś po polsku – zobaczysz to ' + (app === 'english' ? 'po angielsku, niemiecku, włosku i w innych językach' : 'po angielsku') + '. Albo zrób zdjęcie menu czy napisu.')),
      el('div', { class: 'cz-two' },
        el('button', { type: 'button', class: 'cz-btn main', id: 'czTalk', onclick: talk }, '🎙️ Mówię'),
        el('button', { type: 'button', class: 'cz-btn', id: 'czPhoto', onclick: open }, '📷 Zdjęcie')),
      app === 'english' && window.PODROZ ? window.PODROZ.buttons(el) : null);
    var hint = app === 'gluten' ? ' i ostrzegę przed glutenem.' : app === 'vege' ? ' i ostrzegę przed mięsem, nabiałem i jajkami.' : ' – i powiem, jak to wymówić.';
    return el('button', { class: 'cz-card', id: 'czCard', type: 'button', onclick: open },
      el('span', { class: 'i' }, '📷'),
      el('span', {}, el('b', {}, 'Czytnik i tłumacz'), el('small', {}, 'Za granicą? Zrób zdjęcie ' + CFG.what + ' – przetłumaczę na polski' + hint)),
      el('span', { class: 'a' }, 'Otwórz'));
  }

  function mount() {
    var box = document.getElementById(CFG.box);
    if (!box) return;
    var here = CFG.homes.indexOf(location.hash.replace(/^#\/?/, '')) >= 0, c = document.getElementById('czCard');
    if (!here) { if (c) c.remove(); return; }
    if (c || !box.firstElementChild) return;
    box.insertBefore(card(), box.firstElementChild.nextSibling);
  }

  function frame(title, sub, body) {
    last = null;
    overlay = el('div', { class: 'cz', role: 'dialog', 'aria-label': title },
      el('div', { class: 'cz-top' }, el('button', { type: 'button', class: 'cz-back', 'aria-label': 'Wróć', onclick: function () { history.back(); } }, '←'),
        el('div', {}, el('b', {}, title), el('small', {}, sub))),
      body);
    stack.push(overlay);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    history.pushState({ cz: 1 }, '');
  }

  function talk() {
    if (overlay) return;
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var heard = el('p', { class: 'cz-heard', 'aria-live': 'polite' });
    var txt = el('textarea', { placeholder: 'Możesz też wpisać zdanie po polsku', 'aria-label': 'Zdanie po polsku' });
    var saved = load('czytnik-jezyk', 'en');
    var L = TALK.filter(function (x) { return app === 'english' && x[0] === saved; })[0] || TALK[0];
    var pick = el('select', { class: 'cz-lang', 'aria-label': 'Język rozmówcy' });
    TALK.forEach(function (x) { pick.appendChild(el('option', { value: x[0] }, x[1])); });
    pick.value = L[0];
    out = el('div', { 'aria-live': 'polite' });
    function listen(btn, from, to) {
      if (!SR) { heard.textContent = 'Ta przeglądarka nie słyszy mowy. Wpisz zdanie poniżej albo otwórz aplikację w Chrome.'; return; }
      if (rec) { rec.stop(); return; }
      if (window.speechSynthesis) speechSynthesis.cancel();
      var r = rec = new SR(), words = '', failed = '';
      r.lang = from; r.interimResults = true;
      var label = btn.textContent; btn.textContent = '🔴 Słucham… (dotknij, gdy skończysz)';
      r.onresult = function (e) { words = Array.prototype.map.call(e.results, function (x) { return x[0].transcript; }).join(''); heard.textContent = words; };
      r.onerror = function (e) { failed = e.error; };
      r.onend = function () {
        btn.textContent = label; if (rec === r) rec = null;
        if (!overlay) return;
        if (words.trim()) { heard.textContent = ''; text(words, to); }
        else heard.textContent = failed === 'not-allowed' ? 'Zezwól aplikacji na mikrofon (kłódka obok adresu strony).' : failed === 'network' ? 'Brak internetu.' : 'Nic nie usłyszałam. Spróbuj jeszcze raz.';
      };
      heard.textContent = '';
      try { r.start(); } catch (e) { rec = null; btn.textContent = label; }
    }
    var mine = el('button', { type: 'button', class: 'cz-btn main cz-big', onclick: function () { listen(mine, 'pl-PL', L[0]); } }, '🎙️ Mówię po polsku');
    var theirs = el('button', { type: 'button', class: 'cz-btn', onclick: function () { listen(theirs, L[3], 'pl'); } });
    var send2 = el('button', { type: 'button', class: 'cz-btn cz-go', onclick: function () { heard.textContent = ''; text(txt.value, L[0]); } });
    function labels() { theirs.textContent = '👂 Ktoś mówi ' + L[2]; send2.textContent = '👉 PRZETŁUMACZ na ' + L[1]; }
    pick.addEventListener('change', function () {
      L = TALK.filter(function (x) { return x[0] === pick.value; })[0];
      store('czytnik-jezyk', L[0]); labels(); out.textContent = ''; heard.textContent = '';
      if (rec) rec.abort();
    });
    labels();
    frame('Tłumacz', 'mówisz – a ja tłumaczę', el('div', { class: 'cz-in' },
      el('p', {}, 'Dotknij, powiedz zdanie i poczekaj chwilę. Tłumaczenie pokaże się dużymi literami – możesz je pokazać rozmówcy.'),
      app === 'english' ? el('label', { class: 'cz-pick' }, 'Język rozmówcy: ', pick) : null,
      mine, theirs, heard, out, txt, send2,
      el('p', { class: 'cz-note' }, 'Potrzebny internet. Nagranie zamienia na tekst usługa przeglądarki (np. Google), a tekst tłumaczy sztuczna inteligencja w Cloudflare. Może się mylić.')));
  }

  function open() {
    if (overlay) return;
    var cam = el('input', { type: 'file', accept: 'image/*', capture: 'environment', hidden: '' });
    var pic = el('input', { type: 'file', accept: 'image/*', hidden: '' });
    [cam, pic].forEach(function (i) { i.addEventListener('change', function () { if (i.files[0]) photo(i.files[0]); i.value = ''; }); });
    var txt = el('textarea', { placeholder: 'Albo wpisz zdanie, np. „Poproszę to bez sera” lub „Is it gluten free?”', 'aria-label': 'Tekst do przetłumaczenia' });
    var chips = el('div', { class: 'cz-chips' });
    TAGS.forEach(function (t) {
      var b = el('button', { type: 'button', class: 'cz-chip' + (warn.indexOf(t) >= 0 ? ' on' : ''), onclick: function () {
        var i = warn.indexOf(t); if (i < 0) warn.push(t); else warn.splice(i, 1);
        b.classList.toggle('on', i < 0); store(KEY, warn); if (last) show(last);
      } }, t);
      chips.appendChild(b);
    });
    out = el('div', { 'aria-live': 'polite' });
    var mic = null, SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) mic = el('button', { type: 'button', class: 'cz-btn', onclick: function () {
      var r = new SR(); r.lang = 'pl-PL'; mic.textContent = '🎙️ Słucham…';
      r.onresult = function (e) { txt.value = (txt.value + ' ' + e.results[0][0].transcript).trim(); };
      r.onend = function () { mic.textContent = '🎙️ Powiedz po polsku'; };
      try { r.start(); } catch (e) {}
    } }, '🎙️ Powiedz po polsku');
    frame('Czytnik i tłumacz', 'menu, etykiety, napisy',
      el('div', { class: 'cz-in' },
        el('p', {}, 'Zrób wyraźne zdjęcie z bliska. Po chwili zobaczysz tłumaczenie na polski.'),
        el('button', { type: 'button', class: 'cz-btn main', onclick: function () { cam.click(); } }, '📷 Zrób zdjęcie'),
        el('button', { type: 'button', class: 'cz-btn', onclick: function () { pic.click(); } }, '🖼️ Wybierz z galerii'), cam, pic,
        el('p', {}, 'Ostrzegaj mnie przed:'), chips, out,
        el('p', {}, el('b', {}, 'Tłumacz')), txt, mic,
        el('div', { class: 'cz-two' },
          el('button', { type: 'button', class: 'cz-btn', onclick: function () { text(txt.value, 'pl'); } }, 'Na polski'),
          el('button', { type: 'button', class: 'cz-btn', onclick: function () { text(txt.value, 'en'); } }, 'Na angielski')),
        el('p', { class: 'cz-note' }, 'Potrzebny internet. Zdjęcie i tekst są wysyłane do usługi Cloudflare, która je czyta i tłumaczy. Tłumaczenie robi sztuczna inteligencja i może się mylić. Brak ostrzeżenia nie znaczy, że produkt jest bezpieczny – przy alergii lub celiakii sprawdź etykietę albo zapytaj obsługę.')));
  }

  function close() {
    if (!overlay) return;
    if (rec) { rec.abort(); rec = null; }
    stack.pop().remove(); overlay = stack[stack.length - 1] || null;
    if (!overlay) document.body.style.overflow = '';
    if (window.speechSynthesis) speechSynthesis.cancel();
  }
  window.addEventListener('popstate', close);
  window.addEventListener('hashchange', function () { while (overlay) close(); });

  function say(msg) { out.textContent = ''; out.appendChild(el('p', { class: 'cz-item' }, msg)); out.scrollIntoView({ block: 'nearest' }); }

  function send(form, wait, to) {
    if (busy) return;
    busy = true; last = null; say(wait);
    var where = out;
    fetch(URL_READ, { method: 'POST', body: form }).then(function (r) {
      if (!r.ok) throw r.status;
      return r.json();
    }).then(function (d) {
      busy = false; if (where !== out) return;
      if (!d.pozycje.length) return say('Nie udało się nic odczytać. Zrób zdjęcie z bliska, prosto i przy dobrym świetle.');
      d.typed = form.has('text'); d.to = to || 'pl'; last = d; show(d);
    }).catch(function (e) {
      busy = false; if (where !== out) return;
      say(e === 429 ? 'Za dużo prób naraz. Poczekaj minutę.' : navigator.onLine === false ? 'Brak internetu.' : 'Nie udało się. Spróbuj za chwilę – możliwe też, że dzienny darmowy limit się skończył.');
    });
  }

  function text(v, to) {
    v = v.trim(); if (!v) return say('Najpierw wpisz albo powiedz zdanie.');
    var f = new FormData(); f.append('text', v); f.append('to', to);
    send(f, 'Tłumaczę…', to);
  }

  function photo(file) {
    var img = new Image(), u = URL.createObjectURL(file);
    img.onload = function () {
      var k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);
      c.toBlob(function (b) { var f = new FormData(); f.append('images', b, 'foto.jpg'); send(f, 'Czytam zdjęcie… to może potrwać kilkanaście sekund.'); }, 'image/jpeg', 0.85);
    };
    img.onerror = function () { URL.revokeObjectURL(u); say('Nie mogę otworzyć tego pliku. Wybierz zdjęcie.'); };
    img.src = u;
  }

  function speak(t, lang) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    var s = new SpeechSynthesisUtterance(t); s.lang = lang; s.rate = 0.9;
    speechSynthesis.speak(s);
  }

  function found(item) {
    var pl = item.pl.toLowerCase(), free = /bez ?gluten/.test(pl);
    return warn.filter(function (t) { return item.t.indexOf(t) >= 0 || (WORDS[t].test(pl) && !(t === 'gluten' && free)); });
  }

  function show(d) {
    out.textContent = '';
    var code = (d.jezyk.kod || '').toLowerCase().slice(0, 2), toPl = d.typed ? d.to === 'pl' : code !== 'pl';
    if (d.jezyk.nazwa && !d.typed) out.appendChild(el('p', {}, el('b', {}, 'Język: ' + d.jezyk.nazwa)));
    d.pozycje.forEach(function (x) {
      var w = d.typed ? [] : found(x), foreign = toPl ? x.o : x.pl, fc = toPl ? code : d.typed ? d.to : 'en', lang = LANGS[fc] || fc;
      var box = el('div', { class: 'cz-item' + (d.typed ? ' cz-said' : '') }, el('i', {}, x.o), el('b', {}, x.pl), x.w ? el('span', { class: 'cz-say' }, 'czytaj: ' + x.w) : null, w.length ? el('span', { class: 'cz-warn' }, '⚠ może zawierać: ' + w.join(', ')) : null);
      var bar = el('div', {}, el('button', { type: 'button', class: 'cz-mini', onclick: function () { speak(foreign, lang); } }, '🔊 Posłuchaj'));
      if (app === 'english' && fc === 'en') bar.appendChild(el('button', { type: 'button', class: 'cz-mini', onclick: function () {
        var list = load(FISZKI, []);
        if (!list.some(function (c) { return c.en === foreign; })) { list.push({ en: foreign, pl: toPl ? x.pl : x.o }); store(FISZKI, list.slice(-200)); }
        this.textContent = '✓ W fiszkach';
      } }, '⭐ Do fiszek'));
      if (app === 'english' && d.typed && !toPl) bar.appendChild(el('button', { type: 'button', class: 'cz-mini', onclick: function () {
        var list = load('czytnik-zapisane', []).filter(function (s) { return s.pl !== x.pl || s.o !== x.o; });
        list.push({ o: x.o, pl: x.pl, w: x.w || '', lang: d.to }); store('czytnik-zapisane', list.slice(-200));
        this.textContent = '✓ Zapisane';
      } }, '💾 Zapisz na wyjazd'));
      box.appendChild(bar); out.appendChild(box);
    });
    if (d.typed && !toPl) {
      var v = window.speechSynthesis ? speechSynthesis.getVoices() : [];
      if (v.length && !v.some(function (x) { return x.lang.slice(0, 2) === d.to; })) out.appendChild(el('p', { class: 'cz-note' }, 'To urządzenie nie ma głosu dla tego języka – pokaż napis rozmówcy.'));
      else speak(d.pozycje.map(function (x) { return x.pl; }).join(' '), LANGS[d.to]);
    }
    if (d.uciete) out.appendChild(el('p', { class: 'cz-note' }, 'Tekstu było dużo – pokazuję początek. Sfotografuj resztę osobno.'));
    out.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  /* English: zapisane zwroty dołączają do talii fiszek */
  if (app === 'english' && window.HP && HP.deck) {
    var deck = HP.deck;
    HP.deck = function (level) {
      return deck(level).concat(load(FISZKI, []).map(function (c) { return { id: 'cz:' + c.en, lvl: level, en: c.en, pl: c.pl }; }));
    };
  }

  var box = document.getElementById(CFG.box);
  if (app === 'english') window.CZYTNIK = { el: el, frame: frame, speak: speak, load: load, store: store, TALK: TALK };
  if (box) new MutationObserver(mount).observe(box, { childList: true });
  window.addEventListener('hashchange', mount);
  mount();
})();
