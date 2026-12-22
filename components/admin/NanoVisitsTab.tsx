"use client";

import { useEffect, useState } from "react";
import { DateRange, QuizEvent } from "@/lib/adminData";
import { nanoSections, nanoVisitEvent, benefitsMetrics, type NanoSection } from "@/lib/nanoVisits";
import { supabase } from "@/lib/supabase";

const duration = (ms: number) => {
  const seconds = Math.round(ms / 1000);
  return Math.floor(seconds / 60) + " წთ " + seconds % 60 + " წმ";
};

export default function NanoVisitsTab({range}: {range: DateRange}) {
  const [visits, setVisits] = useState<QuizEvent[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => {
    let live = true;
    setState("loading");
    async function load() {
      const latest = new Map<string, QuizEvent>();
      for (let offset = 0; ; offset += 1000) {
        const {data, error} = await supabase.from("quiz_events").select("*")
          .eq("event_type", nanoVisitEvent)
          .gte("created_at", range.from.toISOString())
          .order("created_at").order("id").range(offset, offset + 999);
        if (!live) return;
        if (error) { setState("error"); return; }
        for (const event of (data ?? []) as QuizEvent[]) {
          const started = Number(event.meta?.startedAt);
          if (started < range.from.getTime() || started > range.to.getTime()) continue;
          const previous = latest.get(event.session_id);
          if (!previous || (event.question_index ?? 0) > (previous.question_index ?? 0))
            latest.set(event.session_id, event);
        }
        if (!data || data.length < 1000) break;
      }
      if (live) { setVisits(Array.from(latest.values())); setState("ready"); }
    }
    void load();
    return () => {live = false;};
  }, [range]);
  if (state !== "ready") return <p className="text-muted py-10">{state === "loading" ? "იტვირთება…" : "მონაცემების ჩატვირთვა ვერ მოხერხდა."}</p>;
  if (!visits.length) return <p className="text-muted py-10">ამ პერიოდში ვიზიტები ჯერ არ დაფიქსირებულა.</p>;

  const times = visits.map(v => v.prev_duration_ms ?? 0).sort((a,b) => a-b);
  const average = times.reduce((sum, value) => sum + value, 0) / times.length;
  const median = (times[Math.floor((times.length-1)/2)] + times[Math.floor(times.length/2)]) / 2;
  // Recent active visits are excluded from the exit breakdown.
  const finished = visits.filter(v => v.meta?.ended === true || Date.now() - Date.parse(v.created_at) > 30000);
  const benefit = benefitsMetrics(visits);
  const rows = Object.entries(nanoSections).map(([key, label]) => ({
    key, label,
    reached: visits.filter(v => Array.isArray(v.meta?.reached) && v.meta.reached.includes(key)).length,
    exits: finished.filter(v => v.screen === key).length,
  }));
  const fmtDate = (v: number | string) => new Date(v).toLocaleString("ka-GE", {timeZone: "Asia/Tbilisi"});
  return <div className="space-y-9">
    <div className="grid gap-3 sm:grid-cols-3">
      {[
        ["ვიზიტები", visits.length],
        ["საშუალო დრო", duration(average)],
        ["მედიანური დრო", duration(median)],
      ].map(([label, value]) => <div key={label} className="rounded-2xl border border-gold/25 bg-white/50 p-5">
        <p className="text-sm text-muted">{label}</p><p className="mt-2 text-3xl text-oxblood font-display">{value}</p>
      </div>)}
    </div>
    <p className="text-sm text-muted">დრო ითვლება მხოლოდ გახსნილ, ხილულ გვერდზე. გასვლის დრო და ბოლო სექცია შეფასებითია, თუ კავშირის გაწყვეტისას ბოლო სიგნალი არ მოვიდა.</p>
    <section className="rounded-2xl border border-gold/25 bg-white/40 p-5 sm:p-8 space-y-5">
      <div>
        <h2 className="text-2xl font-display text-oxblood">უპირატესობების ნახვა და გვერდიდან გასვლა</h2>
        <p className="mt-2 text-sm text-muted">უპირატესობები თავდაპირველად გახსნილია. ნახვა ფიქსირდება, როდესაც უპირატესობის ტექსტი ხილულ ეკრანზე გამოჩნდება.</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          ["გაზომილი ვიზიტები",benefit.tracked],
          ["ტექსტი ნახა",benefit.contentSeen],
          ["უპირატესობებს დააჭირა",benefit.clicked],
          ["ხელით გახსნა",benefit.opened],
        ].map(([label,value])=><div key={label} className="rounded-xl border border-gold/20 bg-white/60 p-4">
          <p className="text-xs text-muted">{label}</p><p className="mt-2 text-3xl font-display text-oxblood">{value}</p>
        </div>)}
      </div>
      {benefit.tracked === 0 ? <p className="text-sm text-muted">ამ დეტალის მონაცემები ახალი თრექინგის ჩართვის შემდეგ შეგროვდება.</p> : <>
        <h3 className="text-lg font-medium">გასვლამდე რა ნახეს</h3>
        {[
          ["უპირატესობებამდე გავიდა",benefit.leftBefore],
          ["მხოლოდ სათაური ნახა და გავიდა",benefit.leftHeadingOnly],
          ["უპირატესობების ტექსტი ნახა და გავიდა",benefit.leftAfter],
        ].map(([label,value]) => {
          const percent=benefit.finished ? Math.round(Number(value)/benefit.finished*100) : 0;
          return <div key={label} className="space-y-2">
            <div className="flex justify-between gap-3 text-sm"><span>{label}</span><span className="tabular-nums text-oxblood">{value} · {percent}%</span></div>
            <div className="h-3 rounded-full bg-gold/10 overflow-hidden"><div className="h-full rounded-full bg-oxblood" style={{width:percent+"%"}} /></div>
          </div>;
        })}
        <p className="text-sm text-muted">უპირატესობებს დააჭირა და შემდეგ გავიდა — {benefit.leftAfterClick}. პროცენტები გამოთვლილია გაზომილი და დასრულებული ვიზიტებიდან ({benefit.finished}); ეკრანზე გამოჩენა სრულად წაკითხვას არ ნიშნავს.</p>
      </>}
    </section>
    <div className="rounded-2xl border border-gold/25 bg-white/40 p-5 sm:p-8 space-y-5">
      <h2 className="text-2xl font-display text-oxblood">რომელ სექციამდე მივიდნენ და სად გავიდნენ</h2>
      <div className="flex flex-wrap gap-4 text-sm"><span className="text-oxblood">■ ბოლო სექცია</span><span className="text-muted">■ სექციის ნახვა</span></div>
      {rows.map(row => <div key={row.key}>
        <div className="flex justify-between gap-2 text-sm"><span>{row.label}</span><span className="text-muted">{row.reached} ნახვა · {row.exits} გასვლა</span></div>
        <div className="mt-2 h-3 rounded-full bg-gold/10 overflow-hidden"><div className="h-full rounded-full bg-gold/60" style={{width: row.reached / visits.length * 100 + "%"}} /></div>
        <div className="mt-1 h-2 rounded-full bg-gold/10 overflow-hidden"><div className="h-full rounded-full bg-oxblood" style={{width: finished.length ? row.exits / finished.length * 100 + "%" : "0%"}} /></div>
      </div>)}
    </div>
    <div className="overflow-x-auto rounded-2xl border border-gold/25 bg-white/40 p-5">
      <h2 className="mb-4 text-2xl font-display text-oxblood">ბოლო ვიზიტები</h2>
      <table className="w-full text-left text-sm min-w-[580px]">
        <thead><tr className="text-muted"><th>შემოსვლა</th><th>ბოლო აქტივობა</th><th>დრო</th><th>ბოლო სექცია</th></tr></thead>
        <tbody>{[...visits].sort((a,b) => Number(b.meta?.startedAt)-Number(a.meta?.startedAt)).slice(0,100).map(v =>
          <tr key={v.session_id} className="border-t border-gold/20"><td className="py-3">{fmtDate(Number(v.meta?.startedAt))}</td><td>{fmtDate(v.created_at)}</td><td>{duration(v.prev_duration_ms ?? 0)}</td><td>{nanoSections[v.screen as NanoSection]}</td></tr>)}</tbody>
      </table>
    </div>
  </div>;
}
