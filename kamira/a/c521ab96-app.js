(function () {
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function num(n) { return String(n).split('').map(function (d) { return AR[+d]; }).join(''); }

  var strip = document.getElementById('strip');
  var frames = Array.prototype.slice.call(document.querySelectorAll('.frame'));
  var count = document.getElementById('count');
  var hint = document.getElementById('hint');

  /* كل صورة بتتحمّض لما تبقى في النص */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && en.intersectionRatio > 0.55) en.target.classList.add('dev');
      });
    }, { root: strip, threshold: [0.55, 0.8] });
    frames.forEach(function (f) { io.observe(f); });
  } else {
    frames.forEach(function (f) { f.classList.add('dev'); });
  }

  /* العدّاد */
  function onScroll() {
    var mid = strip.scrollLeft + strip.clientWidth / 2;
    var best = 0, bestD = 1e9;
    frames.forEach(function (f, i) {
      var c = f.offsetLeft + f.offsetWidth / 2;
      var d = Math.abs(c - mid);
      if (d < bestD) { bestD = d; best = i; }
    });
    count.textContent = num(best + 1) + ' / ' + num(frames.length);
    if (best > 0) hint.classList.add('is-off');
  }
  strip.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* أول صورة تتحمّض على طول */
  frames[0].classList.add('dev');

  /* الأغنية */
  var audio = document.getElementById('audio');
  var player = document.getElementById('player');
  var plabel = document.getElementById('plabel');
  player.addEventListener('click', function () {
    if (audio.paused) {
      audio.play().then(function () {
        player.setAttribute('aria-pressed', 'true');
        plabel.textContent = 'اقفل الأغنية';
      }).catch(function () {});
    } else {
      audio.pause();
      player.setAttribute('aria-pressed', 'false');
      plabel.textContent = 'شغّل الأغنية';
    }
  });
})();
