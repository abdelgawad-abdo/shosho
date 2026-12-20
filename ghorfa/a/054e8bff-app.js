(function () {
  var ITEMS = {
    window: {
      kick: 'الشباك',
      title: 'نفس السما',
      img: 'img/memory-11.jpg',
      text: 'كل ليلة كنتي تقولي «إحنا الاتنين تحت نفس السما». علّقت نجمة على الشباك ده عشان تفضل مذكّرة.'
    },
    frame: {
      kick: 'البرواز',
      title: 'أول صورة',
      img: 'img/memory-09.jpg',
      text: 'أول صورة طلعت كويسة لينا. حطيتها على الرف جنب الكتاب اللي لسه ما خلصتيهوش.'
    },
    record: {
      kick: 'الاسطوانة',
      title: 'سيبها شغالة',
      img: 'img/memory-05.jpg',
      text: 'أغنية واحدة بس، وبتلف على طول. لو سمعتيها في أي مكان تاني هتفتكري الأوضة دي.',
      play: true
    },
    lamp: {
      kick: 'اللمبة',
      title: 'النور اللي بيفضل مفتوح',
      img: 'img/memory-02.jpg',
      text: 'بسيبها نورانية لما بتتأخري، عشان ترجعي تلاقي حاجة مستنياكي. دوسي عليها تاني تقفليها.',
      lamp: true
    },
    sofa: {
      kick: 'الكنبة',
      title: 'لحد ٣ الفجر',
      img: 'img/memory-14.jpg',
      text: 'هنا قعدنا نتكلم في حاجات ملهاش أي لازمة، وكانت أحلى ساعة في الأسبوع كلها.'
    },
    plant: {
      kick: 'الزرعة',
      title: 'حد يفتكر يسقيها',
      img: 'img/memory-06.jpg',
      text: 'قلتي لي مرة «الزرعة دي زي علاقتنا، عايزة حد يفتكرها». أنا فاكر، ومسقيتها النهاردة.'
    }
  };

  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function num(n) { return String(n).split('').map(function (d) { return AR[+d]; }).join(''); }

  var sheet = document.getElementById('sheet');
  var simg = document.getElementById('simg');
  var skick = document.getElementById('skick');
  var stitle = document.getElementById('stitle');
  var stext = document.getElementById('stext');
  var counter = document.getElementById('counter');
  var hint = document.getElementById('hint');
  var end = document.getElementById('end');
  var body = document.body;

  var seen = {};
  var total = Object.keys(ITEMS).length;
  var lastFocus = null;

  function render() {
    var n = Object.keys(seen).length;
    counter.textContent = num(n) + ' من ' + num(total);
    if (n === total && end.hidden) {
      end.hidden = false;
      end.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function open(key) {
    var item = ITEMS[key];
    if (!item) return;
    skick.textContent = item.kick;
    stitle.textContent = item.title;
    stext.textContent = item.text;
    simg.src = item.img;
    simg.alt = item.title;
    sheet.hidden = false;
    lastFocus = document.activeElement;
    document.getElementById('close').focus();
    if (item.play) startAudio();
    if (item.lamp) body.classList.toggle('is-lit');
    var g = document.querySelector('.hot[data-k="' + key + '"]');
    if (g && !seen[key]) { seen[key] = true; g.classList.add('seen'); render(); }
    hint.classList.add('is-off');
  }

  function close() {
    sheet.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll('.hot'), function (g) {
    g.addEventListener('click', function () { open(g.getAttribute('data-k')); });
    g.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(g.getAttribute('data-k')); }
    });
  });

  document.getElementById('close').addEventListener('click', close);
  sheet.addEventListener('click', function (e) { if (e.target === sheet) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) close(); });

  /* ---------- الأغنية ---------- */
  var audio = document.getElementById('audio');
  var player = document.getElementById('player');
  var plabel = document.getElementById('plabel');

  function startAudio() {
    if (audio.paused) {
      audio.play().then(function () {
        player.setAttribute('aria-pressed', 'true');
        plabel.textContent = 'اقفل الأغنية';
      }).catch(function () {});
    }
  }

  player.addEventListener('click', function () {
    if (audio.paused) { startAudio(); }
    else {
      audio.pause();
      player.setAttribute('aria-pressed', 'false');
      plabel.textContent = 'شغّل الأغنية';
    }
  });

  render();
})();
