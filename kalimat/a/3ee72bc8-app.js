/* «الكلمات المتقاطعة» — سرّ | SIRR
   المحرّك واحد للاتجاهين. كل الكلام في <script id="puzzle">، فمفيش نص هنا. */
(function () {
  var data = JSON.parse(document.getElementById('puzzle').textContent);
  var gridEl = document.getElementById('grid');
  var cluesEl = document.getElementById('clues');
  var reveal = document.getElementById('reveal');
  var hint = document.getElementById('hint');

  var cells = {};
  var solved = 0;

  function norm(s) {
    return (s || '').trim()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي');
  }

  /* ------------------------------- الشبكة ------------------------------- */
  gridEl.style.setProperty('--cols', data.cols);

  for (var r = 0; r < data.rows; r++) {
    for (var c = 0; c < data.cols; c++) {
      var box = document.createElement('div');
      box.className = 'cell';
      gridEl.appendChild(box);
      cells[r + '-' + c] = box;
    }
  }

  var words = data.words.map(function (w) {
    var chars = Array.from(w.text);
    var inputs = [];

    chars.forEach(function (ch, i) {
      var col = w.col + i;
      var box = cells[w.row + '-' + col];
      box.classList.add('cell--on');
      if (col === data.vertical.col) box.classList.add('cell--v');

      var inp = document.createElement('input');
      inp.type = 'text';
      inp.inputMode = 'text';
      inp.autocomplete = 'off';
      inp.autocapitalize = 'off';
      inp.spellcheck = false;
      inp.maxLength = 1;
      inp.dataset.row = w.row;
      inp.dataset.col = col;
      inp.dataset.word = w.n;
      inp.setAttribute('aria-label', 'خانة ' + (i + 1) + ' في الكلمة ' + w.n);
      box.appendChild(inp);
      inputs.push(inp);
    });

    w.inputs = inputs;
    w.chars = chars;
    w.done = false;

    /* التلميح */
    var li = document.createElement('li');
    li.id = 'clue-' + w.n;
    li.innerHTML = '<b>' + w.n + '</b><span><i>' + w.dir + '</i>' + w.clue + '</span>';
    cluesEl.appendChild(li);

    return w;
  });

  function wordOf(n) {
    for (var i = 0; i < words.length; i++) if (words[i].n === n) return words[i];
    return null;
  }

  function filled(w) {
    return w.inputs.every(function (i) { return norm(i.value).length === 1; });
  }

  function check(w) {
    if (w.done || !filled(w)) return;
    var ok = w.inputs.every(function (inp, i) {
      return norm(inp.value) === norm(w.chars[i]);
    });

    if (ok) {
      w.done = true;
      solved++;
      w.inputs.forEach(function (inp) {
        inp.readOnly = true;
        inp.parentNode.classList.add('cell--done');
      });
      document.getElementById('clue-' + w.n).classList.add('is-solved');
      if (solved === words.length) finish();
    } else {
      w.inputs.forEach(function (inp) { inp.parentNode.classList.add('cell--bad'); });
      hint.textContent = 'الكلمة ' + w.n + ' مش مظبوطة. جرّب تاني.';
      setTimeout(function () {
        w.inputs.forEach(function (inp) {
          inp.parentNode.classList.remove('cell--bad');
          if (!w.done) inp.value = '';
        });
        w.inputs[0].focus();
      }, 480);
    }
  }

  gridEl.addEventListener('input', function (e) {
    var inp = e.target;
    if (!inp || inp.tagName !== 'INPUT') return;

    /* حرف واحد بس، ولو كتب حرفين خد الأول */
    var v = Array.from(inp.value).slice(-1)[0] || '';
    inp.value = v;

    var w = wordOf(+inp.dataset.word);
    if (!w) return;

    var idx = w.inputs.indexOf(inp);
    if (v && idx < w.inputs.length - 1) w.inputs[idx + 1].focus();

    hint.textContent = '';
    check(w);
  });

  gridEl.addEventListener('keydown', function (e) {
    var inp = e.target;
    if (!inp || inp.tagName !== 'INPUT') return;
    var w = wordOf(+inp.dataset.word);
    if (!w) return;
    var idx = w.inputs.indexOf(inp);

    if (e.key === 'Backspace' && !inp.value && idx > 0) {
      e.preventDefault();
      w.inputs[idx - 1].focus();
      w.inputs[idx - 1].value = '';
    }
  });

  /* -------------------------------- الجواب -------------------------------- */
  function finish() {
    gridEl.classList.add('is-done');
    hint.textContent = '';
    setTimeout(function () {
      reveal.hidden = false;
      reveal.scrollIntoView({ behavior: 'smooth', block: 'start' });
      startAudio();
    }, 420);
  }

  var again = document.getElementById('again');
  if (again) {
    again.addEventListener('click', function (e) {
      e.preventDefault();
      location.reload();
    });
  }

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
