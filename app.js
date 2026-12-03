/* دليل العيادات — القاهرة — موقع ثابت بدون أدوات بناء.
 *
 * No build step and no dependencies: open index.html or serve the folder.
 * Routes are hash based:  #/  |  #/clinic/<slug>  |  #/join  |  #/thanks
 *
 * بيانات تجريبية فقط: كل العيادات والأسعار وأرقام الهاتف أدناه نماذج وهمية.
 * لا تُضاف أي عيادة حقيقية إلى هذا الملف إلا بعد موافقة العيادة على الإدراج.
 *
 * FORM SUBMISSIONS
 * The join form validates in the browser, then POSTs to Web3Forms, which
 * emails the submission. The thanks page shows only after the POST succeeds.
 */

/* Join form posts to Web3Forms (public key by design; the destination email lives in the Web3Forms account). */
var FORM_KEY = '8169150d-bd31-4844-a226-1fa0f63580bf';

var AREAS = ['مدينة نصر', 'المعادي', 'التجمع الخامس', 'مصر الجديدة', 'شبرا'];

var CLINICS = [
  {
    slug: 'el-nour-dental',
    name: 'عيادة النور للأسنان',
    type: 'أسنان',
    blurb: 'حشو وتجميل أسنان ومواعيد مسائية.',
    prices: [
      { service: 'كشف واستشارة', price: '200 ج.م' },
      { service: 'تنظيف الجير', price: '400 ج.م' },
      { service: 'حشو تجميلي', price: 'من 600 ج.م' },
      { service: 'تبييض أسنان', price: 'من 2500 ج.م' }
    ],
    address: '12 شارع عباس العقاد، مدينة نصر، القاهرة',
    phone: '+20 100 000 0001',
    email: 'elnour@example.com',
    whatsapp: '+20 100 000 0011',
    distances: { 'مدينة نصر': 0.8, 'المعادي': 9.4, 'التجمع الخامس': 14.2, 'مصر الجديدة': 4.6, 'شبرا': 11.8 },
    claimed: true
  },
  {
    slug: 'cairo-skin',
    name: 'مركز القاهرة للجلدية',
    type: 'جلدية',
    blurb: 'فحوصات جلد وتجميل غير جراحي.',
    prices: [
      { service: 'استشارة جلدية', price: '350 ج.م' },
      { service: 'فحص شامة', price: '250 ج.م' },
      { service: 'تقشير كيميائي', price: '900 ج.م' }
    ],
    address: '8 شارع 9، المعادي، القاهرة',
    phone: '+20 101 000 0002',
    email: 'cairoskin@example.com',
    whatsapp: '+20 101 000 0012',
    distances: { 'مدينة نصر': 10.1, 'المعادي': 1.1, 'التجمع الخامس': 12.6, 'مصر الجديدة': 12.4, 'شبرا': 18.2 },
    claimed: true
  },
  {
    slug: 'haraka-physio',
    name: 'مركز الحركة للعلاج الطبيعي',
    type: 'علاج طبيعي',
    blurb: 'إصابات الملاعب وإعادة التأهيل.',
    prices: [
      { service: 'تقييم أول', price: '300 ج.م' },
      { service: 'جلسة متابعة', price: '250 ج.م' },
      { service: 'مساج علاجي', price: '200 ج.م' }
    ],
    address: 'شارع التسعين الشمالي، التجمع الخامس، القاهرة',
    phone: '+20 102 000 0003',
    email: 'haraka@example.com',
    whatsapp: '+20 102 000 0013',
    distances: { 'مدينة نصر': 13.4, 'المعادي': 12.9, 'التجمع الخامس': 1.6, 'مصر الجديدة': 15.8, 'شبرا': 24.1 },
    claimed: false
  },
  {
    slug: 'clear-vision',
    name: 'مركز الإبصار للعيون',
    type: 'عيون',
    blurb: 'فحص نظر وعدسات لاصقة ومتابعة نظر الأطفال.',
    prices: [
      { service: 'فحص نظر', price: '150 ج.م' },
      { service: 'تركيب عدسات لاصقة', price: '300 ج.م' }
    ],
    address: '45 شارع الحجاز، مصر الجديدة، القاهرة',
    phone: '+20 106 000 0004',
    email: 'clearvision@example.com',
    whatsapp: '+20 106 000 0014',
    distances: { 'مدينة نصر': 5.2, 'المعادي': 13.8, 'التجمع الخامس': 17.4, 'مصر الجديدة': 1.3, 'شبرا': 9.7 },
    claimed: false
  },
  {
    slug: 'family-care',
    name: 'عيادة الأسرة',
    type: 'طب أسرة',
    blurb: 'مواعيد باطنة في نفس اليوم وتطعيمات السفر.',
    prices: [
      { service: 'استشارة باطنة', price: '250 ج.م' },
      { service: 'تحاليل دم شاملة', price: '400 ج.م' },
      { service: 'تطعيم سفر', price: '300 ج.م' }
    ],
    address: '3 شارع شبرا الرئيسي، شبرا، القاهرة',
    phone: '+20 111 000 0005',
    email: 'familycare@example.com',
    whatsapp: '+20 111 000 0015',
    distances: { 'مدينة نصر': 11.6, 'المعادي': 17.3, 'التجمع الخامس': 23.8, 'مصر الجديدة': 9.4, 'شبرا': 0.9 },
    claimed: true
  },
  {
    slug: 'kids-care',
    name: 'عيادة الأطفال',
    type: 'أطفال',
    blurb: 'متابعة نمو وتطعيمات ومواعيد مسائية.',
    prices: [
      { service: 'كشف أطفال', price: '200 ج.م' },
      { service: 'متابعة نمو', price: '150 ج.م' },
      { service: 'تطعيم', price: '100 ج.م' }
    ],
    address: '22 شارع مصطفى النحاس، مدينة نصر، القاهرة',
    phone: '+20 106 000 0006',
    email: 'kidscare@example.com',
    whatsapp: '+20 106 000 0016',
    distances: { 'مدينة نصر': 2.1, 'المعادي': 8.7, 'التجمع الخامس': 13.1, 'مصر الجديدة': 3.4, 'شبرا': 12.9 },
    claimed: false
  }
];

function upcomingDays(count) {
  var days = [];
  var now = new Date();
  var format = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' });
  for (var i = 1; i <= count; i += 1) {
    days.push(format.format(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)));
  }
  return days;
}

var DAYS = upcomingDays(3);
var TIMES = ['10:00', '12:30', '15:00', '17:30'];
var CLINIC_TYPES = ['أسنان', 'جلدية', 'علاج طبيعي', 'عيون', 'طب أسرة', 'أطفال', 'أخرى'];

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
    return '<div><dt>' + esc(item.label) + '</dt><dd><bdi>' + esc(item.value) + '</bdi></dd></div>';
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
    '<h1>اعثر على عيادة قريبة منك</h1>' +
    '<p class="fact">القاهرة — بيانات تجريبية</p>' +
    '<p class="lede">اختر منطقتك وشاهد أقرب العيادات أولًا. اضغط على أي عيادة لعرض قائمة الأسعار وطرق التواصل والحجز من داخل الصفحة.</p>' +
    callout('بيانات تجريبية', 'كل العيادات والأسعار وأرقام الهاتف في هذه الصفحة نماذج وهمية للعرض فقط، وليست عيادات حقيقية. لا تُدرج أي عيادة حقيقية إلا بعد أن تؤكد بياناتها وتوافق على الإدراج.', 'warn') +
    '<img class="hero" src="directory-hero.jpg" alt="خريطة توضيحية لمدينة عليها علامات مواقع طبية، إحداها مميزة" width="1200" height="800">' +
    '<p class="caption">صورة توضيحية. في النسخة الحقيقية يرتّب الموقع العيادات حسب موقع الزائر.</p>' +
    '<h2>منطقتك</h2>' +
    chips('اختر منطقتك', AREAS, state.area, 'area') +
    '<p class="caption">' + CLINICS.length + ' عيادات تجريبية، مرتبة حسب المسافة من ' + esc(state.area) + '.</p>' +
    '<div class="grid">' + list.map(function (clinic) {
      return '<div class="cell">' +
        '<button type="button" class="card" data-clinic="' + esc(clinic.slug) + '">' +
        '<span class="trust' + (clinic.claimed ? ' is-verified' : '') + '">' + (clinic.claimed ? '\u2713 قائمة موثّقة' : 'بيانات تجريبية') + '</span>' +
        '<span class="card-type">' + esc(clinic.type) + '</span>' +
        '<span class="card-name">' + esc(clinic.name) + '</span>' +
        '<span class="card-distance">' + km(clinic.distances[state.area]) + ' كم من ' + esc(state.area) + '</span>' +
        '<span class="card-price">' + esc(clinic.prices[0].service) + ' ' + esc(clinic.prices[0].price) + '</span>' +
        '</button>' +
        '<button type="button" class="claim" data-claim="' + esc(clinic.slug) + '">امتلك قائمتك — مجانًا</button>' +
        '</div>';
    }).join('') + '</div>' +
    '<p class="caption">«امتلك قائمتك — مجانًا» تعني أن العيادة تستطيع تأكيد بياناتها وأسعارها بنفسها، وبعدها تُعلَّم القائمة كموثّقة. في هذه النسخة التجريبية لا توجد عيادات حقيقية.</p>' +
    '<h2>هل تملك عيادة؟</h2>' +
    '<p>الإدراج مجاني. أكّد اسم عيادتك وأسعارك وبيانات التواصل، وسيتمكن المرضى القريبون منك من التواصل معك مباشرة. لن تظهر عيادتك قبل أن نراجع بياناتك ونتأكد منها معك.</p>' +
    '<button type="button" class="btn" data-go="#/join" data-fresh="1">أضف عيادتك مجانًا</button>' +
    callout('نسخة تجريبية', 'هذه نسخة عرض ببيانات وهمية. في الدليل الحقيقي لا تظهر العيادة إلا بعد أن تؤكد قائمة أسعارها وتوافق على الإدراج، وتُحذف العيادات التي لا ترد أو ترفض الإدراج.', 'warn') +
    '<p class="closing">دليل تجريبي أُعدّ للمراجعة. لا توجد بيانات عيادات حقيقية، ولا يُحجز شيء من هذه الصفحة. نموذج «أضف عيادتك» وحده حقيقي ويصلنا بالبريد.</p>' +
    '<p class="closing"><a href="https://qalabi.github.io/clinic-directory-world/">الدليل العالمي</a> \u00b7 <a href="https://qalabi.github.io/clinic-directory-arab/">الدول العربية</a></p>' +
    '<p class="closing">للتواصل: استخدم نموذج <a href="#/join">«أضف عيادتك مجانًا»</a> في الصفحة الرئيسية.</p>';
}

function clinicView(clinic) {
  var booking = state.booking;
  var service = booking.service && clinic.prices.some(function (p) { return p.service === booking.service; })
    ? booking.service
    : clinic.prices[0].service;

  return '' +
    '<button type="button" class="back" data-go="#/">\u2192 كل العيادات</button>' +
    '<p class="group-label">' + esc(clinic.type) + ' \u00b7 ' + km(clinic.distances[state.area]) + ' كم من ' + esc(state.area) + '</p>' +
    '<h1>' + esc(clinic.name) + '</h1>' +
    '<p class="fact">بيانات تجريبية — عيادة نموذجية</p>' +
    '<p class="lede">' + esc(clinic.blurb) + '</p>' +
    facts([
      { label: 'العنوان', value: clinic.address },
      { label: 'الهاتف', value: clinic.phone },
      { label: 'البريد الإلكتروني', value: clinic.email },
      { label: 'واتساب', value: clinic.whatsapp }
    ]) +
    callout(clinic.claimed ? 'قائمة موثّقة (تجريبية)' : 'بيانات تجريبية',
      clinic.claimed
        ? clinic.name + ' أكّدت بياناتها وأسعارها في هذا النموذج التجريبي. في الدليل الحقيقي تُعلَّم القائمة كموثّقة بعد التأكيد فقط.'
        : 'هذه القائمة نموذج تجريبي. لم تؤكد العيادة بياناتها أو أسعارها، وهي ليست عيادة حقيقية.') +
    '<button type="button" class="claim claim-wide" data-claim="' + esc(clinic.slug) + '">امتلك قائمتك — مجانًا</button>' +
    '<h2>قائمة الأسعار</h2>' +
    '<div class="rows">' + clinic.prices.map(function (price) {
      return '<div class="row"><span>' + esc(price.service) + '</span><span>' + esc(price.price) + '</span></div>';
    }).join('') + '</div>' +
    '<p class="caption">أسعار تجريبية بالجنيه المصري. في الدليل الحقيقي تؤكدها العيادة بنفسها.</p>' +
    '<p class="caption">أزرار الاتصال معطّلة في هذه النسخة التجريبية: الأرقام وهمية، ولا يجوز أن توصل الضغطة الواحدة بشخص حقيقي.</p>' +
    '<h2>احجز موعدًا</h2>' +
    '<div class="booking">' +
      chips('الخدمة', clinic.prices.map(function (p) { return p.service; }), service, 'service') +
      chips('اليوم', DAYS, booking.day, 'day') +
      chips('الوقت', TIMES, booking.time, 'time') +
      (booking.sent
        ? callout('طلب الحجز جاهز', service + ' في ' + clinic.name + '، ' + booking.day + ' الساعة ' + booking.time + '. في الموقع الحقيقي يذهب الطلب إلى العيادة مباشرة وتؤكده عبر واتساب أو البريد. نسخة تجريبية: لم يُرسل شيء.')
        : '<button type="button" class="btn" data-book="1">اطلب موعدًا</button>') +
    '</div>' +
    '<p class="closing">صفحة عيادة تجريبية. كل البيانات وهمية، ولا يُرسل أو يُحجز شيء.</p>';
}

function joinMissing(form) {
  var missing = [];
  if (!form.name.trim()) missing.push('اسم العيادة');
  if (!form.address.trim()) missing.push('العنوان');
  if (!form.phone.trim() && !form.email.trim() && !form.whatsapp.trim()) missing.push('وسيلة تواصل واحدة على الأقل (هاتف أو بريد أو واتساب)');
  if (!form.prices.trim()) missing.push('قائمة الأسعار');
  if (!form.consent) missing.push('الموافقة على الإدراج');
  return missing;
}

function joinView() {
  var form = state.join;
  var missing = joinMissing(form);

  return '' +
    '<button type="button" class="back" data-go="#/">\u2192 كل العيادات</button>' +
    '<h1>أضف عيادتك مجانًا</h1>' +
    '<p class="fact">يستغرق دقيقتين تقريبًا</p>' +
    '<p class="lede">يبحث المرضى عن أقرب عيادة أولًا، مع أسعارك ووسيلة تواصل مباشرة. املأ بياناتك ووافق على الإدراج. لا يظهر شيء قبل أن نراجع بياناتك ونتأكد منها معك.</p>' +
    (state.claiming
      ? callout('أنت تستلم قائمة موجودة', state.claiming + ' قائمة نموذجية في هذه النسخة التجريبية. راجع البيانات أدناه وأضف قائمة أسعارك، وبعد التحقق تُعلَّم القائمة كموثّقة.')
      : '') +
    '<h2>بيانات عيادتك</h2>' +
    '<form class="form" id="join-form" novalidate>' +
      field('name', 'اسم العيادة', form.name, 'text', ' autocomplete="organization"') +
      chips('النوع', CLINIC_TYPES, form.type, 'type') +
      field('address', 'العنوان', form.address, 'text', ' autocomplete="street-address"') +
      field('phone', 'الهاتف', form.phone, 'tel', ' autocomplete="tel" inputmode="tel"') +
      field('email', 'البريد الإلكتروني', form.email, 'email', ' autocomplete="email"') +
      field('whatsapp', 'واتساب', form.whatsapp, 'tel', ' autocomplete="tel" inputmode="tel"') +
      field('services', 'الخدمات التي تقدمها', form.services, 'text') +
      '<label class="field"><span>قائمة الأسعار (خدمة واحدة في كل سطر، مثال: كشف 200)</span>' +
        '<textarea name="prices" rows="5">' + esc(form.prices) + '</textarea></label>' +
    '</form>' +
    '<h2>الموافقة</h2>' +
    '<label class="consent"><input type="checkbox" name="consent"' + (form.consent ? ' checked' : '') + '>' +
      '<span>أوافق على إدراج هذه العيادة، بالعنوان وبيانات التواصل والأسعار أعلاه، في الدليل. ويمكنني طلب إزالتها في أي وقت.</span></label>' +
    (form.tried && missing.length
      ? callout('ما زال مطلوبًا', missing.join('، ') + '.', 'warn')
      : '') +
    (state.sendError ? callout('تعذر الإرسال', 'لم يصل الطلب. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.', 'warn') : '') +
    '<button type="button" class="btn" data-submit-join="1"' + (state.sending ? ' disabled' : '') + '>' + (state.sending ? 'جارٍ الإرسال...' : 'أرسل بيانات عيادتي') + '</button>' +
    '<p class="closing">القوائم في هذا الدليل تجريبية، لكن هذا النموذج حقيقي: بياناتك تصلنا بالبريد ولا تظهر قبل أن نراجعها معك.</p>';
}

function thanksView() {
  var form = state.submitted || state.join;
  var contact = [form.phone, form.email, form.whatsapp].filter(function (v) { return v.trim(); }).join(' \u00b7 ');
  var prices = form.prices.split('\n').map(function (line) { return line.trim(); }).filter(Boolean).join(' \u00b7 ');
  var items = [
    { label: 'العيادة', value: form.name },
    { label: 'النوع', value: form.type },
    { label: 'العنوان', value: form.address },
    { label: 'التواصل', value: contact }
  ];
  if (form.services.trim()) items.push({ label: 'الخدمات', value: form.services });
  items.push({ label: 'الأسعار', value: prices });

  return '' +
    '<h1>شكرًا، تم استلام الطلب</h1>' +
    '<p class="fact">تم الإرسال</p>' +
    '<p class="lede">وصلنا طلب ' + esc(form.name) + '. سنراجع البيانات ونتواصل معك قبل أن تظهر العيادة في الدليل.</p>' +
    '<h2>ما أرسلته</h2>' +
    facts(items) +
    callout('القرار يبقى بيدك', 'يمكنك طلب إزالة القائمة أو تعديل بياناتك في أي وقت، وسنفعل ذلك.') +
    '<button type="button" class="back" data-go="#/">\u2192 كل العيادات</button>';
}

/* ---------- router ---------- */

function route() {
  var hash = location.hash || '#/';
  var app = document.getElementById('app');

  if (hash.indexOf('#/clinic/') === 0) {
    var clinic = clinicBySlug(hash.slice('#/clinic/'.length));
    if (clinic) {
      app.innerHTML = clinicView(clinic);
      document.title = clinic.name + ' — دليل العيادات (بيانات تجريبية)';
      return;
    }
  }

  if (hash === '#/join') {
    app.innerHTML = joinView();
    document.title = 'أضف عيادتك مجانًا — دليل العيادات';
    return;
  }

  if (hash === '#/thanks') {
    app.innerHTML = thanksView();
    document.title = 'تم استلام الطلب — دليل العيادات';
    return;
  }

  app.innerHTML = homeView();
  document.title = 'اعثر على عيادة قريبة منك — دليل العيادات بالقاهرة';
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
  var type = CLINIC_TYPES.indexOf(clinic.type) === -1 ? 'أخرى' : clinic.type;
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

  if (state.sending) return;
  state.sending = true; state.sendError = false; route();
  var body = { access_key: FORM_KEY, subject: 'New clinic listing request (Cairo site): ' + form.name, from_name: 'Clinic directory Cairo',
    name: form.name, type: form.type, address: form.address, phone: form.phone, email: form.email, whatsapp: form.whatsapp,
    services: form.services, prices: form.prices, consent: 'yes', page_language: 'ar', botcheck: '' };
  fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      state.sending = false;
      if (j && j.success) { state.submitted = JSON.parse(JSON.stringify(form)); go('#/thanks'); }
      else { state.sendError = true; route(); }
    })
    .catch(function () { state.sending = false; state.sendError = true; route(); });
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
    '<button type="button" class="install-close" aria-label="إغلاق">\u00d7</button>';
  document.body.appendChild(bar);
  document.body.style.paddingBottom = bar.offsetHeight ? (bar.offsetHeight + 24) + 'px' : '';
  var close = bar.querySelector('.install-close');
  function dropBar() { bar.remove(); document.body.style.paddingBottom = ''; }
  close.addEventListener('click', function () { dropBar(); });
  var add = bar.querySelector('.install-btn');
  if (add) {
    add.addEventListener('click', function () {
      dropBar();
      if (!installPrompt) return;
      installPrompt.prompt();
      installPrompt.userChoice.finally(function () { installPrompt = null; });
    });
  }
}

window.addEventListener('beforeinstallprompt', function (event) {
  event.preventDefault();
  installPrompt = event;
  showInstallBar('أضف الدليل إلى الشاشة الرئيسية — يفتح بدون اتصال', true);
});

window.addEventListener('appinstalled', function () {
  var bar = document.getElementById('install-bar');
  if (bar) { bar.remove(); document.body.style.paddingBottom = ''; }
});

// iPhone and iPad have no install prompt: show the one-line instructions instead.
(function () {
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (isIOS && !standalone) {
    showInstallBar('للإضافة على الآيفون: زر المشاركة ثم إضافة إلى الشاشة الرئيسية', false);
  }
})();
