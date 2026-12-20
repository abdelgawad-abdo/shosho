/* سرّ | SIRR — قالب «نيون» · نسخة تجريبية */
(function () {
  'use strict';

  var WA_NUMBER = '201125516289';
  var WA_TEXT = 'عايز قالب النيون من سرّ';

  /* تاريخ البداية — بدّله في نسخة العميل */
  var SINCE = new Date('2026-07-01T00:00:00+03:00');

  function $(id) { return document.getElementById(id); }

  /* ------------------------------ العدّاد ------------------------------ */
  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function tick() {
    var now = new Date();
    var diff = Math.max(0, now - SINCE);
    var sec = Math.floor(diff / 1000);
    var days = Math.floor(sec / 86400);
    var hours = Math.floor((sec % 86400) / 3600);
    var mins = Math.floor((sec % 3600) / 60);
    var secs = sec % 60;
    $('d').textContent = String(days);
    $('h').textContent = pad(hours);
    $('m').textContent = pad(mins);
    $('s').textContent = pad(secs);
  }

  /* ------------------------------ المشغّل ------------------------------ */
  var audio, btn, bar, time;

  function fmt(s) {
    if (!isFinite(s)) return '0:00';
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function initPlayer() {
    audio = $('audio'); btn = $('pbtn'); bar = $('pbar'); time = $('ptime');
    if (!audio || !btn) return;

    btn.addEventListener('click', function () {
      if (audio.paused) audio.play().catch(function () {});
      else audio.pause();
    });

    audio.addEventListener('play', function () {
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1.4"/><rect x="14" y="4.5" width="4" height="15" rx="1.4"/></svg>';
      btn.setAttribute('aria-label', 'وقّف الأغنية');
    });
    audio.addEventListener('pause', function () {
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2v13.6c0 .9 1 1.4 1.7.9l10-6.8a1.1 1.1 0 0 0 0-1.8l-10-6.8C9 4.8 8 5.3 8 5.2Z"/></svg>';
      btn.setAttribute('aria-label', 'شغّل الأغنية');
    });
    audio.addEventListener('timeupdate', function () {
      var d = audio.duration || 0;
      bar.style.width = (d ? (audio.currentTime / d * 100) : 0) + '%';
      time.textContent = fmt(audio.currentTime) + ' / ' + fmt(d);
    });
    audio.addEventListener('loadedmetadata', function () {
      time.textContent = '0:00 / ' + fmt(audio.duration);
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
    tick();
    setInterval(tick, 1000);
    initPlayer();
    setWaLinks();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
