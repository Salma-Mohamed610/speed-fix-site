/* ---- Quote form destination: change the two values below and nothing else ---- */
var QUOTE_FORM = {
  endpoint: 'https://formspree.io/f/mkjbgayo',   // form-submission service endpoint
  fallbackEmail: 'sales@speed-fix.com'                   // mailto fallback link if a send fails
};

/* ===== Entry splash: logo, the wordmark assembling, a light sweep, then the page =====
   TOTAL is the whole sequence in seconds. Change this one number to retime every stage. */
(function () {
  var TOTAL = 5;
  var KEY = 'sfSplashSeen';
  try {
    if (sessionStorage.getItem(KEY)) return;
    sessionStorage.setItem(KEY, '1');
  } catch (e) { return; }
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function t(x) { return (x * TOTAL).toFixed(2) + 's'; }
  function paint() {
    if (!document.body || document.getElementById('sf-splash')) return;
    var st = document.createElement('style');
    st.id = 'sf-splash-styles';
    st.textContent =
      '#sf-splash{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;' +
      'justify-content:center;background:#0f1f33;pointer-events:none;opacity:1;overflow:hidden;' +
      'transition:opacity ' + t(0.24) + ' ease}' +
      '#sf-splash.is-out{opacity:0}' +
      '#sf-splash .sf-logo{display:block;width:104px;height:auto;opacity:0;transform:scale(.96);' +
      'animation:sfLogoIn ' + t(0.08) + ' ease-out ' + t(0.01) + ' forwards}' +
      '#sf-splash .sf-word{display:flex;align-items:baseline;margin-top:14px;color:#fff;direction:ltr;' +
      'unicode-bidi:isolate;font:700 21px/1 "Archivo","Segoe UI",Arial,sans-serif;letter-spacing:.06em;' +
      'white-space:nowrap;opacity:0;' +
      'animation:sfWordIn ' + t(0.02) + ' linear ' + t(0.10) + ' forwards}' +
      '#sf-splash .sf-word span{display:inline-block;opacity:0}' +
      '#sf-splash .sf-l{transform:translateX(-52px);animation:sfInL ' + t(0.24) + ' cubic-bezier(.22,.61,.36,1) ' + t(0.10) + ' forwards}' +
      '#sf-splash .sf-r{transform:translateX(52px);animation:sfInR ' + t(0.24) + ' cubic-bezier(.22,.61,.36,1) ' + t(0.10) + ' forwards}' +
      '#sf-splash .sf-beam{position:absolute;top:28%;left:-25%;width:120px;height:44%;opacity:0;' +
      'background:linear-gradient(100deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.42) 48%,rgba(255,255,255,0) 100%);' +
      'transform:skewX(-18deg);animation:sfBeam ' + t(0.18) + ' ease-in-out ' + t(0.44) + '}' +
      '@keyframes sfLogoIn{to{opacity:1;transform:none}}' +
      '@keyframes sfWordIn{to{opacity:1}}' +
      '@keyframes sfInL{0%{opacity:0}18%{opacity:1}to{opacity:1;transform:none}}' +
      '@keyframes sfInR{0%{opacity:0}18%{opacity:1}to{opacity:1;transform:none}}' +
      '@keyframes sfBeam{0%{opacity:0;left:-25%}20%{opacity:1}100%{opacity:0;left:105%}}' +
      '#sf-splash .sf-drift{display:flex;flex-direction:column;align-items:center;transform-origin:50% 60%;' +
      'animation:sfDrift ' + t(0.42) + ' linear ' + t(0.44) + ' forwards}' +
      '@keyframes sfDrift{from{transform:scale(1)}to{transform:scale(1.03)}}' +
      '@media (max-width:520px){#sf-splash .sf-logo{width:84px}#sf-splash .sf-word{font-size:18px;margin-top:12px}}' +
      '#sf-splash.sf-static .sf-logo,#sf-splash.sf-static .sf-word,#sf-splash.sf-static .sf-word span' +
      '{opacity:1;transform:none;animation:none}' +
      '#sf-splash.sf-static .sf-beam{display:none}' +
      '#sf-splash.sf-static .sf-drift{animation:none}';
    document.head.appendChild(st);
    var el = document.createElement('div');
    el.id = 'sf-splash';
    el.setAttribute('aria-hidden', 'true');
    if (reduce) el.className = 'sf-static';
    el.innerHTML = '<div class="sf-drift">' +
      '<img class="sf-logo" src="images/logo.png" alt="">' +
      '<div class="sf-word"><span class="sf-l">Speed</span><span class="sf-r">-Fix</span></div>' +
      '</div><div class="sf-beam"></div>';
    document.body.appendChild(el);
    var hold = reduce ? Math.min(1200, TOTAL * 200) : TOTAL * 740;
    var gone = reduce ? Math.min(1700, TOTAL * 200 + 500) : TOTAL * 980 + 40;
    setTimeout(function () { el.classList.add('is-out'); }, hold);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, gone);
  }
  if (document.body) paint(); else document.addEventListener('DOMContentLoaded', paint);
})();


/* ===== Product card motion: pointer tilt with a travelling sheen, gentle float on touch ===== */
(function () {
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (mq && mq.matches) return;
  if (!document.querySelector('.product-card')) return;

  function ensureCss() {
    if (document.getElementById('sf-card-motion-css')) return;
    var st = document.createElement('style');
    st.id = 'sf-card-motion-css';
    st.textContent =
      '.product-card .product-image{position:relative;overflow:hidden;perspective:700px}' +
      '.product-card .product-image img{transform:translateZ(0) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--sc,1));' +
      'transition:transform .4s cubic-bezier(.22,.61,.36,1);backface-visibility:hidden}' +
      '.product-card.is-tilting .product-image img{transition:transform .1s linear}' +
      '.product-card .product-image::after{content:"";position:absolute;inset:-25%;pointer-events:none;opacity:0;' +
      'background:linear-gradient(105deg,rgba(255,255,255,0) 38%,rgba(255,255,255,.62) 50%,rgba(255,255,255,0) 62%);' +
      'transform:translateX(var(--sx,-70%));transition:opacity .35s ease,transform .6s ease}' +
      '.product-card.is-tilting .product-image::after{opacity:1}' +
      '@media (hover:none){' +
      '.product-card.is-live .product-image img{animation:sfFloat 6.5s ease-in-out infinite}' +
      '.product-card.is-live .product-image::after{animation:sfSheen 7.5s ease-in-out infinite}}' +
      '@keyframes sfFloat{0%,100%{transform:translateY(0) rotateX(0deg) rotateY(0deg) scale(1)}' +
      '50%{transform:translateY(-5px) rotateX(2deg) rotateY(-2deg) scale(1.02)}}' +
      '@keyframes sfSheen{0%,52%{opacity:0;transform:translateX(-70%)}64%{opacity:.85}' +
      '80%,100%{opacity:0;transform:translateX(70%)}}';
    document.head.appendChild(st);
  }
  ensureCss();

  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine) {
    var rects = new WeakMap();
    var card = null, frame = 0, px = 0, py = 0;
    function setCard(c) {
      if (card === c) return;
      if (card) { card.classList.remove('is-tilting'); card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); card.style.setProperty('--sc', '1'); }
      card = c;
      if (card) {
        card.classList.add('is-tilting');
        if (!rects.has(card)) rects.set(card, card.getBoundingClientRect());
      }
    }
    function apply() {
      frame = 0;
      if (!card) return;
      var r = rects.get(card);
      if (!r || !r.width) return;
      var cx = (px - r.left) / r.width - 0.5;
      var cy = (py - r.top) / r.height - 0.5;
      var ry = Math.max(-1, Math.min(1, cx)) * 7;
      var rx = -Math.max(-1, Math.min(1, cy)) * 6;
      card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
      card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
      card.style.setProperty('--sc', '1.04');
      card.style.setProperty('--sx', (cx * 120).toFixed(0) + '%');
    }
    document.addEventListener('pointerover', function (e) {
      var c = e.target.closest ? e.target.closest('.product-card') : null;
      if (c) { rects.delete(c); setCard(c); }
    }, { passive: true });
    document.addEventListener('pointermove', function (e) {
      if (!card) return;
      px = e.clientX; py = e.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    }, { passive: true });
    document.addEventListener('pointerout', function (e) {
      var c = e.target.closest ? e.target.closest('.product-card') : null;
      if (c && c === card) setCard(null);
    }, { passive: true });
    window.addEventListener('scroll', function () { if (card) rects.delete(card); }, { passive: true });
  } else if (window.IntersectionObserver) {
    var live = 0, MAX = 6;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var c = en.target;
        if (en.isIntersecting && live < MAX && !c.classList.contains('is-live')) {
          c.classList.add('is-live'); live++;
        } else if (!en.isIntersecting && c.classList.contains('is-live')) {
          c.classList.remove('is-live'); live--;
        }
      });
    }, { threshold: 0.6 });
    var cards = document.querySelectorAll('.product-card');
    for (var i = 0; i < cards.length; i++) io.observe(cards[i]);
  }
})();

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});


/* Contact form: section -> product cascade, both included in the email */
(function(){
  var AR = document.documentElement.lang === 'ar';
  function t(en, ar){ return AR ? ar : en; }
  var CATS = {
  "Fire Fighting": [
    "Clevis Hanger UL Listed",
    "Clevis Hanger With EPDM Lining",
    "Flat Top Hanger",
    "Swivl Hanger",
    "Riser Clamp",
    "Riser Clamp Four Bolt",
    "U Bolt",
    "U Bolt With Lining",
    "Vee Bottom Clevis Hanger",
    "Adjustable J Hanger",
    "Closed Spring Mount",
    "Open Spring Mount",
    "Inertia Base",
    "Light Welded Steel Bracket",
    "Wedge Anchor",
    "Drop In Anchor",
    "Threaded Rod",
    "Support Channel"
  ],
  "Plumbing": [
    "Pipe Clamp",
    "Pipe Clamp With EPDM Lining",
    "U Strap",
    "U Strap With Lining",
    "Two Bolt Pipe Clamp",
    "Two Bolt Pipe Clamp With Lining",
    "Three Bolt Pipe Clamp",
    "U Bolt",
    "U Bolt With Lining",
    "Suspension Clamp",
    "Yoke Clamp"
  ],
  "HVAC": [
    "Rubber Support",
    "Wood Support",
    "Offset Clamp",
    "Support Channel",
    "Rubber Inserts - RSI",
    "Adjustable Strut Bracket",
    "Light Welded Steel Bracket",
    "Clip For Light Bracket",
    "Light Duty Welded Bracket",
    "Side Beam Angle Clip",
    "U Bolt With Bracket Support",
    "Welded Beam Attachment",
    "Concrete Rod Attachment Plates",
    "Clevis Concrete Plate",
    "Single Lug Concrete Plate",
    "Suspension Clamp",
    "Yoke Clamp",
    "Closed Spring Mount",
    "Open Spring Mount",
    "Inertia Base",
    "Threaded Rod",
    "Drop In Anchor",
    "Wedge Anchor",
    "Spring Hanger",
    "Anti Vibration Pads",
    "Anti Vibration Mounts",
    "C-Clamp",
    "Beam Clamp",
    "Offset Hanger",
    "Hex Bolt DIN-933",
    "Cable Tray Bolt DIN-603",
    "Coupling Nut",
    "Hex Nut DIN-934",
    "Washer DIN-125",
    "Washer DIN-9021",
    "Pipe Insulation Saddle",
    "Rod Attachment Concrete Plate"
  ],
  "Anti Vibration / Seismic": [
    "Closed Spring Mount",
    "Open Spring Mount",
    "Double Spring Mount",
    "Anti Vibration Pads",
    "Metal Sandwich Pads",
    "Anti Vibration Mounts",
    "Inertia Base",
    "Spring Hanger",
    "Rubber Hanger",
    "Turret Mount",
    "Duct Mount",
    "Rubber Inserts - RSI"
  ],
  "Oil & Gas": [
    "Clevis Hanger UL Listed",
    "Swivl Hanger",
    "Riser Clamp",
    "U Strap",
    "U Strap With Lining",
    "U Bolt",
    "U Bolt With Lining",
    "Two Bolt Pipe Clamp",
    "Two Bolt Pipe Clamp With Lining",
    "Three Bolt Pipe Clamp",
    "Adjustable Roller Hanger",
    "Pipe Roller",
    "Pipe Roller Stand",
    "Pipe Roller Chair",
    "Rubber Inserts - RSI",
    "Offset Clamp",
    "Threaded Rod",
    "Support Channel",
    "C-Clamp",
    "Drop In Anchor",
    "Wedge Anchor",
    "Spring Hanger",
    "Open Spring Mount",
    "Closed Spring Mount",
    "Inertia Base",
    "Rubber Hanger",
    "Anti Vibration Pads",
    "Adjustable Pipe Saddle",
    "Beam Clamp"
  ],
  "Solar": [
    "Clevis Hanger UL Listed",
    "Clevis Hanger With EPDM Lining",
    "Flat Top Hanger",
    "Swivl Hanger",
    "Pipe Clamp",
    "Pipe Clamp With EPDM Lining",
    "Riser Clamp",
    "Spring Hanger",
    "Riser Clamp Four Bolt",
    "U Strap",
    "U Strap With Lining",
    "U Bolt",
    "U Bolt With Lining",
    "Offset Clamp",
    "C-Clamp",
    "Offset Hanger",
    "Two Bolt Pipe Clamp",
    "Two Bolt Pipe Clamp With Lining",
    "Three Bolt Pipe Clamp",
    "Beam Clamp"
  ],
  "Fixation System": [
    "Shield Anchor",
    "Drop In Anchor",
    "Wedge Anchor",
    "Hex Bolt DIN-933",
    "Hex Nut DIN-934",
    "Washer DIN-125",
    "Washer DIN-9021",
    "Coupling Nut",
    "Threaded Rod"
  ],
  "Accessories": [
    "Cable Tray Bolt DIN-603",
    "Cable Trunk",
    "Standard Cable Tray",
    "Horizontal X Connection",
    "Horizontal Tee Connection",
    "Horizontal Reducer Connection",
    "Horizontal Bend 90 Connection",
    "Horizontal Bend 45 Connection"
  ],
  "Engineering Services": []
};
  var s = document.getElementById('section');
  var p = document.getElementById('product');
  if (s && p) {
    s.addEventListener('change', function(){
      var list = CATS[s.value] || [];
      p.innerHTML = '';
      if (!s.value) {
        p.disabled = true;
        p.innerHTML = '<option value="">' + t('Select a section first','اختر القسم أولاً') + '</option>';
        return;
      }
      p.disabled = false;
      if (!list.length) {
        p.innerHTML = '<option value="General enquiry">' + t('General enquiry','استفسار عام') + '</option>';
        return;
      }
      var first = document.createElement('option');
      first.value = '';
      first.textContent = t('Select a product','اختر المنتج');
      p.appendChild(first);
      list.forEach(function(n){
        var o = document.createElement('option');
        o.value = n;
        o.textContent = n;
        p.appendChild(o);
      });
    });
  }
  var f = document.getElementById('quote-form');
  if (!f) return;

  var statusEl = document.getElementById('quote-status');
  var btn = document.getElementById('quote-submit');
  var fallback = document.getElementById('quote-fallback');

  function v(id){ var el = document.getElementById(id); return el ? el.value.trim() : ''; }

  function resetProduct(){
    if (!p) return;
    p.innerHTML = '<option value="">Select a section first</option>';
    p.disabled = true;
  }

  function show(kind, html){
    if (!statusEl) return;
    statusEl.className = 'form-status is-' + kind;
    statusEl.innerHTML = html;
    statusEl.hidden = false;
  }

  f.addEventListener('submit', function(ev){
    ev.preventDefault();

    var prod = v('product');
    var qty = v('quantity');
    var subject = 'Quote request - ' + v('section') +
      (prod && prod !== 'General enquiry' ? ' - ' + prod : '') +
      (qty ? ' - Qty ' + qty : '');

    var body = [
      'Name: ' + v('name'),
      'Company: ' + v('company'),
      'Phone: ' + v('phone'),
      'Email: ' + v('email'),
      'Section: ' + v('section'),
      'Product: ' + prod,
      'Quantity: ' + qty,
      '',
      'Project details:',
      v('message')
    ].join('\n');

    var mailto = 'mailto:' + QUOTE_FORM.fallbackEmail +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
    if (fallback) fallback.href = mailto;

    var data = new FormData();
    data.append('name', v('name'));
    data.append('company', v('company'));
    data.append('phone', v('phone'));
    data.append('email', v('email'));
    data.append('section', v('section'));
    data.append('product', prod);
    data.append('quantity', qty);
    data.append('message', v('message'));
    data.append('subject', subject);
    data.append('_subject', subject);

    var firstName = v('name').split(' ')[0];

    if (!QUOTE_FORM.endpoint) {
      window.location.href = mailto;
      return;
    }

    btn.disabled = true;
    btn.textContent = t('Sending...','جارٍ الإرسال...');
    show('info', t('Sending your request...','جارٍ إرسال طلبك...'));

    fetch(QUOTE_FORM.endpoint, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    })
      .then(function(res){
        return res.json().catch(function(){ return {}; }).then(function(json){
          return { ok: res.ok, json: json };
        });
      })
      .then(function(out){
        if (!out.ok) {
          var msg = out.json && out.json.errors && out.json.errors[0] && out.json.errors[0].message;
          throw new Error(msg || 'Submission failed');
        }
        f.reset();
        resetProduct();
        show('success', AR
          ? 'شكراً لك يا ' + firstName + '، تم إرسال طلب عرض السعر. سنعاود التواصل معك خلال يوم عمل واحد.'
          : 'Thanks, ' + firstName + '! Your quote request has been sent. ' +
            'We will get back to you within one business day.');
        statusEl.scrollIntoView({ block: 'nearest' });
      })
      .catch(function(){
        show('error', (AR
          ? 'تعذّر إرسال طلبك الآن. برجاء المحاولة بعد قليل، أو مراسلتنا مباشرة على '
          : 'Sorry, your request could not be sent just now. Please try again in a moment, ' +
            'or email us directly at ') + '<a href="' + mailto + '">' + QUOTE_FORM.fallbackEmail + '</a>.');
      })
      .then(function(){
        btn.disabled = false;
        btn.textContent = t('Send request','إرسال الطلب');
      });
  });
})();

/* Keep the footer copyright year current on every page */
(function () {
  var year = new Date().getFullYear();
  var nodes = document.querySelectorAll('.footer-bottom');
  for (var i = 0; i < nodes.length; i++) {
    nodes[i].innerHTML = nodes[i].innerHTML.replace(/(\u00a9|&copy;)\s*\d{4}/, '\u00a9 ' + year);
  }
})();

/* ===== Products panel: category photo tiles under the Products nav item ===== */
(function () {
  var CATS = [
    ['Fire Fighting Solution', 'fire-fighting.html', 'images/products/fire-fighting/clevis-hanger-ul-listed.jpg', 'حلول مكافحة الحريق'],
    ['Plumbing Solution', 'plumbing.html', 'images/products/plumbing/pipe-clamp-with-epdm-lining.jpg', 'حلول السباكة'],
    ['HVAC Solution', 'hvac.html', 'images/products/hvac/standard-base.svg', 'حلول التكييف والتهوية'],
    ['Anti Vibration / Seismic', 'anti-vibration.html', 'images/products/anti-vibration/closed-spring-mount.jpg', 'حلول مقاومة الاهتزاز والزلازل'],
    ['Oil & Gas Solution', 'oil-gas.html', 'images/products/oil-gas/beam-clamp.jpg', 'حلول النفط والغاز'],
    ['Solar Solution', 'solar.html', 'images/products/solar/offset-clamp.jpg', 'حلول الطاقة الشمسية'],
    ['Fixation System', 'fixation.html', 'images/products/fixation/shield-anchor.png', 'أنظمة التثبيت'],
    ['Accessories', 'accessories.html', 'images/products/accessories/coupling-nut.jpg', 'ملحقات']
  ];
  function build() {
    var dropdowns = document.querySelectorAll('.nav-list > li.dropdown');
    var li = null;
    for (var i = 0; i < dropdowns.length; i++) {
      var a = dropdowns[i].querySelector('a');
      if (a && /products/.test(a.getAttribute('href') || '')) { li = dropdowns[i]; break; }
    }
    if (!li || document.querySelector('.products-panel')) return;
    var header = document.querySelector('.header');
    var panel = document.createElement('div');
    panel.className = 'products-panel';
    panel.id = 'products-panel';
    panel.setAttribute('role', 'menu');
    panel.setAttribute('aria-label', 'Product categories');
    var panelAR = document.documentElement.lang === 'ar';
    var tiles = CATS.map(function (c) {
      var label = (panelAR && c[3]) ? c[3] : c[0];
      var href = panelAR ? c[1].replace('.html', '-ar.html') : c[1];
      return '<a class="pp-tile" role="menuitem" href="' + href + '">' +
        '<span class="pp-photo" style="background-image:url(\'' + c[2] + '\')"></span>' +
        '<span class="pp-label"><span>' + label + '</span><i>&#8592;</i></span></a>';
    }).join('');
    panel.innerHTML = '<div class="pp-inner"><p class="pp-kicker">' + (panelAR ? 'تصفّح حسب القسم' : 'Browse by category') + '</p><div class="pp-grid">' + tiles + '</div></div>';
    document.body.appendChild(panel);

    var link = li.querySelector('a');
    link.setAttribute('aria-haspopup', 'true');
    link.setAttribute('aria-expanded', 'false');
    link.setAttribute('aria-controls', 'products-panel');
    link.classList.add('pp-link');

    if (!document.getElementById('pp-styles')) {
      var st = document.createElement('style');
      st.id = 'pp-styles';
      st.textContent = '.nav-list > li.dropdown{display:flex;align-items:center}' +
        '.pp-toggle{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;padding:0;margin-inline-start:4px;background:transparent;border:0;border-radius:4px;color:#fff;cursor:pointer;flex:none}' +
        '.pp-toggle:hover,.pp-toggle:focus-visible{background:rgba(255,255,255,.18);outline:none}' +
        '.pp-chevron{display:block;width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translate(-1px,-1px);transition:transform .2s ease}' +
        '.pp-toggle[aria-expanded="true"] .pp-chevron{transform:rotate(-135deg) translate(-1px,-1px)}';
      document.head.appendChild(st);
    }
    var isAR = document.documentElement.lang === 'ar';
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'pp-toggle';
    toggle.setAttribute('aria-controls', 'products-panel');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', isAR ? 'فتح قائمة المنتجات وتثبيتها' : 'Open the products menu and keep it open');
    toggle.setAttribute('title', isAR ? 'فتح القائمة وتثبيتها' : 'Open menu and pin it');
    toggle.innerHTML = '<span class="pp-chevron" aria-hidden="true"></span>';
    link.parentNode.insertBefore(toggle, link.nextSibling);

    var pinned = false;
    function place() {
      var h = header ? header.getBoundingClientRect().height : 72;
      panel.style.top = Math.round(h) + 'px';
    }
    function setState(on) {
      panel.classList.toggle('is-open', on);
      link.setAttribute('aria-expanded', on ? 'true' : 'false');
      toggle.setAttribute('aria-expanded', on ? 'true' : 'false');
    }
    function open() { place(); setState(true); }
    function close() { pinned = false; setState(false); }
    function isOpen() { return panel.classList.contains('is-open'); }

    li.addEventListener('mouseenter', function () { if (!pinned) open(); });
    li.addEventListener('mouseleave', function () {
      setTimeout(function () {
        if (!pinned && !panel.matches(':hover') && !li.matches(':hover')) setState(false);
      }, 140);
    });
    panel.addEventListener('mouseleave', function () {
      setTimeout(function () { if (!pinned && !li.matches(':hover')) setState(false); }, 140);
    });

    toggle.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      pinned = !pinned;
      if (pinned) { open(); } else { setState(false); }
    });
    link.addEventListener('focus', function () { if (!pinned) open(); });
    li.addEventListener('focusout', function (e) {
      if (!pinned && !li.contains(e.relatedTarget) && !panel.contains(e.relatedTarget)) setState(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { close(); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (isOpen() && !li.contains(e.target) && !panel.contains(e.target)) close();
    });
    window.addEventListener('resize', function () { if (isOpen()) place(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();

/* ===== Arabic switch on the English pages ===== */
(function () {
  if (document.documentElement.lang === 'ar') return;
  var header = document.querySelector('.header .header-container') || document.querySelector('.header');
  if (!header || document.querySelector('.lang-switch')) return;
  var file = (location.pathname.split('/').pop() || 'index.html').replace('.html', '');
  if (/-ar$/.test(file)) return;
  var a = document.createElement('a');
  a.className = 'lang-switch';
  a.href = file + '-ar.html';
  a.setAttribute('hreflang', 'ar');
  a.setAttribute('lang', 'ar');
  a.setAttribute('aria-label', 'النسخة العربية');
  a.textContent = 'AR';
  var menu = header.querySelector('.menu-toggle');
  if (menu && menu.parentNode) menu.parentNode.insertBefore(a, menu);
  else header.appendChild(a);
})();

/* ===== Products is a plain link: the photo panel replaces the dropdown ===== */
(function () {
  var lis = document.querySelectorAll('.nav-list > li.dropdown');
  for (var i = 0; i < lis.length; i++) {
    var a = lis[i].querySelector('a');
    if (!a || !/products/.test(a.getAttribute('href') || '')) continue;
    var menu = lis[i].querySelector('.dropdown-menu');
    if (menu && menu.parentNode) menu.parentNode.removeChild(menu);
    lis[i].classList.add('nav-dropdown-removed');
    a.removeAttribute('aria-haspopup');
  }
})();
