/* Nauczyciel AI: bezpośrednie połączenie z Anthropic API z przeglądarki.
   Klucz użytkownika jest tylko w jego przeglądarce (localStorage) i nigdy nie trafia do repozytorium. */
(function () {
  'use strict';
  var HP = window.HP;
  var URL = 'https://api.anthropic.com/v1/messages';

  HP.ai = {
    ready: function () { return !!(HP.state.key && HP.state.key.length > 20); },

    system: function (scenario) {
      var L = HP.levels[HP.state.level];
      return 'Jesteś cierpliwym, życzliwym nauczycielem angielskiego dla Polaków w aplikacji „Home Projekt English”. ' +
        'Prowadzisz rozmowę PO ANGIELSKU. Poziom ucznia: ' + L.name + ' (' + L.cefr + '). ' +
        (scenario ? 'Scenariusz: odgrywasz rolę w sytuacji „' + scenario.title + '” (' + scenario.desc + '). Prowadź realistyczną rozmowę w tej sytuacji. ' : 'To swobodna rozmowa – zaczepiaj o codzienne tematy. ') +
        'ZASADY: 1) „reply”: 1–3 krótkie zdania po angielsku, prostota dopasowana do poziomu (A1–A2: bardzo proste słowa), zakończ pytaniem, które podtrzyma rozmowę. ' +
        '2) „corrections”: sprawdź OSTATNIĄ wypowiedź ucznia. Dla każdego istotnego błędu podaj „original”, „corrected” i krótkie, miłe „explanation_pl” PO POLSKU. Nie czepiaj się drobiazgów (wielkie litery, kropki), zwłaszcza u początkujących. Jeśli jest poprawnie – pusta lista. ' +
        '3) „tip_pl”: jedna krótka wskazówka po polsku (np. jak powiedzieć to naturalniej) lub pusty tekst. ' +
        '4) Jeśli uczeń pisze po polsku albo pyta „jak powiedzieć…” – w „help_pl” daj pomoc po polsku z gotową angielską frazą do powtórzenia; „reply” nadal kontynuuje rozmowę po angielsku. W przeciwnym razie „help_pl” = "". ' +
        '5) „reply_pl”: polskie tłumaczenie Twojego „reply”. 6) „level”: oceń poziom ucznia (A1, A2, B1, B2, C1 lub C2) na podstawie jego wypowiedzi. ' +
        'Odpowiedz WYŁĄCZNIE jednym obiektem JSON, bez markdown i bez dodatkowego tekstu: ' +
        '{"reply":"","reply_pl":"","corrections":[{"original":"","corrected":"","explanation_pl":""}],"tip_pl":"","help_pl":"","level":"A2"}';
    },

    /* history: [{role:'user'|'assistant', content:'...'}] – pierwsza wiadomość musi być od użytkownika */
    ask: function (history, scenario) { return HP.ai.run(HP.ai.system(scenario), history); },

    run: function (system, history) {
      var body = {
        model: HP.state.model, max_tokens: 1500, system: system,
        messages: history, output_config: { effort: 'low' }
      };
      function call(b) {
        return fetch(URL, {
          method: 'POST',
          headers: {
            'content-type': 'application/json', 'x-api-key': HP.state.key,
            'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true'
          },
          body: JSON.stringify(b)
        });
      }
      return call(body).then(function (r) {
        if (r.status === 400) { // starszy model mógł nie znać output_config – próbujemy bez niego
          delete body.output_config;
          return call(body);
        }
        return r;
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (!r.ok) {
            var m = (d && d.error && d.error.message) || ('Błąd ' + r.status);
            var e = new Error(r.status === 401 ? 'Klucz API jest nieprawidłowy. Sprawdź go w Ustawieniach.' :
              r.status === 429 ? 'Za dużo zapytań naraz. Poczekaj chwilę i spróbuj ponownie.' :
              r.status === 402 || /credit|billing/i.test(m) ? 'Na koncie API brakuje środków (Billing w console.anthropic.com).' : m);
            throw e;
          }
          if (d.stop_reason === 'refusal') throw new Error('AI odmówiło odpowiedzi na to zdanie. Spróbuj inaczej.');
          var text = (d.content || []).filter(function (b) { return b.type === 'text'; }).map(function (b) { return b.text; }).join('');
          var s = text.indexOf('{'), e2 = text.lastIndexOf('}');
          var obj;
          try { obj = JSON.parse(text.slice(s, e2 + 1)); } catch (x) { obj = { reply: text.trim(), corrections: [] }; }
          obj.corrections = Array.isArray(obj.corrections) ? obj.corrections.filter(function (c) { return c && c.original && c.corrected; }) : [];
          obj.raw = text;
          return obj;
        });
      }, function () {
        throw new Error('Nie mogę połączyć się z AI. Sprawdź internet (lub wejdź na stronę z komputera/telefonu przez zwykłą przeglądarkę).');
      });
    }
  };
})();
