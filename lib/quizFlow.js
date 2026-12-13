const access = /* ACCESS */;
function switchResultView(view) {
  state.activeResultView = view;
  render();
  window.scrollTo(0,0);
  if(view === 'free') animateResultVisuals();
}

function packAnswers() {
  return STEPS.map(step => (step.options || []).flatMap((opt,i) => {
    const value = state.answers[step.id];
    return (Array.isArray(value) ? value.includes(opt.value) : value === opt.value) ? [i] : [];
  }));
}

async function startPayment(button) {
  const name = document.getElementById('pay-name');
  const phone = document.getElementById('pay-phone');
  if (access.dev) {
    sessionStorage.setItem('quiz-sample', JSON.stringify(packAnswers()));
    location.assign('/api/quiz-report?demo=1');
    return;
  }
  if (!name.reportValidity() || !phone.reportValidity()) return;
  if (!name.value.trim() || phone.value.replace(/\D/g,'').length < 9) {
    showToast('შეამოწმე სახელი და ტელეფონის ნომერი');
    return;
  }
  button.disabled = true;
  try {
    const res = await fetch('/api/checkout', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({planId:'quiz-report-90', answers:packAnswers(),
        customer:{name:name.value.trim(), phone:phone.value.trim()}})
    });
    if (!res.ok) throw Error();
    const {redirect} = await res.json();
    if (new URL(redirect).protocol !== 'https:') throw Error();
    window.top.location.href = redirect;
  } catch {
    button.disabled = false;
    document.getElementById('pay-error').textContent = 'გადახდის დაწყება ვერ მოხერხდა. სცადე ხელახლა.';
  }
}

async function loadBooking() {
  const el = document.getElementById('booking');
  el.textContent = 'იტვირთება…';
  try {
    const res = await fetch('/api/quiz-report/booking', {cache:'no-store'});
    if(!res.ok) throw Error();
    const {booked, slots} = await res.json();
    if(booked) { el.textContent = 'შეხვედრა დაჯავშნილია · ' + booked; return; }
    if (!slots?.length) throw Error();
    const select = document.createElement('select');
    select.className='w-full p-3 rounded-xl border text-sm mb-4';
    select.setAttribute('aria-label','შეხვედრის თარიღი');
    const days = new Map();
    for(const s of slots){
      const day = s.label.slice(0,s.label.lastIndexOf(','));
      if(!days.has(day)) days.set(day,[]);
      days.get(day).push(s);
    }
    for(const day of days.keys()) select.add(new Option(day,day));
    const hours=document.createElement('div');
    hours.className='hours';
    let chosen='';
    const submit = document.createElement('button');
    submit.className='bg-burgundy text-white w-full rounded-2xl py-3 text-sm';
    submit.textContent = access.dev ? 'პრევიუ · ჯავშანი არ შეიქმნება' : 'დაადასტურე ვიდეო-შეხვედრა';
    submit.disabled = true;
    select.onchange = () => {
      chosen='';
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
          submit.disabled=access.dev;
        };
        hours.append(time);
      }
    };
    select.onchange();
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
  const answers = access.demo || access.sample ? (JSON.parse(sessionStorage.getItem('quiz-sample') || 'null') || STEPS.map(step => step.options && !step.condition ? [1] : [])) : access.answers;
  if (answers) {
    STEPS.forEach((step,i) => {
      if(!step.options) return;
      const selected = step.options.filter((_,j)=>answers[i]?.includes(j)).map(opt=>opt.value);
      state.answers[step.id] = step.type === 'multi' ? selected : selected[0] ?? null;
    });
    state.screen='results';
    state.unlockedPaid=access.paid;
    state.activeResultView=access.paid?'paid':'free';
  }
  render();
  if(answers && !access.paid) animateResultVisuals();
  if(access.sample) document.getElementById("paywall-section")?.scrollIntoView();
  if(access.demo) {
    const note = document.createElement('p');
    note.className='text-center text-sm p-3 bg-blush';
    note.textContent='სატესტო ანგარიში · თანხა არ ჩამოჭრილა';
    document.getElementById('app-root').before(note);
  }
};
