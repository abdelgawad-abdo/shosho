(function () {
  var PLACES = [
    { no: 'مكان ٠١', t: 'الكورنيش', d: 'أول شتاء', img: 'img/memory-02.jpg',
      x: 'أول مرة مشينا ساعة كاملة ومحدش قال «تعبت». كنا بنعدّي على نفس المكان مرتين، ومحدش فينا علّق.' },
    { no: 'مكان ٠٢', t: 'الكافيه الصغير', d: 'الترابيزة اللي في الركن', img: 'img/memory-06.jpg',
      x: 'قعدنا فيه لدرجة إن الويتر بقى عارف طلبنا. وآخر مرة جبتي كتاب وقرأتي وأنا ببص عليك من غير كلام.' },
    { no: 'مكان ٠٣', t: 'السينما', d: 'الفيلم اللي كان وحش', img: 'img/memory-09.jpg',
      x: 'الفيلم كان سيء بدرجة إننا ضحكنا عليه أكتر من أي كوميدي شفناه. ومحدش فينا كان عايز يمشي.' },
    { no: 'مكان ٠٤', t: 'بيت جدتك', d: 'أول مرة أكل عندكم', img: 'img/memory-12.jpg',
      x: 'كنت مرعوب أقول إن الأكل حلو، خوفاً من إني أبان بتزلف. قلت الحقيقة في الآخر، وطلبت تاني.' },
    { no: 'مكان ٠٥', t: 'المحطة', d: 'كل مرة بنفترق فيها', img: 'img/memory-15.jpg',
      x: 'المكان اللي بقولك فيه «خدي بالك من نفسك» كل مرة، وبقف أستنى لحد ما القطر يغيب.' }
  ];

  var pins = Array.prototype.slice.call(document.querySelectorAll('.pin'));
  var hint = document.getElementById('hint');
  var card = document.getElementById('card');
  var cimg = document.getElementById('cimg');
  var cno = document.getElementById('cno');
  var ctitle = document.getElementById('ctitle');
  var cdate = document.getElementById('cdate');
  var ctext = document.getElementById('ctext');

  function show(i) {
    var p = PLACES[i];
    cno.textContent = p.no;
    ctitle.textContent = p.t;
    cdate.textContent = p.d;
    ctext.textContent = p.x;
    cimg.src = p.img;
    cimg.alt = p.t;
    pins.forEach(function (el) { el.classList.toggle('active', +el.getAttribute('data-i') === i); });
    hint.classList.add('is-off');
    card.animate(
      [{ opacity: .35, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
      { duration: 260, easing: 'ease-out' }
    );
  }

  pins.forEach(function (el) {
    el.addEventListener('click', function () { show(+el.getAttribute('data-i')); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(+el.getAttribute('data-i')); }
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
