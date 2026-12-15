# Home Projekt English

Aplikacja do nauki angielskiego dla Polaków – **Home Projekt Anita Uchnast-Klimczyk**.
Cały interfejs po polsku; ćwiczysz angielski.

🔗 **Link publiczny (aktualizuje się sam po każdej zmianie):** https://anitka8.github.io/angielski-home-projekt/
📦 **Repozytorium:** https://github.com/aNitka8/angielski-home-projekt

## Co potrafi
- **3 poziomy**: początkujący, średni, zaawansowany (+ test poziomu i automatyczne podpowiedzi zmiany).
- **13 sytuacji z życia** (sklep, urząd, lekarz, hotel, lotnisko, bank, praca, telefon…): zwroty z dźwiękiem i ćwiczenie dialogów.
- **Rozmowa po angielsku** – poprawki i wyjaśnienia po polsku, pomoc „jak powiedzieć…?”.
- **Fiszki** z powtórkami w odstępach i **quiz** (także ze słuchu).
- Postępy, serie dni, jasny/ciemny motyw, działanie offline, instalacja na telefonie.

## Jak uruchomić
Otwórz `index.html` w przeglądarce (działa też bez serwera).
Wersja w jednym pliku: `node build.js` → `dist/index.html`.

## Nauczyciel AI
Bez klucza działa **tryb podstawowy** (częste błędy + gotowe zwroty).
Żeby AI sprawdzało dowolne zdania i rozpoznawało poziom, w *Ustawieniach* wklej klucz API z console.anthropic.com.
Klucz zapisuje się **tylko w Twojej przeglądarce** (localStorage). Nigdy nie umieszczaj go w repozytorium.
Domyślny model: `claude-haiku-5-5` (tani i szybki); można przełączyć na `claude-sonnet-5-5`.

## Podziękowania
Ikony: [Lucide](https://lucide.dev) (licencja ISC). Bezpłatne tłumaczenie: MyMemory, sprawdzanie gramatyki: LanguageTool.

## Struktura
```
index.html            szkielet strony
css/style.css         wygląd
js/core.js            stan, przełączanie ekranów, głos
js/data-*.js          sytuacje, zwroty, słówka
js/views-*.js         ekrany (start, sytuacje, fiszki/quiz, rozmowa, postępy)
js/checker.js         tryb podstawowy (reguły błędów, ocena poziomu)
js/ai.js              połączenie z nauczycielem AI
sw.js, manifest       praca offline i instalacja na telefonie
CHANGELOG.md          dziennik budowy (etapy v0.1 – v0.5)
```

## Pomysły na dalej
Zob. sekcję w CHANGELOG / rozmowie: własny serwer pośredniczący (użytkownicy bez klucza), lektor z lepszym głosem,
ocena wymowy, rozszerzone słownictwo (np. budownictwo i projektowanie), konta użytkowników, wersja na sklepy z aplikacjami.
