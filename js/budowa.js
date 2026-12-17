/* Folder „Na budowie”: rozmowy z ekipą, BHP, słownik obrazkowy, skróty, kalkulator, miary, notatki.
   Wszystko działa bez internetu. Okienka i głos daje czytnik.js, karty zdań – podroz.js. */
(function () {
  'use strict';
  var C, item, el;
  var LANG = { uk: ['ukraiński', 'uk-UA'], ru: ['rosyjski', 'ru-RU'], en: ['angielski', 'en-GB'], de: ['niemiecki', 'de-DE'] };

  var css = '.cz-sign{display:block;width:100%;margin:8px 0;padding:14px;border-radius:14px;border:3px solid #17211f;background:#f2b705;color:#17211f;font:800 1.1rem inherit;font-family:inherit;cursor:pointer;text-align:center}' +
    '.cz-sign.stop{background:#c62828;border-color:#7f1717;color:#fff}.cz-huge{background:#f2b705;color:#17211f;border:6px solid #17211f;border-radius:18px;padding:40px 14px;text-align:center;font-size:2.4rem;font-weight:800;line-height:1.25;overflow-wrap:anywhere}.cz-huge.stop{background:#c62828;color:#fff}' +
    '.cz-house{width:100%;height:auto;background:#fff;border-radius:14px}.cz-dot{cursor:pointer}.cz-dot circle{fill:#f2b705;stroke:#0b4f58;stroke-width:2}.cz-dot.on circle{fill:#c62828}.cz-dot text{font:700 12px sans-serif;fill:#17211f;text-anchor:middle}.cz-dot.on text{fill:#fff}' +
    '.cz input.cz-f,.cz select.cz-f{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:11px;border-radius:12px;border:2px solid #1c6f7a!important;background:#fff!important;color:#14302f!important;font:inherit;font-size:1.15rem}' +
    '.cz-res{background:#1c6f7a;color:#fff;border-radius:14px;padding:12px 14px;margin:10px 0;font-size:1.25rem;font-weight:800}.cz-photo{display:block;width:100%;border-radius:12px;margin:6px 0}';
  var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  function inner() {
    var box = document.createElement('div'); box.className = 'cz-in';
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) box.appendChild(typeof arguments[i] === 'string' ? el('p', {}, arguments[i]) : arguments[i]);
    return box;
  }
  function btn(label, fn, cls) { return el('button', { type: 'button', class: cls || 'cz-btn', onclick: fn }, label); }
  function langPick(codes, key, change) {
    var pick = el('select', { class: 'cz-lang', 'aria-label': 'Język' });
    codes.forEach(function (c) { pick.appendChild(el('option', { value: c }, LANG[c][0])); });
    var s = C.load(key, codes[0]); pick.value = codes.indexOf(s) >= 0 ? s : codes[0];
    pick.addEventListener('change', function () { C.store(key, pick.value); change(); });
    return pick;
  }

  /* ---------- 1. rozmowy z ekipą: polski|uk|wymowa|ru|wymowa|en|wymowa ---------- */
  var CREW = {
    'Początek dnia': [
      'Dzień dobry, zaczynamy.|Доброго ранку, починаємо.|dobroho ranku, poczynajemo|Доброе утро, начинаем.|dobroje utro, naczinajem|Good morning, let’s start.|gud morning, lets start',
      'Dzisiaj robimy to.|Сьогодні робимо це.|siohodni robymo ce|Сегодня делаем это.|siewodnia diełajem eto|Today we are doing this.|tudej łi ar duing dis',
      'Czy wszystko jasne?|Все зрозуміло?|wse zrozumiło|Всё понятно?|wsio paniatno|Is everything clear?|yz ewrifing klir',
      'Czego brakuje?|Чого не вистачає?|czoho ne wystaczaje|Чего не хватает?|cziewo nie chwatajet|What is missing?|łot yz mysing',
      'Przerwa o dwunastej.|Перерва о дванадцятій.|pererwa o dwanadciatij|Перерыв в двенадцать.|piererwy w dwienadcat|Break at twelve.|brejk et tłelw'],
    'Polecenia': [
      'Proszę to poprawić.|Будь ласка, виправте це.|bud łaska, wyprawte ce|Пожалуйста, исправьте это.|pożałusta, isprawtie eto|Please fix this.|pliz fiks dis',
      'Tak jest źle.|Так неправильно.|tak neprawylno|Так неправильно.|tak niepraẃilno|This is wrong.|dis yz rong',
      'Dobra robota.|Гарна робота.|harna robota|Хорошая работа.|choroszaja rabota|Good job.|gud dżob',
      'Proszę to zrobić jeszcze raz.|Будь ласка, переробіть це.|bud łaska, pererobit ce|Пожалуйста, переделайте это.|pożałusta, pieriediełajtie eto|Please do it again.|pliz du yt egen',
      'Proszę poczekać.|Будь ласка, зачекайте.|bud łaska, zaczekajte|Подождите, пожалуйста.|padażditie, pożałusta|Please wait.|pliz łejt',
      'Proszę robić zgodnie z rysunkiem.|Робіть за кресленням.|robit za kresłennjam|Делайте по чертежу.|diełajtie pa cziertieżu|Follow the drawing.|folou de droing',
      'Sprawdź poziom i pion.|Перевірте рівень і вертикаль.|pereẃirte riweń i wertykal|Проверьте уровень и вертикаль.|prawiertie urowień i wiertikal|Check the level and the plumb.|czek de lewel end de plam',
      'Proszę posprzątać po pracy.|Приберіть після роботи.|pryberit pislia roboty|Уберите после работы.|ubieritie posle raboty|Clean up after work.|klin ap after łork'],
    'Pytania': [
      'Kiedy będzie beton?|Коли буде бетон?|koły bude beton|Когда будет бетон?|kagda budiet bieton|When will the concrete arrive?|łen łil de konkrit erajw',
      'Ile to potrwa?|Скільки це триватиме?|skilky ce trywatyme|Сколько это займёт?|skolko eto zajmiot|How long will it take?|hał long łil yt tejk',
      'Kiedy skończycie?|Коли ви закінчите?|koły wy zakinczyte|Когда вы закончите?|kagda wy zakonczitie|When will you finish?|łen łil ju finysz',
      'Jaki jest problem?|У чому проблема?|u czomu problema|В чём проблема?|w cziom problema|What is the problem?|łot yz de problem',
      'Proszę przyjść jutro o siódmej.|Приходьте завтра о сьомій.|prychodte zawtra o siomij|Приходите завтра в семь.|prichaditie zawtra w siem|Come tomorrow at seven.|kam tumorou et sewen']
  };
  function crew() {
    var list = el('div', {}), pick;
    function draw() {
      var i = { uk: 1, ru: 3, en: 5 }[pick.value];
      list.textContent = '';
      Object.keys(CREW).forEach(function (t) {
        list.appendChild(el('p', {}, el('b', {}, t)));
        CREW[t].forEach(function (line) { var p = line.split('|'); list.appendChild(item(p[0], p[i], p[i + 1], LANG[pick.value][1])); });
      });
    }
    pick = langPick(['uk', 'ru', 'en'], 'budowa-ekipa', draw);
    draw();
    C.frame('Rozmowy z ekipą', 'polecenia i pytania', inner('Pokaż zdanie albo puść na głos. Inne zdanie powiesz w „Mówię”.', el('label', { class: 'cz-pick' }, 'Język: ', pick), list));
  }

  /* ---------- 2. BHP: polski|uk|ru|en|de ---------- */
  var BHP = [
    'STOP!|СТОП!|СТОП!|STOP!|STOPP!',
    'Uwaga!|Увага!|Внимание!|Watch out!|Achtung!',
    'Załóż kask.|Одягни каску.|Надень каску.|Put on your helmet.|Setz den Helm auf.',
    'Załóż kamizelkę.|Одягни жилет.|Надень жилет.|Put on your vest.|Zieh die Warnweste an.',
    'Załóż buty robocze.|Взуй робоче взуття.|Обуй рабочую обувь.|Put on safety boots.|Zieh Sicherheitsschuhe an.',
    'Załóż okulary ochronne.|Одягни захисні окуляри.|Надень защитные очки.|Wear safety glasses.|Trag eine Schutzbrille.',
    'Przypnij szelki.|Пристебни страхувальний пояс.|Пристегни страховочный пояс.|Clip on your harness.|Sichere dich mit dem Gurt.',
    'Nie wchodź tam.|Не заходь туди.|Не заходи туда.|Do not go in there.|Geh da nicht rein.',
    'Odsuń się!|Відійди!|Отойди!|Step back!|Tritt zurück!',
    'Uwaga, prąd!|Обережно, струм!|Осторожно, ток!|Danger, electricity!|Vorsicht, Strom!',
    'Uwaga, wykop!|Обережно, котлован!|Осторожно, котлован!|Danger, excavation!|Vorsicht, Baugrube!',
    'Nie stój pod ładunkiem.|Не стій під вантажем.|Не стой под грузом.|Do not stand under the load.|Nicht unter der Last stehen.',
    'Wyłącz maszynę.|Вимкни машину.|Выключи машину.|Turn off the machine.|Schalte die Maschine aus.',
    'Potrzebna pomoc! Dzwonię po pogotowie.|Потрібна допомога! Я викликаю швидку.|Нужна помощь! Я вызываю скорую.|We need help! I am calling an ambulance.|Wir brauchen Hilfe! Ich rufe den Notarzt.'];
  function sign(p, code) {
    var i = { uk: 1, ru: 2, en: 3, de: 4 }[code], stop = p[0] === 'STOP!';
    C.frame('Pokaż rozmówcy', p[0], inner(el('div', { class: 'cz-huge' + (stop ? ' stop' : '') }, p[i]), btn('🔊 Powiedz na głos', function () { C.speak(p[i], LANG[code][1]); }, 'cz-btn main')));
    C.speak(p[i], LANG[code][1]);
  }
  function safety() {
    var pick = langPick(['uk', 'ru', 'en', 'de'], 'budowa-bhp', function () {});
    var box = inner('Dotknij hasło – pokaże się wielkimi literami i zabrzmi na głos. Numer alarmowy: 112.', el('label', { class: 'cz-pick' }, 'Język: ', pick));
    BHP.forEach(function (line, n) { var p = line.split('|'); box.appendChild(btn('⚠️ ' + p[0], function () { sign(p, pick.value); }, 'cz-sign' + (n ? '' : ' stop'))); });
    C.frame('BHP', 'hasła bezpieczeństwa', box);
  }

  /* ---------- 3. słownik obrazkowy: x, y, angielski, polski ---------- */
  var PARTS = [[262, 48, 'chimney', 'komin'], [112, 82, 'roof', 'dach'], [200, 82, 'rafter', 'krokiew'], [66, 126, 'gutter', 'rynna'], [52, 190, 'downpipe', 'rura spustowa'],
    [150, 118, 'attic', 'poddasze'], [130, 148, 'ceiling slab', 'strop'], [78, 172, 'external wall', 'ściana zewnętrzna'], [106, 180, 'window', 'okno'], [106, 162, 'lintel', 'nadproże'],
    [180, 196, 'partition wall', 'ściana działowa'], [222, 214, 'door', 'drzwi'], [278, 196, 'stairs', 'schody'], [318, 190, 'insulation', 'ocieplenie'], [160, 249, 'floor', 'podłoga'],
    [250, 262, 'damp-proof course', 'izolacja przeciwwilgociowa'], [80, 278, 'foundation wall', 'ściana fundamentowa'], [80, 312, 'footing', 'ława fundamentowa'], [200, 290, 'ground', 'grunt']];
  var HOUSE = '<rect x="0" y="252" width="400" height="88" fill="#d9c7a7"/>' +
    '<path d="M50 135 L200 45 L350 135" fill="none" stroke="#a33a10" stroke-width="14" stroke-linejoin="round"/><path d="M72 138 L200 62 L328 138" fill="none" stroke="#8d6e63" stroke-width="5"/>' +
    '<rect x="250" y="42" width="24" height="52" fill="#a33a10"/><rect x="66" y="140" width="268" height="14" fill="#9aa5a8"/>' +
    '<rect x="70" y="154" width="18" height="94" fill="#c9d3d5" stroke="#4d6664"/><rect x="312" y="154" width="18" height="94" fill="#c9d3d5" stroke="#4d6664"/><rect x="330" y="154" width="7" height="94" fill="#f2b705"/>' +
    '<rect x="92" y="166" width="42" height="40" fill="#bfe3ea" stroke="#1c6f7a" stroke-width="3"/><rect x="88" y="157" width="50" height="9" fill="#4d6664"/>' +
    '<rect x="176" y="154" width="8" height="94" fill="#c9d3d5" stroke="#4d6664"/><rect x="204" y="180" width="36" height="68" fill="#8d6e63"/>' +
    '<path d="M252 248 h12 v-16 h12 v-16 h12 v-16 h12 v-16 h12" fill="none" stroke="#6d4c41" stroke-width="5"/>' +
    '<path d="M50 135 h22 M60 138 V248" fill="none" stroke="#1c6f7a" stroke-width="5"/><rect x="88" y="244" width="224" height="12" fill="#b0bec5"/><rect x="66" y="256" width="268" height="5" fill="#17211f"/>' +
    '<rect x="70" y="261" width="20" height="42" fill="#90a4ae"/><rect x="312" y="261" width="20" height="42" fill="#90a4ae"/><rect x="56" y="303" width="48" height="18" fill="#607d8b"/><rect x="298" y="303" width="48" height="18" fill="#607d8b"/>';
  function picture() {
    var NS = 'http://www.w3.org/2000/svg', info = el('div', { 'aria-live': 'polite' }, el('p', { class: 'cz-item' }, 'Dotknij żółte kółko na rysunku.'));
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 340'); svg.setAttribute('class', 'cz-house'); svg.innerHTML = HOUSE;
    PARTS.forEach(function (p, n) {
      var g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'cz-dot'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', p[3]);
      g.innerHTML = '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="10"/><text x="' + p[0] + '" y="' + (p[1] + 4) + '">' + (n + 1) + '</text>';
      g.addEventListener('click', function () {
        Array.prototype.forEach.call(svg.querySelectorAll('.cz-dot'), function (d) { d.classList.remove('on'); });
        g.classList.add('on'); info.textContent = '';
        info.appendChild(item(p[3], p[2], '', 'en-GB', cardButton(p[2], p[3])));
        C.speak(p[2], 'en-GB');
      });
      svg.appendChild(g);
    });
    C.frame('Słownik obrazkowy', 'dom w przekroju', inner(svg, info));
  }
  function cardButton(en, pl) {
    return btn('⭐ Do fiszek', function () {
      var list = C.load('czytnik-fiszki', []);
      if (!list.some(function (c) { return c.en === en; })) { list.push({ en: en, pl: pl }); C.store('czytnik-fiszki', list.slice(-200)); }
      this.textContent = '✓ W fiszkach';
    }, 'cz-mini');
  }

  /* ---------- 4. skróty z rysunków: skrót|angielski|polski ---------- */
  var ABBR = [
    'FFL|finished floor level|poziom gotowej posadzki', 'SSL|structural slab level|poziom wierzchu stropu (konstrukcji)', 'AFFL|above finished floor level|nad gotową posadzką', 'GL|ground level|poziom terenu', 'FGL|finished ground level|poziom terenu po wykończeniu',
    'CH|ceiling height|wysokość pomieszczenia', 'CL|cover level / centre line|rzędna pokrywy studzienki albo oś', 'IL|invert level|rzędna dna rury', 'DPC|damp-proof course|pozioma izolacja przeciwwilgociowa w ścianie', 'DPM|damp-proof membrane|folia przeciwwilgociowa',
    'RC|reinforced concrete|żelbet', 'RSJ|rolled steel joist|belka stalowa walcowana', 'UB|universal beam|dwuteownik (belka)', 'UC|universal column|dwuteownik szerokostopowy (słup)', 'MS|mild steel|stal miękka (zwykła)',
    'SS|stainless steel|stal nierdzewna', 'SW|softwood|drewno iglaste', 'BWK|brickwork|mur z cegły', 'BLK|blockwork|mur z bloczków', 'FD30|fire door, 30 minutes|drzwi przeciwpożarowe 30 minut',
    'SVP|soil and vent pipe|pion kanalizacyjny z wywiewką', 'RWP|rainwater pipe|rura spustowa', 'MH|manhole|studzienka rewizyjna', 'DIA / Ø|diameter|średnica', 'THK|thickness / thick|grubość',
    'CRS / C/C|centres (centre to centre)|rozstaw osiowy', 'TYP|typical|typowe, powtarza się', 'NTS|not to scale|rysunek nie w skali', 'DWG|drawing|rysunek', 'EX / EXG|existing|istniejące',
    'GIA|gross internal area|powierzchnia wewnętrzna całkowita', 'NIA|net internal area|powierzchnia wewnętrzna netto', 'BoQ|bill of quantities|przedmiar robót', 'RFI|request for information|zapytanie do projektanta', 'U-value|thermal transmittance|współczynnik przenikania ciepła U'];
  function abbr() {
    var find = el('input', { type: 'text', class: 'cz-f', placeholder: 'np. FFL albo beton', 'aria-label': 'Szukaj skrótu' }), list = el('div', {});
    function draw() {
      var q = find.value.trim().toLowerCase();
      list.textContent = '';
      ABBR.forEach(function (line) {
        var p = line.split('|');
        if (q && line.toLowerCase().indexOf(q) < 0) return;
        list.appendChild(el('div', { class: 'cz-item' }, el('b', {}, p[0] + ' – ' + p[2]), el('i', {}, p[1])));
      });
      if (!list.firstChild) list.appendChild(el('p', { class: 'cz-item' }, 'Nie mam takiego skrótu.'));
    }
    find.addEventListener('input', draw); draw();
    C.frame('Skróty z rysunków', 'angielskie projekty', inner(find, list));
  }

  /* ---------- 5. kalkulator materiałów ---------- */
  function num(v) { var n = parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); return isNaN(n) || n < 0 ? 0 : n; }
  function fmt(n, d) { return n.toFixed(d).replace(/\.?0+$/, '').replace('.', ','); }
  function up(n) { return Math.ceil(Math.round(n * 1000) / 1000); }
  function field(label, value) {
    var i = el('input', { type: 'text', inputmode: 'decimal', class: 'cz-f', value: value || '' });
    return { row: el('label', { class: 'cz-pick' }, label, i), input: i };
  }
  var BLOCKS = [['Beton komórkowy 59 × 24 cm', 7.1], ['Pustak ceramiczny 37,5 × 24 cm', 10.7], ['Bloczek betonowy 38 × 12 cm (ściana 24 cm)', 20], ['Cegła pełna 25 × 6,5 cm (ściana 12 cm)', 52]];
  var CALC = {
    beton: { name: '🧱 Beton', fields: [['Długość (m)'], ['Szerokość (m)'], ['Grubość (cm)'], ['Zapas (%)', '5']],
      run: function (v) { var m = v[0] * v[1] * v[2] / 100; return m ? 'Zamów ' + fmt(up(m * (1 + v[3] / 100) * 10) / 10, 1) + ' m³ betonu (bez zapasu ' + fmt(m, 2) + ' m³).' : ''; } },
    mur: { name: '🏠 Bloczki i cegły', fields: [['Długość ściany (m)'], ['Wysokość (m)'], ['Okna i drzwi razem (m²)', '0'], ['Zapas (%)', '5']], choice: BLOCKS,
      run: function (v, per) { var a = Math.max(0, v[0] * v[1] - v[2]); return a ? 'Kup ' + up(a * per * (1 + v[3] / 100)) + ' sztuk (ściana ' + fmt(a, 2) + ' m²).' : ''; } },
    plytki: { name: '🔲 Płytki', fields: [['Powierzchnia (m²)'], ['Płytka: szerokość (cm)', '60'], ['Płytka: długość (cm)', '60'], ['Zapas (%)', '10']],
      run: function (v) { var one = v[1] * v[2] / 10000; return v[0] && one ? 'Kup ' + up(v[0] * (1 + v[3] / 100) / one) + ' płytek (' + fmt(v[0] * (1 + v[3] / 100), 2) + ' m²).' : ''; } },
    farba: { name: '🎨 Farba', fields: [['Powierzchnia do malowania (m²)'], ['Ile warstw', '2'], ['Wydajność z puszki (m² z litra)', '10']],
      run: function (v) { return v[0] && v[2] ? 'Potrzeba około ' + fmt(up(v[0] * v[1] / v[2] * 10) / 10, 1) + ' l farby.' : ''; } }
  };
  function calc() {
    var kind = el('select', { class: 'cz-f', 'aria-label': 'Co liczyć' }), body = el('div', {});
    Object.keys(CALC).forEach(function (k) { kind.appendChild(el('option', { value: k }, CALC[k].name)); });
    function draw() {
      var c = CALC[kind.value], res = el('div', { 'aria-live': 'polite' }), choice = null;
      body.textContent = '';
      if (c.choice) {
        choice = el('select', { class: 'cz-f' });
        c.choice.forEach(function (x) { choice.appendChild(el('option', { value: x[1] }, x[0])); });
        body.appendChild(el('label', { class: 'cz-pick' }, 'Materiał', choice));
      }
      var fields = c.fields.map(function (f) { var x = field(f[0], f[1]); body.appendChild(x.row); return x.input; });
      function go() {
        var t = c.run(fields.map(function (i) { return num(i.value); }), choice ? +choice.value : 0);
        res.textContent = ''; res.appendChild(t ? el('div', { class: 'cz-res' }, t) : el('p', { class: 'cz-note' }, 'Wpisz wymiary – wynik pokaże się sam.'));
      }
      fields.forEach(function (i) { i.addEventListener('input', go); });
      if (choice) choice.addEventListener('change', go);
      body.appendChild(res); go();
    }
    kind.addEventListener('change', draw); draw();
    C.frame('Kalkulator materiałów', 'ile zamówić', inner(el('label', { class: 'cz-pick' }, 'Co liczymy?', kind), body,
      el('p', { class: 'cz-note' }, 'To wynik orientacyjny. Przed zamówieniem porównaj z projektem i danymi producenta. Zaprawa i klej liczone są osobno.')));
  }

  /* ---------- 6. miary: obca, metryczna, ile metrycznych w 1 obcej ---------- */
  var UNITS = [['cale (inch)', 'centymetry', 2.54], ['stopy (feet)', 'metry', 0.3048], ['jardy (yard)', 'metry', 0.9144], ['stopy kwadratowe (sq ft)', 'm²', 0.09290304], ['jardy sześcienne (cu yd)', 'm³', 0.764554858], ['funty (lb)', 'kilogramy', 0.45359237]];
  function units() {
    var kind = el('select', { class: 'cz-f', 'aria-label': 'Jednostka' });
    UNITS.forEach(function (u, i) { kind.appendChild(el('option', { value: i }, u[0] + ' ↔ ' + u[1])); });
    var a = field(''), b = field(''), la = el('span', {}), lb = el('span', {}), from = a.input;
    a.row.insertBefore(la, a.input); b.row.insertBefore(lb, b.input);
    function go() {
      var u = UNITS[kind.value], other = from === a.input ? b.input : a.input;
      la.textContent = u[0]; lb.textContent = u[1];
      other.value = from.value.trim() ? fmt(from === a.input ? num(from.value) * u[2] : num(from.value) / u[2], 3) : '';
    }
    [a.input, b.input].forEach(function (i) { i.addEventListener('input', function () { from = i; go(); }); });
    kind.addEventListener('change', go); go();
    C.frame('Przelicznik miar', 'angielskie ↔ nasze', inner(el('label', { class: 'cz-pick' }, 'Co przeliczamy?', kind), a.row, b.row,
      el('p', { class: 'cz-note' }, 'Na angielskich rysunkach 5′ 6″ to 5 stóp i 6 cali, czyli 66 cali = 167,6 cm.')));
  }

  /* ---------- 7. notatki z budowy (zostają w telefonie, w IndexedDB) ---------- */
  function db(mode, fn) {
    return new Promise(function (ok, no) {
      var q = indexedDB.open('budowa-notatki', 1);
      q.onupgradeneeded = function () { q.result.createObjectStore('n', { keyPath: 'id' }); };
      q.onerror = function () { no(q.error); };
      q.onsuccess = function () {
        var t = q.result.transaction('n', mode), r = fn(t.objectStore('n'));
        t.oncomplete = function () { q.result.close(); ok(r.result); };
        t.onabort = t.onerror = function () { q.result.close(); no(t.error); };
      };
    });
  }
  function shrink(file) {
    return new Promise(function (ok, no) {
      var img = new Image(), u = URL.createObjectURL(file);
      img.onload = function () {
        var k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u); c.toBlob(ok, 'image/jpeg', 0.82);
      };
      img.onerror = function () { URL.revokeObjectURL(u); no(); };
      img.src = u;
    });
  }
  function words(n) { return (n.place ? n.place + ' – ' : '') + n.date + '\n' + n.text; }
  function share(n, msg) {
    var files = n.photo ? [new File([n.photo], 'budowa-' + n.id + '.jpg', { type: 'image/jpeg' })] : [];
    var data = { title: 'Notatka z budowy', text: words(n) };
    if (files.length && navigator.canShare && navigator.canShare({ files: files })) data.files = files;
    if (navigator.share && (!files.length || data.files)) return navigator.share(data).catch(function () {});
    if (files.length) { var a = el('a', { href: URL.createObjectURL(files[0]), download: files[0].name }); a.click(); }
    var done = function (ok) { msg.textContent = ok ? 'Tekst skopiowany – wklej go w e-mailu lub wiadomości.' + (files.length ? ' Zdjęcie zapisałam w Pobranych.' : '') : 'Nie udało się skopiować. Zaznacz tekst notatki ręcznie.'; };
    if (navigator.clipboard) navigator.clipboard.writeText(words(n)).then(function () { done(true); }, function () { done(false); }); else done(false);
  }
  function notes() {
    var photo = null, list = el('div', {}), msg = el('p', { class: 'cz-warn', 'aria-live': 'polite' }), preview = el('img', { class: 'cz-photo', alt: 'Wybrane zdjęcie', hidden: '' });
    var place = el('input', { type: 'text', class: 'cz-f', value: C.load('budowa-miejsce', ''), placeholder: 'np. dom Kowalskich' });
    var text = el('textarea', { placeholder: 'Co widać, co trzeba poprawić…', 'aria-label': 'Opis' });
    var cam = el('input', { type: 'file', accept: 'image/*', capture: 'environment', hidden: '' }), pic = el('input', { type: 'file', accept: 'image/*', hidden: '' });
    [cam, pic].forEach(function (i) { i.addEventListener('change', function () {
      if (!i.files[0]) return;
      shrink(i.files[0]).then(function (b) { photo = b; preview.src = URL.createObjectURL(b); preview.hidden = false; msg.textContent = ''; }, function () { msg.textContent = 'Nie mogę otworzyć tego pliku.'; });
      i.value = '';
    }); });
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var mic = SR ? btn('🎙️ Podyktuj opis', function () {
      var r = new SR(); r.lang = 'pl-PL'; mic.textContent = '🔴 Słucham…';
      r.onresult = function (e) { text.value = (text.value + ' ' + e.results[0][0].transcript).trim(); };
      r.onend = function () { mic.textContent = '🎙️ Podyktuj opis'; };
      try { r.start(); } catch (e) {}
    }) : null;
    function draw() {
      return db('readonly', function (s) { return s.getAll(); }).then(function (all) {
        list.textContent = '';
        if (!all.length) list.appendChild(el('p', { class: 'cz-item' }, 'Nie ma jeszcze notatek.'));
        all.reverse().forEach(function (n) {
          var sure = false;
          list.appendChild(el('div', { class: 'cz-item' }, el('b', {}, (n.place ? n.place + ' · ' : '') + n.date), el('div', {}, n.text),
            n.photo ? el('img', { class: 'cz-photo', src: URL.createObjectURL(n.photo), alt: 'Zdjęcie z budowy' }) : null,
            btn('📤 Wyślij', function () { share(n, msg); }, 'cz-mini'),
            btn('🗑 Usuń', function () {
              if (!sure) { sure = true; this.textContent = 'Na pewno? Dotknij jeszcze raz'; return; }
              db('readwrite', function (s) { return s.delete(n.id); }).then(draw);
            }, 'cz-mini')));
        });
      }).catch(function () { msg.textContent = 'Ta przeglądarka nie pozwala zapisywać notatek (np. tryb incognito).'; });
    }
    var save = btn('💾 Zapisz notatkę', function () {
      if (!photo && !text.value.trim()) { msg.textContent = 'Dodaj zdjęcie albo opis.'; return; }
      var now = new Date(), n = { id: now.getTime(), date: now.toLocaleDateString('pl-PL') + ', ' + now.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }), place: place.value.trim(), text: text.value.trim(), photo: photo };
      C.store('budowa-miejsce', n.place);
      db('readwrite', function (s) { return s.add(n); }).then(function () {
        photo = null; preview.hidden = true; text.value = ''; msg.textContent = 'Zapisane.'; draw();
      }, function () { msg.textContent = 'Nie udało się zapisać – może brakuje miejsca w telefonie.'; });
    }, 'cz-btn cz-go');
    C.frame('Notatka z budowy', 'zdjęcie, opis, data', inner(
      el('label', { class: 'cz-pick' }, 'Która budowa?', place),
      btn('📷 Zrób zdjęcie', function () { cam.click(); }, 'cz-btn main'), btn('🖼️ Wybierz z galerii', function () { pic.click(); }), cam, pic, preview,
      text, mic, save, msg,
      el('p', { class: 'cz-note' }, 'Notatki zostają tylko w tym telefonie. Ważne wyślij do siebie – wyczyszczenie danych przeglądarki je usunie.'), list));
    draw();
  }

  window.BUDOWA = function (tools, card, vocabulary) {
    C = tools; item = card; el = C.el;
    var grid = el('div', { class: 'cz-grid' });
    [['🗣️ Rozmowy z ekipą', crew, 'czCrew'], ['⚠️ BHP', safety, 'czBhp'], ['🖼️ Słownik obrazkowy', picture, 'czPic'], ['📐 Skróty z rysunków', abbr, 'czAbbr'],
      ['📚 Słówka i zdania', vocabulary, 'czWords'], ['🧮 Kalkulator', calc, 'czCalc'], ['📏 Miary', units, 'czUnits'], ['📸 Notatka', notes, 'czNote']].forEach(function (x) {
      var b = btn(x[0], x[1]); b.id = x[2]; grid.appendChild(b);
    });
    C.frame('Na budowie', 'dla kierownika budowy i projektanta', inner('Wybierz, czego potrzebujesz. Wszystko działa bez internetu.', grid));
  };
})();
