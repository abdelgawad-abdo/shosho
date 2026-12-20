(function () {
  var card = document.getElementById('card');
  var serve = document.getElementById('serve');
  var back = document.getElementById('back');

  function flip(on) {
    card.classList.toggle('is-flipped', on);
    card.setAttribute('aria-label', on ? 'الطبق جاهز' : 'كارت الوصفة');
    var btn = on ? back : serve;
    if (btn && btn.focus) btn.focus({ preventScroll: true });
  }

  serve.addEventListener('click', function () {
    flip(true);
    startAudio();
    setTimeout(function () {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);
  });

  back.addEventListener('click', function () { flip(false); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && card.classList.contains('is-flipped')) flip(false);
  });

  if ((location.hash || '') === '#done') {
    card.classList.add('is-flipped');
    card.setAttribute('aria-label', 'الطبق جاهز');
  }

  /* ------------------------------ الأغنية ------------------------------ */
  var audio = document.getElementById('audio');
  var player = document.getElementById('player');
  var plabel = document.getElementById('plabel');

  function startAudio() {
    if (audio.paused) {
      audio.play().then(function () {
        player.setAttribute('aria-pressed', 'true');
        plabel.textContent = 'اقفل الأغنية';
      }).catch(function () {});
    }
  }

  player.addEventListener('click', function () {
    if (audio.paused) {
      startAudio();
    } else {
      audio.pause();
      player.setAttribute('aria-pressed', 'false');
      plabel.textContent = 'شغّل الأغنية';
    }
  });
})();
