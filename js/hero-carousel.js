/* Home hero: product images move sideways on click, and advance on their own every 5s. */
(function () {
  var AUTO_MS = 5000;
  var media = document.querySelector('.hero-media');
  if (!media) return;
  var track = media.querySelector('.hero-track');
  if (!track) return;
  var frames = Array.prototype.slice.call(track.children);
  if (!frames.length) return;

  var dotsBox = media.querySelector('.hero-dots');
  var dots = [];
  var index = 0;
  var step = 1;
  var maxIndex = 0;
  var autoTimer = null;
  var paused = false;

  function measure() {
    var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    step = frames[0].getBoundingClientRect().width + gap;
    maxIndex = Math.max(0, Math.round((track.scrollWidth - media.clientWidth) / step));
    buildDots();
  }

  function buildDots() {
    if (!dotsBox) return;
    dotsBox.innerHTML = '';
    dots = [];
    for (var n = 0; n <= maxIndex; n++) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hero-dot';
      dot.setAttribute('aria-label', 'Image ' + (n + 1));
      (function (i) { dot.addEventListener('click', function () { go(i); }); })(n);
      dotsBox.appendChild(dot);
      dots.push(dot);
    }
  }

  function go(n) {
    index = Math.min(Math.max(n, 0), maxIndex);
    track.style.transform = 'translateX(' + (-index * step) + 'px)';
    dots.forEach(function (dot, k) { dot.classList.toggle('is-active', k === index); });
    schedule();
  }

  function advance() {
    go(index >= maxIndex ? 0 : index + 1);
  }

  function clearAuto() {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
  }

  function schedule() {
    clearAuto();
    if (maxIndex < 1) return;
    autoTimer = setTimeout(function () {
      autoTimer = null;
      if (paused || document.hidden) { schedule(); return; }
      advance();
    }, AUTO_MS);
  }

  function setPaused(v) {
    paused = v;
    if (v) { clearAuto(); } else { schedule(); }
  }

  media.addEventListener('mouseenter', function () { setPaused(true); });
  media.addEventListener('mouseleave', function () { setPaused(false); });
  media.addEventListener('focusin', function () { setPaused(true); });
  media.addEventListener('focusout', function () { setPaused(false); });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { clearAuto(); } else if (!paused) { schedule(); }
  });

  Array.prototype.forEach.call(media.querySelectorAll('[data-hero]'), function (btn) {
    btn.addEventListener('click', function () {
      go(index + (btn.getAttribute('data-hero') === 'next' ? 1 : -1));
    });
  });

  media.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { go(index + 1); }
    if (e.key === 'ArrowLeft') { go(index - 1); }
  });

  var timer;
  window.addEventListener('resize', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { measure(); go(index); }, 150);
  });

  measure();
  var m = /[?&]slide=(\d+)/.exec(location.search);
  go(m ? parseInt(m[1], 10) - 1 : 0);

  window.__heroCarousel = {
    go: go,
    autoMs: AUTO_MS,
    get index() { return index; },
    get paused() { return paused; }
  };
})();
