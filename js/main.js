const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});


/* Contact form: section -> product cascade, both included in the email */
(function(){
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
    "Wedge Anchor"
  ],
  "Accessories": [
    "Shield Anchor",
    "Drop In Anchor",
    "Wedge Anchor",
    "Hex Bolt DIN-933",
    "Cable Tray Bolt DIN-603",
    "Coupling Nut",
    "Hex Nut DIN-934",
    "Washer DIN-125",
    "Washer DIN-9021",
    "Threaded Rod",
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
        p.innerHTML = '<option value="">Select a section first</option>';
        return;
      }
      p.disabled = false;
      if (!list.length) {
        p.innerHTML = '<option>General enquiry</option>';
        return;
      }
      var first = document.createElement('option');
      first.value = '';
      first.textContent = 'Select a product';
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
  if (f) {
    f.addEventListener('submit', function(ev){
      ev.preventDefault();
      function v(id){ var el = document.getElementById(id); return el ? el.value.trim() : ''; }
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
      window.location.href = 'mailto:sales@speed-fix.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
