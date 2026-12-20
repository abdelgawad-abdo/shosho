/* «التقويم» — سرّ | SIRR
   المحرّك واحد للاتجاهين. سطور الأيام في data-note على كل يوم. */
(function () {
  var days = [].slice.call(document.querySelectorAll('.day'));
  var title = document.getElementById('slipTitle');
  var body = document.getElementById('slipBody');
  var count = document.getElementById('count');
  var inside = document.getElementById('inside');

  var opened = 0;
  var done = false;

  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }

  days.forEach(function (day) {
    day.setAttribute('tabindex', '0');
    day.setAttribute('role', 'button');

    function open() {
      if (done) return;
      if (!day.classList.contains('is-open')) {
        day.classList.add('is-open');
        opened++;
      }
      title.textContent = 'يوم ' + ar(+day.dataset.n);
      body.textContent = day.dataset.note;
      body.className = '';
      count.textContent = ar(opened) + ' من ' + ar(days.length) + ' يوم اتفتحوا';

      if (opened === days.length) {
        done = true;
        setTimeout(function () {
          inside.hidden = false;
          inside.scrollIntoView({ behavior: 'smooth', block: 'start' });
          startAudio();
        }, 900);
      }
    }

    day.addEventListener('click', open);
    day.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });

  title.textContent = 'افتح أي يوم';
  body.textContent = 'مفيش ترتيب. دوس على أي رقم، وهتلاقي سطر مكتوب لليوم ده.';
  body.className = 'empty';
  count.textContent = ar(opened) + ' من ' + ar(days.length) + ' يوم اتفتحوا';

  /* ------------------------------- الأغنية ------------------------------- */
  var audio = document.getElementById('audio');
  var player = document.getElementById('player');
  var plabel = document.getElementById('plabel');

  function startAudio() {
    if (!audio || !audio.paused) return;
    audio.play().then(function () {
      player.setAttribute('aria-pressed', 'true');
      plabel.textContent = 'اقفل الأغنية';
    }).catch(function () {});
  }

  if (player) {
    player.addEventListener('click', function () {
      if (audio.paused) {
        startAudio();
      } else {
        audio.pause();
        player.setAttribute('aria-pressed', 'false');
        plabel.textContent = 'شغّل الأغنية';
      }
    });
  }
})();
