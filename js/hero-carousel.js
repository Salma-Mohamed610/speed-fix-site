/* Home hero: product images move sideways on click and advance on their own every 4s.
   Loops forward seamlessly: after the last slide the first one comes in from the same
   side, with no rewind back through the images. */
(function () {
  var AUTO_MS = 4000;
  var media = document.querySelector('.hero-media');
  if (!media) return;
  var track = media.querySelector('.hero-track');
  if (!track) return;

  var frames = Array.prototype.slice.call(track.children);
  var N = frames.length;
  if (!N) return;

  /* Clones on both ends so the strip can keep moving one way while looping. */
  var cloneLast = frames[N - 1].cloneNode(true);
  var cloneFirst = frames[0].cloneNode(true);
  [cloneLast, cloneFirst].forEach(function (c) {
    c.setAttribute('aria-hidden', 'true');
    Array.prototype.forEach.call(c.querySelectorAll('img'), function (img) {
      img.setAttribute('draggable', 'false');
    });
  });
  track.insertBefore(cloneLast, frames[0]);
  track.appendChild(cloneFirst);

  var dotsBox = media.querySelector('.hero-dots');
  var dots = [];
  var pos = 1;            /* 0 = clone of last, 1..N = real slides, N+1 = clone of first */
  var step = 1;
  var autoTimer = null;
  var snapTimer = null;
  var paused = false;

  function realIndex() { return ((pos - 1) % N + N) % N; }

  function measure() {
    var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    step = frames[0].getBoundingClientRect().width + gap;
    buildDots();
  }

  function buildDots() {
    if (!dotsBox) return;
    dotsBox.innerHTML = '';
    dots = [];
    for (var n = 0; n < N; n++) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hero-dot';
      dot.setAttribute('aria-label', 'Image ' + (n + 1));
      (function (i) { dot.addEventListener('click', function () { go(i); }); })(n);
      dotsBox.appendChild(dot);
      dots.push(dot);
    }
  }

  function updateDots() {
    var i = realIndex();
    dots.forEach(function (dot, k) { dot.classList.toggle('is-active', k === i); });
  }

  function paint(animate) {
    var x = 'translateX(' + (-pos * step) + 'px)';
    if (animate) {
      track.style.transition = '';
      track.style.transform = x;
    } else {
      track.style.transition = 'none';
      track.style.transform = x;
      void track.offsetHeight;
      track.style.transition = '';
    }
    updateDots();
  }

  function setPos(p, animate) { pos = p; paint(animate); }

  function go(i) {
    setPos(((i % N) + N) % N + 1, true);
    schedule();
  }

  function snapBack(target, after) {
    setPos(target, true);
    clearTimeout(snapTimer);
    snapTimer = setTimeout(function () {
      if (pos === target) { setPos(after, false); }
    }, 700);
  }

  function advance() {
    if (pos >= N) { snapBack(N + 1, 1); } else { setPos(pos + 1, true); }
  }

  function back() {
    if (pos <= 1) { snapBack(0, N); } else { setPos(pos - 1, true); }
  }

  /* Once the clone is in place, jump silently to the real slide it copies. */
  track.addEventListener('transitionend', function (e) {
    if (e.target !== track || e.propertyName !== 'transform') return;
    if (pos === N + 1) { clearTimeout(snapTimer); setPos(1, false); }
    else if (pos === 0) { clearTimeout(snapTimer); setPos(N, false); }
  });

  function clearAuto() {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
  }

  function schedule() {
    clearAuto();
    if (N < 2) return;
    autoTimer = setTimeout(function () {
      autoTimer = null;
      if (paused || document.hidden) { schedule(); return; }
      advance();
      schedule();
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
      if (btn.getAttribute('data-hero') === 'next') { advance(); } else { back(); }
      schedule();
    });
  });

  media.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { advance(); schedule(); }
    if (e.key === 'ArrowLeft') { back(); schedule(); }
  });

  var timer;
  window.addEventListener('resize', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { measure(); paint(false); }, 150);
  });

  measure();
  var m = /[?&]slide=(\d+)/.exec(location.search);
  pos = m ? Math.min(Math.max(parseInt(m[1], 10) - 1, 0), N - 1) + 1 : 1;
  paint(false);
  schedule();

  window.__heroCarousel = {
    go: go,
    autoMs: AUTO_MS,
    get index() { return realIndex(); },
    get pos() { return pos; },
    get paused() { return paused; },
    get step() { return step; }
  };
})();
