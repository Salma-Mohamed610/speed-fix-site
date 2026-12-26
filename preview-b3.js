/* Batch 3 preview — phones only: the Products categories appear as a plain
   text list inside the three-line menu, instead of the floating photo panel. */
(function () {
  function isPhone() { return window.matchMedia('(max-width:760px)').matches; }
  function init() {
    var li = document.querySelector('.nav-list > li.dropdown');
    if (!li || li.getAttribute('data-b3')) return;
    var link = li.querySelector('a');
    if (!link) return;
    var panel = document.querySelector('.products-panel');
    if (!panel) { setTimeout(init, 120); return; }
    var tiles = panel.querySelectorAll('.pp-tile');
    if (!tiles.length) { setTimeout(init, 120); return; }
    li.setAttribute('data-b3', '1');
    var ul = document.createElement('ul');
    ul.className = 'b3-cat-list';
    for (var i = 0; i < tiles.length; i++) {
      var t = tiles[i];
      var label = t.querySelector('.pp-label span');
      var a = t.getAttribute('href');
      if (!a) continue;
      var li2 = document.createElement('li');
      var a2 = document.createElement('a');
      a2.href = a;
      a2.textContent = label ? label.textContent : '';
      li2.appendChild(a2);
      ul.appendChild(li2);
    }
    li.appendChild(ul);
    link.addEventListener('click', function (e) {
      if (!isPhone()) return;
      e.preventDefault();
      e.stopPropagation();
      li.classList.toggle('b3-open');
      link.setAttribute('aria-expanded', li.classList.contains('b3-open') ? 'true' : 'false');
      panel.classList.remove('is-open');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
