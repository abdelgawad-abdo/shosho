/* «البازل» — سرّ | SIRR
   المحرّك واحد للاتجاهين. الصورة بتتحدد من --shot على .board، والكلام في HTML. */
(function () {
  var board = document.getElementById('board');
  var frame = document.getElementById('frame');
  var countEl = document.getElementById('count');
  var inside = document.getElementById('inside');
  var shuffleBtn = document.getElementById('shuffle');

  var cells = [].slice.call(board.querySelectorAll('.cell'));
  var order = [];
  var sel = null;
  var solved = false;

  function pos(p) {
    var r = Math.floor(p / 3);
    var c = p % 3;
    return (c * 50) + '% ' + (r * 50) + '%';
  }

  function shuffle() {
    do {
      order = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      for (var i = order.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = order[i]; order[i] = order[j]; order[j] = t;
      }
    } while (order.every(function (p, i) { return p === i; }));
  }

  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }

  function render() {
    cells.forEach(function (cell, i) {
      var p = order[i];
      cell.style.backgroundPosition = pos(p);
      cell.classList.toggle('is-home', p === i);
      cell.classList.toggle('is-sel', sel === i);
    });

    var home = order.filter(function (p, i) { return p === i; }).length;
    countEl.innerHTML = '<b>' + ar(home) + '</b> من ٩ في مكانهم';
  }

  function check() {
    if (solved) return;
    if (order.every(function (p, i) { return p === i; })) {
      solved = true;
      frame.classList.add('is-done');
      countEl.innerHTML = '<b>٩</b> من ٩ — الصورة كملت';
      setTimeout(function () {
        inside.hidden = false;
        inside.scrollIntoView({ behavior: 'smooth', block: 'start' });
        startAudio();
      }, 900);
    }
  }

  cells.forEach(function (cell, i) {
    cell.addEventListener('click', function () {
      if (solved || order[i] === i) return;

      if (sel === null) {
        sel = i;
        render();
        return;
      }
      if (sel === i) {
        sel = null;
        render();
        return;
      }

      var t = order[sel]; order[sel] = order[i]; order[i] = t;
      sel = null;
      render();
      check();
    });
  });

  shuffleBtn.addEventListener('click', function () {
    if (solved) return;
    shuffle();
    sel = null;
    render();
  });

  shuffle();
  render();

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
