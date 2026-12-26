"use client";

import { useId, useState, type FormEvent } from "react";
import { Video, ChevronDown, Check } from "lucide-react";

export default function HairExpertConsultation() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<"idle" | "success" | "preview" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setResult("idle");
    try {
      const response = await fetch("/api/hair-consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), phone: data.get("phone"), preferredTime: data.get("preferredTime"), website: data.get("website") }),
      });
      if (!response.ok) throw new Error("Request failed");
      const json = await response.json();
      setResult(json.preview ? "preview" : "success");
    } catch {
      setResult("error");
    } finally {
      setBusy(false);
    }
  }

  const field = "mt-1 w-full rounded-xl border border-hairline bg-cream px-3.5 py-3 font-body text-[16px] text-ink focus:outline-none focus:ring-2 focus:ring-oxblood/40";

  return (
    <aside className="mt-9 rounded-2xl border border-hairline bg-paper p-5 sm:p-7" aria-labelledby={id + "-title"}>
      <div className="flex items-start gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-oxblood/10 text-oxblood">
          <Video size={22} strokeWidth={1.6} aria-hidden />
        </div>
        <div>
          <h3 id={id + "-title"} className="font-display text-[1.35rem] font-semibold leading-snug text-oxblood-dark">გაესაუბრე თმის ექსპერტს</h3>
          <p className="mt-2 font-body text-[14px] leading-relaxed text-ink">გსურს გაიგო, როგორ აღიდგინო შენი თმის ჯანმრთელობა? გაესაუბრე თამრას თმის ექსპერტს ვიდეოზარით.</p>
        </div>
      </div>
      {result === "success" || result === "preview" ? (
        <div role="status" className="mt-5 flex items-start gap-2 rounded-xl bg-cream p-4 font-body text-[14px] leading-relaxed text-oxblood">
          <Check size={18} className="shrink-0" aria-hidden />
          {result === "preview" ? "პრევიუ: ფორმა წარმატებით შემოწმდა. მოთხოვნა არ შენახულა." : "მოთხოვნა მივიღეთ! თამრას გუნდი დაგიკავშირდება კონსულტაციის შესათანხმებლად."}
        </div>
      ) : (
        <>
          <button type="button" aria-expanded={open} aria-controls={id + "-form"} onClick={() => setOpen(!open)}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-oxblood px-4 py-3.5 font-body text-[15px] font-semibold text-oxblood transition-colors hover:bg-oxblood/5">
            უფასო ვიდეო კონსულტაცია <ChevronDown size={16} className={open ? "rotate-180" : ""} aria-hidden />
          </button>
          {open && (
            <form id={id + "-form"} onSubmit={submit} className="mt-5 space-y-4">
              <label className="block font-body text-[14px] text-ink">სახელი
                <input name="name" autoComplete="given-name" required maxLength={80} className={field} />
              </label>
              <label className="block font-body text-[14px] text-ink">ტელეფონის ნომერი
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="5XX XXX XXX" required maxLength={24} className={field} />
              </label>
              <label className="block font-body text-[14px] text-ink">როდის გირჩევნია დაგიკავშირდეთ?
                <select name="preferredTime" className={field} defaultValue="any">
                  <option value="any">ნებისმიერ დროს</option>
                  <option value="10-13">10:00–13:00</option>
                  <option value="13-16">13:00–16:00</option>
                  <option value="16-19">16:00–19:00</option>
                </select>
              </label>
              <div className="hidden" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
              <p className="font-body text-[12px] leading-relaxed text-muted">მითითებულ საკონტაქტო მონაცემებს ვიყენებთ კონსულტაციის შესათანხმებლად. <a href="/privacy" className="underline underline-offset-2">კონფიდენციალურობის პოლიტიკა</a></p>
              {result === "error" && <p role="alert" className="font-body text-[13px] text-oxblood">მოთხოვნა ვერ გაიგზავნა. შეამოწმე ტელეფონის ნომერი და სცადე კიდევ ერთხელ.</p>}
              <button type="submit" disabled={busy} className="w-full rounded-full bg-oxblood px-5 py-3.5 font-body text-[15px] font-medium text-cream-soft disabled:opacity-50">
                {busy ? "იგზავნება…" : "კონსულტაციის მოთხოვნა"}
              </button>
            </form>
          )}
        </>
      )}
    </aside>
  );
}
