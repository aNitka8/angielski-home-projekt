/* Dodatki „w podróży”: SOS, Moje zdania, przelicznik walut, angielski na budowie.
   Działają bez internetu (kursy z ostatniego pobrania). Okienka i głos daje czytnik.js. */
(function () {
  'use strict';
  var C; /* narzędzia z czytnik.js, ustawiane przy pierwszym otwarciu */
  var SAVED = 'czytnik-zapisane', RATES = 'czytnik-kursy';

  /* ---------- SOS: zdania do pokazania; [tekst, wymowa zapisana po polsku] ---------- */
  var PL = ['Potrzebuję lekarza.', 'Proszę wezwać pogotowie.', 'Proszę wezwać policję.', 'Zginęły mi dokumenty.', 'Gdzie jest najbliższy szpital?',
    'Mam alergię na orzechy.', 'Nie mogę jeść glutenu.', 'Mam alergię na penicylinę.', 'Nie mówię w tym języku. Proszę mi pomóc.', 'Proszę zadzwonić pod ten numer.'];
  var SOS = {
    en: ['112 (w Europie), w Wielkiej Brytanii też 999, w USA 911', [
      ['I need a doctor.', 'aj nid e doktor'], ['Please call an ambulance.', 'pliz kol en embjulens'], ['Please call the police.', 'pliz kol de polis'], ['I have lost my documents.', 'aj hew lost maj dokjuments'], ['Where is the nearest hospital?', 'łer iz de nirest hospital'],
      ['I am allergic to nuts.', 'aj em alerdżik tu nats'], ['I cannot eat gluten.', 'aj kenot it gluten'], ['I am allergic to penicillin.', 'aj em alerdżik tu penisilin'], ['I don’t speak this language. Please help me.', 'aj dont spik dis lengłidż. pliz help mi'], ['Please call this number.', 'pliz kol dis namber']]],
    de: ['112', [
      ['Ich brauche einen Arzt.', 'iś brauche ajnen arct'], ['Bitte rufen Sie einen Krankenwagen.', 'byte rufen zi ajnen krankenwagen'], ['Bitte rufen Sie die Polizei.', 'byte rufen zi di policaj'], ['Ich habe meine Dokumente verloren.', 'iś habe majne dokumente ferloren'], ['Wo ist das nächste Krankenhaus?', 'wo ist das neśste krankenhaus'],
      ['Ich bin allergisch gegen Nüsse.', 'iś bin alergisz gegen nyse'], ['Ich darf kein Gluten essen.', 'iś darf kajn gluten esen'], ['Ich bin allergisch gegen Penicillin.', 'iś bin alergisz gegen penicylin'], ['Ich spreche diese Sprache nicht. Bitte helfen Sie mir.', 'iś szpreśe dize szprache niśt. byte helfen zi mir'], ['Bitte rufen Sie diese Nummer an.', 'byte rufen zi dize numer an']]],
    fr: ['112', [
      ['J’ai besoin d’un médecin.', 'że bezuę dę medsę'], ['Appelez une ambulance, s’il vous plaît.', 'aple yn ambylans, sil wu ple'], ['Appelez la police, s’il vous plaît.', 'aple la polis, sil wu ple'], ['J’ai perdu mes papiers.', 'że perdy me papje'], ['Où est l’hôpital le plus proche ?', 'u e lopital le ply prosz'],
      ['Je suis allergique aux noix.', 'że słi alerżik o nua'], ['Je ne peux pas manger de gluten.', 'że ne pe pa mąże de glyten'], ['Je suis allergique à la pénicilline.', 'że słi alerżik a la penisilin'], ['Je ne parle pas cette langue. Aidez-moi, s’il vous plaît.', 'że ne parl pa set ląg. ede mua, sil wu ple'], ['Appelez ce numéro, s’il vous plaît.', 'aple se numero, sil wu ple']]],
    it: ['112', [
      ['Ho bisogno di un medico.', 'o bizonio di un mediko'], ['Chiami un’ambulanza, per favore.', 'kjami un ambulanca, per fawore'], ['Chiami la polizia, per favore.', 'kjami la policija, per fawore'], ['Ho perso i documenti.', 'o perso i dokumenti'], ['Dov’è l’ospedale più vicino?', 'dowe lospedale pju wiczino'],
      ['Sono allergico alle noci.', 'sono alerdżiko ale noczi'], ['Non posso mangiare il glutine.', 'non poso mandżiare il glutine'], ['Sono allergico alla penicillina.', 'sono alerdżiko ala peniczilina'], ['Non parlo questa lingua. Mi aiuti, per favore.', 'non parlo kłesta lingła. mi ajuti, per fawore'], ['Chiami questo numero, per favore.', 'kjami kłesto numero, per fawore']]],
    cs: ['112', [
      ['Potřebuji lékaře.', 'potrzebuji lekarze'], ['Zavolejte prosím záchranku.', 'zawolejte prosim zachranku'], ['Zavolejte prosím policii.', 'zawolejte prosim policiji'], ['Ztratily se mi doklady.', 'stratili se mi doklady'], ['Kde je nejbližší nemocnice?', 'gde je nejbliższi nemocnice'],
      ['Mám alergii na ořechy.', 'mam alergiji na orzechy'], ['Nesmím jíst lepek.', 'nesmim jist lepek'], ['Mám alergii na penicilin.', 'mam alergiji na penicilin'], ['Nemluvím tímto jazykem. Pomozte mi, prosím.', 'nemluwim timto jazykem. pomozte mi, prosim'], ['Zavolejte prosím na toto číslo.', 'zawolejte prosim na toto czislo']]],
    sk: ['112', [
      ['Potrebujem lekára.', 'potrebujem lekara'], ['Zavolajte prosím záchranku.', 'zawolajte prosim zachranku'], ['Zavolajte prosím políciu.', 'zawolajte prosim policiju'], ['Stratili sa mi doklady.', 'stratili sa mi doklady'], ['Kde je najbližšia nemocnica?', 'kde je najbliższia nemocnica'],
      ['Mám alergiu na orechy.', 'mam alergiju na orechy'], ['Nesmiem jesť lepok.', 'nesmiem jeść lepok'], ['Mám alergiu na penicilín.', 'mam alergiju na penicilin'], ['Nehovorím týmto jazykom. Pomôžte mi, prosím.', 'nehoworim tymto jazykom. pomużte mi, prosim'], ['Zavolajte prosím na toto číslo.', 'zawolajte prosim na toto czislo']]],
    hr: ['112', [
      ['Trebam liječnika.', 'trebam lijecznika'], ['Molim vas, pozovite hitnu pomoć.', 'molim was, pozowite hitnu pomoć'], ['Molim vas, pozovite policiju.', 'molim was, pozowite policiju'], ['Nestali su mi dokumenti.', 'nestali su mi dokumenti'], ['Gdje je najbliža bolnica?', 'gdje je najbliża bolnica'],
      ['Imam alergiju na orahe.', 'imam alergiju na orahe'], ['Ne smijem jesti gluten.', 'ne smijem jesti gluten'], ['Imam alergiju na penicilin.', 'imam alergiju na penicilin'], ['Ne govorim ovaj jezik. Molim vas, pomozite mi.', 'ne goworim owaj jezik. molim was, pomozite mi'], ['Molim vas, nazovite ovaj broj.', 'molim was, nazowite owaj broj']]],
    uk: ['112, pogotowie 103, policja 102', [
      ['Мені потрібен лікар.', 'meni potriben likar'], ['Викличте, будь ласка, швидку.', 'wykłyczte, bud łaska, szwydku'], ['Викличте, будь ласка, поліцію.', 'wykłyczte, bud łaska, policiju'], ['У мене зникли документи.', 'u mene znykły dokumenty'], ['Де найближча лікарня?', 'de najbłyżcza likarnia'],
      ['У мене алергія на горіхи.', 'u mene alerhija na horichy'], ['Мені не можна глютен.', 'meni ne można gluten'], ['У мене алергія на пеніцилін.', 'u mene alerhija na penicylin'], ['Я не розмовляю цією мовою. Допоможіть мені, будь ласка.', 'ja ne rozmowlaju cijeju mowoju. dopomożit meni, bud łaska'], ['Зателефонуйте, будь ласка, за цим номером.', 'zatełefonujte, bud łaska, za cym nomerom']]],
    ru: ['112', [
      ['Мне нужен врач.', 'mnie nużen wracz'], ['Вызовите, пожалуйста, скорую.', 'wyzowitie, pożałusta, skoruju'], ['Вызовите, пожалуйста, полицию.', 'wyzowitie, pożałusta, policyju'], ['У меня пропали документы.', 'u mienia propali dokumienty'], ['Где ближайшая больница?', 'gdie bliżajszaja balnica'],
      ['У меня аллергия на орехи.', 'u mienia alergija na ariechi'], ['Мне нельзя глютен.', 'mnie nielzia glutien'], ['У меня аллергия на пенициллин.', 'u mienia alergija na pienicylin'], ['Я не говорю на этом языке. Помогите мне, пожалуйста.', 'ja nie gawariu na etom jazykie. pamagitie mnie, pożałusta'], ['Позвоните, пожалуйста, по этому номеру.', 'pazwanitie, pożałusta, po etamu nomieru']]],
    zh: ['pogotowie 120, policja 110', [
      ['我需要看医生。', 'ło sjujao kan iszeng'], ['请叫救护车。', 'cing dziao dzioł hu czy'], ['请报警。', 'cing bao dzing'], ['我的证件丢了。', 'ło de dżengdzien dioł le'], ['最近的医院在哪里？', 'dzuej dzin de ijuen dzaj nali'],
      ['我对坚果过敏。', 'ło duej dzienguo guomin'], ['我不能吃麸质。', 'ło bu neng czy fudży'], ['我对青霉素过敏。', 'ło duej cingmejsu guomin'], ['我不会说这种语言。请帮帮我。', 'ło bu huej szuo dżedżong jujen. cing bangbang ło'], ['请打这个电话号码。', 'cing da dżege dienhua haoma']]],
    ka: ['112', [
      ['ექიმი მჭირდება.', 'ekimi mcz’irdeba'], ['გთხოვთ, გამოიძახეთ სასწრაფო.', 'gtchowt, gamoidzachet sascrapo'], ['გთხოვთ, გამოიძახეთ პოლიცია.', 'gtchowt, gamoidzachet policia'], ['საბუთები დამეკარგა.', 'sabutebi damekarga'], ['სად არის უახლოესი საავადმყოფო?', 'sad aris uachloesi saawadmqopo'],
      ['თხილზე ალერგია მაქვს.', 'tchilze alergia makws'], ['გლუტენის ჭამა არ შემიძლია.', 'glutenis czama ar szemidzlia'], ['პენიცილინზე ალერგია მაქვს.', 'penicilinze alergia makws'], ['ამ ენაზე არ ვლაპარაკობ. გთხოვთ, დამეხმაროთ.', 'am enaze ar wlaparakob. gtchowt, damechmarot'], ['გთხოვთ, დარეკეთ ამ ნომერზე.', 'gtchowt, dareket am nomerze']]],
    hy: ['112, pogotowie 103, policja 102', [
      ['Ինձ բժիշկ է պետք։', 'indz bżyszk e petk'], ['Խնդրում եմ, շտապ օգնություն կանչեք։', 'chyndrum em, sztap ognutjun kanczek'], ['Խնդրում եմ, ոստիկանություն կանչեք։', 'chyndrum em, wostikanutjun kanczek'], ['Փաստաթղթերս կորել են։', 'pastatychters korel en'], ['Որտե՞ղ է ամենամոտ հիվանդանոցը։', 'wortech e amenamot hiwandanocy'],
      ['Ընկույզից ալերգիա ունեմ։', 'ynkujzic alergia unem'], ['Ես չեմ կարող գլյուտեն ուտել։', 'jes czem karoch gluten utel'], ['Պենիցիլինից ալերգիա ունեմ։', 'penicilinic alergia unem'], ['Ես այս լեզվով չեմ խոսում։ Խնդրում եմ, օգնեք ինձ։', 'jes ajs lezwow czem chosum. chyndrum em, ognek indz'], ['Խնդրում եմ, զանգահարեք այս համարով։', 'chyndrum em, zangaharek ajs hamarow']]]
  };

  /* ---------- waluty krajów z tłumacza (+ frank) ---------- */
  var CUR = [['EUR', 'euro', 'Niemcy, Francja, Włochy, Słowacja, Chorwacja'], ['USD', 'dolar amerykański', 'USA'], ['GBP', 'funt', 'Wielka Brytania'], ['CHF', 'frank szwajcarski', 'Szwajcaria'],
    ['CZK', 'korona czeska', 'Czechy'], ['UAH', 'hrywna', 'Ukraina'], ['RUB', 'rubel', 'Rosja'], ['CNY', 'juan', 'Chiny'], ['GEL', 'lari', 'Gruzja'], ['AMD', 'dram', 'Armenia']];

  /* ---------- angielski na budowie ---------- */
  var BUD = {
    'Budynek i konstrukcja': 'building plot=działka budowlana|site=plac budowy|foundation=fundament|footing=ława fundamentowa|basement=piwnica|ground floor=parter|upper floor=piętro|attic=poddasze|load-bearing wall=ściana nośna|partition wall=ściana działowa|beam=belka|column=słup|lintel=nadproże|ceiling slab=strop|stairs=schody|roof=dach|roof truss=więźba dachowa|chimney=komin',
    'Materiały': 'concrete=beton|reinforcement=zbrojenie|steel bar=pręt stalowy|brick=cegła|hollow block=pustak|aerated concrete=beton komórkowy|mortar=zaprawa|insulation=ocieplenie|damp-proof course=izolacja przeciwwilgociowa|timber=drewno konstrukcyjne|roof tile=dachówka|plaster=tynk|screed=wylewka',
    'Dokumenty i ludzie': 'building permit=pozwolenie na budowę|design=projekt|floor plan=rzut kondygnacji|section=przekrój|elevation=elewacja|site manager=kierownik budowy|investor=inwestor|contractor=wykonawca|supervision inspector=inspektor nadzoru|construction log=dziennik budowy|cost estimate=kosztorys|acceptance=odbiór robót',
    'Zdania na budowie': 'Please show me the drawings.=Proszę pokazać mi rysunki.|This does not match the design.=To nie jest zgodne z projektem.|Please stop the work.=Proszę wstrzymać prace.|The concrete needs to be cured.=Beton wymaga pielęgnacji.|Please check the reinforcement before pouring.=Proszę sprawdzić zbrojenie przed betonowaniem.|When will the work be finished?=Kiedy prace będą skończone?|We need a building permit first.=Najpierw potrzebujemy pozwolenia na budowę.|I will prepare a quote for you.=Przygotuję dla Państwa wycenę.|Wear a helmet, please.=Proszę założyć kask.|Let’s meet on site on Friday.=Spotkajmy się na budowie w piątek.'
  };

  function saved() { return C.load(SAVED, []); }

  function langName(code) { var x = C.TALK.filter(function (t) { return t[0] === code; })[0]; return x ? x[1] : code; }

  function item(o, pl, w, lang, extra) {
    var el = C.el;
    var bar = el('div', {}, el('button', { type: 'button', class: 'cz-mini', onclick: function () { C.speak(pl, lang); } }, '🔊 Posłuchaj'));
    if (extra) bar.appendChild(extra);
    return el('div', { class: 'cz-item cz-said' }, el('i', {}, o), el('b', {}, pl), w ? el('span', { class: 'cz-say' }, 'czytaj: ' + w) : null, bar);
  }

  function voice(code) { var x = C.TALK.filter(function (t) { return t[0] === code; })[0]; return x ? x[3] : code; }

  function sos() {
    var el = C.el, list = el('div', {});
    var pick = el('select', { class: 'cz-lang', 'aria-label': 'Język rozmówcy' });
    C.TALK.forEach(function (x) { pick.appendChild(el('option', { value: x[0] }, x[1])); });
    pick.value = SOS[C.load('czytnik-jezyk', 'en')] ? C.load('czytnik-jezyk', 'en') : 'en';
    function draw() {
      var d = SOS[pick.value];
      list.textContent = '';
      list.appendChild(el('p', { class: 'cz-item' }, el('b', {}, 'Numer alarmowy: ' + d[0])));
      d[1].forEach(function (s, i) { list.appendChild(item(PL[i], s[0], s[1], voice(pick.value))); });
    }
    pick.addEventListener('change', function () { C.store('czytnik-jezyk', pick.value); draw(); });
    draw();
    C.frame('SOS – pomoc', 'pokaż zdanie rozmówcy', el('div', { class: 'cz-in' },
      el('p', {}, 'Działa bez internetu. Znajdź zdanie i pokaż je albo puść na głos.'),
      el('label', { class: 'cz-pick' }, 'Język: ', pick), list));
  }

  function mine() {
    var el = C.el, list = el('div', {});
    function draw() {
      var all = saved();
      list.textContent = '';
      if (!all.length) list.appendChild(el('p', { class: 'cz-item' }, 'Nie masz jeszcze zapisanych zdań. Przetłumacz coś i dotknij „💾 Zapisz na wyjazd”.'));
      all.slice().reverse().forEach(function (s) {
        var del = el('button', { type: 'button', class: 'cz-mini', onclick: function () {
          C.store(SAVED, saved().filter(function (x) { return x.pl !== s.pl || x.o !== s.o; })); draw();
        } }, '🗑 Usuń');
        var box = item(s.o, s.pl, s.w, voice(s.lang), del);
        box.insertBefore(el('small', { class: 'cz-note' }, langName(s.lang)), box.firstChild);
        list.appendChild(box);
      });
    }
    draw();
    C.frame('Moje zdania', 'zapisane na wyjazd', el('div', { class: 'cz-in' }, el('p', {}, 'Te zdania otworzysz także bez internetu.'), list));
  }

  function money() {
    var el = C.el;
    var pick = el('select', { class: 'cz-lang', 'aria-label': 'Waluta' });
    CUR.forEach(function (c) { pick.appendChild(el('option', { value: c[0] }, c[1] + ' (' + c[0] + ') – ' + c[2])); });
    pick.value = C.load('czytnik-waluta', 'EUR');
    var a = el('input', { type: 'text', inputmode: 'decimal', class: 'cz-num', placeholder: 'np. 12,50', 'aria-label': 'Kwota w obcej walucie' });
    var b = el('input', { type: 'text', inputmode: 'decimal', class: 'cz-num', placeholder: 'np. 100', 'aria-label': 'Kwota w złotych' });
    var labelA = el('span', {}), info = el('p', { class: 'cz-note' }), rate = el('p', { class: 'cz-item' });
    var data = C.load(RATES, null), from = a;
    function num(v) { return parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); }
    function fmt(n) { return n.toFixed(2).replace('.', ','); }
    function calc() {
      var r = data && data.r[pick.value];
      labelA.textContent = 'Kwota (' + pick.value + ')';
      rate.textContent = r ? '1 ' + pick.value + ' = ' + (r < 0.1 ? r.toFixed(4) : r.toFixed(2)).replace('.', ',') + ' zł' : 'Brak kursu – połącz się z internetem i otwórz przelicznik jeszcze raz.';
      var other = from === a ? b : a, v = num(from.value);
      other.value = r && !isNaN(v) ? fmt(from === a ? v * r : v / r) : '';
      info.textContent = data ? 'Średni kurs NBP z dnia ' + data.date + '. W kantorze i przy płatności kartą kurs będzie inny.' : '';
    }
    a.addEventListener('input', function () { from = a; calc(); });
    b.addEventListener('input', function () { from = b; calc(); });
    pick.addEventListener('change', function () { C.store('czytnik-waluta', pick.value); calc(); });
    C.frame('Przelicznik walut', 'obca waluta ↔ złotówki', el('div', { class: 'cz-in' },
      el('label', { class: 'cz-pick' }, 'Waluta: ', pick), rate,
      el('label', { class: 'cz-pick' }, labelA, a), el('label', { class: 'cz-pick' }, 'Złotówki (PLN)', b), info));
    calc();
    /* A – waluty główne, B – m.in. lari, dram, rubel (B wychodzi raz w tygodniu) */
    Promise.all(['A', 'B'].map(function (t) { return fetch('https://api.nbp.pl/api/exchangerates/tables/' + t + '/?format=json').then(function (r) { return r.json(); }); })).then(function (tables) {
      var r = {};
      tables.forEach(function (t) { t[0].rates.forEach(function (x) { r[x.code] = x.mid; }); });
      data = { date: tables[0][0].effectiveDate, r: r };
      C.store(RATES, data); calc();
    }).catch(function () {});
  }

  function vocabulary() {
    var el = C.el, body = el('div', { class: 'cz-in' }, el('p', {}, 'Słówka i zdania dla kierownika budowy i projektanta. Działa bez internetu.'));
    Object.keys(BUD).forEach(function (title, n) {
      var box = el('details', {}, el('summary', { class: 'cz-btn' }, title));
      if (!n) box.setAttribute('open', '');
      BUD[title].split('|').forEach(function (line) {
        var p = line.split('=');
        var add = el('button', { type: 'button', class: 'cz-mini', onclick: function () {
          var list = C.load('czytnik-fiszki', []);
          if (!list.some(function (c) { return c.en === p[0]; })) { list.push({ en: p[0], pl: p[1] }); C.store('czytnik-fiszki', list.slice(-200)); }
          this.textContent = '✓ W fiszkach';
        } }, '⭐ Do fiszek');
        box.appendChild(item(p[1], p[0], '', 'en-GB', add));
      });
      body.appendChild(box);
    });
    C.frame('Słówka i zdania', 'projekt, budowa, odbiór', body);
  }

  function site() { window.BUDOWA(C, item, vocabulary); }

  window.PODROZ = {
    buttons: function (el) {
      function b(label, fn, id) {
        return el('button', { type: 'button', class: 'cz-btn', id: id, onclick: function () { C = window.CZYTNIK; if (!document.querySelector('.cz')) fn(); } }, label);
      }
      return el('div', { class: 'cz-grid' }, b('🆘 SOS', sos, 'czSos'), b('💾 Moje zdania', mine, 'czMine'), b('💱 Waluty', money, 'czMoney'), b('🏗️ Na budowie', site, 'czSite'));
    }
  };
})();
