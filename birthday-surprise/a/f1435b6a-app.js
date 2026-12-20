/* سرّ | SIRR — قالب «عيد ميلاد» · نسخة تجريبية */
(function () {
  'use strict';

  var WA_NUMBER = '201125516289';
  var WA_TEXT = 'عايز قالب عيد الميلاد من سرّ';

  var QUESTIONS = [
    {
      q: 'لو الأسبوع كله معايا، تختاري إيه؟',
      answers: [
        { t: 'قعدة في البيت، مفيش خروج', r: 'أنا عارف إنك هتقولي كده. البيت معاكي أحلى من أي حتة.' },
        { t: 'خروجة على البحر', r: 'قلبي كان بيقول كده برضو. البحر هيفضل حتتنا.' }
      ]
    },
    {
      q: 'أول مرة حسيت إن فيه حاجة بينا كانت إمتى؟',
      answers: [
        { t: 'كلام لحد الفجر', r: 'وأنا كمان. اليوم اللي قعدنا فيه نتكلم لحد ما الشمس طلعت.' },
        { t: 'ضحكة على حاجة تافهة', r: 'أيوه، ضحكتك دي اللي خلّتني أرجع تاني.' }
      ]
    },
    {
      q: 'لو سافرنا بكرة الصبح، تحبي فين؟',
      answers: [
        { t: 'بحر وهدوء ومفيش حد', r: 'اتفقنا. هحجز قبل ما نغيّر رأينا.' },
        { t: 'مدينة وزحمة ولفلفة', r: 'طيب، بس المشي هيكون على مزاجك مش على مزاجي.' }
      ]
    },
    {
      q: 'أكتر حاجة بتضحكك فيا؟',
      answers: [
        { t: 'كلامي وأنا نايم', r: 'ده لأني صادق وأنا نايم، مش بضحك عليكي.' },
        { t: 'وشي وأنا متضايق', r: 'مش ذمبي إن وشي بيفضحني.' }
      ]
    },
    {
      q: 'آخر سؤال… لو قلتلك اقفلي عينيكي دلوقتي',
      answers: [
        { t: 'هقفلهم على طول', r: 'طيبة أوي. خلاص، اقفلي عينيكي بجد.' },
        { t: 'هسألك ليه الأول', r: 'هسيبك تسألي… بس مش هجاوب دلوقتي.' }
      ]
    }
  ];

  var stageIds = ['s-intro', 's-quiz', 's-gift', 's-card'];
  var qIndex = 0;
  var busy = false;

  function $(id) { return document.getElementById(id); }

  function ar(n) {
    return String(n).replace(/\d/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[+d];
    });
  }

  function show(id) {
    stageIds.forEach(function (sid) {
      var el = $(sid);
      if (el) el.classList.toggle('is-on', sid === id);
    });
  }

  /* --------------------------- قلوب الخلفية --------------------------- */
  function seedHearts() {
    var host = document.querySelector('.hearts');
    if (!host) return;
    var html = '';
    for (var i = 0; i < 14; i++) {
      var left = (4 + Math.random() * 92).toFixed(1);
      var dur = (11 + Math.random() * 9).toFixed(1);
      var delay = (-Math.random() * 14).toFixed(1);
      var size = (7 + Math.random() * 9).toFixed(1);
      html += '<i style="left:' + left + '%;width:' + size + 'px;height:' + size +
        'px;animation-duration:' + dur + 's;animation-delay:' + delay + 's"></i>';
    }
    host.innerHTML = html;
  }

  /* ------------------------------- الكويز ------------------------------ */
  function dots() {
    var host = $('qdots');
    var html = '';
    for (var i = 0; i < QUESTIONS.length; i++) {
      html += '<i class="' + (i <= qIndex ? 'on' : '') + '"></i>';
    }
    host.innerHTML = html;
  }

  function renderQuestion() {
    var item = QUESTIONS[qIndex];
    $('qcount').textContent = ar(qIndex + 1) + ' / ' + ar(QUESTIONS.length);
    $('qtext').textContent = item.q;
    var react = $('qreact');
    react.classList.remove('on');
    react.textContent = '';
    dots();

    var host = $('qans');
    host.innerHTML = '';
    item.answers.forEach(function (a, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ans';
      b.textContent = a.t;
      b.addEventListener('click', function () { pick(b, a.r); }, { passive: true });
      host.appendChild(b);
      b.style.opacity = '0';
      b.style.transform = 'translateY(10px)';
      setTimeout(function () {
        b.style.transition = 'opacity .45s ease, transform .45s ease';
        b.style.opacity = '1';
        b.style.transform = 'none';
      }, 60 + i * 90);
    });
  }

  function pick(btn, reaction) {
    if (busy) return;
    busy = true;
    btn.classList.add('is-picked');
    var react = $('qreact');
    react.textContent = reaction;
    setTimeout(function () { react.classList.add('on'); }, 120);

    setTimeout(function () {
      if (qIndex < QUESTIONS.length - 1) {
        qIndex++;
        busy = false;
        renderQuestion();
      } else {
        busy = false;
        $('giftline').textContent = 'خلاص، اقفلي عينيكي';
        show('s-gift');
      }
    }, 1500);
  }

  /* ------------------------------- العلبة ------------------------------ */
  function openBox() {
    var box = $('box');
    if (box.classList.contains('is-open')) return;
    box.classList.add('is-open');
    $('gifthint').style.opacity = '0';
    confettiBurst();

    setTimeout(function () {
      $('giftline').style.opacity = '0';
      setTimeout(function () {
        $('giftline').textContent = 'افتحي عينيكي';
        $('giftline').style.opacity = '1';
      }, 420);
    }, 700);

    setTimeout(function () {
      show('s-card');
      $('s-card').scrollTop = 0;
    }, 2100);
  }

  /* ------------------------------ كونفيتي ------------------------------ */
  var canvas, ctx, parts = [], raf = null;

  function sizeCanvas() {
    if (!canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function confettiBurst() {
    if (!canvas) return;
    var w = window.innerWidth, h = window.innerHeight;
    var colors = ['#e2507a', '#ffb3c6', '#f3bf7e', '#ffffff', '#c1305c', '#ffd9e0'];
    parts = [];
    for (var i = 0; i < 130; i++) {
      parts.push({
        x: w * 0.5 + (Math.random() - 0.5) * w * 0.5,
        y: h * 0.46 + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 9,
        vy: -4 - Math.random() * 9,
        g: 0.16 + Math.random() * 0.1,
        s: 4 + Math.random() * 6,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        c: colors[(Math.random() * colors.length) | 0],
        life: 1
      });
    }
    if (raf) cancelAnimationFrame(raf);
    tick();
  }

  function tick() {
    var w = window.innerWidth, h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    var alive = 0;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (p.life <= 0) continue;
      p.vy += p.g;
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.995;
      p.rot += p.vr;
      if (p.y > h + 30) p.life = 0;
      else alive++;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      ctx.restore();
    }
    if (alive > 0) raf = requestAnimationFrame(tick);
    else { ctx.clearRect(0, 0, w, h); raf = null; }
  }

  /* ------------------------------- التشغيل ----------------------------- */
  function setWaLinks() {
    var href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_TEXT);
    ['wa', 'wa2'].forEach(function (id) {
      var el = $(id);
      if (el) el.setAttribute('href', href);
    });
  }

  function reset() {
    qIndex = 0;
    busy = false;
    var box = $('box');
    box.classList.remove('is-open');
    $('gifthint').style.opacity = '';
    $('giftline').style.opacity = '1';
    $('giftline').textContent = 'خلاص، اقفلي عينيكي';
    if (ctx) ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    show('s-intro');
  }

  /* ------------------------------ المشغّل ------------------------------ */
  var audio, player, plabel;

  function initPlayer() {
    audio = $('audio');
    player = $('player');
    plabel = $('plabel');
    if (!audio || !player) return;
    player.addEventListener('click', function () {
      if (audio.paused) {
        audio.play().then(function () {
          player.classList.add('is-playing');
          player.setAttribute('aria-pressed', 'true');
          plabel.textContent = 'أغنية الهدية';
        }).catch(function () {});
      } else {
        audio.pause();
        player.classList.remove('is-playing');
        player.setAttribute('aria-pressed', 'false');
        plabel.textContent = 'شغّل الأغنية';
      }
    });
    audio.addEventListener('pause', function () {
      player.classList.remove('is-playing');
      player.setAttribute('aria-pressed', 'false');
      plabel.textContent = 'شغّل الأغنية';
    });
    audio.addEventListener('play', function () {
      player.classList.add('is-playing');
      player.setAttribute('aria-pressed', 'true');
      plabel.textContent = 'أغنية الهدية';
    });
  }

  function init() {
    canvas = $('confetti');
    if (canvas) { ctx = canvas.getContext('2d'); sizeCanvas(); }
    seedHearts();
    setWaLinks();
    initPlayer();

    $('start').addEventListener('click', function () {
      qIndex = 0;
      renderQuestion();
      show('s-quiz');
    });
    $('box').addEventListener('click', openBox);
    $('again').addEventListener('click', reset);
    window.addEventListener('resize', sizeCanvas);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
