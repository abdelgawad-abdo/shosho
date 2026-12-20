(function () {
  var EX = [
    { no: 'معروضة ٠١', t: 'أول رسالة', d: '٢:١٤ بعد نص الليل', img: 'img/memory-01.jpg',
      x: 'كتبتي «إزيك» وخلاص. أنا رديت بعد ٣ دقايق بالظبط، عشان مبيّنش إني كنت صاحي مستني. وفضلت صاحي بعدها ساعة.' },
    { no: 'معروضة ٠٢', t: 'أول قعدة', d: 'ساعتين وربع', img: 'img/memory-03.jpg',
      x: 'طلبنا حاجة واحدة وخلاص. وكل واحد فينا كان بيحسب إمتى التاني يقول «تعالى نعيدها». محدش قال، بس الاتنين فكروا.' },
    { no: 'معروضة ٠٣', t: 'الضحكة اللي مالهاش سبب', d: 'في المترو، الساعة ٦', img: 'img/memory-06.jpg',
      x: 'من غير أي حاجة. الناس بصلت لنا، وأنا مكنتش عايز أعرف السبب ولا أبطّل. أحياناً أحسن حاجة في اليوم بتحصل بالغلط.' },
    { no: 'معروضة ٠٤', t: 'الفيديو اللي في التليفون', d: 'دقيقتين و١١ ثانية', img: 'img/memory-08.jpg',
      x: 'صوتك بتغني فيها غلط، وفي الآخر بتضحكي على نفسك. شفته أكتر من ٤٠ مرة، وكل مرة بضحك في نفس المكان.' },
    { no: 'معروضة ٠٥', t: 'الوعد الأول', d: 'قبل سنة', img: 'img/memory-10.jpg',
      x: 'قلتلك «مش هسيبك» وانت بتضحكي. أنا كنت بهزر معاكي، بس كنت بأصدق اللي بقوله وأنا بضحك.' },
    { no: 'معروضة ٠٦', t: 'الوعد اللي جاي', d: 'التاريخ لسه فاضي', img: 'img/memory-13.jpg',
      x: 'سبت اللوحة فاضية عن قصد. بتتكتب أول ما نختار البلد اللي هنروحها، وأنا مستعد أستنى.' }
  ];

  var light = document.getElementById('light');
  var last = null;

  function open(i) {
    var e = EX[i];
    document.getElementById('lno').textContent = e.no;
    document.getElementById('lt').textContent = e.t;
    document.getElementById('ld').textContent = e.d;
    document.getElementById('ltext').textContent = e.x;
    var im = document.getElementById('limg');
    im.src = e.img; im.alt = e.t;
    light.hidden = false;
    last = document.activeElement;
    document.getElementById('lx').focus();
  }
  function close() { light.hidden = true; if (last && last.focus) last.focus(); }

  Array.prototype.forEach.call(document.querySelectorAll('.ex__frame'), function (b) {
    b.addEventListener('click', function () { open(+b.getAttribute('data-i')); });
  });
  document.getElementById('lx').addEventListener('click', close);
  light.addEventListener('click', function (e) { if (e.target === light) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !light.hidden) close(); });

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
