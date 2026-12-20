/* «الصندوق» — سرّ | SIRR
   المحرّك واحد للاتجاهين. الرقم في data-code على الصندوق، والكلام في HTML. */
(function () {
  var box = document.getElementById('box');
  var msg = document.getElementById('msg');
  var inside = document.getElementById('inside');
  var code = (box.dataset.code || '000').split('').map(Number);
  var dials = [].slice.call(document.querySelectorAll('.dial'));
  var values = [0, 0, 0];
  var spins = 0;
  var opened = false;

  function draw() {
    dials.forEach(function (d, i) {
      d.querySelector('.num').textContent = values[i];
    });
  }

  function spin(i, step) {
    if (opened) return;
    values[i] = (values[i] + step + 10) % 10;
    draw();
    check();
  }

  function check() {
    var hit = values.every(function (v, i) { return v === code[i]; });

    if (hit) {
      opened = true;
      box.classList.add('is-open');
      msg.className = 'msg is-good';
      msg.textContent = 'الرقم صح. الصندوق فتح.';
      dials.forEach(function (d) {
        [].forEach.call(d.querySelectorAll('button'), function (b) { b.disabled = true; });
      });
      setTimeout(function () {
        inside.hidden = false;
        inside.scrollIntoView({ behavior: 'smooth', block: 'start' });
        startAudio();
      }, 800);
      return;
    }

    var right = values.filter(function (v, i) { return v === code[i]; }).length;
    spins++;
    msg.className = 'msg';
    if (right === 2) msg.textContent = 'رقمين صح. فاضل واحد.';
    else if (right === 1) msg.textContent = 'رقم صح. فاضل اتنين.';
    else if (spins > 14) msg.textContent = 'لو وقفت، ارجع للورقة اللي تحت.';
    else msg.textContent = '';
  }

  dials.forEach(function (d, i) {
    d.querySelector('.up').addEventListener('click', function () { spin(i, 1); });
    d.querySelector('.down').addEventListener('click', function () { spin(i, -1); });
    d.querySelector('.num').addEventListener('click', function () { spin(i, 1); });

    d.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp') { e.preventDefault(); spin(i, 1); }
      if (e.key === 'ArrowDown') { e.preventDefault(); spin(i, -1); }
    });
  });

  draw();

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
