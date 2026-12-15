/* Rozmowa po angielsku: AI (z kluczem) albo tryb podstawowy (bez klucza). Poprawki zawsze po polsku. */
(function () {
  'use strict';
  var HP = window.HP, h = HP.h;
  var session = null; // zostaje w pamięci, gdy przełączasz zakładki

  /* Przełącznik Piszę / Mówię – wspólny dla obu trybów rozmowy */
  HP.modeSwitch = function (active) {
    return h('div', { class: 'seg' },
      h('a', { class: 'seg-b' + (active === 'write' ? ' on' : ''), href: '#/chat' }, HP.icon('pencil', 18), 'Piszę'),
      h('a', { class: 'seg-b' + (active === 'speak' ? ' on' : ''), href: '#/voice' }, HP.icon('mic', 18), 'Mówię'));
  };
  function setIco(el, name, size) { el.innerHTML = ''; el.appendChild(HP.icon(name, size || 20)); }

  var FREE_Q = {
    p: ["Hello! What is your name?", "Where do you live?", "Do you like coffee or tea?", "What do you do?", "What did you eat today?", "Do you have a family?"],
    s: ["Hi! How was your day?", "What do you usually do at the weekend?", "Tell me about your job.", "Where would you like to travel and why?", "What was the last film you watched?", "What are your plans for next week?"],
    z: ["Hello! What has been occupying your mind lately?", "How has your profession changed over the years?", "What would you change about your city if you could?", "Do you think remote work is here to stay? Why?", "Describe a decision you regret and what you learned.", "What is your view on learning languages as an adult?"]
  };

  function newSession(sitId) {
    var sit = sitId ? HP.sit(sitId) : null;
    var first = sit ? sit.play[0][0] : FREE_Q[HP.state.level][0];
    var intro = sit ? 'Ćwiczymy sytuację: ' + sit.title + '. Odpowiadaj po angielsku – ja poprawię błędy po polsku.' :
      'Pogadajmy po angielsku! Pisz własnymi słowami. Jeśli nie wiesz, jak coś powiedzieć, napisz po polsku: „Jak powiedzieć …?”';
    return {
      sit: sit, log: [{ t: 'note', text: intro }, { t: 'bot', en: first, pl: sit ? sit.play[0][1] : '' }],
      hist: [{ role: 'user', content: '(Zacznij rozmowę.)' }, { role: 'assistant', content: JSON.stringify({ reply: first, reply_pl: '', corrections: [], tip_pl: '', help_pl: '', level: 'A2' }) }],
      turn: 0, userTexts: [], dismissed: false
    };
  }

  HP.views.chat = function (root, args) {
    var wanted = args[0] || '';
    var cur = session && session.sit ? session.sit.id : '';
    if (!session || cur !== wanted) session = newSession(wanted);
    var online = HP.ai.ready();
    var chatBox = h('div', { class: 'chat' });
    var input = h('textarea', { rows: '1', placeholder: 'Napisz po angielsku… (lub po polsku, jeśli potrzebujesz pomocy)' });
    var busy = false;

    var sel = h('select', { 'aria-label': 'Temat rozmowy', onchange: function () { HP.go(sel.value ? '#/chat/' + sel.value : '#/chat'); } },
      h('option', { value: '' }, 'Rozmowa swobodna'),
      HP.data.situations.map(function (s) { return h('option', { value: s.id }, s.title); }));
    sel.value = session.sit ? session.sit.id : '';

    HP.put(root, 
      h('div', { class: 'row between', style: 'margin-bottom:.6rem' }, h('h1', { style: 'margin:0' }, 'Rozmowa'),
        h('span', { class: 'badge' }, HP.icon(online ? 'bot' : 'globe', 14), ' ' + (online ? 'AI' : 'bezpłatnie'))),
      HP.modeSwitch('write'),
      sel,
      h('div', { style: 'margin-top:.8rem' }, chatBox),
      h('div', { style: 'height:150px' }));

    function render() {
      chatBox.innerHTML = '';
      session.log.forEach(function (m) {
        if (m.t === 'me') chatBox.append(h('div', { class: 'bubble me' }, m.text));
        else if (m.t === 'bot') {
          var pl = h('div', { class: 'small muted', style: 'display:none;margin-top:.3rem' }, m.pl || '');
          chatBox.append(h('div', { class: 'bubble bot' }, h('div', { class: 'row' }, h('span', { class: 'grow' }, m.en), HP.speakBtn(m.en)),
            m.pl ? h('button', { class: 'chip', style: 'background:var(--surface2);color:var(--muted);margin-top:.3rem', onclick: function () { pl.style.display = pl.style.display === 'none' ? 'block' : 'none'; } }, 'Po polsku') : null, pl));
        } else if (m.t === 'corr') {
          chatBox.append(h('div', { class: 'corr' }, m.items.map(function (c) {
            return h('div', { style: 'margin-bottom:.5rem' }, h('span', { class: 'wrong' }, c.original), ' → ', h('span', { class: 'right' }, c.corrected), h('br'), c.explanation_pl);
          })));
        } else if (m.t === 'good') chatBox.append(h('div', { class: 'corr good' }, HP.lbl('circle-check', 'Brzmi dobrze! ' + (m.tip || ''))));
        else if (m.t === 'tip') chatBox.append(h('div', { class: 'corr' }, HP.lbl('lightbulb', m.text)));
        else if (m.t === 'help') {
          chatBox.append(h('div', { class: 'corr' }, h('div', {}, '🆘 ' + m.text), (m.phrases || []).map(function (p) {
            return h('div', { class: 'phrase' }, HP.speakBtn(p.en), h('div', { class: 'grow' }, h('b', {}, p.en), h('div', { class: 'muted small' }, p.pl)));
          })));
        } else if (m.t === 'switch') {
          chatBox.append(h('div', { class: 'corr' }, HP.lbl('trending-up', m.text), h('div', { class: 'row', style: 'margin-top:.5rem' },
            h('button', { class: 'btn', onclick: function () { HP.state.level = m.to; HP.save(); session.log = session.log.filter(function (x) { return x !== m; }); HP.toast('Poziom zmieniony'); HP.route(); } }, 'Przełącz na ' + HP.levels[m.to].name),
            h('button', { class: 'btn ghost', onclick: function () { session.dismissed = true; session.log = session.log.filter(function (x) { return x !== m; }); render(); } }, 'Zostaję'))));
        } else if (m.t === 'err') chatBox.append(h('div', { class: 'feedback bad' }, HP.lbl('triangle-alert', m.text)));
        else chatBox.append(h('div', { class: 'muted small', style: 'text-align:center' }, m.text));
      });
      if (busy) chatBox.append(HP.dots('Nauczyciel pisze'));
      window.scrollTo(0, document.body.scrollHeight);
    }

    function noteMistakes(items) {
      items.forEach(function (c) { var k = String(c.explanation_pl).slice(0, 90); HP.state.mist[k] = (HP.state.mist[k] || 0) + 1; });
    }

    function checkLevel(cefr) {
      var s = HP.state;
      if (cefr) { s.est.push(cefr); s.est = s.est.slice(-12); }
      HP.save();
      var last = s.est.slice(-5);
      if (!s.auto || session.dismissed || last.length < 3) return;
      var avg = last.reduce(function (a, c) { return a + HP.cefrNum(c); }, 0) / last.length;
      var to = avg < 2.5 ? 'p' : avg < 4.5 ? 's' : 'z';
      if (to !== s.level) session.log.push({ t: 'switch', to: to, text: 'Po Twoich wypowiedziach wygląda na to, że pasuje Ci poziom „' + HP.levels[to].name + '”. Przełączyć?' });
    }

    function offlineReply(text) {
      busy = true; render();
      var done = function () { busy = false; };
      var p = HP.isPolish(text)
        ? HP.free.translate(text, 'pl|en').then(function (en) {
            session.log.push({ t: 'help', text: 'Po angielsku powiesz to tak:', phrases: [{ en: en, pl: text }] });
            if (HP.state.voice) HP.speak(en);
          }).catch(function () { basicReply(text); })
        : HP.free.grammar(text, { soft: false }).then(function (g) { afterCheck(text, g.corrections); })
            .catch(function () { afterCheck(text, HP.check(text)); });
      return p.then(done, done);
    }

    function basicReply(text) {
      if (HP.isPolish(text)) {
        var ph = HP.lookup(text);
        session.log.push({ t: 'help', text: ph.length ? 'Możesz to powiedzieć tak:' : 'Nie znalazłem gotowej frazy. Spróbuj prostszymi słowami albo dodaj klucz AI w Ustawieniach, wtedy pomogę przy każdym zdaniu.', phrases: ph });
        return;
      }
      afterCheck(text, HP.check(text));
    }

    function afterCheck(text, items) {
      noteMistakes(items);
      if (items.length) session.log.push({ t: 'corr', items: items });
      else session.log.push({ t: 'good', tip: '' });
      session.userTexts.push(text);
      var next;
      if (session.sit) { var i = ++session.turn; next = session.sit.play[i % session.sit.play.length]; session.log.push({ t: 'bot', en: next[0], pl: next[1] }); }
      else { var q = FREE_Q[HP.state.level]; next = q[++session.turn % q.length]; session.log.push({ t: 'bot', en: next, pl: '' }); }
      if (HP.state.voice) HP.speak(session.log[session.log.length - 1].en);
      if (session.userTexts.length % 4 === 0) { var e = HP.estimate(session.userTexts); if (e) checkLevel(e); }
    }

    function send() {
      var text = input.value.trim();
      if (!text || busy) return;
      input.value = ''; input.style.height = '';
      session.log.push({ t: 'me', text: text });
      HP.state.chats++; HP.addXp(3);
      if (!online) { offlineReply(text).then(render); return; }
      busy = true; render();
      session.hist.push({ role: 'user', content: text });
      HP.ai.ask(session.hist.slice(-14), session.sit).then(function (r) {
        busy = false;
        session.hist.push({ role: 'assistant', content: r.raw || JSON.stringify(r) });
        if (r.help_pl) session.log.push({ t: 'help', text: r.help_pl });
        else if (r.corrections.length) { noteMistakes(r.corrections); session.log.push({ t: 'corr', items: r.corrections }); }
        else session.log.push({ t: 'good', tip: '' });
        if (r.tip_pl) session.log.push({ t: 'tip', text: r.tip_pl });
        session.log.push({ t: 'bot', en: r.reply || '…', pl: r.reply_pl || '' });
        if (HP.state.voice && r.reply) HP.speak(r.reply);
        checkLevel(r.level);
        render();
      }).catch(function (e) {
        busy = false; session.hist.pop();
        session.log.push({ t: 'err', text: e.message });
        offlineReply(text).then(render);
      });
    }

    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var mic = SR ? h('button', { class: 'icon-btn', 'aria-label': 'Mów', title: 'Mów po angielsku', onclick: function () {
      try {
        var r = new SR(); r.lang = 'en-GB'; r.interimResults = false;
        setIco(mic, 'mic-off'); mic.style.background = 'var(--accent)';
        r.onresult = function (ev) { input.value = ev.results[0][0].transcript; };
        r.onend = function () { setIco(mic, 'mic'); mic.style.background = ''; };
        r.onerror = function () { HP.toast('Nie udało się użyć mikrofonu.'); };
        r.start();
      } catch (e) { HP.toast('Mikrofon niedostępny.'); }
    } }, HP.icon('mic', 20)) : null;

    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
    input.addEventListener('input', function () { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 120) + 'px'; });

    function chip(label, fill) { return h('button', { onclick: function () { input.value = fill; input.focus(); } }, label); }
    var bar = h('div', { class: 'composer' }, h('div', { class: 'inner', style: 'flex-direction:column' },
      h('div', { class: 'suggest' }, chip('Jak powiedzieć…', 'Jak powiedzieć po angielsku: '), chip('Powtórz wolniej', 'Could you repeat that more slowly, please?'),
        chip('Nie rozumiem', "Sorry, I don't understand. Could you explain?")),
      h('div', { style: 'display:flex;gap:.5rem' }, mic, input, h('button', { class: 'btn', onclick: send, 'aria-label': 'Wyślij' }, HP.icon('send', 20)))));
    document.body.appendChild(bar);
    window.addEventListener('hashchange', function rm() { bar.remove(); window.removeEventListener('hashchange', rm); });
    render();
  };
})();
