# Dziennik budowy – Home Projekt English

Każdy etap ma w Git swój znacznik (tag), więc można wrócić do dowolnego z nich:
`git checkout v0.2` (a potem `git checkout main`, żeby wrócić do najnowszej wersji).

## v0.23.0 (17.12.2026)
- Folder „Na budowie”: rozmowy z ekipą (ukraiński, rosyjski, angielski), hasła BHP, słownik obrazkowy domu, skróty z rysunków, kalkulator materiałów, przelicznik miar, notatki ze zdjęciem.

## v0.22.0 (17.12.2026)
- W podróży: SOS (10 zdań w 12 językach, bez internetu), Moje zdania, przelicznik walut (kursy NBP), angielski na budowie.

## v0.21.0 (17.12.2026)
- Tłumacz: wyraźny żółty przycisk „Przetłumacz” w ramce.

## v0.20.0 (17.12.2026)
- Tłumacz: doszły języki czeski i słowacki.

## v0.19.0 (17.12.2026)
- Tłumacz: doszedł język chorwacki.

## v0.18.0 (17.12.2026)
- Tłumacz: niemiecki, francuski, włoski, ukraiński, rosyjski, chiński, gruziński, armeński (z wymową zapisaną po polsku).

## v0.17.0 (17.12.2026)
- Tłumacz głosowy na pierwszej stronie: mówisz po polsku → tekst i wymowa po angielsku (i odwrotnie).

## v0.16.0 (17.12.2026)
- Czytnik i tłumacz na pierwszej stronie: zdjęcie menu/etykiety/napisu → tłumaczenie na polski, ostrzeżenia, wymowa.

## v0.13 – Nowy interfejs: ikony, krótszy Start, nagrody
- Jednolity zestaw ikon (Lucide) zamiast emoji – wygląda tak samo na każdym urządzeniu.
- Krótszy ekran Start: niższe skróty, baner instalacji można zamknąć.
- „Rozmowa” i „Mów” połączone w jedną zakładkę z przełącznikiem Piszę / Mówię; dolne menu ma 5 pozycji.
- Rangi z paskiem postępu, 10 odznak, konfetti za sukcesy.
- Animowane kropki ładowania, ciemniejsze podtytuły dla lepszej czytelności.

## v0.12 – Kolorowe kafelki sytuacji
- Każda sytuacja ma własny pastelowy kolor, ikonę w kolorowej bańce i miękki cień (jasny i ciemny motyw).

## v0.11.2 – Jednakowy wygląd na każdym urządzeniu
- Jednorazowe ujednolicenie: na komputerze i telefonie apka otwiera się w tym samym ciemnoszarym motywie (wcześniej „automatyczny” zależał od ustawień urządzenia).

## v0.11.1 – Ciemniejszy szary jako domyślny
- Ciemnoszary motyw ciemniejszy niż w v0.11 i ustawiony jako domyślny; pastelowe kafelki lekko przygaszone na ciemnym tle.

## v0.11 – Pastelowe kafelki, jaśniejszy szary
- Kafelki skrótów (Rozmowa, Mów, Fiszki, Quiz, Test poziomu) w pastelowych kolorach.
- Ciemny motyw jaśniejszy i spokojniejszy (ciemnoszary); czarny usunięty.

## v0.10.1 – Czytelność ciemnych tłów i poprawka
- Łagodniejsze kolory w ciemnych motywach (miękki tekst, przygaszone kafelki) – mniej drażniące dla oczu.
- Poprawka: zniknął przypadkowy napis „null” na ekranie Rozmowa (i w kilku innych miejscach).

## v0.10 – Kolory tła
- Cztery tła do wyboru: jasnoszare, ciemnoszare (grafit), czarne i ciemna zieleń + automatyczne.
- Przycisk 🌓 u góry zmienia tło jednym dotknięciem; wybór zapamiętuje się.

## v0.9.1 – Wszystkie sytuacje na Start
- Małe kafelki: wszystkie 13 sytuacji widać naraz na ekranie Start.

## v0.9 – Bez klucza, bez ograniczeń
- Bezpłatny silnik (MyMemory + LanguageTool): tłumaczenie PL↔EN dowolnych zdań i sprawdzanie gramatyki **bez klucza i bez konta**, z wyjaśnieniami po polsku.
- Działa w zakładkach „Mów” i „Rozmowa”. Klucz AI jest już tylko opcjonalnym ulepszeniem. Bez internetu – tryb podstawowy.
- Prostsze komunikaty o mikrofonie.

## v0.8 – Rozmowa głosowa i jasnoszare tło
- Nowa zakładka „Mów”: **po polsku → angielski** (mówisz po polsku, apka podaje angielskie zdanie, wymowę i sprawdza Twoje powtórzenie) oraz **po angielsku → polski** (poprawki i tłumaczenie po polsku).
- Działa z mikrofonem albo z wpisanym tekstem; z kluczem AI tłumaczy dowolne zdania, bez klucza – gotowe zwroty z aplikacji.
- Tło aplikacji zmienione z beżowego na jasnoszare.

## v0.7 – Ładniejsze skróty
- Kolorowe kafelki skrótów (Rozmowa, Fiszki, Quiz, Test poziomu) z ikoną, opisem i strzałką.
- Miękkie ikony w kafelkach sytuacji.

## v0.6 – Instalacja na telefonie
- Przycisk „Dodaj apkę na ekran główny” (ekran Start i Ustawienia) – na Androidzie instaluje jednym kliknięciem, na iPhonie pokazuje krótką instrukcję.
- Ikony PNG 192/512 i znaczniki dla iPhone, aby skrót miał ładną ikonę.

## v0.5 – Postępy, test poziomu, działanie offline
- Test poziomu (12 pytań), ekran postępów (serie dni, punkty, wykres, najczęstsze błędy).
- Aplikacja instalowalna na telefonie (PWA) i działająca bez internetu.
- README, dziennik budowy, skrypt `build.js` do wersji w jednym pliku.

## v0.4 – Rozmowa z nauczycielem
- Rozmowa po angielsku, poprawki i wskazówki **po polsku**.
- Nauczyciel AI (Claude, własny klucz API) – sprawdza dowolne zdania i ocenia poziom (A1–C2).
- Tryb podstawowy bez klucza: ~25 reguł najczęstszych błędów Polaków + wyszukiwarka „Jak powiedzieć…?”.
- Automatyczne rozpoznawanie poziomu i podpowiedź „Przełączyć poziom?”.
- Mikrofon (rozpoznawanie mowy) tam, gdzie przeglądarka to wspiera.

## v0.3 – Fiszki i quiz
- Fiszki z powtórkami w odstępach (metoda Leitnera: 1, 2, 4, 8, 16 dni).
- Szybki quiz: tłumaczenie w dwie strony i ćwiczenie ze słuchu.

## v0.2 – Sytuacje z życia
- 13 sytuacji: sklep, restauracja, urząd, lekarz, hotel, lotnisko, transport, bank i poczta,
  praca, telefon, wynajem mieszkania, poznawanie ludzi, nagłe sytuacje.
- Zwroty z dźwiękiem, podzielone na poziomy, oraz ćwiczenie dialogu z wyjaśnieniami po polsku.

## v0.1 – Szkielet i wygląd
- Wygląd w barwach Home Projekt (ciemna zieleń, żółć, turkus), jasny i ciemny motyw.
- Wybór poziomu: początkujący, średni, zaawansowany. Ekran główny z serią dni i lekcją dnia.
- Zapis postępów w przeglądarce.

## v0.14 – Okrągłe, kolorowe ikony sytuacji
- Ikony sytuacji w okrągłych pastelowych kółkach (jasny motyw) i nasyconych, stonowanych (ciemnoszary).
- Neutralne kafelki z cienką obwódką w kolorze sytuacji.

## v0.15 – Żółty przycisk tła, nowe tła, jasna karta powitalna
- Przycisk zmiany tła: żółty, okrągły, dobrze widoczny.
- Nowe pastelowe tła: turkusowe, lawendowe, piaskowe (obok jasnoszarego, ciemnoszarego i zielonego).
- Karta „Cześć! Uczymy się” w pastelowym kolorze tła; ikony ognia, gwiazdki i ptaszka kolorowe.

## v0.15.1
- Żółty przycisk tła wypełniony (bardziej widoczny), turkusowa plakietka poziomu w nagłówku.
- Apka zawsze pobiera świeże pliki (no-cache); numer wersji widać na dole ekranu Start.

## v0.15.2
- Napis English w nagłówku w barwach flagi brytyjskiej.

## v0.15.3
- Karta „Cześć! Uczymy się” zawsze w firmowym turkusie, w każdym tle.
- Nazwa rangi (Nowicjusz…) jako żółta plakietka.

## v0.15.4
- Większe logo Home PROJEKT, English w jednym kolorze (koralowy).
- Naprawione nakładanie się przycisku tła i plakietki poziomu na telefonie.

## v0.15.5
- Nagłówek startu: „Mów po angielsku!” i „Błędy są w porządku. Na nich się uczymy.”

## v0.15.6
- Większe Home PROJEKT, mały biały napis English.
