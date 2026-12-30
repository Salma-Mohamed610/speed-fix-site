/* ---- Quote form destination: change the two values below and nothing else ---- */
var QUOTE_FORM = {
  endpoint: 'https://formspree.io/f/mkjbgayo',   // form-submission service endpoint
  fallbackEmail: 'sales@speed-fix.com'                   // mailto fallback link if a send fails
};

/* ===== Entry splash: logo, the wordmark assembling, a light sweep, then the page =====
   TOTAL is the whole sequence in seconds. Change this one number to retime every stage. */
(function () {
  var TOTAL = 4;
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
    ['Pipe Hangers', 'section-pipe-hangers.html', 'images/sections-2027/pipe-hangers.jpg', 'علاقات المواسير'],
    ['Pipe Clamps', 'section-pipe-clamps.html', 'images/sections-2027/pipe-clamps.jpg', 'كلامبات المواسير'],
    ['U-Clamps', 'section-u-clamps.html', 'images/sections-2027/u-clamps.jpg', 'كلامبات U'],
    ['Beam Clamps', 'section-beam-clamps.html', 'images/sections-2027/beam-clamps.jpg', 'كلامبات الكمرات'],
    ['Rubber & Wood Supports', 'section-rubber-wood-supports.html', 'images/sections-2027/rubber-wood-supports.jpg', 'قواعد مطاطية وخشبية'],
    ['Braces', 'section-braces.html', 'images/sections-2027/braces.jpg', 'تدعيمات'],
    ['Pipe Rollers & Insulation', 'section-pipe-rollers.html', 'images/sections-2027/pipe-rollers.jpg', 'بكرات المواسير والعزل'],
    ['Pipe Saddles', 'section-pipe-saddles.html', 'images/sections-2027/pipe-saddles.jpg', 'سروج المواسير'],
    ['Channel Supports', 'section-channel-supports.html', 'images/sections-2027/channel-supports.jpg', 'دعامات القنوات'],
    ['Brackets', 'section-brackets.html', 'images/sections-2027/brackets.jpg', 'الكوابيل'],
    ['Anti-Vibration', 'section-anti-vibration.html', 'images/sections-2027/anti-vibration.jpg', 'مضادات الاهتزاز'],
    ['Fasteners', 'section-fasteners.html', 'images/sections-2027/fasteners.jpg', 'أدوات التثبيت']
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
    panel.setAttribute('aria-label', 'Product sections');
    var panelAR = document.documentElement.lang === 'ar';
    var tiles = CATS.map(function (c) {
      var label = (panelAR && c[3]) ? c[3] : c[0];
      var href = panelAR ? c[1].replace('.html', '-ar.html') : c[1];
      return '<a class="pp-tile" role="menuitem" href="' + href + '">' +
        '<span class="pp-photo" style="background-image:url(\'' + c[2] + '\')"></span>' +
        '<span class="pp-label"><span>' + label + '</span><i>&#8592;</i></span></a>';
    }).join('');
    panel.innerHTML = '<div class="pp-inner"><p class="pp-kicker">' + (panelAR ? 'تصفّح حسب القسم' : 'Browse by section') + '</p><div class="pp-grid">' + tiles + '</div></div>';
    document.body.appendChild(panel);

    /* Phones: the Products menu becomes a plain text list of the same sections. */
    var list = document.createElement('ul');
    list.className = 'pp-list';
    list.innerHTML = CATS.map(function (c) {
      var label = (panelAR && c[3]) ? c[3] : c[0];
      var href = panelAR ? c[1].replace('.html', '-ar.html') : c[1];
      return '<li><a href="' + href + '">' + label + '</a></li>';
    }).join('');
    li.appendChild(list);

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
        '.pp-toggle[aria-expanded="true"] .pp-chevron{transform:rotate(-135deg) translate(-1px,-1px)}' +
        '.products-panel{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;max-height:calc(100vh - 80px)}' +
        '.pp-list{display:none;list-style:none;margin:0;padding:0}' +
        '@media (max-width:1150px){' +
          '.nav-list > li.dropdown{display:block}' +
          '.pp-list{display:block;padding:2px 0 10px 12px}' +
          '[dir="rtl"] .pp-list{padding:2px 12px 10px 0}' +
          '.pp-list a{display:block;padding:9px 0;color:#fff;font-size:15px;line-height:1.3;border-bottom:1px solid rgba(255,255,255,.1)}' +
          '.pp-list li:last-child a{border-bottom:0}' +
          '.products-panel{display:none !important}' +
          '.pp-toggle{display:none !important}' +
        '}';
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
      var vh = window.innerHeight || document.documentElement.clientHeight || 0;
      if (vh) panel.style.maxHeight = Math.max(160, Math.round(vh - h - 1)) + 'px';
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

/* ===== Ask for Catalogue: one request button in the page hero of the products
   page and every category page (English and Arabic). Destination is the same
   pair of values the quote form uses (QUOTE_FORM at the top of this file), so
   switching it later is one edit. */
(function () {
  var AR = document.documentElement.lang === 'ar';
  function t(en, ar) { return AR ? ar : en; }
  /* Required-field label: the asterisk sits before the name in Arabic, after it in English. */
  function req(en, ar) { return AR ? '* ' + ar : en + ' *'; }

  var SECTORS = [
    ['Fire Fighting', 'حلول مكافحة الحريق'],
    ['Plumbing', 'حلول السباكة'],
    ['HVAC', 'حلول التكييف والتهوية'],
    ['Anti Vibration / Seismic', 'حلول مقاومة الاهتزاز والزلازل'],
    ['Oil & Gas', 'حلول النفط والغاز'],
    ['Solar', 'حلول الطاقة الشمسية'],
    ['Fixation', 'أنظمة التثبيت'],
    ['Accessories', 'ملحقات'],
    ['Other', 'أخرى']
  ];

  var CSS = '' +
    '.sf-cat-hero{margin-top:18px}' +
    '.sf-cat-overlay{position:fixed;inset:0;z-index:3000;display:flex;align-items:center;justify-content:center;' +
    'padding:16px;background:rgba(6,14,23,.62);opacity:0;visibility:hidden;transition:opacity .18s ease,visibility .18s}' +
    '.sf-cat-overlay.is-open{opacity:1;visibility:visible}' +
    '.sf-cat-modal{position:relative;width:100%;max-width:520px;max-height:calc(100vh - 32px);overflow-y:auto;' +
    '-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:#fff;border-radius:6px;' +
    'box-shadow:0 30px 60px rgba(6,14,23,.35);padding:26px 24px 22px;transform:translateY(8px);transition:transform .18s ease}' +
    '.sf-cat-overlay.is-open .sf-cat-modal{transform:none}' +
    '.sf-cat-close{position:absolute;top:10px;inset-inline-end:10px;width:36px;height:36px;border:0;background:transparent;' +
    'font-size:22px;line-height:1;color:#6b7280;cursor:pointer;border-radius:4px}' +
    '.sf-cat-close:hover,.sf-cat-close:focus-visible{background:var(--bg);outline:none}' +
    '.sf-cat-modal h2{font-size:22px;line-height:1.25;margin:0 0 22px;padding-inline-end:36px;color:var(--navy)}' +
    '.sf-cat-form label{display:block;margin-bottom:12px;font-size:13px;font-weight:600;color:var(--navy)}' +
    '.sf-cat-form input,.sf-cat-form select,.sf-cat-form textarea{display:block;width:100%;margin-top:6px;' +
    'min-height:44px;padding:10px 12px;font:400 15px/1.4 "Archivo",Arial,sans-serif;color:var(--navy);' +
    'background:#fff;border:1.5px solid var(--line);border-radius:4px}' +
    '.sf-cat-form textarea{min-height:64px;resize:vertical}' +
    '.sf-cat-form input:focus,.sf-cat-form select:focus,.sf-cat-form textarea:focus{outline:none;border-color:var(--navy)}' +
    '.sf-cat-form [aria-invalid="true"]{border-color:#c0392b}' +
    '.sf-cat-err{display:block;margin-top:4px;font-size:12px;font-weight:600;color:#c0392b}' +
    '.sf-cat-form .btn{width:100%;margin-top:6px}' +
    '.sf-cat-status{margin:0 0 12px;padding:10px 12px;font-size:13px;border-radius:4px}' +
    '.sf-cat-status.is-info{background:var(--bg);color:var(--text)}' +
    '.sf-cat-status.is-error{background:#fdecea;color:#a02c1f}' +
    '.sf-cat-status.is-success{background:#eaf5ec;color:#1d6b33}' +
    '.sf-cat-status a{text-decoration:underline;font-weight:600}' +
    '.sf-cat-done{text-align:center;padding:10px 4px 4px}' +
    '.sf-cat-done h2{margin-bottom:10px}' +
    '.sf-cat-done p{margin:0 0 18px;color:var(--text)}' +
    '.sf-cat-done .sf-cat-tick{display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;' +
    'margin-bottom:14px;border-radius:50%;background:#eaf5ec;color:#1d6b33;font-size:24px}' +
    'body.sf-cat-locked{overflow:hidden}' +
    '@media (max-width:520px){.sf-cat-modal{padding:22px 16px 18px;max-height:calc(100vh - 16px)}' +
    '.sf-cat-overlay{padding:8px}.sf-cat-modal h2{font-size:19px}}';

  function addCss() {
    if (document.getElementById('sf-cat-css')) return;
    var st = document.createElement('style');
    st.id = 'sf-cat-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function pageCategory() {
    var h1 = document.querySelector('.page-hero h1, .hero h1');
    var txt = h1 ? h1.textContent.trim() : '';
    if (!txt) return document.title.split('|')[0].trim();
    return txt;
  }

  function openModal(source, product) {
    var overlay = ensureModal();
    overlay._source = source;
    overlay._product = product || '';
    var form = overlay.querySelector('.sf-cat-form');
    form.reset();
    form.hidden = false;
    overlay.querySelector('.sf-cat-done').hidden = true;
    overlay.querySelector('.sf-cat-status').hidden = true;
    clearErrors(form);
    overlay.classList.add('is-open');
    overlay.hidden = false;
    document.body.classList.add('sf-cat-locked');
    overlay._opener = document.activeElement;
    setTimeout(function () {
      var first = form.querySelector('input[name="name"]');
      if (first) first.focus();
    }, 60);
  }

  function closeModal() {
    var overlay = document.getElementById('sf-cat-overlay');
    if (!overlay) return;
    overlay.classList.remove('is-open');
    document.body.classList.remove('sf-cat-locked');
    setTimeout(function () { overlay.hidden = true; }, 180);
    if (overlay._opener && overlay._opener.focus) overlay._opener.focus();
  }

  function clearErrors(form) {
    Array.prototype.forEach.call(form.querySelectorAll('.sf-cat-err'), function (e) { e.remove(); });
    Array.prototype.forEach.call(form.querySelectorAll('[aria-invalid]'), function (e) { e.removeAttribute('aria-invalid'); });
  }

  function fieldError(input, msg) {
    input.setAttribute('aria-invalid', 'true');
    var span = document.createElement('span');
    span.className = 'sf-cat-err';
    span.textContent = msg;
    input.parentNode.appendChild(span);
  }

  // Accepts Egyptian numbers as 01xxxxxxxxx, 1xxxxxxxxx, +201xxxxxxxxx,
  // 00201xxxxxxxxx, with spaces, dashes or brackets, and landlines with an area code.
  function normalisePhone(raw) {
    var v = (raw || '').replace(/[^\d+]/g, '');
    if (!v) return '';
    if (v.indexOf('00') === 0) v = '+' + v.slice(2);
    if (v.indexOf('+') === 0) {
      if (v.indexOf('+20') === 0) v = v.slice(3);
      else return '';
    }
    if (v.charAt(0) === '0') v = v.slice(1);
    if (!/^(1[0125]\d{8}|[2-9]\d{7,8})$/.test(v)) return '';
    return '+20' + v;
  }

  function ensureModal() {
    var existing = document.getElementById('sf-cat-overlay');
    if (existing) return existing;

    var sectors = SECTORS.map(function (s) {
      return '<option value="' + s[0] + '">' + (AR ? s[1] : s[0]) + '</option>';
    }).join('');

    var overlay = document.createElement('div');
    overlay.className = 'sf-cat-overlay';
    overlay.id = 'sf-cat-overlay';
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="sf-cat-modal" role="dialog" aria-modal="true" aria-labelledby="sf-cat-title">' +
        '<button type="button" class="sf-cat-close" aria-label="' + t('Close', 'إغلاق') + '">&times;</button>' +
        '<h2 id="sf-cat-title">' + t('Ask for Catalogue', 'اطلب الكتالوج') + '</h2>' +
        '<form class="sf-cat-form" novalidate>' +
          '<div class="sf-cat-status" role="status" aria-live="polite" hidden></div>' +
          '<label>' + req('Name', 'الاسم') +
            '<input type="text" name="name" autocomplete="name" required></label>' +
          '<label>' + req('Company', 'اسم الشركة') +
            '<input type="text" name="company" autocomplete="organization" required></label>' +
          '<label>' + req('Phone', 'رقم التليفون') +
            '<input type="tel" name="phone" inputmode="tel" autocomplete="tel" required></label>' +
          '<label>' + req('Project field', 'مجال المشروع') +
            '<select name="sector" required><option value="">' + t('Select a field', 'اختر المجال') + '</option>' + sectors + '</select></label>' +
          '<label>' + t('Project name', 'اسم المشروع') +
            '<input type="text" name="project"></label>' +
          '<button type="submit" class="btn btn-primary">' + t('Send request', 'إرسال الطلب') + '</button>' +
        '</form>' +
        '<div class="sf-cat-done" hidden>' +
          '<div class="sf-cat-tick">&#10003;</div>' +
          '<h2>' + t('Request sent', 'تم إرسال الطلب') + '</h2>' +
          '<p class="sf-cat-done-text"></p>' +
          '<button type="button" class="btn btn-primary sf-cat-again">' + t('Close', 'إغلاق') + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);

    overlay.querySelector('.sf-cat-close').addEventListener('click', closeModal);
    overlay.querySelector('.sf-cat-again').addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', function (e) {
      if (overlay.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key === 'Tab') {
        var f = overlay.querySelectorAll('button, input, select, textarea, a[href]');
        var list = Array.prototype.filter.call(f, function (el) { return !el.disabled && el.offsetParent !== null; });
        if (!list.length) return;
        var first = list[0], last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    var form = overlay.querySelector('.sf-cat-form');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      submit(overlay, form);
    });
    return overlay;
  }

  function status(overlay, kind, html) {
    var el = overlay.querySelector('.sf-cat-status');
    el.className = 'sf-cat-status is-' + kind;
    el.innerHTML = html;
    el.hidden = false;
  }

  function submit(overlay, form) {
    clearErrors(form);
    var name = form.name.value.trim();
    var company = form.company.value.trim();
    var phoneRaw = form.phone.value.trim();
    var sector = form.sector.value;
    var project = form.project.value.trim();

    var bad = false;
    if (!name) { fieldError(form.name, t('Please enter your name.', 'برجاء إدخال الاسم.')); bad = true; }
    if (!company) { fieldError(form.company, t('Please enter your company.', 'برجاء إدخال اسم الشركة.')); bad = true; }
    var phone = normalisePhone(phoneRaw);
    if (!phone) { fieldError(form.phone, t('Enter an Egyptian phone number, for example 01012345678.', 'أدخل رقم تليفون مصري، مثال 01012345678.')); bad = true; }
    if (!sector) { fieldError(form.sector, t('Please choose the project field.', 'برجاء اختيار مجال المشروع.')); bad = true; }
    if (bad) {
      var firstBad = form.querySelector('[aria-invalid="true"]');
      if (firstBad) firstBad.focus();
      return;
    }

    var source = overlay._source || '';
    var product = overlay._product || '';
    var subject = 'Catalogue request - ' + source + (product ? ' - ' + product : '');

    var body = [
      'Catalogue request',
      'Name: ' + name,
      'Company: ' + company,
      'Phone: ' + phone + (phone !== phoneRaw ? ' (' + phoneRaw + ')' : ''),
      'Project field: ' + sector,
      'Project name: ' + project,
      'Came from: ' + source + (product ? ' - ' + product : ''),
      'Page: ' + location.href
    ].join('\n');

    var mailto = 'mailto:' + QUOTE_FORM.fallbackEmail +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    var data = new FormData();
    data.append('name', name);
    data.append('company', company);
    data.append('phone', phone);
    data.append('project_field', sector);
    data.append('project', project);
    data.append('request_type', 'Catalogue request');
    data.append('came_from', source);
    data.append('product', product);
    data.append('page', location.href);
    data.append('message', body);
    data.append('subject', subject);
    data.append('_subject', subject);

    var btn = form.querySelector('button[type="submit"]');
    var btnLabel = btn.textContent;
    btn.disabled = true;
    btn.textContent = t('Sending...', 'جارٍ الإرسال...');
    status(overlay, 'info', t('Sending your request...', 'جارٍ إرسال طلبك...'));

    if (!QUOTE_FORM.endpoint) { window.location.href = mailto; return; }

    fetch(QUOTE_FORM.endpoint, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (json) { return { ok: res.ok, json: json }; });
      })
      .then(function (out) {
        if (!out.ok) {
          var msg = out.json && out.json.errors && out.json.errors[0] && out.json.errors[0].message;
          throw new Error(msg || 'Submission failed');
        }
        var first = name.split(' ')[0];
        form.hidden = true;
        var done = overlay.querySelector('.sf-cat-done');
        done.querySelector('.sf-cat-done-text').textContent = AR
          ? 'شكراً ' + first + '، وصلنا طلب الكتالوج وهنرجع لك في أقرب وقت.'
          : 'Thanks, ' + first + '! We have your catalogue request and will be in touch shortly.';
        done.hidden = false;
        var again = done.querySelector('.sf-cat-again');
        if (again) again.focus();
      })
      .catch(function () {
        status(overlay, 'error', (AR
          ? 'تعذّر إرسال الطلب الآن. برجاء المحاولة بعد قليل، أو راسلنا على '
          : 'Sorry, the request could not be sent just now. Please try again in a moment, or email us at ') +
          '<a href="' + mailto + '">' + QUOTE_FORM.fallbackEmail + '</a>.');
      })
      .then(function () {
        btn.disabled = false;
        btn.textContent = btnLabel;
      });
  }

  /* Products page plus the eight product category pages, English and Arabic.
     Nothing else on the site gets the button. */
  var CATALOGUE_PAGES = ['products', 'fixation', 'plumbing', 'hvac', 'fire-fighting',
    'anti-vibration', 'oil-gas', 'solar', 'accessories',
    'section-pipe-hangers', 'section-pipe-clamps', 'section-u-clamps', 'section-beam-clamps', 'section-rubber-wood-supports', 'section-braces', 'section-pipe-rollers', 'section-pipe-saddles', 'section-channel-supports', 'section-brackets', 'section-anti-vibration', 'section-fasteners'];

  function isCataloguePage() {
    var slug = (location.pathname.split('/').pop() || '').replace(/\.html$/i, '').replace(/-ar$/i, '');
    return CATALOGUE_PAGES.indexOf(slug) !== -1;
  }

  function buildButtons() {
    if (!isCataloguePage()) return;
    var hero = document.querySelector('.page-hero .container');
    if (!hero) return;
    var hb = document.createElement('button');
    hb.type = 'button';
    hb.className = 'btn btn-primary sf-cat-hero';
    hb.textContent = t('Ask for Catalogue', 'اطلب الكتالوج');
    hb.addEventListener('click', function () { openModal(pageCategory(), ''); });
    hero.appendChild(hb);
  }

  /* Product pages: the "Ask for Catalogue" button that sits under the product
     video opens this form, not the quote page it used to link to. */
  function productContext() {
    var crumb = document.querySelector('.pdp-crumb a');
    var h1 = document.querySelector('.page-hero h1, .hero h1, h1');
    var source = crumb ? crumb.textContent.replace(/^\s*(Back to|رجوع إلى)\s*/i, '').trim() : pageCategory();
    var product = h1 ? h1.textContent.trim() : '';
    return { source: source || pageCategory(), product: product };
  }

  function bindProductCatalogue() {
    var links = document.querySelectorAll('a.pdp-catalogue');
    if (!links.length) return;
    Array.prototype.forEach.call(links, function (a) {
      a.setAttribute('href', '#');
      a.setAttribute('role', 'button');
    });
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a.pdp-catalogue') : null;
      if (!a) return;
      e.preventDefault();
      var c = productContext();
      openModal(c.source, c.product);
    });
  }

  function init() {
    addCss();
    buildButtons();
    bindProductCatalogue();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* Datasheet (PDF) links always open in their own tab, never inside the page */
(function () {
  function mark() {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var h = a.getAttribute('href') || '';
      if (!/\.pdf($|[?#])/i.test(h)) continue;
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mark);
  else mark();
})();

/* ===== Site search: the magnifier in the header opens a panel that searches
   products, sections and pages. The list itself comes from js/search-index.js,
   which is built from the site's own pages, so nothing is kept in two places. ===== */
(function () {
  var AR = (document.documentElement.lang || '').toLowerCase().indexOf('ar') === 0;
  var TXT = AR ? {
    open: '\u0628\u062d\u062b',
    placeholder: '\u0627\u0628\u062d\u062b \u0639\u0646 \u0645\u0646\u062a\u062c \u0623\u0648 \u0642\u0633\u0645 \u0623\u0648 \u0635\u0641\u062d\u0629\u2026',
    close: '\u0625\u063a\u0644\u0627\u0642',
    sections: '\u0627\u0644\u0623\u0642\u0633\u0627\u0645',
    products: '\u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a',
    pages: '\u0627\u0644\u0635\u0641\u062d\u0627\u062a',
    noresults: '\u0644\u0627 \u062a\u0648\u062c\u062f \u0646\u062a\u0627\u0626\u062c \u0644\u0640',
    nothing: '\u0644\u0627 \u062a\u0648\u062c\u062f \u0646\u062a\u0627\u0626\u062c',
    unavailable: '\u0627\u0644\u0628\u062d\u062b \u063a\u064a\u0631 \u0645\u062a\u0627\u062d \u062d\u0627\u0644\u064a\u064b\u0627',
    loading: '\u062c\u0627\u0631\u064d \u0627\u0644\u0628\u062d\u062b\u2026',
    move: '\u0644\u0644\u062a\u0646\u0642\u0644',
    openKey: '\u0644\u0644\u0641\u062a\u062d',
    closeKey: '\u0644\u0644\u0625\u063a\u0644\u0627\u0642',
    unit: '\u0645\u0646\u062a\u062c',
    catalogue: '\u0643\u062a\u0627\u0644\u0648\u062c \u0635.',
    page: '\u0635\u0641\u062d\u0629'
  } : {
    open: 'Search',
    placeholder: 'Search products, sections, pages\u2026',
    close: 'Close',
    sections: 'Sections',
    products: 'Products',
    pages: 'Pages',
    noresults: 'No results for',
    nothing: 'No results',
    unavailable: 'Search is unavailable right now',
    loading: 'Searching\u2026',
    move: 'to move',
    openKey: 'to open',
    closeKey: 'to close',
    unit: 'products',
    catalogue: 'Catalogue p.',
    page: 'Page'
  };

  var HEADINGS = { section: TXT.sections, product: TXT.products, page: TXT.pages };
  var KIND_ORDER = ['section', 'product', 'page'];
  var INDEX_URL = 'js/search-index.js?v=1';

  var entries = null, failed = false, loading = false, waiting = [];
  var ui = null, hits = [], active = -1;

  /* ---------- text ---------- */
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/\u0624/g, '\u0648')
      .replace(/\u0626/g, '\u064A')
      .replace(/[^0-9a-z\u0600-\u06FF]+/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function tight(s) { return norm(s).replace(/ /g, ''); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- index ---------- */
  function prepare() {
    entries = (window.SF_SEARCH_INDEX && window.SF_SEARCH_INDEX.entries) || [];
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i];
      e._label = AR ? (e.a || e.n) : e.n;
      e._name = norm(e._label);
      e._code = tight(e.c);
      e._hay = norm([e.n, e.a, e.s, e.sa, e.c, e.d, e.da].join(' '));
      e._desc = norm(AR ? (e.da || e.d) : e.d);
      e._descText = AR ? (e.da || e.d || '') : (e.d || '');
      e._url = AR ? (e.v || e.u) : e.u;
    }
  }
  function loadIndex(cb) {
    if (entries) { cb(); return; }
    if (failed) { cb(); return; }
    waiting.push(cb);
    if (loading) return;
    loading = true;
    var s = document.createElement('script');
    s.src = INDEX_URL;
    s.async = true;
    s.onload = function () {
      loading = false;
      if (!window.SF_SEARCH_INDEX) { failed = true; }
      else { prepare(); }
      flush();
    };
    s.onerror = function () { loading = false; failed = true; flush(); };
    document.head.appendChild(s);
  }
  function flush() {
    var w = waiting; waiting = [];
    for (var i = 0; i < w.length; i++) { w[i](); }
  }

  /* ---------- matching ---------- */
  function score(e, toks, whole) {
    var total = 0;
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i], best = 0;
      if (e._code) {
        if (e._code === t) best = 110;
        else if (e._code.indexOf(t) === 0) best = 95;
        else if (e._code.indexOf(t) > 0) best = 80;
      }
      if (e._name.indexOf(t) === 0) best = Math.max(best, 70);
      else if ((' ' + e._name).indexOf(' ' + t) >= 0) best = Math.max(best, 62);
      else if (e._name.indexOf(t) >= 0) best = Math.max(best, 52);
      if (!best && e._hay.indexOf(t) >= 0) best = 30;
      if (!best) return 0;
      total += best;
    }
    if (whole && e._code && e._code === whole) total += 130;
    if (norm(whole) === e._name) total += 70;
    return total;
  }
  function search(q) {
    var nq = norm(q);
    if (!nq || !entries) return null;
    var toks = nq.split(' '), whole = tight(q), out = [];
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i], s = score(e, toks, whole);
      if (s) out.push({ e: e, s: s });
    }
    out.sort(function (a, b) { return b.s - a.s || a.e._name.length - b.e._name.length; });
    return out;
  }

  /* ---------- rendering ---------- */
  function highlight(text, q) {
    var frag = document.createDocumentFragment();
    var toks = norm(q).split(' ').filter(Boolean), low = text.toLowerCase(), marks = [];
    for (var i = 0; i < toks.length; i++) {
      var from = 0, at;
      while ((at = low.indexOf(toks[i], from)) >= 0) {
        marks.push([at, at + toks[i].length]);
        from = at + toks[i].length;
        if (marks.length > 30) break;
      }
    }
    if (!marks.length) { frag.appendChild(document.createTextNode(text)); return frag; }
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [];
    for (var j = 0; j < marks.length; j++) {
      var last = merged[merged.length - 1];
      if (last && marks[j][0] <= last[1]) last[1] = Math.max(last[1], marks[j][1]);
      else merged.push([marks[j][0], marks[j][1]]);
    }
    var pos = 0;
    for (var k = 0; k < merged.length; k++) {
      if (merged[k][0] > pos) frag.appendChild(document.createTextNode(text.slice(pos, merged[k][0])));
      var mk = document.createElement('mark');
      mk.textContent = text.slice(merged[k][0], merged[k][1]);
      frag.appendChild(mk);
      pos = merged[k][1];
    }
    if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
    return frag;
  }
  function metaNode(e) {
    var parts = [];
    if (e.k === 'product') {
      var sec = AR ? e.sa : e.s;
      if (sec) parts.push({ t: sec });
      if (e.c) parts.push({ t: e.c, ltr: true });
    } else if (e.k === 'section') {
      if (e.pc) parts.push({ t: e.pc + ' ' + TXT.unit });
      if (e.pp) parts.push({ t: TXT.catalogue + ' ' + e.pp });
    }
    var wrap = el('span', 'sf-search-meta');
    for (var i = 0; i < parts.length; i++) {
      if (i) wrap.appendChild(document.createTextNode(' \u00b7 '));
      var sp = el('span', null, parts[i].t);
      if (parts[i].ltr) { sp.setAttribute('dir', 'ltr'); sp.style.unicodeBidi = 'isolate'; }
      wrap.appendChild(sp);
    }
    return wrap;
  }
  function descNode(e, q) {
    var txt = e._descText || '';
    if (!txt) return null;
    var low = txt.toLowerCase(), toks = norm(q).split(' '), at = -1;
    for (var i = 0; i < toks.length; i++) {
      var k = low.indexOf(toks[i]);
      if (k >= 0 && (at < 0 || k < at)) at = k;
    }
    if (at > 40) {
      var from = at - 36, gap = txt.lastIndexOf(' ', from);
      if (gap > 0) from = gap + 1;
      txt = '\u2026' + txt.slice(from);
    }
    var sp = el('span', 'sf-search-desc');
    sp.appendChild(highlight(txt, q));
    return sp;
  }
  function row(e, q) {
    var a = el('a', 'sf-search-hit');
    a.href = e._url;
    var th = el('span', 'sf-search-thumb');
    if (e.i) {
      var img = document.createElement('img');
      img.src = e.i; img.alt = ''; img.loading = 'lazy';
      th.appendChild(img);
    } else if (e.k === 'page') {
      th.className += ' sf-search-thumb-page';
      th.innerHTML = ICON_PAGE;
    }
    a.appendChild(th);
    var tx = el('span', 'sf-search-txt');
    var nm = el('span', 'sf-search-name');
    nm.appendChild(highlight(e._label, q));
    tx.appendChild(nm);
    tx.appendChild(metaNode(e));
    if (e.k !== 'section') {
      var dn = descNode(e, q);
      if (dn) tx.appendChild(dn);
    }
    a.appendChild(tx);
    return a;
  }
  function message(html) {
    var box = el('div', 'sf-search-empty');
    box.innerHTML = html;
    return box;
  }
  function render(q) {
    var box = ui.results;
    box.innerHTML = '';
    hits = []; active = -1;
    setCount(0);
    if (failed) { box.appendChild(message(TXT.unavailable)); return; }
    if (!entries) { box.appendChild(message(TXT.loading)); return; }

    var list = search(q);
    if (list === null) {
      var browse = [];
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].k !== 'product') browse.push({ e: entries[i], s: 0 });
      }
      paint(browse, '', true);
      return;
    }
    if (!list.length) {
      var strong = document.createElement('strong');
      strong.textContent = '\u201c' + q + '\u201d';
      var wrap = el('div', 'sf-search-empty');
      wrap.appendChild(document.createTextNode(TXT.noresults + ' '));
      wrap.appendChild(strong);
      box.appendChild(wrap);
      return;
    }
    paint(list, q, false);
  }
  function paint(list, q, browse) {
    var box = ui.results, shown = 0;
    for (var g = 0; g < KIND_ORDER.length; g++) {
      var kind = KIND_ORDER[g], group = [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].e.k === kind) group.push(list[i]);
      }
      if (!group.length) continue;
      box.appendChild(el('div', 'sf-search-group', HEADINGS[kind]));
      for (var j = 0; j < group.length; j++) {
        var node = row(group[j].e, q);
        box.appendChild(node);
        hits.push(node);
        shown++;
      }
    }
    if (shown) setActive(0);
    setCount(browse ? 0 : shown);
  }
  function setCount(n) {
    if (!ui || !ui.count) return;
    ui.count.textContent = n ? (n + ' ' + (AR ? '\u0646\u062a\u064a\u062c\u0629' : (n === 1 ? 'result' : 'results'))) : '';
  }
  function setActive(i) {
    if (!hits.length) return;
    if (active >= 0 && hits[active]) hits[active].classList.remove('is-active');
    active = (i + hits.length) % hits.length;
    hits[active].classList.add('is-active');
    if (hits[active].scrollIntoView) hits[active].scrollIntoView({ block: 'nearest' });
  }

  /* ---------- panel ---------- */
  var ICON_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4.3-4.3"></path></svg>';
  var ICON_PAGE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"></path><path d="M14 3v5h5"></path></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>';

  function build() {
    var header = document.querySelector('.header') || document.querySelector('header');
    if (!header) return;
    var actions = header.querySelector('.header-actions') || header.querySelector('.header-container') || header;

    var btn = el('button', 'sf-search-btn');
    btn.type = 'button';
    btn.setAttribute('aria-label', TXT.open);
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.setAttribute('aria-expanded', 'false');
    btn.title = TXT.open;
    btn.innerHTML = ICON_SEARCH;
    actions.insertBefore(btn, actions.firstChild);

    var root = el('div', 'sf-search');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', TXT.open);

    var backdrop = el('div', 'sf-search-backdrop');
    var panel = el('div', 'sf-search-panel');

    var bar = el('div', 'sf-search-row');
    var ico = el('span', 'sf-search-ico');
    ico.innerHTML = ICON_SEARCH;
    var input = document.createElement('input');
    input.type = 'search';
    input.className = 'sf-search-input';
    input.placeholder = TXT.placeholder;
    input.setAttribute('aria-label', TXT.placeholder);
    input.setAttribute('autocomplete', 'off');
    input.spellcheck = false;
    var close = el('button', 'sf-search-close');
    close.type = 'button';
    close.setAttribute('aria-label', TXT.close);
    close.innerHTML = ICON_CLOSE;
    bar.appendChild(ico);
    bar.appendChild(input);
    bar.appendChild(close);

    var results = el('div', 'sf-search-results');
    results.setAttribute('aria-live', 'polite');

    var foot = el('div', 'sf-search-foot');
    var count = el('span', 'sf-search-count');
    count.setAttribute('aria-live', 'polite');
    function key(k) { var s = el('kbd', null, k); return s; }
    var hint1 = el('span');
    hint1.appendChild(key('\u2191')); hint1.appendChild(document.createTextNode(' '));
    hint1.appendChild(key('\u2193')); hint1.appendChild(document.createTextNode(' ' + TXT.move));
    var hint2 = el('span');
    hint2.appendChild(key('Enter')); hint2.appendChild(document.createTextNode(' ' + TXT.openKey));
    var hint3 = el('span');
    hint3.appendChild(key('Esc')); hint3.appendChild(document.createTextNode(' ' + TXT.closeKey));
    foot.appendChild(count);
    foot.appendChild(hint1); foot.appendChild(hint2); foot.appendChild(hint3);

    panel.appendChild(bar);
    panel.appendChild(results);
    panel.appendChild(foot);
    root.appendChild(backdrop);
    root.appendChild(panel);
    document.body.appendChild(root);

    ui = { btn: btn, root: root, input: input, results: results, count: count, lastFocus: null };

    btn.addEventListener('click', function () { open(); });
    backdrop.addEventListener('click', function () { close(); });
    close.addEventListener('click', function () { close(); });
    input.addEventListener('input', function () { render(input.value); });
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown') { ev.preventDefault(); setActive(active + 1); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); setActive(active - 1); }
      else if (ev.key === 'Enter') {
        var target = hits[active >= 0 ? active : 0];
        if (target) { ev.preventDefault(); target.click(); }
      }
    });
    root.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { ev.preventDefault(); close(); }
    });
    document.addEventListener('keydown', function (ev) {
      var tag = (ev.target && ev.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || (ev.target && ev.target.isContentEditable);
      if (!root.classList.contains('is-open')) {
        if ((ev.ctrlKey || ev.metaKey) && (ev.key === 'k' || ev.key === 'K')) { ev.preventDefault(); open(); }
        else if (ev.key === '/' && !typing) { ev.preventDefault(); open(); }
      }
    });
  }

  function open() {
    if (!ui) return;
    ui.lastFocus = document.activeElement;
    ui.root.classList.add('is-open');
    ui.btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('sf-search-open');
    render(ui.input.value || '');
    loadIndex(function () { if (ui.root.classList.contains('is-open')) render(ui.input.value || ''); });
    ui.input.focus();
    if (ui.input.value) ui.input.select();
  }
  function close() {
    if (!ui) return;
    ui.root.classList.remove('is-open');
    ui.btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('sf-search-open');
    if (ui.lastFocus && ui.lastFocus.focus) ui.lastFocus.focus();
  }

  /* ---------- start ---------- */
  function idleLoad() {
    loadIndex(function () { });
  }
  function init() {
    if (!document.querySelector('.header') && !document.querySelector('header')) return;
    build();
    if (!ui) return;
    if (document.readyState === 'complete') idleLoad();
    else window.addEventListener('load', function () {
      if (window.requestIdleCallback) window.requestIdleCallback(idleLoad, { timeout: 2500 });
      else setTimeout(idleLoad, 1200);
    });
  }
  window.SFSearch = {
    open: function (q) { open(); if (q != null) { ui.input.value = q; render(q); } },
    close: close
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
