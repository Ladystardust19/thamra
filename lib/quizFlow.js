const access = /* ACCESS */ null;
let quizCompleted = false;
function quizPixel(event) {
  if (access.dev || access.demo || access.sample) return;
  try {
    if (event === 'QuizStart') parent.fbq?.('trackCustom', event);
    else parent.fbq?.('track', event);
  } catch { /* Tracking must never block quiz or payment. */ }
}
function packAnswers() {
  return STEPS.map(step => (step.options || []).flatMap((opt,i) => {
    const value = state.answers[step.id];
    return (Array.isArray(value) ? value.includes(opt.value) : value === opt.value) ? [i] : [];
  }));
}

async function startPayment(button) {
  if (button.disabled) return;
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
  quizPixel('InitiateCheckout');
  const calendar = document.getElementById('booking');
  calendar.inert = true;
  document.getElementById('pay-error').textContent = '';
  try {
    const res = await fetch('/api/checkout', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({planId:'quiz-report-90', answers:packAnswers(), slot,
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

window.onload = () => {
  const answers = access.demo || access.sample ? (JSON.parse(sessionStorage.getItem('quiz-sample') || 'null') || STEPS.map(step => step.options && !step.condition ? [step.id === 'q3' ? 0 : 1] : [])) : access.answers;
  if (answers) {
    // Earlier purchases stored a single experience question at the end.
    if (answers.length === STEPS.length - 1) {
      const previous = answers.pop();
      answers.push([], previous.map(i => [0, 2, 3][i]));
    }
    STEPS.forEach((step,i) => {
      if(!step.options) return;
      const selected = step.options.filter((_,j)=>answers[i]?.includes(j)).map(opt=>opt.value);
      state.answers[step.id] = step.type === 'multi' ? selected : selected[0] ?? null;
    });
    state.screen='results';
    state.unlockedPaid=access.paid;
  }
  render();
  if(answers) animateResultVisuals();

  if(access.demo) {
    const note = document.createElement('p');
    note.className='text-center text-sm p-3 bg-blush';
    note.textContent='შეფასების ნიმუში';
    document.getElementById('app-root').before(note);
  }
};

let contactPhone = '', contactId = null, contactBusy = false;
function renderContact(root) {
  root.innerHTML = `<form id="quiz-contact" class="fade-in">
    <h2 class="question-title">შენი შეფასება</h2>
    <label for="quiz-phone">ტელეფონის ნომერი *</label>
    <input id="quiz-phone" type="tel" autocomplete="tel" placeholder="+995 5XX XXX XXX" maxlength="24" required>
    <label for="quiz-email">ელ.ფოსტა <span>(არასავალდებულო)</span></label>
    <input id="quiz-email" type="email" autocomplete="email" maxlength="254">
    <p role="alert"></p>
    <button type="submit">მაჩვენე ჩემი შედეგი</button>
    <small>შენს ნომერს მხოლოდ შენი შედეგისა და შეთავაზებისთვის გამოვიყენებთ.
      <a href="/privacy" target="_blank" rel="noopener noreferrer">კონფიდენციალურობის პოლიტიკა</a>
    </small>
  </form>`;
  const form = root.querySelector('form');
  const phone = form.querySelector('#quiz-phone');
  const email = form.querySelector('#quiz-email');
  const error = form.querySelector('[role=alert]');
  const button = form.querySelector('button');
  form.onsubmit = async e => {
    e.preventDefault();
    if (contactBusy) return;
    const digits = phone.value.replace(/[\s()-]/g, '').replace(/^\+?995/, '');
    const address = email.value.trim();
    if (!/^5[0-9]{8}$/.test(digits)) {
      error.textContent = 'შეიყვანე სწორი მობილურის ნომერი';
      return phone.focus();
    }
    if (address && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      error.textContent = 'შეიყვანე სწორი ელ.ფოსტა';
      return email.focus();
    }
    error.textContent = '';
    contactBusy = button.disabled = phone.disabled = email.disabled = true;
    button.textContent = 'იტვირთება…';
    try {
      contactId ||= crypto.randomUUID();
      const response = await fetch('/api/quiz-report/contact', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({id:contactId, phone:'+995'+digits, email:address || null})
      });
      if (!response.ok || !(await response.json()).saved) throw Error();
      contactPhone = '+995'+digits;
    } catch {
      error.textContent = 'დაფიქსირდა შეცდომა. გთხოვ, სცადე ხელახლა.';
      button.textContent = 'მაჩვენე ჩემი შედეგი';
      return;
    } finally {
      contactBusy = button.disabled = phone.disabled = email.disabled = false;
    }
    startAnalyzing();
  };
}
