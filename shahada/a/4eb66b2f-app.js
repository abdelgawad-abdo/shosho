(function () {
  var seal = document.getElementById('seal');
  var letter = document.getElementById('letter');

  seal.addEventListener('click', function () {
    if (seal.classList.contains('open')) return;
    seal.classList.add('open');
    setTimeout(function () {
      letter.hidden = false;
      letter.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 520);
  });

  var audio = document.getElementById('audio');
  var player = document.getElementById('player');
  var plabel = document.getElementById('plabel');
  player.addEventListener('click', function () {
    if (audio.paused) {
      audio.play().then(function () {
        player.setAttribute('aria-pressed', 'true');
        plabel.textContent = 'اقفل الموسيقى';
      }).catch(function () {});
    } else {
      audio.pause();
      player.setAttribute('aria-pressed', 'false');
      plabel.textContent = 'شغّل الموسيقى';
    }
  });
})();
