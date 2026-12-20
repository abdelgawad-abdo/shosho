/* سرّ | SIRR — قالب «مفتاح قلبي» · نسخة تجريبية */
(function () {
  'use strict';

  var WA_NUMBER = '201125516289';
  var WA_TEXT = 'عايز قالب مفتاح قلبي من سرّ';

  function $(id) { return document.getElementById(id); }

  /* ------------------------------- المشغّل ------------------------------ */
  var audio, player, plabel;

  function initPlayer() {
    audio = $('audio'); player = $('player'); plabel = $('plabel');
    if (!audio || !player) return;
    player.addEventListener('click', function () {
      if (audio.paused) {
        audio.play().then(function () {
          player.classList.add('is-playing');
          player.setAttribute('aria-pressed', 'true');
          plabel.textContent = 'أغنية الهدية';
        }).catch(function () {});
      } else {
        audio.pause();
      }
    });
    audio.addEventListener('pause', function () {
      player.classList.remove('is-playing');
      player.setAttribute('aria-pressed', 'false');
      plabel.textContent = 'شغّل الأغنية';
    });
    audio.addEventListener('play', function () {
      player.classList.add('is-playing');
      player.setAttribute('aria-pressed', 'true');
      plabel.textContent = 'أغنية الهدية';
    });
  }

  /* ------------------------------- الفتح -------------------------------- */
  var unlocked = false;

  function unlock() {
    if (unlocked) return;
    unlocked = true;
    var key = $('key');
    key.classList.add('is-turn');
    setTimeout(function () {
      $('cover').classList.add('is-open');
      var page = $('page');
      page.classList.add('is-on');
      page.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'auto';
      window.scrollTo(0, 0);
      revealNow();
    }, 620);
  }

  function relock() {
    unlocked = false;
    var key = $('key');
    key.classList.remove('is-turn');
    $('cover').classList.remove('is-open');
    var page = $('page');
    page.classList.remove('is-on');
    page.setAttribute('aria-hidden', 'true');
    window.scrollTo(0, 0);
  }

  /* ------------------------------ الظهور -------------------------------- */
  var io = null;

  function revealNow() {
    var targets = document.querySelectorAll('.sec > *');
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (t) { t.classList.add('reveal', 'in'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    targets.forEach(function (t, i) {
      if (!t.classList.contains('reveal')) {
        t.classList.add('reveal');
        t.style.transitionDelay = Math.min(i % 4, 3) * 60 + 'ms';
        io.observe(t);
      }
    });
  }

  function setWaLinks() {
    var href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_TEXT);
    ['wa', 'wa2'].forEach(function (id) {
      var el = $(id);
      if (el) el.setAttribute('href', href);
    });
  }

  function init() {
    document.body.style.overflow = 'hidden';
    initPlayer();
    setWaLinks();
    $('key').addEventListener('click', unlock);
    $('cover').addEventListener('click', function (e) {
      if (e.target === $('cover') || e.target.closest('.cover__in')) unlock();
    });
    $('again').addEventListener('click', relock);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
