// Formulář: demo režim neodesílá nic, ostrý režim posílá na endpoint ze site.json (data-endpoint).
(function () {
  document.querySelectorAll('form.formular').forEach(function (f) {
    var stav = f.querySelector('.formular-stav');
    f.addEventListener('submit', function (e) {
      var endpoint = f.getAttribute('data-endpoint');
      var demo = f.getAttribute('data-demo') === '1';
      if (f.querySelector('.past input').value) { e.preventDefault(); return; }   // robot
      if (demo || !endpoint) {
        e.preventDefault();
        stav.textContent = 'Ukázka formuláře: nic se neodesílá. Po spuštění webu bude zpráva doručena na e-mail firmy.';
        return;
      }
      e.preventDefault();
      stav.textContent = 'Odesílám…';
      fetch(endpoint, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); f.reset(); stav.textContent = 'Děkujeme, zpráva byla odeslána.'; })
        .catch(function () { stav.textContent = 'Odeslání se nepodařilo. Napište nám prosím e-mailem.'; });
    });
  });
})();
// ===== Umění dohody – panel otázek, odškrtávání, záložky osnovy, hratelné kolo =====
(function () {
  var NBSP = ' ';
  function vlna(t) { var r = /(^|[\s(„;])([ksvzouaiKSVZOUAI])\s+/g; return String(t).replace(r, '$1$2' + NBSP).replace(r, '$1$2' + NBSP); }

  // --- hlavička: linka po posunu ---
  var hlavicka = document.querySelector('.hlavicka');
  if (hlavicka) {
    var onScroll = function () { hlavicka.classList.toggle('posunuto', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // --- panel „Vaše otázky“ ---
  var btn = document.querySelector('.otazky-btn');
  var panel = document.getElementById('otazky-panel');
  function otevri(ano, zdroj) {
    if (!btn || !panel) return;
    panel.hidden = !ano;
    btn.setAttribute('aria-expanded', ano ? 'true' : 'false');
    if (ano) { var prvni = panel.querySelector('a'); if (prvni) prvni.focus({ preventScroll: true }); }
    else if (zdroj !== 'odkaz') btn.focus({ preventScroll: true });
  }
  if (btn && panel) {
    btn.addEventListener('click', function (e) { e.stopPropagation(); otevri(panel.hidden); });
    document.querySelectorAll('[data-otevri-otazky]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation(); window.scrollTo({ top: 0, behavior: 'smooth' }); otevri(true);
      });
    });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) otevri(false, 'odkaz'); e.stopPropagation(); });
    document.addEventListener('click', function () { if (!panel.hidden) otevri(false, 'odkaz'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) otevri(false); });
  }

  // --- odškrtávání přečtených námitek ---
  var celkem = document.querySelectorAll('[data-otazka]').length;
  var hotovo = {};
  function prepocti() {
    var n = Object.keys(hotovo).length;
    document.querySelectorAll('[data-hotovo]').forEach(function (el) {
      el.textContent = n;
    });
  }
  function oznac(id) {
    if (hotovo[id]) return; hotovo[id] = 1;
    document.querySelectorAll('[data-otazka="' + id + '"]').forEach(function (a) {
      a.classList.add('hotovo');
      var s = a.querySelector('.stav-text'); if (s) s.textContent = 'zodpovězeno';
    });
    prepocti();
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (zaznamy) {
      zaznamy.forEach(function (z) {
        if (!z.isIntersecting) return;
        var r = z.intersectionRect.height, v = window.innerHeight;
        if (r > v * 0.35 || z.intersectionRatio > 0.6) { oznac(z.target.getAttribute('data-sekce')); io.unobserve(z.target); }
      });
    }, { threshold: [0, .2, .4, .6, .8] });
    document.querySelectorAll('[data-sekce]').forEach(function (s) { io.observe(s); });
  }
  prepocti();

  // --- záložky osnovy ---
  var lista = document.querySelector('.osnova-zalozky');
  if (lista) {
    var zal = Array.prototype.slice.call(lista.querySelectorAll('[role="tab"]'));
    lista.hidden = false;
    function vyber(i, fokus) {
      zal.forEach(function (z, j) {
        var ano = i === j;
        z.setAttribute('aria-selected', ano ? 'true' : 'false');
        z.tabIndex = ano ? 0 : -1;
        var p = document.getElementById(z.getAttribute('aria-controls'));
        if (p) p.hidden = !ano;
      });
      if (fokus) zal[i].focus();
    }
    zal.forEach(function (z, i) {
      z.addEventListener('click', function () { vyber(i); });
      z.addEventListener('keydown', function (e) {
        var k = { ArrowRight: 1, ArrowLeft: -1, Home: 'h', End: 'e' }[e.key];
        if (k === undefined) return;
        e.preventDefault();
        var n = k === 'h' ? 0 : k === 'e' ? zal.length - 1 : (i + k + zal.length) % zal.length;
        vyber(n, true);
      });
    });
    vyber(0);
  }

  // --- hratelné kolo ---
  var hra = document.querySelector('[data-hra]');
  var dataEl = document.getElementById('hra-data');
  if (hra && dataEl) {
    var D = JSON.parse(dataEl.textContent);
    var $ = function (s) { return hra.querySelector(s); };
    var elCislo = $('[data-tah-cislo]'), elNazev = $('[data-tah-nazev]'), elReplika = $('[data-replika]'),
        elMoz = $('[data-moznosti]'), elRozbor = $('[data-rozbor]'), elVerdikt = $('[data-verdikt]'),
        elRozText = $('[data-rozbor-text]'), elTema = $('[data-tema]'), elDalsi = $('[data-dalsi]'),
        elKonec = $('[data-konec]'), elSkore = $('[data-skore]'), elKonText = $('[data-konec-text]'),
        elZnovu = $('[data-znovu]'), elCena = $('[data-cena]'), elZapis = $('[data-zapis]'),
        elCenaBox = hra.querySelector('.zapis-cena');
    var PISMENA = ['A', 'B', 'C'];
    var st;
    function kc(n) { return (n * 1000).toLocaleString('cs-CZ').replace(/\s/g, NBSP); }
    function start() { st = { tah: 0, cena: D.start, body: 0 }; elZapis.innerHTML = '<li class="zapis-prazdny">Zatím nic. Jednání začíná.</li>'; elCena.textContent = kc(st.cena); elCenaBox.classList.remove('klesla'); elKonec.hidden = true; vykresli(); }
    function vykresli() {
      var t = D.tahy[st.tah];
      elCislo.textContent = 'Tah ' + (st.tah + 1) + ' ze ' + D.tahy.length;
      elNazev.textContent = t.nazev;
      elReplika.textContent = '„' + vlna(t.replika) + '“';
      elMoz.innerHTML = '';
      t.moznosti.forEach(function (m, i) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'moznost'; b.setAttribute('data-pismeno', PISMENA[i]);
        b.textContent = vlna(m.text);
        b.addEventListener('click', function () { zvol(i); });
        elMoz.appendChild(b);
      });
      elMoz.hidden = false; elMoz.previousElementSibling.hidden = false;
      elRozbor.hidden = true;
    }
    function zvol(i) {
      var t = D.tahy[st.tah], m = t.moznosti[i], pred = st.cena;
      if (typeof m.zmena === 'string') st.cena = Math.min(st.cena, parseInt(m.zmena, 10));
      else st.cena = st.cena + m.zmena;
      st.body += m.body;
      var rozdil = st.cena - pred;
      Array.prototype.forEach.call(elMoz.children, function (b, j) {
        b.disabled = true; b.classList.add(j === i ? 'zvoleno' : 'potlaceno');
        if (j === i) b.setAttribute('aria-pressed', 'true');
      });
      elVerdikt.textContent = m.body ? (rozdil < 0 ? 'Výměna, ne ústupek' : 'Ubráněno') : (rozdil < 0 ? 'Ztráta ' + kc(-rozdil) + NBSP + 'Kč' : 'Cena drží, jednání ne');
      elRozText.textContent = vlna(m.rozbor);
      elTema.textContent = m.tema;
      elDalsi.textContent = st.tah < D.tahy.length - 1 ? 'Další tah' : 'Výsledek jednání';
      elRozbor.hidden = false;
      elCena.textContent = kc(st.cena);
      if (rozdil < 0) { elCenaBox.classList.add('klesla'); }
      var pr = elZapis.querySelector('.zapis-prazdny'); if (pr) pr.remove();
      var li = document.createElement('li');
      li.innerHTML = '<span class="zapis-tah"></span><span class="zapis-zmena"></span><span class="zapis-tema"></span>';
      li.children[0].textContent = 'Tah ' + (st.tah + 1) + ' · ' + t.nazev;
      li.children[1].textContent = rozdil < 0 ? '−' + kc(-rozdil) : 'cena drží';
      li.children[2].textContent = (m.body ? '✓ ' : '✗ ') + m.tema;
      elZapis.appendChild(li);
      elDalsi.focus({ preventScroll: true });
    }
    elDalsi.addEventListener('click', function () {
      if (st.tah < D.tahy.length - 1) { st.tah++; vykresli(); var p = elMoz.querySelector('button'); if (p) p.focus({ preventScroll: true }); hra.querySelector('.hra-tah').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
      konec();
    });
    function konec() {
      elRozbor.hidden = true; elMoz.hidden = true; elMoz.previousElementSibling.hidden = true;
      elCislo.textContent = 'Konec kola'; elNazev.textContent = 'Zápis je vpravo';
      elReplika.textContent = st.body === D.tahy.length ? '„Dobře. Pojďme to dotáhnout.“' : '„Výborně, tak jsme domluvení.“';
      var n = D.tahy.length;
      elSkore.innerHTML = 'Ubránili jste ' + st.body + NBSP + 'ze' + NBSP + n + ' tahů<span class="konec-cena">na stole zůstalo ' + kc(st.cena) + NBSP + 'Kč</span>';
      elKonText.textContent = vlna(st.body === n
        ? 'Dobrá práce. Na tréninku přijdou delší simulace, kde protistrana tahy kombinuje a čte i vás. Tam se ukáže, jestli to umíte i pod tlakem.'
        : 'Takhle vypadá většina prvních pokusů, i u zkušených. Na tréninku si tyhle situace zahrajete ve dvojicích a lektor s vámi rozebere, co přesně rozhodlo.');
      elKonec.hidden = false;
      elZnovu.focus({ preventScroll: true });
    }
    elZnovu.addEventListener('click', function () { start(); var p = elMoz.querySelector('button'); if (p) p.focus({ preventScroll: true }); });
    start();
  }
})();

