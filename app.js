/* Clinic directory demo — standalone static site.
 *
 * No build step and no dependencies: open index.html or serve the folder.
 * Routes are hash based:  #/  |  #/clinic/<slug>  |  #/join  |  #/thanks
 *
 * FORM SUBMISSIONS
 * The join form validates in the browser and then shows a confirmation.
 * Nothing is sent anywhere, because a static site has no server. To collect
 * real submissions, replace the marked block in submitJoin() with a POST to a
 * form endpoint (Formspree, Getform, Basin, or a Google Apps Script web app
 * that writes to a Sheet and emails you). The rest of the form needs no change.
 */

var AREAS = ['Soho', 'Kensington', 'Camden', 'Greenwich'];

var CLINICS = [
  {
    slug: 'bright-smile',
    name: 'Bright Smile Dental',
    type: 'Dental clinic',
    blurb: 'General and cosmetic dentistry, evening appointments.',
    prices: [
      { service: 'Check-up and consultation', price: '£55' },
      { service: 'Hygiene clean', price: '£75' },
      { service: 'White filling', price: 'from £90' },
      { service: 'Teeth whitening', price: 'from £250' }
    ],
    address: '18 Frith Street, Soho, London',
    phone: '+44 20 7946 0001',
    email: 'brightsmile@example.com',
    whatsapp: '+44 7700 900101',
    distances: { Soho: 0.8, Kensington: 3.4, Camden: 2.6, Greenwich: 8.9 },
    claimed: true
  },
  {
    slug: 'city-skin',
    name: 'City Skin Clinic',
    type: 'Dermatology',
    blurb: 'Skin health checks and medical dermatology.',
    prices: [
      { service: 'Dermatologist consultation', price: '£120' },
      { service: 'Mole check', price: '£95' },
      { service: 'Chemical peel', price: '£110' }
    ],
    address: '42 Goodge Street, Fitzrovia, London',
    phone: '+44 20 7946 0002',
    email: 'cityskin@example.com',
    whatsapp: '+44 7700 900102',
    distances: { Soho: 1.6, Kensington: 2.1, Camden: 3.9, Greenwich: 10.2 },
    claimed: true
  },
  {
    slug: 'movewell',
    name: 'MoveWell Physiotherapy',
    type: 'Physiotherapy',
    blurb: 'Sports injuries, rehab and massage therapy.',
    prices: [
      { service: 'Initial assessment', price: '£65' },
      { service: 'Follow-up session', price: '£52' },
      { service: 'Sports massage', price: '£48' }
    ],
    address: '7 Kensington Church Street, London',
    phone: '+44 20 7946 0003',
    email: 'movewell@example.com',
    whatsapp: '+44 7700 900103',
    distances: { Soho: 2.4, Kensington: 1.2, Camden: 4.7, Greenwich: 9.5 },
    claimed: false
  },
  {
    slug: 'clearview',
    name: 'ClearView Eye Care',
    type: 'Optometry',
    blurb: 'Eye tests, lenses and children\u2019s vision care.',
    prices: [
      { service: 'Eye test', price: '£35' },
      { service: 'Contact lens fitting', price: '£55' }
    ],
    address: '15 Camden High Street, London',
    phone: '+44 20 7946 0004',
    email: 'clearview@example.com',
    whatsapp: '+44 7700 900104',
    distances: { Soho: 3.1, Kensington: 4.8, Camden: 1.5, Greenwich: 7.3 },
    claimed: false
  },
  {
    slug: 'green-park',
    name: 'Green Park Family Practice',
    type: 'Private GP',
    blurb: 'Same-day GP appointments and travel health.',
    prices: [
      { service: 'GP consultation', price: '£89' },
      { service: 'Blood test panel', price: '£70' },
      { service: 'Travel vaccination', price: '£45' }
    ],
    address: '3 Greenwich South Street, London',
    phone: '+44 20 7946 0005',
    email: 'greenpark@example.com',
    whatsapp: '+44 7700 900105',
    distances: { Soho: 5.6, Kensington: 6.2, Camden: 3.1, Greenwich: 2.4 },
    claimed: true
  }
];

var DAYS = ['Wednesday 2 Dec', 'Thursday 3 Dec', 'Friday 4 Dec'];
var TIMES = ['10:00', '12:30', '15:00', '17:30'];
var CLINIC_TYPES = ['Dental', 'Dermatology', 'Physiotherapy', 'Optometry', 'GP / family doctor', 'Other'];

/* ---------- state ---------- */

var state = {
  area: AREAS[0],
  booking: { service: null, day: DAYS[0], time: TIMES[0], sent: false },
  join: {
    name: '', type: CLINIC_TYPES[0], address: '', phone: '', email: '',
    whatsapp: '', services: '', prices: '', consent: false, tried: false
  },
  claiming: null,
  submitted: null
};

/* ---------- helpers ---------- */

function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function km(value) { return value.toFixed(1); }

function digits(value) { return String(value).replace(/[^0-9]/g, ''); }

function tel(value) { return String(value).replace(/[^0-9+]/g, ''); }

function facts(items) {
  return '<dl class="facts">' + items.map(function (item) {
    return '<div><dt>' + esc(item.label) + '</dt><dd>' + esc(item.value) + '</dd></div>';
  }).join('') + '</dl>';
}

function callout(title, body, tone) {
  return '<div class="callout' + (tone === 'warn' ? ' warn' : '') + '">' +
    '<h3>' + esc(title) + '</h3><p>' + esc(body) + '</p></div>';
}

function chips(label, options, current, name) {
  return '<div class="group-label">' + esc(label) + '</div><div class="chips" role="group" aria-label="' + esc(label) + '">' +
    options.map(function (option) {
      var on = option === current;
      return '<button type="button" class="chip" data-choice="' + esc(name) + '" data-value="' + esc(option) +
        '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(option) + '</button>';
    }).join('') + '</div>';
}

function field(name, label, value, type, attrs) {
  return '<label class="field"><span>' + esc(label) + '</span>' +
    '<input name="' + esc(name) + '" type="' + esc(type || 'text') + '" value="' + esc(value) + '"' +
    (attrs || '') + '></label>';
}

function clinicBySlug(slug) {
  for (var i = 0; i < CLINICS.length; i += 1) {
    if (CLINICS[i].slug === slug) return CLINICS[i];
  }
  return null;
}

function sortedClinics() {
  return CLINICS.slice().sort(function (a, b) {
    return a.distances[state.area] - b.distances[state.area];
  });
}

/* ---------- views ---------- */

function homeView() {
  var list = sortedClinics();

  return '' +
    '<h1>Find a clinic near you</h1>' +
    '<p class="fact">Demo with sample data</p>' +
    '<p class="lede">Pick your area and see clinics nearest first. Tap a clinic for its full price list, contact options and in-page booking. Every clinic, price and contact detail here is fictional sample data.</p>' +
    '<img class="hero" src="directory-hero.jpg" alt="Illustrated city map with medical location pins, one highlighted" width="1200" height="800">' +
    '<p class="caption">Illustrative image. The live site uses the visitor\u2019s location to sort clinics.</p>' +
    '<h2>Your area</h2>' +
    chips('Pick your area', AREAS, state.area, 'area') +
    '<p class="caption">' + CLINICS.length + ' sample clinics, sorted by distance from ' + esc(state.area) + '.</p>' +
    '<div class="grid">' + list.map(function (clinic) {
      return '<div class="cell">' +
        '<button type="button" class="card" data-clinic="' + esc(clinic.slug) + '">' +
        '<span class="trust' + (clinic.claimed ? ' is-verified' : '') + '">' + (clinic.claimed ? '\u2713 Verified listing' : 'From map data') + '</span>' +
        '<span class="card-type">' + esc(clinic.type) + '</span>' +
        '<span class="card-name">' + esc(clinic.name) + '</span>' +
        '<span class="card-distance">' + km(clinic.distances[state.area]) + ' km from ' + esc(state.area) + '</span>' +
        '<span class="card-price">' + esc(clinic.prices[0].service) + ' ' + esc(clinic.prices[0].price) + '</span>' +
        '</button>' +
        '<button type="button" class="claim" lang="ar" dir="rtl" data-claim="' + esc(clinic.slug) + '">\u0627\u0645\u062a\u0644\u0643 \u0642\u0627\u0626\u0645\u062a\u0643 \u2014 \u0645\u062c\u0627\u0646\u064b\u0627</button>' +
        '</div>';
    }).join('') + '</div>' +
    '<p class="caption">\u0627\u0645\u062a\u0644\u0643 \u0642\u0627\u0626\u0645\u062a\u0643 \u2014 \u0645\u062c\u0627\u0646\u064b\u0627 means "own your listing, free". Listings come from public map data; a clinic that claims its listing confirms its details and prices, and is then marked as verified.</p>' +
    '<h2>Own a clinic?</h2>' +
    '<p>Listing is free. Claim your clinic, confirm your prices and contact details, and patients near you can contact you directly. If your clinic is already listed from map data, claim it and it is marked as verified.</p>' +
    '<button type="button" class="btn" data-go="#/join" data-fresh="1">Add your clinic free</button>' +
    callout('Demo only', 'All clinics, prices and contact details are fictional samples in reserved test ranges. On the live directory, a clinic appears only after it confirms its price list and agrees to be listed; unresponsive or declining clinics are removed.', 'warn') +
    '<p class="closing">Sample directory prepared for review. No real clinic data, and nothing is sent or booked from this page.</p>';
}

function clinicView(clinic) {
  var booking = state.booking;
  var service = booking.service && clinic.prices.some(function (p) { return p.service === booking.service; })
    ? booking.service
    : clinic.prices[0].service;

  return '' +
    '<button type="button" class="back" data-go="#/">\u2039 Back to all clinics</button>' +
    '<p class="group-label">' + esc(clinic.type) + ' \u00b7 ' + km(clinic.distances[state.area]) + ' km from ' + esc(state.area) + '</p>' +
    '<h1>' + esc(clinic.name) + '</h1>' +
    '<p class="lede">' + esc(clinic.blurb) + '</p>' +
    facts([
      { label: 'Address', value: clinic.address },
      { label: 'Phone', value: clinic.phone },
      { label: 'Email', value: clinic.email },
      { label: 'WhatsApp', value: clinic.whatsapp }
    ]) +
    callout(clinic.claimed ? 'Verified listing' : 'From public map data',
      clinic.claimed
        ? clinic.name + ' claimed this listing and confirmed its address, contact details and prices.'
        : 'This listing was built from public map data. The clinic has not confirmed its details or prices yet.') +
    '<button type="button" class="claim claim-wide" lang="ar" dir="rtl" data-claim="' + esc(clinic.slug) + '">\u0627\u0645\u062a\u0644\u0643 \u0642\u0627\u0626\u0645\u062a\u0643 \u2014 \u0645\u062c\u0627\u0646\u064b\u0627</button>' +
    '<h2>Price list</h2>' +
    '<div class="rows">' + clinic.prices.map(function (price) {
      return '<div class="row"><span>' + esc(price.service) + '</span><span>' + esc(price.price) + '</span></div>';
    }).join('') + '</div>' +
    '<p class="caption">Sample prices, confirmed by the clinic on the live directory.</p>' +
    '<div class="cta">' +
      '<a class="btn secondary" href="mailto:' + esc(clinic.email) + '">Email</a>' +
      '<a class="btn secondary" href="https://wa.me/' + esc(digits(clinic.whatsapp)) + '">WhatsApp</a>' +
      '<a class="btn secondary" href="tel:' + esc(tel(clinic.phone)) + '">Call</a>' +
    '</div>' +
    '<h2>Book an appointment</h2>' +
    '<div class="booking">' +
      chips('Service', clinic.prices.map(function (p) { return p.service; }), service, 'service') +
      chips('Day', DAYS, booking.day, 'day') +
      chips('Time', TIMES, booking.time, 'time') +
      (booking.sent
        ? callout('Booking request ready', service + ' at ' + clinic.name + ', ' + booking.day + ' at ' + booking.time + '. On the live site this goes straight to the clinic, which confirms by WhatsApp or email. Demo only: nothing was sent.')
        : '<button type="button" class="btn" data-book="1">Request booking</button>') +
    '</div>' +
    '<p class="closing">Demo clinic page. All details are fictional samples; nothing is sent or booked.</p>';
}

function joinMissing(form) {
  var missing = [];
  if (!form.name.trim()) missing.push('clinic name');
  if (!form.address.trim()) missing.push('address');
  if (!form.phone.trim() && !form.email.trim() && !form.whatsapp.trim()) missing.push('at least one contact (phone, email or WhatsApp)');
  if (!form.prices.trim()) missing.push('price list');
  if (!form.consent) missing.push('consent to be listed');
  return missing;
}

function joinView() {
  var form = state.join;
  var missing = joinMissing(form);

  return '' +
    '<button type="button" class="back" data-go="#/">\u2039 Back to all clinics</button>' +
    '<h1>Add your clinic, free</h1>' +
    '<p class="fact">Takes about two minutes</p>' +
    '<p class="lede">Patients find the nearest clinic first, with your prices and direct contact. Fill in your details and agree to be listed. Nothing appears until we confirm your details with you.</p>' +
    (state.claiming
      ? callout('You are claiming an existing listing', state.claiming + ' is currently built from public map data. Check the details below, add your price list, and once we verify them the listing is marked as verified.')
      : '') +
    '<h2>Your clinic</h2>' +
    '<form class="form" id="join-form" novalidate>' +
      field('name', 'Clinic name', form.name, 'text', ' autocomplete="organization"') +
      chips('Type', CLINIC_TYPES, form.type, 'type') +
      field('address', 'Address', form.address, 'text', ' autocomplete="street-address"') +
      field('phone', 'Phone', form.phone, 'tel', ' autocomplete="tel"') +
      field('email', 'Email', form.email, 'email', ' autocomplete="email"') +
      field('whatsapp', 'WhatsApp', form.whatsapp, 'tel', ' autocomplete="tel"') +
      field('services', 'Services you offer', form.services, 'text') +
      '<label class="field"><span>Price list (one service per line, e.g. Check-up 55)</span>' +
        '<textarea name="prices" rows="5">' + esc(form.prices) + '</textarea></label>' +
    '</form>' +
    '<h2>Consent</h2>' +
    '<label class="consent"><input type="checkbox" name="consent"' + (form.consent ? ' checked' : '') + '>' +
      '<span>I agree to list this clinic, with the address, contact details and prices above, on the directory. I can ask to be removed at any time.</span></label>' +
    (form.tried && missing.length
      ? callout('Still needed', missing.join(', ') + '.', 'warn')
      : '') +
    '<button type="button" class="btn" data-submit-join="1">Submit my clinic</button>' +
    '<p class="closing">Demo form: nothing is saved or sent from this page.</p>';
}

function thanksView() {
  var form = state.submitted || state.join;
  var contact = [form.phone, form.email, form.whatsapp].filter(function (v) { return v.trim(); }).join(' \u00b7 ');
  var prices = form.prices.split('\n').map(function (line) { return line.trim(); }).filter(Boolean).join(' \u00b7 ');
  var items = [
    { label: 'Clinic', value: form.name },
    { label: 'Type', value: form.type },
    { label: 'Address', value: form.address },
    { label: 'Contact', value: contact }
  ];
  if (form.services.trim()) items.push({ label: 'Services', value: form.services });
  items.push({ label: 'Prices', value: prices });

  return '' +
    '<h1>Thank you, request received</h1>' +
    '<p class="fact">Demo confirmation</p>' +
    '<p class="lede">' + esc(form.name) + ' would now be reviewed and listed once we verify the details with you. This is a demo: nothing was saved or sent.</p>' +
    '<h2>What you submitted</h2>' +
    facts(items) +
    callout('You stay in control', 'You can ask to be removed or to change your details at any time, and we will do it.') +
    '<button type="button" class="back" data-go="#/">\u2039 Back to all clinics</button>';
}

/* ---------- router ---------- */

function route() {
  var hash = location.hash || '#/';
  var app = document.getElementById('app');

  if (hash.indexOf('#/clinic/') === 0) {
    var clinic = clinicBySlug(hash.slice('#/clinic/'.length));
    if (clinic) {
      app.innerHTML = clinicView(clinic);
      document.title = clinic.name + ' — clinic directory demo';
      return;
    }
  }

  if (hash === '#/join') {
    app.innerHTML = joinView();
    document.title = 'Add your clinic, free — clinic directory demo';
    return;
  }

  if (hash === '#/thanks') {
    app.innerHTML = thanksView();
    document.title = 'Request received — clinic directory demo';
    return;
  }

  app.innerHTML = homeView();
  document.title = 'Find a clinic near you — clinic directory demo';
}

function go(hash) {
  if (location.hash === hash) route();
  else location.hash = hash;
}

/* ---------- events ---------- */

document.addEventListener('click', function (event) {
  var target = event.target.closest('[data-go], [data-clinic], [data-claim], [data-choice], [data-book], [data-submit-join]');
  if (!target) return;

  if (target.hasAttribute('data-go')) {
    if (target.hasAttribute('data-fresh')) {
      state.claiming = null;
      state.join = { name: '', type: CLINIC_TYPES[0], address: '', phone: '', email: '', whatsapp: '', services: '', prices: '', consent: false, tried: false };
    }
    go(target.getAttribute('data-go'));
    return;
  }

  if (target.hasAttribute('data-claim')) {
    claimClinic(target.getAttribute('data-claim'));
    return;
  }

  if (target.hasAttribute('data-clinic')) {
    state.booking = { service: null, day: DAYS[0], time: TIMES[0], sent: false };
    go('#/clinic/' + target.getAttribute('data-clinic'));
    return;
  }

  if (target.hasAttribute('data-choice')) {
    var choice = target.getAttribute('data-choice');
    var value = target.getAttribute('data-value');
    if (choice === 'area') state.area = value;
    else if (choice === 'service') { state.booking.service = value; state.booking.sent = false; }
    else if (choice === 'day') { state.booking.day = value; state.booking.sent = false; }
    else if (choice === 'time') { state.booking.time = value; state.booking.sent = false; }
    else if (choice === 'type') state.join.type = value;
    route();
    return;
  }

  if (target.hasAttribute('data-book')) {
    state.booking.sent = true;
    route();
    return;
  }

  if (target.hasAttribute('data-submit-join')) {
    submitJoin();
  }
});

document.addEventListener('input', function (event) {
  var name = event.target.name;
  if (!name || !state.join.hasOwnProperty(name)) return;
  state.join[name] = event.target.value;
  state.join.tried = false;
});

document.addEventListener('change', function (event) {
  if (event.target.name === 'consent') {
    state.join.consent = event.target.checked;
    state.join.tried = false;
  }
});

function claimClinic(slug) {
  var clinic = clinicBySlug(slug);
  if (!clinic) return;
  var type = clinic.type.replace(' clinic', '');
  if (CLINIC_TYPES.indexOf(type) === -1) type = 'Other';
  state.join = {
    name: clinic.name,
    type: type,
    address: clinic.address,
    phone: clinic.phone,
    email: clinic.email,
    whatsapp: clinic.whatsapp,
    services: '',
    prices: clinic.prices.map(function (p) { return p.service + ' ' + p.price; }).join('\n'),
    consent: false,
    tried: false
  };
  state.claiming = clinic.name;
  go('#/join');
}

function submitJoin() {
  var form = state.join;
  form.tried = true;
  var missing = joinMissing(form);

  if (missing.length) {
    route();
    var note = document.querySelector('.callout.warn');
    if (note) note.scrollIntoView({ block: 'center' });
    return;
  }

  /* ---- replace this block to receive real submissions -------------------
   * fetch('https://your-form-endpoint', {
   *   method: 'POST',
   *   headers: { 'Content-Type': 'application/json' },
   *   body: JSON.stringify(form)
   * }).then(function () { location.hash = '#/thanks'; });
   * ---------------------------------------------------------------------- */

  state.submitted = JSON.parse(JSON.stringify(form));
  go('#/thanks');
}

window.addEventListener('hashchange', function () {
  route();
  window.scrollTo(0, 0);
});

route();

/* ---------- installable app (PWA) ---------- */

if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () { /* offline shell just won't be available */ });
  });
}

var installPrompt = null;

function showInstallBar(text, canPrompt) {
  if (document.getElementById('install-bar')) return;
  var bar = document.createElement('div');
  bar.id = 'install-bar';
  bar.className = 'install-bar';
  bar.innerHTML = '<span>' + esc(text) + '</span>' +
    (canPrompt ? '<button type="button" class="install-btn">\u0625\u0636\u0627\u0641\u0629</button>' : '') +
    '<button type="button" class="install-close" aria-label="Dismiss">\u00d7</button>';
  document.body.appendChild(bar);
  var close = bar.querySelector('.install-close');
  close.addEventListener('click', function () { bar.remove(); });
  var add = bar.querySelector('.install-btn');
  if (add) {
    add.addEventListener('click', function () {
      bar.remove();
      if (!installPrompt) return;
      installPrompt.prompt();
      installPrompt.userChoice.finally(function () { installPrompt = null; });
    });
  }
}

window.addEventListener('beforeinstallprompt', function (event) {
  event.preventDefault();
  installPrompt = event;
  showInstallBar('\u0623\u0636\u0641 \u0627\u0644\u062f\u0644\u064a\u0644 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629 \u2014 \u064a\u0641\u062a\u062d \u0628\u062f\u0648\u0646 \u0627\u062a\u0635\u0627\u0644', true);
});

window.addEventListener('appinstalled', function () {
  var bar = document.getElementById('install-bar');
  if (bar) bar.remove();
});

// iPhone and iPad have no install prompt: show the one-line instructions instead.
(function () {
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (isIOS && !standalone) {
    showInstallBar('\u0644\u0644\u0625\u0636\u0627\u0641\u0629 \u0639\u0644\u0649 \u0627\u0644\u0622\u064a\u0641\u0648\u0646: \u0632\u0631 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u062b\u0645 \u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629', false);
  }
})();
