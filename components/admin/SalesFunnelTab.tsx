"use client";
import {useEffect,useState} from "react";
import {supabase} from "@/lib/supabase";
import {fetchOrders,type DateRange,type Order} from "@/lib/adminData";

type Row={attribution:Record<string,unknown>|null;session_id:string;screen:string;event_type:string;meta:Record<string,unknown>|null};
export default function SalesFunnelTab({range}:{range:DateRange}) {
  const [data,setData]=useState<{rows:Row[];paid:number;quizPaid:number;revenue:number;orders:Order[]}|null>(null);
  const [error,setError]=useState(false);
  useEffect(()=>{
    let alive=true;setData(null);setError(false);
    async function load(){
      try{
        const rows:Row[]=[];
        for(let i=0;;i+=1000){
          const {data:page,error}=await supabase.from("quiz_events").select("session_id,screen,event_type,meta,attribution")
            .in("event_type",["report_progress","sales_funnel_v1"])
            .in("screen",["q8","results","product_landing","nano_view","nano_checkout","nano_payment"])
            .gte("created_at",range.from.toISOString()).lte("created_at",range.to.toISOString()).order("created_at").order("id").range(i,i+999);
          if(error)throw error;
          rows.push(...(page??[]));if(!page||page.length<1000)break;
        }
        const orders=(await fetchOrders(range)).filter(o=>o.status==="completed"&&o.program_id.startsWith("nano-collagen"));
        if(alive)setData({rows,orders,paid:orders.length,quizPaid:orders.filter(o=>!!o.payment_detail?.quizRecommendationId).length,revenue:orders.reduce((n,o)=>n+Number(o.amount),0)});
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
  const campaign=(a:unknown)=>{const t=a as Record<string,unknown>|null;return [t?.utm_source,t?.utm_campaign||t?.campaign_id,t?.utm_term||t?.adset_id,t?.utm_content||t?.ad_id].filter(Boolean).join(" / ")||"უცნობი წყარო";};
  const groups=new Map<string,{visits:Set<string>;buyers:Set<string>;orders:number;revenue:number}>();
  const group=(k:string)=>{if(!groups.has(k))groups.set(k,{visits:new Set(),buyers:new Set(),orders:0,revenue:0});return groups.get(k)!;};
  for(const r of data.rows)if(r.screen==="nano_view")group(campaign(r.attribution)).visits.add(r.session_id);
  for(const o of data.orders){const g=group(campaign(o.payment_detail?.attribution));g.orders++;g.revenue+=Number(o.amount);const run=o.payment_detail?.salesRun;if(typeof run==="string"&&g.visits.has(run))g.buyers.add(run);}
  return <section className="space-y-5">
    <h2 className="font-display text-3xl text-oxblood">გაყიდვების ეტაპები</h2>
    <p className="text-sm text-muted">არჩეულ პერიოდში დაფიქსირებული უნიკალური სესიები და წარმატებული შეკვეთები. ეს არის ეტაპების რაოდენობები და არა ერთი დახურული კოჰორტა. ახალი ეტაპები მხოლოდ თრექინგის ჩართვის შემდეგ ითვლება.</p>
    <div className="overflow-x-auto rounded-xl border border-gold/25 bg-white/60">
      <table className="w-full text-sm text-left"><thead><tr className="border-b border-gold/25"><th className="p-4">ეტაპი</th><th className="p-4">ქვიზიდან</th><th className="p-4">ყველა წყარო</th></tr></thead><tbody>
      {rows.map(([label,quiz,all],i)=><tr key={label} className="border-b border-gold/10"><td className="p-4">{label}</td><td className="p-4 font-semibold">{quiz}</td><td className="p-4">{i<2?"—":all}</td></tr>)}
      </tbody></table>
    </div>
    <h3 className="font-display text-2xl text-oxblood">კამპანიები და რეკლამები</h3>
    <p className="text-sm text-muted">წყარო / კამპანია / აუდიტორია / რეკლამა. კონვერსია ითვლის მხოლოდ იმავე პერიოდში დაფიქსირებულ ვიზიტებთან დაკავშირებულ მყიდველებს. ძველი შეკვეთების დაკარგული UTM მონაცემები არ აღდგება.</p>
    <div className="overflow-x-auto rounded-xl border border-gold/25 bg-white/60"><table className="w-full text-sm text-left"><thead><tr><th className="p-3">კამპანია / რეკლამა</th><th className="p-3">ვიზიტები</th><th className="p-3">შეკვეთები</th><th className="p-3">შემოსავალი</th><th className="p-3">კონვერსია</th></tr></thead><tbody>{Array.from(groups.entries()).sort((a,b)=>b[1].revenue-a[1].revenue).map(([k,g])=><tr key={k} className="border-t border-gold/10"><td className="p-3 break-words">{k}</td><td className="p-3">{g.visits.size}</td><td className="p-3">{g.orders}</td><td className="p-3">{g.revenue} ₾</td><td className="p-3">{g.visits.size?(100*g.buyers.size/g.visits.size).toFixed(1)+"%":"—"}</td></tr>)}</tbody></table></div>
    <p className="text-oxblood font-semibold">ნანო კოლაგენის შემოსავალი: {data.revenue.toLocaleString("ka-GE")} ₾</p>
  </section>;
}
