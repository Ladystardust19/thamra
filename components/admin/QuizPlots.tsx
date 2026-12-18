import { categories, fields, type Totals } from "@/lib/quizTotals";
import { stages } from "@/lib/quizProgress";
import type {Summary} from "@/lib/quizProfile";

type Bar = {label:string;value:number;note?:string};
function Bars({items,base,rose=false}:{items:Bar[];base:number;rose?:boolean}){
  return <ul className="space-y-4">{items.map(({label,value,note})=>
    <li key={label}>
      <div className="flex justify-between items-baseline gap-3 mb-1 text-sm">
        <span>{label}</span><strong className="shrink-0 tabular-nums">{value} {note && <span className="font-normal text-[#79565c]">{note}</span>}</strong>
      </div>
      <div className="rounded-full h-2.5 bg-[#eee2da] overflow-hidden" aria-hidden>
        <div className="h-full rounded-full" style={{width:Math.min(100,value*100/Math.max(base,1))+'%',
          background:rose?'linear-gradient(90deg,#a44a56,#d48b78)':'linear-gradient(90deg,#531726,#a03c50)'}}/>
      </div>
    </li>)}</ul>
}
const card="rounded-3xl border border-[#e7d6cc] bg-[#fffcf9] p-5 md:p-7 text-[#491b28] min-w-0";
const title="font-display text-2xl leading-snug mb-5";
export function QuizPlots({rows,starts}:{starts:number;rows:{id:string;reached:number;stopped:number}[]}){
  const count=(id:string)=>rows.find(r=>r.id===id)?.reached??0;
  const flow=['q8','q1','contact','saved','results','consult','checkout'].filter(id=>rows.some(r=>r.id===id)).map((id,i)=>({
    label:i===0?'დაიწყო ქვიზი':i===1?'ბოლო კითხვა':stages[id],value:i===0?starts:count(id)}));
  const exits=rows.filter(r=>r.stopped).sort((a,b)=>b.stopped-a.stopped).map(r=>({
    label:stages[r.id],value:r.stopped,note:' / '+r.reached+' ('+Math.round(100*r.stopped/r.reached)+'%)'}));
  return <div className="grid gap-4">
    <div className="rounded-3xl px-6 py-7 md:px-9 text-[#fff7ef] flex flex-wrap items-center justify-between gap-5" style={{background:'linear-gradient(110deg,#421321,#832e40)'}}>
      <div><p className="text-sm text-[#efd6be]">კონსულტაციის შეთავაზება ნახა</p>
        <div className="font-display text-6xl my-2">{count('consult')}</div>
        <p className="text-sm">შედეგი გაიხსნა {count('results')} მცდელობისას</p>
      </div>
      {flow.filter((f,i)=>i===0||i===3||(i===6&&f.value>0)).map(({label,value})=><div key={label} className="flex-1 min-w-[110px] text-center">
        <div className="font-display text-3xl">{value}</div><div className="text-sm text-[#efd6be]">{label}</div>
      </div>)}
    </div>
    <div className="grid gap-4 lg:grid-cols-2">
      <section className={card}><h2 className={title}>რამდენმა მიაღწია თითოეულ ეტაპს?</h2>
        <Bars items={flow} base={Math.max(...flow.map(f=>f.value))}/></section>
      <section className={card}><h2 className={title}>სად შეწყდა ყველაზე მეტი მცდელობა?</h2>
        {exits.length?<><p className="mb-5 text-sm">შეწყვეტილი / ეტაპამდე მისული</p>
        <Bars items={exits.slice(0,6)} base={exits[0].value} rose/></>:<p>შეწყვეტა ჯერ არ დაფიქსირებულა.</p>}</section>
    </div>
  </div>
}


export function AnswerPlots({stats}:{stats:Totals}){
  const headings={age:'ასაკის განაწილება',concerns:'თმის პრობლემები',goals:'სასურველი შედეგები'};
  return <section className="space-y-4 mb-8">
    <div className="rounded-3xl bg-[#541927] text-[#fff7ef] p-6">
      <h2 className="text-xl">დასრულებული კითხვარები · {stats.total}</h2>
      <p className="text-sm mt-2">ყველა ახალი შეფასება. ერთ კითხვარში შესაძლებელია რამდენიმე პრობლემისა და მიზნის მონიშვნა. კონტაქტების ფილტრი ამ გრაფიკებზე არ მოქმედებს.</p>
    </div>
    <div className="grid gap-4 xl:grid-cols-3">
      {fields.map(k=>{
        const items=categories[k].map((label,i)=>{
          const value=stats.counts[k]?.[i]??0;
          return {label,value,note:stats.total?Number((100*value/stats.total).toFixed(1))+'%':'0%'};
        });
        if(k!=='age')items.sort((a,b)=>b.value-a.value);
        return <section className={card} key={k}><h2 className={title}>{headings[k]}</h2>
          <Bars items={items} base={stats.total} rose={k==='concerns'}/></section>;
      })}
    </div>
  </section>;
}

export function ProfilePlots({profiles}:{profiles:(Summary & {contactKey:string})[]}){
  // Leads arrive newest first. Count the latest consented submission per contact.
  const seen=new Set<string>();
  const unique=profiles.filter(p=>{
    if(!p.details||seen.has(p.contactKey))return false;
    seen.add(p.contactKey);
    return true;
  });
  const people=unique.map(p=>p.details!);
  const total=people.length;
  if (!total) return null;
  const ages=[18,26,35,45,55].map((a,i,all)=>({label:all[i+1]?a+'–'+(all[i+1]-1):'55+',
    value:people.filter(p=>p.ageBand ? p.ageBand===(all[i+1]?a+'-'+(all[i+1]-1):'55+') : p.age!=null&&p.age>=a&&p.age<(all[i+1]??121)).length}));
  function rank(field:'concerns'|'goals'){
    const counts=new Map<string,number>();
    for(const p of people)for(const label of Array.from(new Set(p[field])))counts.set(label,(counts.get(label)||0)+1);
    return Array.from(counts,([label,value])=>({label,value})).sort((a,b)=>b.value-a.value);
  }
  const charts=[
    {heading:'ასაკის განაწილება',items:ages},
    {heading:'თმის პრობლემები',items:rank('concerns')},
    {heading:'სასურველი შედეგები',items:rank('goals')}
  ];
  return <section className="mb-6 space-y-4">
    <div className="rounded-3xl p-5 md:p-7 text-[#fff7ef] grid grid-cols-2 lg:grid-cols-4 gap-5" style={{background:'linear-gradient(110deg,#421321,#832e40)'}}>
      {[['მონაწილეები',total],['ნახა შეთავაზება',unique.filter(p=>p.viewed).length],
        ['დაიწყო გადახდა',unique.filter(p=>p.checkout).length],['დაჯავშნა',unique.filter(p=>p.booked).length]].map(([label,n])=>
        <div key={label}><strong className="text-3xl block tabular-nums">{n}</strong><span className="text-sm">{label}</span></div>)}
    </div>
    <p className="text-sm">ადრე შენახული შეფასებები. თითო კონტაქტზე ითვლება თანხმობით შენახული ბოლო შეფასება. პრობლემებისა და მიზნების არჩევისას რამდენიმე პასუხის მონიშვნა შეიძლება.</p>
    <div className="grid gap-4 xl:grid-cols-3">
      {charts.map(({heading,items},i)=><section key={heading} className={card}>
        <h2 className={title}>{heading}</h2>
        {total?<Bars items={items.map(item=>({...item,note:Number((100*item.value/total).toFixed(1))+'%'}))} base={total} rose={i===1}/>:
          <p className="text-sm text-[#79565c]">მონაცემები ჯერ არ არის.</p>}
      </section>)}
    </div>
  </section>
}

export function ProfileDetail({profile}:{profile:Summary}){
  const d=profile.details;
  if(!d)return <p>შეფასება არ შენახულა.</p>;
  return <section className="text-sm space-y-4">
    <p>ასაკი <b>{d.ageBand?.replace('-', '–') ?? d.age}</b> · თმის სავარაუდო ასაკი <b>{d.hairAge}</b></p>
    <p><b>თმის ცვლილებები</b><br/>{d.concerns.join(' • ')}</p>
    <p><b>სასურველი შედეგი</b><br/>{d.goals.join(' • ')}</p>
    <Bars base={100} items={d.factors.map(f=>({label:f.name,value:f.score,note:f.score>=70?'მაღალი გავლენა':f.score>=45?'საშუალო გავლენა':'სტაბილური'}))}/>
    {[['შეთავაზება ნახა',profile.viewed],['გადახდა დაიწყო',profile.checkout],['დაჯავშნა',profile.booked]].map(([label,yes])=>
      <p key={String(label)} className="flex justify-between gap-2"><span>{label}</span><b>{yes?'დიახ':'არ დაფიქსირებულა'}</b></p>)}
  </section>
}
