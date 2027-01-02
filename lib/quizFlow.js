const access = /* ACCESS */ null;
const adTags = (() => {
  try {
    const params = new URLSearchParams(parent.location.search);
    const tags = {};
    for (const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','ad_id','adset_id','campaign_id','fbclid']) {
      if (params.has(key)) tags[key] = params.get(key).slice(0,256);
    }
    if (Object.keys(tags).length && tags.utm_source !== 'quiz') {
      try {
        const previous = JSON.parse(sessionStorage.getItem('thamra_campaign_v1') || 'null');
        if (tags.fbclid && previous && previous.fbclid === tags.fbclid) {
          const resolved = {...previous, ...tags};
          sessionStorage.setItem('thamra_campaign_v1', JSON.stringify(resolved));
          return resolved;
        }
        sessionStorage.setItem('thamra_campaign_v1', JSON.stringify(tags));
      } catch {}
      return tags;
    }
    try { return JSON.parse(sessionStorage.getItem('thamra_campaign_v1') || '{}'); } catch { return {}; }
  } catch { return {}; }
})();
let quizCompleted = false;
let attempt, lastStage, sequence;
const recommendationIds = new Map();
const sentPixelEvents = new Set();
function beginProgress() {
  attempt = null;
  recommendationIds.clear();
  sentPixelEvents.clear();
  try { sessionStorage.removeItem("thamra_quiz_recommendation"); } catch {}
  if (access.dev || access.demo || access.sample || access.answers || access.paid) return;
  try { attempt = crypto.randomUUID(); } catch { return; }
  sequence = 0;
  lastStage = '';
}
function recordStage(stage, recommendation) {
  const dedupe = recommendation ? stage+':'+recommendation.id : stage;
  if (!attempt || dedupe === lastStage) return;
  lastStage = dedupe;
  fetch('/api/quiz-report/progress', {
    method:'POST', keepalive:true, credentials:'omit', referrerPolicy:'no-referrer',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({run:attempt, stage, seq:++sequence, recommendation})
  }).catch(()=>{});
}

function trackRecommendation(stage) {
  if (!attempt) return;
  const profile = Object.keys(productProfiles).find(key => productProfiles[key] === productRecommendation(state.answers));
  if (!profile) return;
  if (!recommendationIds.has(profile)) {
    try { recommendationIds.set(profile,crypto.randomUUID()); } catch { return; }
  }
  const id = recommendationIds.get(profile);
  const recommendation = {id,profile};
  if (stage === 'product_view') { recordStage(stage, recommendation); return; }
  if (stage === 'product_click' || stage === 'product_landing') {
    let previous;
    try { previous = JSON.parse(sessionStorage.getItem('thamra_quiz_recommendation') || 'null'); } catch {}
    const landed = previous?.id === id && previous.landed === true;
    if (stage !== 'product_landing' || !landed) recordStage(stage, recommendation);
    try {
      sessionStorage.setItem('thamra_quiz_recommendation', JSON.stringify({
        id, run:attempt, profile, seq:sequence, expiresAt:Date.now()+7*86400000,
        ...(landed || stage === 'product_landing' ? {landed:true} : {})
      }));
    } catch {}
  }
}

function quizPixel(event) {
  if (access.dev || access.demo || access.sample || access.answers || access.paid) return;
  const custom = ['QuizStart', 'ConsultationViewed', 'QuizProductViewed', 'QuizProductClicked'].includes(event);
  const eventID = event === 'Lead' ? (contactId && 'lead-' + contactId)
    : event === 'CompleteRegistration' ? (attempt && 'registration-' + attempt)
    : (attempt && event + '-' + attempt);
  if (!eventID || sentPixelEvents.has(eventID)) return;
  try {
    if (typeof parent.fbq !== 'function') return;
    parent.fbq(custom ? 'trackCustom' : 'track', event, {}, {eventID});
    sentPixelEvents.add(eventID);
  } catch { /* Tracking must never block quiz or payment. */ }
}
function packAnswers() {
  return STEPS.map(step => (step.options || []).flatMap((opt,i) => {
    const value = state.answers[step.id];
    return (Array.isArray(value) ? value.includes(opt.value) : value === opt.value) ? [i] : [];
  }));
}

async function startPayment(button) {
  if (button.disabled || access.contactPreview) return;
  const name = document.getElementById('pay-name');
  const phone = document.getElementById('pay-phone');
  const slot = document.getElementById('booking').dataset.slot;
  if (!slot || !name.reportValidity() || !phone.reportValidity()) return;
  if (access.dev) {
    sessionStorage.setItem('quiz-sample', JSON.stringify(packAnswers()));
    location.assign('/api/quiz-report?demo=1');
    return;
  }
  if (!name.value.trim() || phone.value.replace(/\D/g,'').length < 9) {
    showToast('შეამოწმე სახელი და ტელეფონის ნომერი');
    return;
  }
  button.disabled = true;
  recordStage('checkout');
  quizPixel('InitiateCheckout');
  const calendar = document.getElementById('booking');
  calendar.inert = true;
  document.getElementById('pay-error').textContent = '';
  try {
    const res = await fetch('/api/checkout', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({planId:'quiz-report-90', answers:packAnswers(), slot, sessionId:contactId, attribution:adTags,
        customer:{name:name.value.trim(), phone:phone.value.trim()}})
    });
    if (res.status === 409 && (await res.json()).error === 'slot_taken') {
      calendar.inert = false;
      document.getElementById('pay-error').textContent = 'ეს დრო უკვე დაკავებულია. აირჩიე სხვა დრო.';
      return loadBooking(true);
    }
    if (!res.ok) throw Error();
    const {redirect} = await res.json();
    if (new URL(redirect).protocol !== 'https:') throw Error();
    window.top.location.href = redirect;
  } catch {
    calendar.inert = false;
    button.disabled = false;
    document.getElementById('pay-error').textContent = 'გადახდის დაწყება ვერ მოხერხდა. სცადე ხელახლა.';
  }
}

async function loadBooking(beforePayment=false) {
  const el = document.getElementById('booking');
  delete el.dataset.slot;
  el.textContent = 'იტვირთება…';
  try {
    const res = await fetch(beforePayment && !access.dev ? '/api/consultation/slots' : '/api/quiz-report/booking', {cache:'no-store'});
    if(!res.ok) throw Error();
    const {booked, slots, days: dates} = await res.json();
    if(booked) { el.textContent = 'შეხვედრა დაჯავშნილია · ' + booked; return; }
    if (!slots?.length && !dates?.length) throw Error();
    const select = document.createElement('select');
    select.className='w-full p-3 rounded-xl border text-sm mb-4';
    select.setAttribute('aria-label','შეხვედრის თარიღი');
    const days = new Map((dates || []).map(day => [day, []]));
    for(const s of slots){
      const day = s.label.slice(0,s.label.lastIndexOf(','));
      if(!days.has(day)) days.set(day,[]);
      days.get(day).push(s);
    }
    for(const [day, free] of days){
      const option = new Option(day + ' · ' + free.length + ' თავისუფალი დრო',day);
      option.disabled = !free.length;
      select.add(option);
    }
    if(!slots.length){
      select.selectedIndex = 0;
      select.disabled = true;
      el.replaceChildren(select);
      return;
    }
    select.value = [...days.keys()].find(day => days.get(day).length);
    const hours=document.createElement('div');
    hours.className='hours';
    let chosen='';
    const submit = beforePayment ? document.getElementById('pay-submit') : document.createElement('button');
    if(!beforePayment){
    submit.className='bg-burgundy text-white w-full rounded-2xl py-3 text-sm';
    submit.textContent = access.dev ? 'პრევიუ · ჯავშანი არ შეიქმნება' : 'დაადასტურე ვიდეოშეხვედრა';
    }
    submit.disabled = true;
    select.onchange = () => {
      chosen='';
      const availability=document.getElementById('availability');
      if(availability) availability.textContent='ამ დღეს თავისუფალი დროების რაოდენობაა ' + days.get(select.value).length + '. ჯავშანი დადასტურდება გადახდის შემდეგ.';
      delete el.dataset.slot;
      submit.disabled=true;
      hours.replaceChildren();
      for(const slot of days.get(select.value)){
        const time=document.createElement('button');
        time.type='button';
        time.textContent=slot.label.split(',').pop().trim();
        time.setAttribute('aria-pressed','false');
        time.onclick=()=>{
          chosen=slot.start;
          for(const b of hours.children)b.setAttribute('aria-pressed',String(b===time));
          el.dataset.slot=chosen;
          submit.disabled=!beforePayment && access.dev;
        };
        hours.append(time);
      }
    };
    select.onchange();
    if(beforePayment) {
      el.replaceChildren(select,hours);
      return;
    }
    submit.onclick = async () => {
      submit.disabled = select.disabled = true; hours.inert=true;
      try {
        const r = await fetch('/api/quiz-report/booking',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slot:chosen})});
        if(!r.ok) throw Error();
        el.textContent = 'შეხვედრა დაჯავშნილია · ' + (await r.json()).booked;
      } catch {
        showToast('ჯავშანი ვერ დადასტურდა. გადაამოწმე ხელმისაწვდომი დრო.');
        loadBooking();
      }
    };
    el.replaceChildren(select,hours,submit);
  } catch {
    el.textContent = 'დროები ვერ მოიძებნა. დაგვიკავშირდი ნომერზე +995 598 51 11 12.';
  }
}

function triedExternalCare(a) {
  const methods = a.methods || [];
  return !methods.includes('none') && (methods.includes('topical') || methods.includes('natural'));
}

const productProfiles = {
  shedding: {
    label: 'აქტიური თმის ცვენა',
    text: [
      a => 'შენმა პასუხებმა აჩვენა, რომ ახლა შენი თმის ბოლქვებს სიღრმისეული კვება სჭირდება. როდესაც დაბანისას ან დავარცხნისას ჩვეულებრივზე მეტ თმას კარგავ, ეს ნიშანია, რომ ძირები დასუსტდა. ' +
        (triedExternalCare(a) ? 'გარეგანი მოვლა ღერის სტრუქტურას აუმჯობესებს, თუმცა ახალი თმის ზრდის პროცესი ორგანიზმის შიგნით, ფოლიკულის დონეზე იწყება.' : 'ახალი თმის ზრდის პროცესი ორგანიზმის შიგნით, ფოლიკულის დონეზე იწყება.'),
      'ცვენის შესამცირებლად და ახალი, მკვრივი ღერების ამოსაყვანად, თმის ძირებს ყოველდღიურად სჭირდება მიზანმიმართული, ბიოშეღწევადი ნუტრიენტები, რომლებიც მათ უშუალოდ სისხლის მიმოქცევით მიეწოდება.'
    ],
    sample: {q3:0,q8:0,q1:5,q9:4}
  },
  thinning: {
    label: 'თმის გათხელება და მოცულობის დაკარგვა',
    text: [
      a => 'შენმა პასუხებმა აჩვენა, რომ შენმა თმამ სიმკვრივე და ბუნებრივი მოცულობა დაკარგა. როდესაც ახალი ღერები უფრო წვრილი და სუსტი იზრდება, ეს ნიშანია, რომ ფოლიკულს საშენი მასალა აკლია. ' +
        (triedExternalCare(a) ? 'გარეგანი მოვლა რეალურ მოცულობას ვერ შექმნის, ღერის რეალური სისქე ძირის კვებაზეა დამოკიდებული.' : 'ღერის რეალური სისქე ძირის კვებაზეა დამოკიდებული.'),
      'თმის გათხელების შესაჩერებლად და მკვრივი, ძლიერი ღერების ჩამოსაყალიბებლად, ბოლქვებს ყოველდღიურად სჭირდება ბიოშეღწევადი ნუტრიენტები, რომლებიც მათ უშუალოდ ორგანიზმის შიგნიდან ამარაგებს.'
    ],
    sample: {q3:0,q8:1,q1:1,q9:0}
  },
  postpartum: {
    label: 'მშობიარობის შემდგომი თმის ცვლილება',
    text: [
      'შენმა პასუხებმა აჩვენა, რომ ახლა მშობიარობის შემდგომ, აღდგენის ეტაპზე ხარ. ამ პერიოდში ჰორმონალური ცვლილებები, უძილობა და მომატებული დატვირთვა პირდაპირ აისახება თმის ბოლქვებზე, რაც ხშირად თმის სიმკვრივის შემცირებასა და ინტენსიურ ცვენას იწვევს. როდესაც ორგანიზმი რესურსებს აღდგენისკენ მიმართავს, ფოლიკულებს ყოველდღიური, სისტემური შევსება სჭირდება.',
      'იმისათვის, რომ დასუსტებულ ძირებს ბუნებრივი სიმტკიცისა და მოცულობის დაბრუნებაში დაეხმარო, მნიშვნელოვანია სათანადო დასვენება და მიზანმიმართული, ბიოშეღწევადი ნუტრიენტებით თმის კვება შიგნიდან.'
    ],
    sample: {q3:2,q3b:1,q8:0,q1:5,q9:1}
  },
  menopause: {
    label: 'მენოპაუზის პერიოდში თმის ცვლილება',
    text: [
      'შენმა პასუხებმა აჩვენა, რომ შენი თმა ცხოვრების იმ ეტაპზეა, როდესაც ჰორმონალური გარდაქმნები პირდაპირ ცვლის თმის ფოლიკულის მუშაობას. ამ დროს თმის ზრდის ფაზა მოკლდება, თმის საშენი ცილის კოლაგენის სინთეზი ნელდება და თმის ღერი თანდათან კარგავს დიამეტრს, ელასტიურობასა და ბუნებრივ სიმკვრივეს.',
      'იმისათვის, რომ ფოლიკულებს ზრდის ფაზის გახანგრძლივებაში დაეხმარო და ახალი ღერები უფრო მკვრივი, ელასტიური და ძლიერი ამოვიდეს, თმის ძირებს ყოველდღიურად სჭირდება მიზანმიმართული, ბიოშეღწევადი სამშენებლო ელემენტები შიგნიდან.'
    ],
    sample: {q3:3,q8:1,q1:1,q9:2,q2:3}
  },
  breakage: {
    label: 'მშრალი და მტვრევადი თმა',
    text: [
      'შენმა პასუხებმა აჩვენა, რომ ახლა შენი თმის ღერებს სტრუქტურული სიმტკიცე და შიდა ტენიანობა აკლია. როდესაც თმა შრება, ელასტიურობას კარგავს და შუა გზაში ტყდება, ეს ნიშნავს, რომ ღერის მთავარი სამშენებლო ცილა, კერატინი დასუსტებულია.',
      'იმისათვის, რომ თმის მტვრევადობა შეაჩერო, სასურველი სიგრძე შეინარჩუნო და ბუნებრივი ბზინვარება დაიბრუნო, ბოლქვებს ყოველდღიურად სჭირდება ბიოშეღწევადი ნუტრიენტები, რომლებიც ახალ ღერს თავიდანვე ელასტიურსა და ძლიერს აყალიბებს.'
    ],
    sample: {q3:0,q8:2,q1:3,q9:3}
  },
  prevention: {
    label: 'ჯანსაღი თმის შენარჩუნება',
    text: [
      'შენმა პასუხებმა აჩვენა, რომ ამ ეტაპზე შენი თმა სტაბილურ მდგომარეობაშია და მთავარი მიზანი მისი ბუნებრივი სისქისა და სიმკვრივის შენარჩუნებაა. თმის ფოლიკულების რესურსი წლებთან ერთად, სტრესისა და გარემო ფაქტორების ფონზე ბუნებრივად ილევა. პრევენციული, შინაგანი კვება სწორედ მაშინაა ყველაზე ეფექტური, როდესაც ბოლქვები ჯერ კიდევ ძლიერია, ეს იცავს ღერს მომავალი გათხელებისგან და უნარჩუნებს მას ზრდის სტაბილურ ტემპს.',
      'იმისათვის, რომ თმის სტრუქტურა არ დასუსტდეს და ბუნებრივი მოცულობა და ბზინვარება წლების განმავლობაში შეინარჩუნო, ფოლიკულებს ყოველდღიურად სჭირდება ბიოშეღწევადი ნუტრიენტების მუდმივი მარაგი.'
    ],
    sample: {q3:0,q8:3,q1:4,q9:4}
  }
};

function productRecommendation(a) {
  const concerns = a.q8 || [];
  // Prevention is an exclusive answer. Life-stage profiles take priority for women reporting a concern.
  if (concerns.includes('პრევენცია')) return productProfiles.prevention;
  if (a.q3 === 'მშობიარობის შემდგომი პერიოდი') return productProfiles.postpartum;
  if (a.q3 === 'პერიმენოპაუზა ან მენოპაუზა') return productProfiles.menopause;
  if (concerns.includes('შეთხელება') && (a.q1 || []).includes('სქელი და მოცულობითი')) return productProfiles.thinning;
  if (concerns.includes('მტვრევადობა') && !concerns.includes('ცვენა') && !concerns.includes('შეთხელება')) return productProfiles.breakage;
  if (concerns.includes('შეთხელება') && !concerns.includes('ცვენა')) return productProfiles.thinning;
  return productProfiles.shedding;
}

function previewProductProfiles() {
  if (!access.dev || !access.sample) return '';
  const links = Object.entries(productProfiles).map(([key,profile]) =>
    `<a href="/api/quiz-report?sample=free&profile=${key}#product-recommendation" ${access.sampleProfile===key?'aria-current="page"':''}>${profile.label}</a>`).join('');
  return `<nav class="profile-preview" aria-label="სატესტო პროფილები"><strong>პრევიუ · აირჩიე პროფილი</strong><div>${links}</div></nav>`;
}

function previewProductAnswers() {
  const profile = productProfiles[access.sampleProfile];
  if (!profile) return null;
  return STEPS.map(step => {
    if (Object.hasOwn(profile.sample,step.id)) return [profile.sample[step.id]];
    return step.options && !step.condition ? [step.id === 'q3' ? 0 : 1] : [];
  });
}
window.onload = () => {
  const answers = access.demo || access.sample ? (previewProductAnswers() || JSON.parse(sessionStorage.getItem('quiz-sample') || 'null') || STEPS.map(step => step.options && !step.condition ? [step.id === 'q3' ? 0 : 1] : [])) : access.answers;
  if (answers) {
    // Earlier purchases stored a single experience question at the end.
    if (answers.length === STEPS.length - 1) {
      const previous = answers.pop();
      answers.push([], previous.map(i => [0, 2, 3][i]));
    }
    STEPS.forEach((step,i) => {
      if(!step.options) return;
      if (step.id === 'q2') {
        const [group, age] = answers[i] || [];
        if (Number.isInteger(age) && age >= 18 && age <= 120 && ageGroup(age) === group) state.age = age;
      }
      const selected = step.options.filter((_,j)=>answers[i]?.includes(j)).map(opt=>opt.value);
      state.answers[step.id] = step.type === 'multi' ? selected : selected[0] ?? null;
    });
    state.screen=access.contactPreview ? 'contact' : 'results';
    state.unlockedPaid=access.paid;
  }
  render();
  if(answers && !access.contactPreview) animateResultVisuals();
  if(access.sampleProfile && location.hash === '#product-recommendation') document.getElementById('product-recommendation')?.scrollIntoView({block:'start'});

  if(access.demo) {
    const note = document.createElement('p');
    note.className='text-center text-sm p-3 bg-blush';
    note.textContent='შეფასების ნიმუში';
    document.getElementById('app-root').before(note);
  }
};

let contactSaved = false, contactId = null, contactBusy = false;
function countQuizAnswers() {
  if (!attempt || access.dev || access.demo || access.sample || access.answers) return;
  const choices = id => {
    const selected = [state.answers[id]].flat();
    return STEPS.find(s=>s.id===id).options.flatMap((o,i)=>selected.includes(o.value)?[i]:[]);
  };
  fetch('/api/quiz-report/totals',{
    method:'POST', credentials:'omit', referrerPolicy:'no-referrer', keepalive:true,
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({age:choices('q2'),concerns:choices('q8'),goals:choices('q1')})
  }).catch(()=>{});
}

function renderContact(root) {
  root.innerHTML = `<form id="quiz-contact" class="fade-in">
    <h2 class="question-title">შენი შეფასება მზადაა.</h2>
    <label for="quiz-email">ელ.ფოსტა *</label>
    <input id="quiz-email" type="email" autocomplete="email" maxlength="254" required>
    <label for="quiz-phone">მიუთითე შენი მობილურის ნომერი <span>(არასავალდებულო)</span></label>
    <input id="quiz-phone" type="tel" autocomplete="tel" maxlength="32">
    <p role="alert"></p>
    <button type="submit">მაჩვენე ჩემი შედეგი</button>
    <small>
      <a href="/privacy" target="_blank" rel="noopener noreferrer">კონფიდენციალურობის პოლიტიკა</a>
    </small>
  </form>`;
  const form = root.querySelector('form');
  const email = form.querySelector('#quiz-email');
  const phone = form.querySelector('#quiz-phone');
  const error = form.querySelector('[role=alert]');
  const button = form.querySelector('button');
  if (access.contactPreview) form.noValidate = true;
  form.onsubmit = async e => {
    e.preventDefault();
    if (access.contactPreview) { state.screen='results'; render(); animateResultVisuals(); return; }
    if (contactBusy || contactSaved) return;
    const address = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      error.textContent = 'შეიყვანე სწორი ელ.ფოსტა';
      return email.focus();
    }
    error.textContent = '';
    contactBusy = button.disabled = email.disabled = phone.disabled = true;
    button.textContent = 'იტვირთება…';
    try {
      contactId ||= crypto.randomUUID();
      const response = await fetch('/api/quiz-report/contact', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({id:contactId, attribution:adTags,
          email:address, phone:phone.value.trim()})
      });
      if (!response.ok || !(await response.json()).saved) throw Error();
      contactSaved = true;
      try { countQuizAnswers(); } catch { /* Statistics never block results. */ }
      recordStage('saved');
      quizPixel('Lead');
    } catch {
      error.textContent = 'დაფიქსირდა შეცდომა. გთხოვ, სცადე ხელახლა.';
      button.textContent = 'მაჩვენე ჩემი შედეგი';
      return;
    } finally {
      contactBusy = button.disabled = email.disabled = phone.disabled = false;
    }
    startAnalyzing();
  };
}

function ageGroup(age) {
  return [25,34,44,54,Infinity].findIndex(limit => age <= limit);
}

// Illustrative quiz weights only. The six original factor scores stay unchanged.
function hairAgeDelta(factors) {
  const weights = {
    aging:{low:-1,mid:1,high:3}, hormones:{low:-1,mid:1,high:2},
    stress:{low:-1,mid:1,high:2}, nutrition:{low:-1,mid:1,high:2},
    energy:{low:-1,mid:0,high:2}, lifestyle:{low:-1,mid:0,high:1}
  };
  const change = f => weights[f.id][f.status.key];
  return {change, delta:factors.reduce((sum,f)=>sum+change(f),0)};
}

// Use the established sample baselines only for the estimate, never as a reported age.
function hairAgeBase() {
  const index = STEPS.find(s=>s.id==='q2').options.findIndex(o=>o.value===state.answers.q2);
  return state.age ?? [22,32,40,50,60][index];
}

function renderHairAge(factors) {
  if (!hairAgeBase()) return '';
  const a=state.answers;
  const {change,delta}=hairAgeDelta(factors);
  const reasons = {
    aging: a.q8.includes('შეთხელება')?'თმის გათხელება':a.q8.includes('ცვენა')?'თმის ცვენა':'ასაკობრივი ჯგუფი',
    hormones: a.q3==='არცერთი ჩამოთვლილი'?'ასაკობრივი ჯგუფი':a.q3,
    stress: [a.q4!=='დაბალი' && 'სტრესი', ({
      'ჩაძინება მიჭირს':'ჩაძინების სირთულე','ღამით გამოღვიძება':'წყვეტილი ძილი',
      'გამოუძინებელი':'ძილის ნაკლებობა'
    })[a.q5]].filter(Boolean),
    nutrition: a.q7==='ზოგჯერ ვახერხებ სწორად კვებას'?'კვების ჩვევები':a.q7==='დიეტა'?'დიეტა ან წონის კლება':'არარეგულარული კვება ან ცილის ნაკლებობა',
    energy:'დაბალი ენერგია',
    lifestyle:'თავის კანის მდგომარეობა'
  };
  const names = [...new Set(factors.filter(f=>delta>0?change(f)>0:change(f)<0)
    .flatMap(f=>delta>0?reasons[f.id]:f.name))].slice(0,3);
  const list = names.length > 1 ? names.slice(0,-1).join(', ') + ' და ' + names.at(-1) : names[0];
  const why = delta>0 ? 'შენს პასუხებში გამოიკვეთა '+list+'. ამ ფაქტორებმა გაზარდა თმის სიმბოლური ასაკი.' :
    delta<0 ? 'შეფასებაზე დადებითად აისახა '+list+'.' :
    'ექვსი ფაქტორის მიხედვით მიღებული სხვაობები ერთმანეთს აბალანსებს.';
  return `<section class="hair-age" aria-labelledby="age-heading">
    <h2 id="age-heading">შენი თმის ასაკი</h2>
    <div class="age-ring"><strong>${hairAgeBase()+delta}</strong>წელი</div>

    <details><summary>რატომ?</summary><p>${why}</p></details>
  </section>`;
}