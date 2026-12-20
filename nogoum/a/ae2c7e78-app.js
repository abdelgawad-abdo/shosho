(function () {
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function num(n) { return String(n).split('').map(function (d) { return AR[+d]; }).join(''); }

  var LINES = [
    'صوتك أول حاجة بسمعها في اليوم.',
    'إنك بتفتكري حاجات أنا نسيتها.',
    'ضحكتك اللي بتبان قبل ما تسمع النكتة.',
    'إنك بتسألي «أكلت؟» قبل أي حاجة تانية.',
    'طريقتك في إنك تصلّحي أي حاجة بإيدك.',
    'إنك مش بتزعقي مني لما أتكلم كتير.',
    'إنك بتختاري مكان وتخليكي فيه أحلى حاجة.',
    'إنك بترجعي، كل مرة.'
  ];

  var POS = [
    [195, 104], [128, 146], [100, 205], [150, 266],
    [195, 300], [240, 266], [290, 205], [262, 146]
  ];

  var stars = Array.prototype.slice.call(document.querySelectorAll('.star'));
  var linesG = document.getElementById('lines');
  var count = document.getElementById('count');
  var lineEl = document.getElementById('line');
  var final = document.getElementById('final');
  var heart = document.getElementById('heart');

  var order = [];

  function tap(el) {
    var i = +el.getAttribute('data-i');
    if (el.classList.contains('lit')) return;
    el.classList.add('lit');
    order.push(i);
    lineEl.textContent = LINES[i];
    count.textContent = num(order.length) + ' من ' + num(stars.length);

    if (order.length > 1) {
      var a = POS[order[order.length - 2]];
      var b = POS[order[order.length - 1]];
      var ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      ln.setAttribute('x1', a[0]); ln.setAttribute('y1', a[1]);
      ln.setAttribute('x2', b[0]); ln.setAttribute('y2', b[1]);
      linesG.appendChild(ln);
    }

    if (order.length === stars.length) {
      heart.classList.add('show');
      lineEl.textContent = 'خلصوا. الشكل اللي طلع ده إنتي.';
      setTimeout(function () {
        final.hidden = false;
        final.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 900);
    }
  }

  stars.forEach(function (s) {
    s.addEventListener('click', function () { tap(s); });
    s.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(s); }
    });
  });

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
