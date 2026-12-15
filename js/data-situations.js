/* Sytuacje z życia: zwroty (p/s/z = poziom) i ćwiczenia dialogowe.
   Zwrot: [poziom, angielski, polski]
   Dialog: [kwestia rozmówcy, tłumaczenie, [[odpowiedź, 1=dobra / 0=zła, wyjaśnienie po polsku], ...]] */
(function () {
  'use strict';
  var HP = window.HP;
  HP.data.situations = [
    { id: 'shop', icon: '🛍️', title: 'Zakupy w sklepie', desc: 'Pytanie o cenę, rozmiar, płatność, zwroty.',
      phrases: [
        ['p', 'Excuse me, where can I find bread?', 'Przepraszam, gdzie znajdę chleb?'],
        ['p', 'How much is this?', 'Ile to kosztuje?'],
        ['p', "I'd like this one, please.", 'Poproszę ten.'],
        ['p', 'Can I pay by card?', 'Czy mogę zapłacić kartą?'],
        ['s', 'Do you have this in a bigger size?', 'Czy macie to w większym rozmiarze?'],
        ['s', 'Could I try this on?', 'Czy mogę to przymierzyć?'],
        ['s', "I'd like to return this. Here is the receipt.", 'Chciałbym to zwrócić. Oto paragon.'],
        ['z', 'Is there any discount on this item?', 'Czy jest jakaś zniżka na ten produkt?'],
        ['z', "I'm afraid this item is faulty. Could I get a refund?", 'Obawiam się, że ten towar jest wadliwy. Czy mogę dostać zwrot pieniędzy?']],
      play: [
        ['Hello! Can I help you?', 'Dzień dobry! Czy mogę pomóc?', [["Yes, please. I'm looking for a jacket.", 1], ['Yes, I am looking a jacket.', 0, "Po „look” potrzebujesz „for” (look for = szukać). Poprawnie: „I'm looking for a jacket.”"], ['I want jacket.', 0, "Brakuje „a” i grzeczności. Lepiej: „I'd like a jacket, please.”"]]],
        ['What size are you?', 'Jaki ma Pan/Pani rozmiar?', [["I'm a medium.", 1], ['I have medium.', 0, "Rozmiar podajemy z „I'm” (jestem), nie z „have”."], ['My size is a medium big.', 0, "Brzmi nienaturalnie. Powiedz: „I'm a medium.”"]]],
        ['Would you like to pay by cash or card?', 'Płaci Pan/Pani gotówką czy kartą?', [['By card, please.', 1], ['With card please I pay.', 0, 'Zaburzony szyk zdania. Powiedz: „By card, please.”'], ['I pay card.', 0, 'Brakuje przyimka „by”. „By card” = kartą.']]]] },

    { id: 'food', icon: '🍽️', title: 'Restauracja i kawiarnia', desc: 'Zamawianie, alergie, rachunek.',
      phrases: [
        ['p', 'A table for two, please.', 'Stolik dla dwóch osób, poproszę.'],
        ['p', 'Can I see the menu?', 'Czy mogę zobaczyć menu?'],
        ['p', "I'd like a coffee, please.", 'Poproszę kawę.'],
        ['p', 'The bill, please.', 'Rachunek, poproszę.'],
        ['s', 'What do you recommend?', 'Co Pan/Pani poleca?'],
        ['s', "I'm allergic to nuts.", 'Mam alergię na orzechy.'],
        ['s', 'Could we have some more water?', 'Czy możemy prosić o więcej wody?'],
        ['z', "I'd like my steak medium-rare, please.", 'Poproszę stek medium-rare (lekko krwisty).'],
        ['z', "I think there's a mistake on the bill.", 'Wydaje mi się, że w rachunku jest błąd.']],
      play: [
        ['Good evening. Are you ready to order?', 'Dobry wieczór. Czy są Państwo gotowi zamówić?', [["Yes, I'd like the soup, please.", 1], ['Yes, I want the soup.', 0, "Poprawne, ale „I want” brzmi ostro. W restauracji lepiej: „I'd like…”"], ['Yes, I will eat soup.', 0, "Tak się nie zamawia. Użyj „I'd like the soup, please.”"]]],
        ['Would you like something to drink?', 'Czy podać coś do picia?', [['Just water, please.', 1], ['Only water I want.', 0, 'Zły szyk. Powiedz: „Just water, please.”'], ['I drink water.', 0, 'To brzmi jak informacja o nawyku. Zamawiając: „Water, please.”']]],
        ['Is everything all right with your meal?', 'Czy wszystko w porządku z daniem?', [["Yes, it's delicious, thank you.", 1], ['Yes, is delicious.', 0, "W angielskim zdanie musi mieć podmiot: „it's delicious”."], ['It is good, no problem.', 0, "„No problem” tu nie pasuje. Powiedz: „Yes, it's very good, thank you.”"]]]] },

    { id: 'office', icon: '🏛️', title: 'Urząd i formalności', desc: 'Wizyta, formularze, dokumenty.',
      phrases: [
        ['p', 'Hello, I have an appointment.', 'Dzień dobry, jestem umówiony/a.'],
        ['p', 'I need this form.', 'Potrzebuję tego formularza.'],
        ['p', 'Where do I sign?', 'Gdzie mam się podpisać?'],
        ['s', 'Could you help me fill in this form?', 'Czy mógłby mi Pan pomóc wypełnić ten formularz?'],
        ['s', 'What documents do I need to bring?', 'Jakie dokumenty muszę przynieść?'],
        ['s', 'How long will it take?', 'Jak długo to potrwa?'],
        ['z', "I'd like to apply for a residence permit.", 'Chciałbym złożyć wniosek o pozwolenie na pobyt.'],
        ['z', 'Could you confirm the deadline for submitting the application?', 'Czy może Pan potwierdzić termin składania wniosku?'],
        ['z', "I'd like to lodge a complaint.", 'Chciałbym złożyć skargę.']],
      play: [
        ['Good morning. How can I help you?', 'Dzień dobry. W czym mogę pomóc?', [["Good morning. I'd like to register my address, please.", 1], ['I want register address.', 0, "Brakuje „to”: „I want to register”. Uprzejmiej: „I'd like to register my address.”"], ['Hello, I have problem with papers.', 0, "Brakuje „a” i jest zbyt ogólnie. Powiedz: „I have a question about a document.”"]]],
        ['Do you have an appointment?', 'Czy ma Pan/Pani wizytę umówioną?', [["Yes, at ten o'clock.", 1], ['Yes, I have on ten.', 0, "Godzinę podajemy z „at”: „at ten o'clock”."], ['Yes, I am have.', 0, "„am have” to błąd. Powiedz: „Yes, I do.”"]]],
        ['Please fill in this form and sign here.', 'Proszę wypełnić formularz i podpisać tutaj.', [['Of course. Could you tell me what this line means?', 1], ["I don't understand nothing.", 0, "Podwójne przeczenie. Powiedz: „I don't understand anything.”"], ['No.', 0, "Zbyt ostro. Grzeczniej: „Sorry, could you explain that?”"]]]] },

    { id: 'health', icon: '🩺', title: 'Lekarz i apteka', desc: 'Objawy, recepty, leki.',
      phrases: [
        ['p', "I don't feel well.", 'Źle się czuję.'],
        ['p', 'I have a headache.', 'Boli mnie głowa.'],
        ['p', 'I need a doctor.', 'Potrzebuję lekarza.'],
        ['s', "I've had a fever since yesterday.", 'Mam gorączkę od wczoraj.'],
        ['s', 'Do I need a prescription for this?', 'Czy potrzebuję na to receptę?'],
        ['s', 'How often should I take it?', 'Jak często mam to brać?'],
        ['z', "I've been experiencing sharp pain in my lower back.", 'Odczuwam ostry ból w dolnej części pleców.'],
        ['z', 'Are there any side effects I should know about?', 'Czy są jakieś skutki uboczne, o których powinienem wiedzieć?'],
        ['z', "I'm allergic to penicillin.", 'Mam uczulenie na penicylinę.']],
      play: [
        ['What seems to be the problem?', 'Co się dzieje?', [['I have a sore throat and a cough.', 1], ['My throat hurts me and I cough.', 0, "Zrozumiałe, ale naturalniej: „I have a sore throat.”"], ['I am sick on throat.', 0, "Powiedz „I have a sore throat.” Nie używamy „sick on”."]]],
        ['How long have you had these symptoms?', 'Od jak dawna ma Pan/Pani te objawy?', [['For three days.', 1], ['Since three days.', 0, "Z okresem czasu użyj „for”. „Since” jest z punktem w czasie (since Monday)."], ['From three days.', 0, "„Od trzech dni” to po angielsku „for three days”."]]],
        ['Take this twice a day after meals.', 'Proszę brać dwa razy dziennie po posiłkach.', [['Okay. Thank you, doctor.', 1], ['Okay, I take.', 0, "Lepiej potwierdzić: „Okay, I will. Thank you.”"], ['What?', 0, "Niegrzecznie. Poproś: „Sorry, could you repeat that?”"]]]] },

    { id: 'hotel', icon: '🏨', title: 'Hotel', desc: 'Meldunek, prośby, problemy w pokoju.',
      phrases: [
        ['p', 'I have a reservation.', 'Mam rezerwację.'],
        ['p', 'What time is breakfast?', 'O której jest śniadanie?'],
        ['p', 'Where is the lift?', 'Gdzie jest winda?'],
        ['s', 'Could I have a late check-out?', 'Czy mogę prosić o późniejsze wymeldowanie?'],
        ['s', "The air conditioning isn't working.", 'Klimatyzacja nie działa.'],
        ['s', 'Could you call me a taxi?', 'Czy możecie zamówić mi taksówkę?'],
        ['z', "I'd like to extend my stay by two nights.", 'Chciałbym przedłużyć pobyt o dwie noce.'],
        ['z', "The room isn't what I booked. Could you move us?", 'Pokój nie jest tym, który rezerwowałem. Czy możecie nas przenieść?']],
      play: [
        ['Good evening. Do you have a reservation?', 'Dobry wieczór. Czy ma Pan/Pani rezerwację?', [['Yes, under the name Kowalska.', 1], ['Yes, I have booking on name Kowalska.', 0, "Poprawnie: „I have a booking under the name Kowalska.”"], ['I am Kowalska reservation.', 0, "Zły szyk. Powiedz: „I have a reservation under Kowalska.”"]]],
        ['How many nights will you be staying?', 'Ile nocy Państwo zostają?', [['Three nights, please.', 1], ['For three night.', 0, "Liczba mnoga: „three nights”."], ['Three days of night.', 0, "Nie mówimy tak. Powiedz „three nights”."]]],
        ['Here is your key. Breakfast is from seven to ten.', 'Oto klucz. Śniadanie jest od siódmej do dziesiątej.', [['Thank you. Where is the dining room?', 1], ['Thank you. Where is dining room?', 0, "Brakuje „the”: „the dining room”."], ['Thanks. I go eat.', 0, "Zbyt potocznie i niejasne. Zapytaj: „Where is the dining room?”"]]]] },

    { id: 'travel', icon: '✈️', title: 'Lotnisko i podróż', desc: 'Odprawa, bagaż, opóźnienia.',
      phrases: [
        ['p', 'Where is gate B12?', 'Gdzie jest wyjście B12?'],
        ['p', 'My flight is delayed.', 'Mój lot jest opóźniony.'],
        ['p', "I'm looking for my luggage.", 'Szukam mojego bagażu.'],
        ['s', "I'd like a window seat, please.", 'Poproszę miejsce przy oknie.'],
        ['s', 'Where do I collect my baggage?', 'Gdzie odbiorę bagaż?'],
        ['s', 'I missed my connecting flight.', 'Spóźniłem się na lot przesiadkowy.'],
        ['z', "My luggage hasn't arrived. Could you file a report?", 'Mój bagaż nie dotarł. Czy może Pan zgłosić zaginięcie?'],
        ['z', 'Is it possible to rebook me on the next flight?', 'Czy można mnie przebukować na następny lot?']],
      play: [
        ['Good morning. Passport, please. Where are you flying to?', 'Dzień dobry. Paszport proszę. Dokąd Pan/Pani leci?', [['To London. Here is my passport.', 1], ['I fly London.', 0, "Potrzebny przyimek „to” i „I'm flying”: „I'm flying to London.”"], ['I go on London.', 0, "Przyimek „to”, nie „on”: „to London”."]]],
        ['Do you have any luggage to check in?', 'Czy ma Pan/Pani bagaż do nadania?', [['Yes, one suitcase.', 1], ['Yes, I have one baggage.', 0, "„Baggage” jest niepoliczalne. Powiedz „one suitcase” lub „one bag”."], ['I have luggages.', 0, "„Luggage” nie ma liczby mnogiej."]]],
        ['Here is your boarding pass. Boarding starts at 10:30 at gate 14.', 'Oto karta pokładowa. Wejście na pokład o 10:30, wyjście 14.', [['Thank you. How long is the flight?', 1], ['Thanks. Which hour fly?', 0, "Naturalnie: „How long is the flight?”"], ['Okay, bye.', 0, "Można uprzejmiej: „Thank you very much.”"]]]] },

    { id: 'transport', icon: '🚕', title: 'Transport i taksówka', desc: 'Bilety, przystanki, kierunki.',
      phrases: [
        ['p', 'Where is the bus stop?', 'Gdzie jest przystanek autobusowy?'],
        ['p', 'One ticket, please.', 'Poproszę jeden bilet.'],
        ['p', 'Take me to this address, please.', 'Proszę zawieźć mnie pod ten adres.'],
        ['s', 'Does this bus go to the city centre?', 'Czy ten autobus jedzie do centrum?'],
        ['s', 'How much is the fare?', 'Ile kosztuje przejazd?'],
        ['s', 'Could you stop here, please?', 'Czy może Pan zatrzymać się tutaj?'],
        ['z', 'Which platform does the train to Manchester leave from?', 'Z którego peronu odjeżdża pociąg do Manchesteru?'],
        ['z', 'Could you drop me off near the station?', 'Czy może mnie Pan wysadzić w pobliżu dworca?']],
      play: [
        ['Where to?', 'Dokąd?', [['To the airport, please.', 1], ['I go airport.', 0, "Brakuje „to”, a czasownik jest zbędny. Powiedz: „To the airport, please.”"], ['Airport I want.', 0, 'Zły szyk. Powiedz: „To the airport, please.”']]],
        ["It's about twenty minutes. Is that okay?", 'To około dwudziestu minut. Może być?', [["Yes, that's fine. How much will it cost?", 1], ['Yes, how many it cost?', 0, "Pieniądze to „how much”, a pytanie: „how much will it cost?”"], ['No problem, go.', 0, "Zbyt rozkazująco. Powiedz: „Yes, that's fine, thank you.”"]]],
        ["Here we are. That's twenty pounds.", 'Jesteśmy na miejscu. To dwadzieścia funtów.', [['Here you are. Keep the change.', 1], ['Take the money.', 0, "Niegrzecznie. Powiedz: „Here you are.”"], ['I give you twenty.', 0, "Naturalnie: „Here you are” (proszę, oto)."]]]] },

    { id: 'bank', icon: '🏦', title: 'Bank i poczta', desc: 'Konto, wypłata, paczki.',
      phrases: [
        ['p', "I'd like to open an account.", 'Chciałbym otworzyć konto.'],
        ['p', 'I want to send this letter.', 'Chcę wysłać ten list.'],
        ['p', 'How much is a stamp?', 'Ile kosztuje znaczek?'],
        ['s', "I'd like to withdraw two hundred pounds.", 'Chciałbym wypłacić dwieście funtów.'],
        ['s', "I'd like to send this parcel to Poland.", 'Chciałbym wysłać tę paczkę do Polski.'],
        ['s', 'My card has been blocked.', 'Moja karta została zablokowana.'],
        ['z', "I'd like to set up a standing order.", 'Chciałbym ustawić zlecenie stałe.'],
        ['z', 'Could you tell me the interest rate on this savings account?', 'Jakie jest oprocentowanie tego konta oszczędnościowego?']],
      play: [
        ['How can I help you?', 'W czym mogę pomóc?', [["I'd like to open a bank account.", 1], ['I want open the account bank.', 0, "Potrzebne „to open” i szyk „bank account”."], ['I need account to open.', 0, "Powiedz: „I'd like to open an account.”"]]],
        ['Can I see some ID, please?', 'Czy mogę prosić dokument tożsamości?', [['Sure. Here is my passport.', 1], ['I have not.', 0, "Powiedz grzecznie: „I have my passport with me.”"], ['Yes, this is mine papers.', 0, "Nie „mine papers”, tylko „my passport”."]]],
        ['Is there anything else I can do for you?', 'Czy mogę jeszcze w czymś pomóc?', [["No, that's all. Thank you.", 1], ['No more nothing.', 0, 'Podwójne przeczenie. Powiedz: „No, that’s all.”'], ['Yes, you can nothing.', 0, "To nie ma sensu. Powiedz: „No, that's all, thank you.”"]]]] },

    { id: 'job', icon: '💼', title: 'Praca i rozmowa kwalifikacyjna', desc: 'Przedstawianie się, doświadczenie.',
      phrases: [
        ['p', 'My name is Anna. Nice to meet you.', 'Nazywam się Anna. Miło poznać.'],
        ['p', 'I work as a designer.', 'Pracuję jako projektantka.'],
        ['p', 'I speak a little English.', 'Mówię trochę po angielsku.'],
        ['s', 'I have five years of experience in this field.', 'Mam pięć lat doświadczenia w tej branży.'],
        ['s', 'What are the working hours?', 'Jakie są godziny pracy?'],
        ['s', "I'm a quick learner and a team player.", 'Szybko się uczę i dobrze pracuję w zespole.'],
        ['z', "I'm responsible for supervising construction projects.", 'Odpowiadam za nadzór nad projektami budowlanymi.'],
        ['z', 'What opportunities for professional development do you offer?', 'Jakie możliwości rozwoju zawodowego oferujecie?'],
        ['z', 'My greatest strength is attention to detail.', 'Moją największą zaletą jest dbałość o szczegóły.']],
      play: [
        ['Tell me a little about yourself.', 'Proszę opowiedzieć coś o sobie.', [["I'm an architect with five years of experience.", 1], ['I am architect from five years.', 0, "Brakuje „an”, a „od pięciu lat” to „for five years”."], ['I have 30 years.', 0, "Wiek: „I am 30 years old”, nie „have”."]]],
        ['Why do you want this job?', 'Dlaczego chce Pan/Pani tę pracę?', [['Because I enjoy working with people and I want to grow.', 1], ['Because I like very much the people.', 0, "Szyk: „I like people very much” albo „I enjoy working with people”."], ['Because I need money.', 0, 'Szczere, ale na rozmowie lepiej mówić o motywacji i rozwoju.']]],
        ['Do you have any questions for us?', 'Czy ma Pan/Pani do nas jakieś pytania?', [['Yes. What does a typical day look like?', 1], ['No, nothing.', 0, 'Lepiej zadać pytanie – to pokazuje zainteresowanie.'], ['Yes, how much money?', 0, 'Zbyt bezpośrednio na tym etapie. Zapytaj o zakres obowiązków.']]]] },

    { id: 'phone', icon: '📞', title: 'Rozmowy telefoniczne', desc: 'Przedstawianie się, prośby, wiadomości.',
      phrases: [
        ['p', 'Hello, this is Anna speaking.', 'Halo, mówi Anna.'],
        ['p', 'Can I speak to Mr Smith?', 'Czy mogę rozmawiać z panem Smithem?'],
        ['p', "Sorry, I can't hear you.", 'Przepraszam, nie słyszę Pana.'],
        ['s', 'Could you speak more slowly, please?', 'Czy mógłby Pan mówić wolniej?'],
        ['s', 'Could you repeat that, please?', 'Czy mógłby Pan to powtórzyć?'],
        ['s', 'Can I leave a message?', 'Czy mogę zostawić wiadomość?'],
        ['z', "I'm calling to confirm my appointment.", 'Dzwonię, żeby potwierdzić wizytę.'],
        ['z', 'Could you put me through to the accounts department?', 'Czy może mnie Pan połączyć z działem księgowości?'],
        ['z', "I'll get back to you by the end of the day.", 'Odezwę się do Pana do końca dnia.']],
      play: [
        ['Good morning, Brown & Co. How can I help?', 'Dzień dobry, firma Brown. W czym mogę pomóc?', [['Good morning. Could I speak to Mrs Brown, please?', 1], ['Hello, I want Mrs Brown.', 0, "Zbyt bezpośrednio. Użyj: „Could I speak to…?”"], ['Where is Mrs Brown?', 0, "Przez telefon prosimy o rozmowę: „Could I speak to…?”"]]],
        ["I'm sorry, she's in a meeting. Can I take a message?", 'Przykro mi, ma spotkanie. Czy przekazać wiadomość?', [['Yes, please. Could you ask her to call me back?', 1], ['Yes, say her call me.', 0, "Poprawnie: „ask her to call me back”."], ['No.', 0, "Można lepiej: „No, thank you. I'll call back later.”"]]],
        ['May I have your name and number?', 'Czy mogę prosić o imię i numer?', [["Of course. It's Anna Kowalska, and my number is…", 1], ['I am Anna Kowalska, number is…', 0, "Brakuje „my”: „my number is…”"], ['Write: Kowalska.', 0, "Nie rozkazuj. Powiedz: „It's Anna Kowalska.”"]]]] },

    { id: 'flat', icon: '🏠', title: 'Wynajem mieszkania', desc: 'Czynsz, kaucja, usterki.',
      phrases: [
        ['p', "I'm looking for a flat to rent.", 'Szukam mieszkania do wynajęcia.'],
        ['p', 'How much is the rent?', 'Ile wynosi czynsz?'],
        ['p', 'How many rooms are there?', 'Ile jest pokoi?'],
        ['s', 'Are bills included in the rent?', 'Czy rachunki są wliczone w czynsz?'],
        ['s', 'How much is the deposit?', 'Ile wynosi kaucja?'],
        ['s', 'When is it available?', 'Od kiedy jest dostępne?'],
        ['z', 'Is the flat furnished or unfurnished?', 'Czy mieszkanie jest umeblowane?'],
        ['z', 'What is the minimum length of the tenancy?', 'Jaki jest minimalny okres najmu?'],
        ['z', 'The boiler is broken. Could you arrange a repair?', 'Piec jest zepsuty. Czy może Pan zorganizować naprawę?']],
      play: [
        ['Hello. Are you interested in the flat?', 'Dzień dobry. Czy interesuje Pana/Panią to mieszkanie?', [["Yes, I'd like to see it, please.", 1], ['Yes, I want see.', 0, "Potrzebne „to see”: „I'd like to see it.”"], ['Yes, show me.', 0, 'Zbyt rozkazująco. Uprzejmiej: „Could I see it, please?”']]],
        ["It's 800 pounds a month, bills not included.", '800 funtów miesięcznie, rachunki osobno.', [["That's a bit expensive. Is the price negotiable?", 1], ['Is too much.', 0, "Brak podmiotu: „It's too much.”"], ['I pay not so much.', 0, "Niezrozumiałe. Powiedz: „Is the price negotiable?”"]]],
        ['When would you like to move in?', 'Kiedy chciałby się Pan/Pani wprowadzić?', [['From the first of next month, if possible.', 1], ['On next month first.', 0, "Daty: „on the first of next month”."], ['Tomorrow I come.', 0, "Powiedz: „I'd like to move in tomorrow.”"]]]] },

    { id: 'smalltalk', icon: '💬', title: 'Poznawanie ludzi', desc: 'Small talk, hobby, pożegnania.',
      phrases: [
        ['p', 'Hi! How are you?', 'Cześć! Jak się masz?'],
        ['p', 'Where are you from?', 'Skąd jesteś?'],
        ['p', "I'm from Poland.", 'Jestem z Polski.'],
        ['s', 'What do you do for a living?', 'Czym się zajmujesz zawodowo?'],
        ['s', 'What do you do in your free time?', 'Co robisz w wolnym czasie?'],
        ['s', 'It was nice talking to you.', 'Miło się z Tobą rozmawiało.'],
        ['z', "I couldn't agree more.", 'Zgadzam się w stu procentach.'],
        ['z', 'That reminds me of something.', 'To mi coś przypomina.'],
        ['z', "Let's keep in touch.", 'Zostańmy w kontakcie.']],
      play: [
        ["Hi! I'm Tom. Nice to meet you.", 'Cześć! Jestem Tom. Miło poznać.', [["Nice to meet you too. I'm Anna.", 1], ['I am agree, nice.', 0, "„Agree” to czasownik: „I agree.” Tutaj nie pasuje."], ['Me too Anna.', 0, "Lepiej: „Nice to meet you too. I'm Anna.”"]]],
        ['Where are you from?', 'Skąd jesteś?', [["I'm from Poland. And you?", 1], ['I am from the Poland.', 0, 'Przed nazwą kraju nie dajemy „the”.'], ['I come from Poland, and I live here since two years.', 0, "„Since two years” → „for two years”."]]],
        ['What do you do?', 'Czym się zajmujesz?', [["I'm a designer. I work from home.", 1], ["I'm designer.", 0, "Brakuje „a”: „a designer”."], ['I make designs.', 0, "Naturalniej: „I'm a designer.”"]]]] },

    { id: 'emergency', icon: '🚨', title: 'Nagłe sytuacje', desc: 'Pomoc, wypadek, zgubione rzeczy.',
      phrases: [
        ['p', 'Help!', 'Pomocy!'],
        ['p', 'Call an ambulance!', 'Wezwij karetkę!'],
        ['p', "I'm lost.", 'Zgubiłem się.'],
        ['s', "I've lost my wallet.", 'Zgubiłem portfel.'],
        ['s', "There's been an accident.", 'Był wypadek.'],
        ['s', 'Please call the police.', 'Proszę zadzwonić na policję.'],
        ['z', "My bag has been stolen. I'd like to report it.", 'Moja torba została skradziona. Chcę to zgłosić.'],
        ['z', 'I need an interpreter.', 'Potrzebuję tłumacza.'],
        ['z', 'There is a fire in the building.', 'W budynku jest pożar.']],
      play: [
        ["Emergency services. What's your emergency?", 'Pogotowie. Co się stało?', [["There's been an accident. Please send an ambulance.", 1], ['Accident is here.', 0, "Powiedz: „There's been an accident.”"], ['Help me!', 0, 'Za mało informacji. Powiedz, co się stało.']]],
        ['Where are you now?', 'Gdzie Pan/Pani jest?', [["I'm on Baker Street, near the station.", 1], ['I am in the street Baker.', 0, "Szyk: „Baker Street”."], ["I don't know.", 0, "Postaraj się opisać: „I'm near the station.”"]]],
        ['Is anyone hurt?', 'Czy ktoś jest ranny?', [['Yes, one person is injured.', 1], ['Yes, one man is hurt bad.', 0, "Lepiej: „one person is injured” lub „badly hurt”."], ["No, nobody isn't.", 0, "Podwójne przeczenie. Powiedz: „No, nobody is.”"]]]] }
  ];

  HP.data.situations.forEach(function (s) {
    s.phrases = s.phrases.map(function (p, i) { return { id: 'ph:' + s.id + ':' + i, lvl: p[0], en: p[1], pl: p[2], sit: s.id }; });
  });
  var ICO = { shop: 'shopping-bag', food: 'utensils', office: 'landmark', health: 'stethoscope', hotel: 'bed-double', travel: 'plane', transport: 'car-taxi-front', bank: 'piggy-bank', job: 'briefcase', phone: 'phone', flat: 'key-round', smalltalk: 'messages-square', emergency: 'siren' };
  HP.data.situations.forEach(function (s) { s.ico = ICO[s.id]; });
  HP.sit = function (id) { return HP.data.situations.filter(function (s) { return s.id === id; })[0]; };
})();
