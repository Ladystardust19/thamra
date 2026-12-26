"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type RequestRow = { id: string; name: string; phone: string; preferred_time: string; status: "pending" | "contacted"; created_at: string };
const times: Record<string, string> = { any: "ნებისმიერ დროს", "10-13": "10:00–13:00", "13-16": "13:00–16:00", "16-19": "16:00–19:00" };

async function call(method = "GET", body?: object) {
  const { data } = await supabase.auth.getSession();
  const response = await fetch("/api/hair-consultation", {
    method, headers: { Authorization: "Bearer " + (data.session?.access_token || ""), "Content-Type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Request failed");
  return response.json();
}

export default function HairConsultationsTab() {
  const [rows, setRows] = useState<RequestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  async function refresh() {
    setLoading(true); setError(false);
    try { const data = await call(); setRows(data.requests); setPreview(!!data.preview); }
    catch { setError(true); }
    finally { setLoading(false); }
  }
  useEffect(() => { void refresh(); }, []);
  async function update(row: RequestRow) {
    setBusy(row.id); setError(false);
    try { await call("PATCH", { id: row.id, status: row.status === "pending" ? "contacted" : "pending" }); await refresh(); }
    catch { setError(true); }
    finally { setBusy(null); }
  }
  return (
    <div className="space-y-4 font-body">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl text-oxblood">ვიდეო კონსულტაციები</h2>
        <button onClick={refresh} className="rounded-full border border-oxblood px-4 py-2 text-oxblood">განახლება</button>
      </div>
      {preview && <p className="text-muted">პრევიუ — რეალური მოთხოვნები არ ინახება.</p>}
      {error && <p role="alert" className="text-oxblood">მონაცემების ჩატვირთვა ან განახლება ვერ მოხერხდა.</p>}
      {loading ? <p className="text-muted">იტვირთება…</p> : (
        <>
          <p className="text-muted">ახალი მოთხოვნები: {rows.filter(row => row.status === "pending").length} · სულ: {rows.length}</p>
          {!rows.length && <p className="rounded-xl border border-hairline p-5 text-muted">მოთხოვნები ჯერ არ არის.</p>}
          {rows.map(row => (
            <div key={row.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-hairline bg-paper p-4">
              <div className="space-y-1">
                <p className="text-[16px] font-semibold text-ink">{row.name}</p>
                <a href={"tel:" + row.phone} className="text-oxblood underline">{row.phone}</a>
                <p className="text-[13px] text-muted">სასურველი დრო: {times[row.preferred_time] || row.preferred_time}</p>
                <p className="text-[12px] text-muted">{new Date(row.created_at).toLocaleString("ka-GE", { timeZone: "Asia/Tbilisi" })}</p>
              </div>
              <div className="space-y-2">
                <p className="text-[13px] text-muted">{row.status === "pending" ? "ახალი მოთხოვნა" : "დაკავშირებულია"}</p>
                <button disabled={busy !== null} onClick={() => update(row)} className="rounded-full border border-oxblood px-4 py-2 text-[13px] text-oxblood disabled:opacity-50">{row.status === "pending" ? "დავუკავშირდი" : "ახალად მონიშვნა"}</button>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
