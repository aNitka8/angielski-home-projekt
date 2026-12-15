# Dziennik budowy – Home Projekt English

Każdy etap ma w Git swój znacznik (tag), więc można wrócić do dowolnego z nich:
`git checkout v0.2` (a potem `git checkout main`, żeby wrócić do najnowszej wersji).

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
