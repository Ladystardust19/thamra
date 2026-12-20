"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Contact = { name: string; phone: string; claimedAt: string };
const date = new Intl.DateTimeFormat("ka-GE", {
  dateStyle: "short", timeStyle: "short", timeZone: "Asia/Tbilisi",
});

export default function NanoContactsTab() {
  const [page, setPage] = useState(0);
  const [refresh, setRefresh] = useState(0);
  const [rows, setRows] = useState<Contact[]>([]);
  const [more, setMore] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    async function load() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error();
      const res = await fetch("/api/admin/nano-contacts?page=" + page, {
        headers: { Authorization: "Bearer " + session.access_token },
        signal: controller.signal, cache: "no-store",
      });
      if (!res.ok) throw new Error();
      const result = await res.json();
      if (!controller.signal.aborted) {
        setRows(result.contacts); setMore(result.more); setStatus("ready");
      }
    }
    load().catch(() => { if (!controller.signal.aborted) setStatus("error"); });
    return () => controller.abort();
  }, [page, refresh]);

  return <section>
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="font-display text-2xl text-oxblood">ნანო-კოლაგენის ფასდაკლების აქტივაციები</h2>
      <button onClick={() => { setPage(0); setRefresh(n => n + 1); }}>განახლება</button>
    </div>
    {status === "loading" ? <p role="status">იტვირთება…</p> : status === "error" ? <p role="alert">სია ვერ ჩაიტვირთა. დააჭირე „განახლება“.</p> :
      !rows.length ? <p>აქტივაციები ჯერ არ არის.</p> : <>
        <div className="overflow-x-auto rounded-xl border border-hairline bg-paper">
          <table className="w-full text-left text-sm"><thead><tr>
            {["სახელი", "ტელეფონი", "აქტივაცია (თბილისის დრო)"].map(label => <th key={label} scope="col" className="p-3">{label}</th>)}
          </tr></thead><tbody>{rows.map((row, i) =>
            <tr key={i} className="border-t border-hairline"><td className="p-3">{row.name}</td>
              <td className="p-3"><a className="text-oxblood underline" href={"tel:" + row.phone}>{row.phone}</a></td>
              <td className="p-3">{date.format(new Date(row.claimedAt))}</td></tr>)}</tbody></table>
        </div>
        {(page > 0 || more) && <div className="mt-4 flex gap-6">
          <button disabled={!page} onClick={() => setPage(page - 1)}>წინა</button>
          <button disabled={!more} onClick={() => setPage(page + 1)}>შემდეგი</button>
        </div>}
      </>}
  </section>;
}
