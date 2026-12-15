/* Słówka na każdy poziom ("angielski=polski") oraz talia fiszek. */
(function () {
  'use strict';
  var HP = window.HP;
  var W = {
    p: 'house=dom|water=woda|bread=chleb|friend=przyjaciel|family=rodzina|work=praca|street=ulica|time=czas|today=dzisiaj|tomorrow=jutro|big=duży|small=mały|happy=szczęśliwy|tired=zmęczony|cheap=tani|expensive=drogi|left=lewo|right=prawo|open=otwarty|closed=zamknięty|always=zawsze|never=nigdy|please=proszę|thank you=dziękuję|sorry=przepraszam',
    s: 'although=chociaż|however=jednak|achieve=osiągnąć|improve=poprawić|deal with=radzić sobie z|afford=pozwolić sobie na|rent=wynajmować|borrow=pożyczyć (od kogoś)|lend=pożyczyć (komuś)|suggest=zasugerować|delay=opóźnienie|receipt=paragon|complain=narzekać|refund=zwrot pieniędzy|available=dostępny|necessary=konieczny|increase=wzrost|reduce=zmniejszyć|opportunity=szansa|experience=doświadczenie|environment=środowisko|comfortable=wygodny|polite=uprzejmy|unfortunately=niestety|probably=prawdopodobnie',
    z: 'reluctant=niechętny|thorough=dokładny|eventually=ostatecznie|in the long run=na dłuższą metę|take into account=wziąć pod uwagę|come up with=wymyślić|put up with=znosić|look forward to=nie móc się doczekać|run out of=wyczerpać zapasy|get away with=ujść na sucho|cope with=poradzić sobie z|mutual=wzajemny|reliable=niezawodny|overwhelming=przytłaczający|crucial=kluczowy|hesitate=wahać się|comply with=stosować się do|entitled to=uprawniony do|in terms of=pod względem|as a result=w rezultacie|nevertheless=niemniej jednak|adequate=odpowiedni|tenant=najemca|liability=odpowiedzialność|negotiate=negocjować'
  };
  HP.data.words = {};
  Object.keys(W).forEach(function (lvl) {
    HP.data.words[lvl] = W[lvl].split('|').map(function (x, i) {
      var a = x.split('=');
      return { id: 'w:' + lvl + ':' + i, lvl: lvl, en: a[0], pl: a[1] };
    });
  });

  /* Talia fiszek dla poziomu: słówka + zwroty z sytuacji */
  HP.deck = function (level) {
    var d = HP.data.words[level].slice();
    HP.data.situations.forEach(function (s) {
      s.phrases.forEach(function (p) { if (p.lvl === level) d.push(p); });
    });
    return d;
  };
})();
