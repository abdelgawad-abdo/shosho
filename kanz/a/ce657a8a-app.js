/* «الكنز» — سرّ | SIRR
   المحرّك واحد للاتجاهين. الحكايات في HTML (data-note على كل علامة). */
(function () {
  var spots = [].slice.call(document.querySelectorAll('.spot'));
  var xmark = document.getElementById('xmark');
  var note = document.getElementById('note');
  var noteTitle = document.getElementById('noteTitle');
  var noteBody = document.getElementById('noteBody');
  var bars = [].slice.call(document.querySelectorAll('.progress i'));
  var progressText = document.getElementById('progressText');
  var inside = document.getElementById('inside');

  var found = 0;
  var opened = false;

  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }

  function show(title, body, empty) {
    noteTitle.textContent = title;
    noteBody.textContent = body;
    noteBody.className = empty ? 'empty' : '';
  }

  spots.forEach(function (spot) {
    spot.addEventListener('click', function () {
      if (opened) return;

      var isFound = spot.classList.contains('is-found');
      if (!isFound) {
        spot.classList.add('is-found');
        found++;
        bars.forEach(function (b, i) { b.classList.toggle('on', i < found); });
        progressText.textContent = ar(found) + ' من ٥';
      }

      show(spot.dataset.title, spot.dataset.note, false);

      if (found === 5) {
        xmark.classList.add('is-live');
        show('الخريطة كمّلت', 'خمس قطع، وخمس حكايات. الـX بقت مفتوحة — دوس عليها.', false);
      }
    });

    spot.setAttribute('tabindex', '0');
    spot.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); spot.dispatchEvent(new Event('click')); }
    });
  });

  xmark.addEventListener('click', function () {
    if (opened || found < 5) return;
    opened = true;
    xmark.classList.add('is-open');
    show('الكنز', 'وصلت. اللي جوه مش دهب — اللي جوه أحسن.', false);
    setTimeout(function () {
      inside.hidden = false;
      inside.scrollIntoView({ behavior: 'smooth', block: 'start' });
      startAudio();
    }, 700);
  });

  show('ابدأ من أي علامة', 'مفيش ترتيب. دوس على أي علامة على الخريطة، وهتفتح لك حكاية.', true);
  progressText.textContent = ar(found) + ' من ٥';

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
