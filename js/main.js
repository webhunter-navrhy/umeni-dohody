(function () {
  // Formulář: demo režim neodesílá nic, ostrý režim posílá na endpoint ze site.json (data-endpoint).
  document.querySelectorAll('form.formular').forEach(function (f) {
    var stav = f.querySelector('.formular-stav');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var demo = f.getAttribute('data-demo') === '1';
      var endpoint = f.getAttribute('data-endpoint');
      stav.className = 'formular-stav';
      if (demo || !endpoint) {
        stav.textContent = f.getAttribute('data-demo-text') || 'Ukázka návrhu: registrace se zatím nikam neodesílá.';
        stav.classList.add('ok');
        return;
      }
      var btn = f.querySelector('button[type="submit"]');
      btn.disabled = true;
      fetch(endpoint, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error(r.status);
          f.reset();
          stav.textContent = 'Děkujeme, registrace dorazila. Ozveme se s dalšími kroky k platbě.';
          stav.classList.add('ok');
        })
        .catch(function () {
          stav.textContent = 'Odeslání se nepovedlo. Napište prosím na ondrej.vojacek@gmail.com.';
          stav.classList.add('chyba');
        })
        .finally(function () { btn.disabled = false; });
    });
  });

  // „Vybrat termín“ předvyplní výběr ve formuláři
  var select = document.querySelector('[data-termin]');
  document.querySelectorAll('[data-vyber]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (select) select.value = a.getAttribute('data-vyber');
    });
  });

  // Mobilní menu
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var otevreno = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!otevreno));
      nav.classList.toggle('je-otevrena', !otevreno);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        menuBtn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('je-otevrena');
      }
    });
  }

  // Stín hlavičky + mobilní lišta s registrací (skrytá v hero a u formuláře)
  var hlavicka = document.querySelector('[data-hlavicka]');
  var mobilCta = document.querySelector('[data-mobil-cta]');
  var hero = document.querySelector('.hero');
  var registrace = document.getElementById('terminy');
  var tik = false;
  function obnov() {
    tik = false;
    var y = window.scrollY;
    if (hlavicka) hlavicka.classList.toggle('je-posunuta', y > 40);
    if (mobilCta && hero) {
      var zaHero = hero.getBoundingClientRect().bottom < 0;
      var uFormu = false;
      if (registrace) {
        var r = registrace.getBoundingClientRect();
        uFormu = r.top < window.innerHeight && r.bottom > 0;
      }
      mobilCta.classList.toggle('je-videt', zaHero && !uFormu);
    }
  }
  window.addEventListener('scroll', function () {
    if (!tik) { tik = true; requestAnimationFrame(obnov); }
  }, { passive: true });
  obnov();
})();
