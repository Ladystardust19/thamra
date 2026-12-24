"use client";
import {useEffect,useState} from "react";
import {supabase} from "@/lib/supabase";
import {fetchOrders,type DateRange} from "@/lib/adminData";

type Row={created_at:string;session_id:string;screen:string;event_type:string;meta:Record<string,unknown>|null};
export default function SalesFunnelTab({range}:{range:DateRange}) {
  const [data,setData]=useState<{rows:Row[];paid:number;quizPaid:number;revenue:number}|null>(null);
  const [error,setError]=useState(false);
  useEffect(()=>{
    let alive=true;setData(null);setError(false);
    async function load(){
      try{
        const rows:Row[]=[];
        for(let i=0;;i+=1000){
          const {data:page,error}=await supabase.from("quiz_events").select("created_at,session_id,screen,event_type,meta")
            .in("event_type",["report_progress","sales_funnel_v1","checkout_detail_v1"])
            .in("screen",["q8","results","product_landing","nano_view","nano_checkout","nano_payment","open","plan_change","field_focus","field_filled","field_cleared","terms_checked","terms_unchecked","submit","payment_error","payment_redirect","heartbeat","hidden","back"])
            .gte("created_at",range.from.toISOString()).lte("created_at",range.to.toISOString()).order("created_at").order("id").range(i,i+999);
          if(error)throw error;
          rows.push(...(page??[]));if(!page||page.length<1000)break;
        }
        const orders=(await fetchOrders(range)).filter(o=>o.status==="completed"&&o.program_id.startsWith("nano-collagen"));
        if(alive)setData({rows,paid:orders.length,quizPaid:orders.filter(o=>!!o.payment_detail?.quizRecommendationId).length,revenue:orders.reduce((n,o)=>n+Number(o.amount),0)});
      }catch{if(alive)setError(true);}
    }
    void load();return()=>{alive=false;};
  },[range]);
  if(!data)return <p className="py-8 text-muted">{error?"სტატისტიკის ჩატვირთვა ვერ მოხერხდა.":"იტვირთება…"}</p>;
  const count=(stage:string,quizOnly=false)=>new Set(data.rows.filter(r=>r.screen===stage&&(!quizOnly||!!r.meta?.recommendationId)).map(r=>r.session_id)).size;
  const rows=[
    ["ქვიზი დაიწყო",count("q8"),count("q8")],
    ["ქვიზის შედეგი ნახა",count("results"),count("results")],
    ["პროდუქტზე გადავიდა",count("product_landing"),count("nano_view")],
    ["შეკვეთის გვერდი გახსნა",count("nano_checkout",true),count("nano_checkout")],
    ["ბანკის გადახდაზე გადავიდა",count("nano_payment",true),count("nano_payment")],
    ["წარმატებული შეკვეთები",data.quizPaid,data.paid]
  ];
  const visits=new Map<string,Row[]>();
  for(const r of data.rows){if(r.event_type!=="checkout_detail_v1"||typeof r.meta?.visit!=="string")continue;const list=visits.get(r.meta.visit)??[];list.push(r);visits.set(r.meta.visit,list);}
  const labels:Record<string,string>={open:"გახსნა",plan_change:"კურსი შეცვალა",field_focus:"ველზე გადავიდა",field_filled:"შევსება დაიწყო",field_cleared:"ველი გაასუფთავა",terms_checked:"პირობებს დაეთანხმა",terms_unchecked:"თანხმობა მოხსნა",submit:"გადახდას დააჭირა",payment_error:"გადახდის დაწყების შეცდომა",payment_redirect:"ბანკზე გადამისამართდა",back:"უკან დაბრუნდა",hidden:"გვერდი დაიმალა",heartbeat:"გვერდზე იმყოფებოდა"};
  const fields:Record<string,string>={name:"სახელი",phone:"ტელეფონი",email:"ელფოსტა",city:"ქალაქი",address:"მისამართი"};
  const fmt=(ms:number)=>Math.floor(ms/60000)+" წთ "+Math.floor(ms/1000)%60+" წმ";
  return <section className="space-y-5">
    <h2 className="font-display text-3xl text-oxblood">გაყიდვების ეტაპები</h2>
    <p className="text-sm text-muted">არჩეულ პერიოდში დაფიქსირებული უნიკალური სესიები და წარმატებული შეკვეთები. ეს არის ეტაპების რაოდენობები და არა ერთი დახურული კოჰორტა. ახალი ეტაპები მხოლოდ თრექინგის ჩართვის შემდეგ ითვლება.</p>
    <div className="overflow-x-auto rounded-xl border border-gold/25 bg-white/60">
      <table className="w-full text-sm text-left"><thead><tr className="border-b border-gold/25"><th className="p-4">ეტაპი</th><th className="p-4">ქვიზიდან</th><th className="p-4">ყველა წყარო</th></tr></thead><tbody>
      {rows.map(([label,quiz,all],i)=><tr key={label} className="border-b border-gold/10"><td className="p-4">{label}</td><td className="p-4 font-semibold">{quiz}</td><td className="p-4">{i<2?"—":all}</td></tr>)}
      </tbody></table>
    </div>
    <h3 className="font-display text-2xl text-oxblood">შეკვეთის გვერდის აქტივობა</h3>
    <p className="text-sm text-muted">ანონიმური ვიზიტები. დრო არის დაფიქსირებული ხილული დრო; დახურვისას ბოლო წამები შეიძლება არ ჩაიწეროს. ველების შიგთავსი არ ინახება.</p>
    <div className="overflow-x-auto rounded-xl border border-gold/25 bg-white/60">
      <table className="w-full text-sm text-left"><thead><tr><th className="p-3">გახსნა</th><th className="p-3">წყარო</th><th className="p-3">კურსი / ფასი</th><th className="p-3">დრო</th><th className="p-3">მოქმედებები</th></tr></thead><tbody>
      {[...visits.entries()].reverse().map(([id,list])=>{const events=[...list].sort((a,b)=>Number(a.meta?.seq)-Number(b.meta?.seq));const first=events[0],last=events[events.length-1];const duration=Math.max(...events.map(e=>Number(e.meta?.elapsed)||0));const actions=events.filter(e=>!["heartbeat","hidden"].includes(e.screen));return <tr key={id} className="border-t border-gold/10 align-top"><td className="p-3 whitespace-nowrap">{new Date(first.created_at).toLocaleString("ka-GE",{timeZone:"Asia/Tbilisi"})}</td><td className="p-3">{first.meta?.recommendationId?"ქვიზი":"სხვა"}</td><td className="p-3">{last.meta?.plan==="nano-collagen-3m"?"3 თვე":"1 თვე / სხვა"} · {String(last.meta?.price??"—")} ₾</td><td className="p-3 whitespace-nowrap">{fmt(duration)}</td><td className="p-3"><details><summary>{labels[actions[actions.length-1]?.screen]??"—"} · {actions.length} მოქმედება</summary><ol className="mt-2 space-y-1">{actions.map((e,i)=><li key={i}>{fmt(Number(e.meta?.elapsed)||0)} — {labels[e.screen]}{typeof e.meta?.field==="string"?" · "+(fields[e.meta.field]??""):""}{["open","plan_change"].includes(e.screen)?" · "+String(e.meta?.price)+" ₾":""}</li>)}</ol></details></td></tr>;})}
      {!visits.size&&<tr><td colSpan={5} className="p-4 text-muted">ჯერ არ დაფიქსირებულა.</td></tr>}
      </tbody></table>
    </div>
    <p className="text-oxblood font-semibold">ნანო კოლაგენის შემოსავალი: {data.revenue.toLocaleString("ka-GE")} ₾</p>
  </section>;
}
