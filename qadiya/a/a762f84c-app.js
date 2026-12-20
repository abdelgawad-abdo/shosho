(function () {
  var DOCS = [
    { t: 'الدليل الأول: الرسالة', d: '١١:٤٧ مساءً', p: 'واتساب', img: 'img/memory-04.jpg',
      x: 'رسالة فيها «أنا وصلت، طمنني عليك». مش طلب، ومش واجب. مجرد إنها عارفة إن في حد مستني يعرف إنها وصلت.' },
    { t: 'الدليل التاني: القهوة', d: 'الصبح، أول مرة', p: 'الكافيه الصغير', img: 'img/memory-08.jpg',
      x: 'كانت عارفة إني مش بشرب سكر، وجابتلي من غير سكر من غير ما أسأل. التفاصيل الصغيرة دي هي اللي بتفضح الحب.' },
    { t: 'الدليل التالت: المكالمة', d: '٤٧ دقيقة', p: 'على التليفون', img: 'img/memory-10.jpg',
      x: '٤٧ دقيقة، منهم ٤٠ سكوت. ومحدش فينا قال «أقفل؟». السكوت معاها كان أحسن من الكلام مع أي حد تاني.' },
    { t: 'الدليل الرابع: الحضور', d: 'يوم كان مشغول فيه', p: 'عند البيت', img: 'img/memory-15.jpg',
      x: 'جات في يوم كان مشغول فيه جداً، وقعدت ساعتين، ومتكلمتش ولا مرة إنها مشغولة. ده اللي مخليني متأكد.' }
  ];

  var sheet = document.getElementById('sheet');
  var last = null;

  function open(i) {
    var d = DOCS[i];
    document.getElementById('dt').textContent = d.t;
    document.getElementById('dd').textContent = d.d;
    document.getElementById('dp').textContent = d.p;
    document.getElementById('dx').textContent = d.x;
    var im = document.getElementById('dimg');
    im.src = d.img; im.alt = d.t;
    sheet.hidden = false;
    last = document.activeElement;
    document.getElementById('sx').focus();
  }
  function close() { sheet.hidden = true; if (last && last.focus) last.focus(); }

  Array.prototype.forEach.call(document.querySelectorAll('.pol button'), function (b) {
    b.addEventListener('click', function () { open(+b.getAttribute('data-i')); });
  });
  document.getElementById('sx').addEventListener('click', close);
  sheet.addEventListener('click', function (e) { if (e.target === sheet) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) close(); });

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
