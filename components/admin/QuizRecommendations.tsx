"use client";

import { useEffect, useState } from "react";
import type { DateRange } from "@/lib/adminData";
import type { RecommendationMetric } from "@/lib/quizRecommendation";
import { supabase } from "@/lib/supabase";

export default function QuizRecommendations({range}: {range:DateRange}) {
  const [rows,setRows]=useState<RecommendationMetric[]>([]);
  const [state,setState]=useState<"loading"|"ready"|"error">("loading");

  useEffect(() => {
    let alive=true;
    setState("loading");
    async function load() {
      try {
        const {data:{session}}=await supabase.auth.getSession();
        if(!session) throw Error();
        const query=new URLSearchParams({from:range.from.toISOString(),to:range.to.toISOString()});
        const res=await fetch("/api/admin/quiz-recommendations?"+query,{
          headers:{Authorization:"Bearer "+session.access_token},cache:"no-store"
        });
        if(!res.ok) throw Error();
        const data=await res.json() as {rows:RecommendationMetric[]};
        if(alive) {setRows(data.rows);setState("ready");}
      } catch {if(alive) setState("error");}
    }
    void load();
    return ()=>{alive=false};
  },[range]);

  if(state!=="ready") return <p className="py-8 text-muted">{state==="loading"?"იტვირთება…":"სტატისტიკის ჩატვირთვა ვერ მოხერხდა."}</p>;
  const totals=rows.reduce((sum,row)=>({
    viewed:sum.viewed+row.viewed,landed:sum.landed+row.landed,purchased:sum.purchased+row.purchased,revenue:sum.revenue+row.revenue
  }),{viewed:0,landed:0,purchased:0,revenue:0});
  const max=Math.max(1,...rows.map(row=>row.viewed));
  const percentage=(value:number,base:number)=>base ? Math.round(value/base*100)+"%" : "—";
  return <section className="space-y-6">
    <div>
      <h2 className="font-display text-3xl text-oxblood">რეკომენდაციის შედეგები პროფილების მიხედვით</h2>
      <p className="mt-2 text-sm text-muted">არჩეულ პერიოდში რეკომენდაციის მნახველები და მათი შემდგომი გადასვლები და საბანკო გადახდით დადასტურებული შენაძენები. სტატისტიკა გროვდება თრექინგის ჩართვის შემდეგ.</p>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {[
        ["რეკომენდაცია ნახა",totals.viewed],
        ["პროდუქტზე გადავიდა",totals.landed],
        ["შეიძინა",totals.purchased],
        ["შემოსავალი",totals.revenue.toLocaleString("ka-GE")+" ₾"]
      ].map(([label,value])=><div key={label} className="rounded-xl bg-white/60 border border-gold/25 p-4 sm:p-5">
        <p className="text-sm text-muted">{label}</p>
        <p className="mt-2 font-display text-3xl text-oxblood tabular-nums">{value}</p>
      </div>)}
    </div>
    <div className="rounded-xl bg-white/50 border border-gold/25 p-4 sm:p-6 space-y-6">
      <div className="flex flex-wrap gap-4 text-xs text-muted">
        <span><span className="inline-block mr-1.5 w-2.5 h-2.5 rounded bg-gold/70"/>ნახა</span>
        <span><span className="inline-block mr-1.5 w-2.5 h-2.5 rounded bg-oxblood/65"/>გადავიდა</span>
        <span><span className="inline-block mr-1.5 w-2.5 h-2.5 rounded bg-oxblood-dark"/>შეიძინა</span>
      </div>
      {rows.map(row=><div key={row.profile} className="space-y-2">
        <div className="flex flex-wrap justify-between items-center gap-2"><h3 className="font-medium text-ink">{row.label}</h3><span className="text-xs text-muted">შეძენის კონვერსია {percentage(row.purchased,row.viewed)}</span></div>
        {[
          {label:"ნახა",value:row.viewed,color:"bg-gold/70"},
          {label:"გადავიდა",value:row.landed,color:"bg-oxblood/65"},
          {label:"შეიძინა",value:row.purchased,color:"bg-oxblood-dark"}
        ].map(bar=><div key={bar.label} className="flex items-center gap-3">
          <span className="w-[5rem] text-xs shrink-0 text-muted">{bar.label}</span>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-gold/10"><div className={"h-full rounded-full "+bar.color} style={{width:bar.value/max*100+"%"}}/></div>
          <span className="w-8 text-right text-sm tabular-nums">{bar.value}</span>
        </div>)}
        <div className="text-xs text-muted">პროდუქტზე გადასვლა {percentage(row.landed,row.viewed)} · {row.orders} შეკვეთა · {row.revenue.toLocaleString("ka-GE")} ₾</div>
      </div>)}
    </div>
    <p className="text-xs text-muted">ერთი ქვიზის მცდელობა თითო პროფილზე ერთხელ ითვლება. შენაძენი უკავშირდება რეკომენდაციას იმავე ბრაუზერის სესიაში და მხოლოდ წარმატებული საბანკო გადახდის შემდეგ აისახება.</p>
  </section>;
}
